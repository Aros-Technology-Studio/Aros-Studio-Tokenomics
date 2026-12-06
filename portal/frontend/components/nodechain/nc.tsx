'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { apiBase } from '../../lib/auth';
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
  if (!meta?.stale) return null;
  const when = meta.asOf ? new Date(meta.asOf).toUTCString() : 'an earlier moment';
  return (
    <p className="nc-stale" role="status">
      Showing the last confirmed state as of {when}. The live source is not reachable right now.
    </p>
  );
}

export function NodeRow({ n }: { n: ChainNode }) {
  const label = labelForType(n.type);
  const when = formatWhen(n.timestamp);
  return (
    <Link href={`/nodechain/height/${n.height}`} className="nc-row">
      <span className="nc-row__h">#{n.height}</span>
      <span className="nc-row__t">
        <b>{label.title}</b>
        <small>{summarizePayload(n.type, n.payload) ?? label.description}</small>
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
  const label = labelForType(r.recordType);
  const when = formatWhen(r.timestampUtc);
  const json = JSON.stringify(r, null, 2);
  const href =
    typeof window !== 'undefined' && r.height != null
      ? `${window.location.origin}/nodechain/height/${r.height}`
      : '';
  return (
    <article className="nc-card">
      <header>
        <p className="nc-eyebrow">Node #{r.height}</p>
        <h1>{label.title}</h1>
        <p className="nc-sub">{summarizePayload(r.recordType, r.payload) ?? label.description}</p>
      </header>
      <dl className="nc-dl">
        <div><dt>Time (UTC)</dt><dd>{r.timestampUtc ?? '—'} <small>({when.relative})</small></dd></div>
        <div>
          <dt>Process</dt>
          <dd>
            {r.processId ? (
              <Link href={`/nodechain/process/${encodeURIComponent(r.processId)}`}>{r.processId}</Link>
            ) : '—'}
          </dd>
        </div>
        <div><dt>Written by</dt><dd>{roleLabel(r.writerRole, r.writerId)}</dd></div>
        <div><dt>Record id</dt><dd className="mono">{r.recordId ?? '—'}</dd></div>
      </dl>
      <div className="nc-actions">
        {r.height != null && r.height > 0 && (
          <Link className="nc-btn" href={`/nodechain/height/${r.height - 1}`}>← Previous node</Link>
        )}
        {r.height != null && (
          <Link className="nc-btn" href={`/nodechain/height/${r.height + 1}`}>Next node →</Link>
        )}
        <button type="button" className="nc-btn" onClick={() => setTech((v) => !v)}>
          {tech ? 'Hide technical details' : 'Technical details'}
        </button>
        {href && (
          <button type="button" className="nc-btn" onClick={() => void navigator.clipboard?.writeText(href)}>
            Copy link
          </button>
        )}
        <a
          className="nc-btn"
          download={`nodechain-${r.height ?? 'node'}.json`}
          href={`data:application/json;charset=utf-8,${encodeURIComponent(json)}`}
        >
          Download JSON
        </a>
      </div>
      {tech && (
        <dl className="nc-dl nc-dl--tech">
          <div><dt>Previous hash</dt><dd className="mono">{r.prevHash ?? '—'}</dd></div>
          <div><dt>Content hash</dt><dd className="mono">{r.contentHash ?? '—'}</dd></div>
          <div><dt>Envelope hash</dt><dd className="mono">{r.envelopeHash ?? '—'}</dd></div>
          <div>
            <dt>Signatures</dt>
            <dd className="mono">
              {r.signatures?.length
                ? r.signatures.map((s) => `${s.signerId ?? '?'} (${s.algorithm ?? '?'})`).join(', ')
                : '—'}
            </dd>
          </div>
          <div><dt>Payload</dt><dd><pre className="nc-pre">{JSON.stringify(r.payload ?? {}, null, 2)}</pre></dd></div>
        </dl>
      )}
    </article>
  );
}

export { shortHash };
