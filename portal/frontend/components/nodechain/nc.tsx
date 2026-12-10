'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiBase } from '../../lib/auth';
import { useI18n } from '../../lib/i18n/context';
import {
  formatWhen,
  labelForType,
  roleLabel,
  shortHash,
  summarizePayload,
} from '../../lib/journal-labels';

/** Public NodeChain journal helpers. No session, no credentials — ever. */

export type ChainNode = {
  height: number;
  envelopeHash: string;
  prevHash: string;
  timestamp: string;
  type: string;
  processId: string | null;
  writer: string;
  writerRole: string;
  recordId: string;
  payload?: Record<string, unknown>;
};

export type JournalRecord = {
  recordId?: string;
  height?: number;
  recordType?: string;
  processId?: string | null;
  writerId?: string;
  writerRole?: string;
  timestampUtc?: string;
  prevHash?: string;
  contentHash?: string;
  envelopeHash?: string;
  payload?: Record<string, unknown>;
  signatures?: Array<{ signerId?: string; algorithm?: string }>;
};

export type Meta = { stale?: boolean; asOf?: string };

/** UTC timestamp in the active language ("Sun, 06 Dec 2026 …" in English). */
export function utcString(locale: string, d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  if (locale !== 'ka') return date.toUTCString();
  return `${date.toLocaleString('ka-GE', { timeZone: 'UTC', dateStyle: 'medium', timeStyle: 'medium' })} UTC`;
}

const REL_UNIT_KA: Record<string, string> = { s: 'წმ', m: 'წთ', h: 'სთ', d: 'დღე' };

/**
 * Georgian wording for the English journal helpers in lib/journal-labels.ts.
 * Event titles, descriptions and writer roles go through the dictionary; the
 * payload summaries and relative times are rebuilt from their English shape.
 */
export function useJournalText() {
  const { locale, tx } = useI18n();
  const ka = locale === 'ka';
  return {
    locale,
    tx,
    label(recordType?: string) {
      const l = labelForType(recordType);
      return { title: tx(l.title), description: tx(l.description) };
    },
    summary(recordType: string | undefined, payload: Record<string, unknown> | undefined): string | null {
      const s = summarizePayload(recordType, payload);
      if (!s || !ka) return s;
      return s
        .replace(/^(.+ ARO) · holder (.+)$/, '$1 · მფლობელი $2')
        .replace(/^Verified \(verified = 1\)$/, 'დადასტურებულია (verified = 1)')
        .replace(/^Not verified \(verified = 0\)$/, 'არ არის დადასტურებული (verified = 0)')
        .replace(/^Stage: /, 'ეტაპი: ')
        .replace(/^Step: /, 'ნაბიჯი: ')
        .replace(/^Fee: (.+ ARO)$/, 'საკომისიო: $1');
    },
    writer(role?: string, writerId?: string): string {
      if (!ka) return roleLabel(role, writerId);
      const r = role ? tx(roleLabel(role)) : '';
      if (writerId && r) return `${r} · ${writerId}`;
      return writerId || r || '—';
    },
    when(iso?: string) {
      const w = formatWhen(iso);
      if (!ka || !iso) return w;
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return w;
      const rel = w.relative.match(/^(\d+)([smhd]) ago$/);
      return {
        date: d.toLocaleDateString('ka-GE', { year: 'numeric', month: 'short', day: 'numeric' }),
        time: w.time,
        relative: rel ? `${rel[1]} ${REL_UNIT_KA[rel[2]]} წინ` : w.relative,
      };
    },
  };
}

export async function ncGet<T>(path: string): Promise<{ ok: boolean; status: number; body: T & Meta & { message?: string } }> {
  try {
    const res = await fetch(`${apiBase()}/v1/public/nodechain${path}`, { cache: 'no-store' });
    let body: unknown = {};
    try {
      body = await res.json();
    } catch {
      body = {};
    }
    return { ok: res.ok, status: res.status, body: body as T & Meta & { message?: string } };
  } catch {
    return { ok: false, status: 0, body: {} as T & Meta & { message?: string } };
  }
}

/** Poll a path every `ms`; keeps the last good value while a refresh fails. */
export function usePoll<T>(path: string | null, ms = 10000) {
  const [data, setData] = useState<(T & Meta) | null>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const alive = useRef(true);
  const load = useCallback(async () => {
    if (!path) return;
    const r = await ncGet<T>(path);
    if (!alive.current) return;
    setStatus(r.status);
    if (r.ok) setData(r.body);
    setLoading(false);
  }, [path]);
  useEffect(() => {
    alive.current = true;
    setLoading(true);
    void load();
    if (!ms) return () => { alive.current = false; };
    const t = setInterval(() => void load(), ms);
    return () => {
      alive.current = false;
      clearInterval(t);
    };
  }, [load, ms]);
  return { data, status, loading, reload: load };
}

export function StaleNote({ meta }: { meta?: Meta | null }) {
  const { locale, tx } = useI18n();
  if (!meta?.stale) return null;
  const when = meta.asOf ? utcString(locale, meta.asOf) : tx('an earlier moment');
  return (
    <p className="nc-stale" role="status">
      {locale === 'ka'
        ? `ნაჩვენებია ბოლო დადასტურებული მდგომარეობა (${when}). ცოცხალი წყარო ამჟამად მიუწვდომელია.`
        : `Showing the last confirmed state as of ${when}. The live source is not reachable right now.`}
    </p>
  );
}

export function NodeRow({ n }: { n: ChainNode }) {
  const j = useJournalText();
  const label = j.label(n.type);
  const when = j.when(n.timestamp);
  return (
    <Link href={`/nodechain/height/${n.height}`} className="nc-row">
      <span className="nc-row__h">#{n.height}</span>
      <span className="nc-row__t">
        <b>{label.title}</b>
        <small>{j.summary(n.type, n.payload) ?? label.description}</small>
      </span>
      <span className="nc-row__p">{n.processId ?? '—'}</span>
      <span className="nc-row__w" title={n.timestamp}>
        {when.date} {when.time}
      </span>
    </Link>
  );
}

export function RecordView({ r }: { r: JournalRecord }) {
  const [tech, setTech] = useState(false);
  const j = useJournalText();
  const { tx } = j;
  const label = j.label(r.recordType);
  const when = j.when(r.timestampUtc);
  const json = JSON.stringify(r, null, 2);
  const href =
    typeof window !== 'undefined' && r.height != null
      ? `${window.location.origin}/nodechain/height/${r.height}`
      : '';
  return (
    <article className="nc-card">
      <header>
        <p className="nc-eyebrow">{tx('Node')} #{r.height}</p>
        <h1>{label.title}</h1>
        <p className="nc-sub">{j.summary(r.recordType, r.payload) ?? label.description}</p>
      </header>
      <dl className="nc-dl">
        <div><dt>{tx('Time (UTC)')}</dt><dd>{r.timestampUtc ?? '—'} <small>({when.relative})</small></dd></div>
        <div>
          <dt>{tx('Process')}</dt>
          <dd>
            {r.processId ? (
              <Link href={`/nodechain/process/${encodeURIComponent(r.processId)}`}>{r.processId}</Link>
            ) : '—'}
          </dd>
        </div>
        <div><dt>{tx('Written by')}</dt><dd>{j.writer(r.writerRole, r.writerId)}</dd></div>
        <div><dt>{tx('Record id')}</dt><dd className="mono">{r.recordId ?? '—'}</dd></div>
      </dl>
      <div className="nc-actions">
        {r.height != null && r.height > 0 && (
          <Link className="nc-btn" href={`/nodechain/height/${r.height - 1}`}>{tx('← Previous node')}</Link>
        )}
        {r.height != null && (
          <Link className="nc-btn" href={`/nodechain/height/${r.height + 1}`}>{tx('Next node →')}</Link>
        )}
        <button type="button" className="nc-btn" onClick={() => setTech((v) => !v)}>
          {tx(tech ? 'Hide technical details' : 'Technical details')}
        </button>
        {href && (
          <button type="button" className="nc-btn" onClick={() => void navigator.clipboard?.writeText(href)}>
            {tx('Copy link')}
          </button>
        )}
        <a
          className="nc-btn"
          download={`nodechain-${r.height ?? 'node'}.json`}
          href={`data:application/json;charset=utf-8,${encodeURIComponent(json)}`}
        >
          {tx('Download JSON')}
        </a>
      </div>
      {tech && (
        <dl className="nc-dl nc-dl--tech">
          <div><dt>{tx('Previous hash')}</dt><dd className="mono">{r.prevHash ?? '—'}</dd></div>
          <div><dt>{tx('Content hash')}</dt><dd className="mono">{r.contentHash ?? '—'}</dd></div>
          <div><dt>{tx('Envelope hash')}</dt><dd className="mono">{r.envelopeHash ?? '—'}</dd></div>
          <div>
            <dt>{tx('Signatures')}</dt>
            <dd className="mono">
              {r.signatures?.length
                ? r.signatures.map((s) => `${s.signerId ?? '?'} (${s.algorithm ?? '?'})`).join(', ')
                : '—'}
            </dd>
          </div>
          <div><dt>{tx('Payload')}</dt><dd><pre className="nc-pre">{JSON.stringify(r.payload ?? {}, null, 2)}</pre></dd></div>
        </dl>
      )}
    </article>
  );
}

export { shortHash };

/** decodeURIComponent that never throws on a stray `%` (route params may already be decoded). */
export function safeDecode(v: string): string {
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}
