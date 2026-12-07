'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '../../../lib/i18n/context';
import { T } from '../../../components/ui/t';
import { loadSession, portalFetch } from '../../../lib/auth';
import {
  VALUATION_CURRENCIES,
  computeAroMintAmount,
  type ValuationCurrencyCode,
} from '../../../lib/currencies';
import {
  FALLBACK_CATALOG,
  flattenSlotFiles,
  requiredSlotsOk,
  type AssetTypeDef,
  type AssetTypeSummary,
  type EvidenceSlot,
} from '../../../lib/asset-evidence';

const STEPS = ['Asset', 'Documents', 'Signature', 'Details', 'Review'] as const;

function randomIdem(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `idem-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
const hex = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
async function sha256File(f: File) {
  return hex(await crypto.subtle.digest('SHA-256', await f.arrayBuffer()));
}
function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const s = String(r.result ?? '');
      resolve(s.slice(s.indexOf(',') + 1));
    };
    r.onerror = () => reject(r.error ?? new Error('read failed'));
    r.readAsDataURL(file);
  });
}

type SigVerify = { verified: boolean; verificationId: string };
type Enrich = { enrichmentId: string; provider: string; signals: Record<string, unknown> };

export default function TokenizationWizardPage() {
  const router = useRouter();
  const { tx } = useI18n();
  const [step, setStep] = useState(0);

  const [types, setTypes] = useState<AssetTypeSummary[]>(
    FALLBACK_CATALOG.map(({ id, label, description }) => ({ id, label, description })),
  );
  const [assetType, setAssetType] = useState('');
  const [def, setDef] = useState<AssetTypeDef | null>(null);

  const [slotFiles, setSlotFiles] = useState<Record<string, File[]>>({});
  const [pkgHash, setPkgHash] = useState('');
  const [hashing, setHashing] = useState(false);

  const [sigMode, setSigMode] = useState<'institutional_attestation' | 'x509_detached'>('institutional_attestation');
  const [signer, setSigner] = useState('');
  const [attestation, setAttestation] = useState('');
  const [certPem, setCertPem] = useState('');
  const [sigB64, setSigB64] = useState('');
  const [sigVerify, setSigVerify] = useState<SigVerify | null>(null);
  const [sigBusy, setSigBusy] = useState(false);

  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<ValuationCurrencyCode>('USD');
  const [holderId, setHolderId] = useState('');
  const [assetId, setAssetId] = useState('');
  const [wallet, setWallet] = useState('');

  const [enrich, setEnrich] = useState<Enrich | null>(null);
  const [enrichSkipped, setEnrichSkipped] = useState(false);
  const [enrichBusy, setEnrichBusy] = useState(false);

  const [idem] = useState(randomIdem);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hashRun = useRef(0);

  useEffect(() => {
    const s = loadSession();
    if (!s) {
      router.replace('/login');
      return;
    }
    void portalFetch('/v1/catalog/asset-types', { method: 'GET', sessionId: s.sessionId })
      .then((r) => (r.ok ? r.json() : null))
      .then((b: { assetTypes?: AssetTypeSummary[] } | null) => {
        if (b?.assetTypes?.length) setTypes(b.assetTypes);
      })
      .catch(() => undefined);
  }, [router]);

  async function pickType(id: string) {
    setAssetType(id);
    setSlotFiles({});
    setPkgHash('');
    setSigVerify(null);
    setEnrich(null);
    setEnrichSkipped(false);
    const fallback = FALLBACK_CATALOG.find((t) => t.id === id) ?? null;
    setDef(fallback);
    const s = loadSession();
    if (!s) return;
    try {
      const res = await portalFetch(`/v1/catalog/evidence-requirements?assetType=${encodeURIComponent(id)}`, {
        method: 'GET',
        sessionId: s.sessionId,
      });
      if (res.ok) {
        const b = (await res.json()) as { assetType: string; label: string; description: string; slots: EvidenceSlot[] };
        setDef({ id: b.assetType, label: b.label, description: b.description, slots: b.slots });
      }
    } catch {
      /* keep fallback */
    }
  }

  const slots = def?.slots ?? [];
  const allFiles = useMemo(() => flattenSlotFiles(slotFiles), [slotFiles]);

  async function setSlot(slotId: string, list: FileList | null) {
    const next = { ...slotFiles };
    if (!list?.length) delete next[slotId];
    else next[slotId] = [...list];
    setSlotFiles(next);
    setSigVerify(null);
    setEnrich(null);
    setEnrichSkipped(false);
    setError(null);
    const files = flattenSlotFiles(next);
    const run = ++hashRun.current;
    setPkgHash('');
    if (!files.length) return;
    setHashing(true);
    try {
      const digests: string[] = [];
      for (const f of files) digests.push(`${f.name}:${await sha256File(f)}`);
      digests.sort();
      const h = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(digests.join('\n'))));
      if (run === hashRun.current) setPkgHash(h);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      if (run === hashRun.current) setHashing(false);
    }
  }

  async function verifySignature() {
    setError(null);
    setSigBusy(true);
    setSigVerify(null);
    try {
      const s = loadSession();
      if (!s) return router.replace('/login');
      const common = {
        documentPackageHash: pkgHash,
        fileName: allFiles.map((f) => f.name).join(', '),
        hasQualifiedSignature: true,
        signerId: signer.trim() || undefined,
      };
      const body =
        sigMode === 'x509_detached'
          ? { mode: sigMode, ...common, signerCertificatePem: certPem.trim(), signatureBase64: sigB64.trim() }
          : { mode: sigMode, ...common, signatureAttestation: attestation.trim() };
      const res = await portalFetch('/v1/documents/verify-signature', {
        method: 'POST',
        sessionId: s.sessionId,
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? res.statusText);
      setSigVerify(data as SigVerify);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSigBusy(false);
    }
  }

  const cleanAmount = amount.trim().replace(/,/g, '');
  const aro = useMemo(() => computeAroMintAmount(amount, '1'), [amount]);
  const detailsOk = /^\d+(\.\d{1,18})?$/.test(cleanAmount) && !!aro && holderId.trim().length > 0;
  const sigReady =
    sigMode === 'x509_detached' ? certPem.trim() && sigB64.trim() : attestation.trim().length > 0;
  const checkOk = !!enrich || enrichSkipped;

  const stepOk = [
    !!assetType && !!def,
    pkgHash.length === 64 && requiredSlotsOk(slots, slotFiles),
    !!sigVerify?.verified,
    detailsOk,
    checkOk,
  ];

  async function runCheck() {
    setError(null);
    setEnrichBusy(true);
    try {
      const s = loadSession();
      if (!s) return router.replace('/login');
      const res = await portalFetch('/v1/enrichment/check', {
        method: 'POST',
        sessionId: s.sessionId,
        body: JSON.stringify({
          assetType,
          holderId: holderId.trim() || undefined,
          assetId: assetId.trim() || undefined,
          documentPackageHash: pkgHash,
          amountFromDocument: cleanAmount,
          currency,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? res.statusText);
      setEnrich({ enrichmentId: data.enrichmentId, provider: data.provider, signals: data.signals ?? {} });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setEnrichBusy(false);
    }
  }

  async function submit() {
    const s = loadSession();
    if (!s) return router.replace('/login');
    if (!stepOk.every(Boolean)) return;
    setBusy(true);
    setError(null);
    try {
      const names = allFiles.map((f) => f.name);
      const res = await portalFetch('/v1/tokenization/start', {
        method: 'POST',
        sessionId: s.sessionId,
        idempotencyKey: idem,
        body: JSON.stringify({
          assetType,
          institutionalValuation: aro,
          amountFromDocument: cleanAmount,
          valuationCurrency: currency,
          institutionalAroPerUnit: '1',
          currency,
          holderId: holderId.trim(),
          assetId: assetId.trim() || undefined,
          holderWallet: wallet.trim() || undefined,
          hasQualifiedSignature: true,
          documentPackageHash: pkgHash.toLowerCase(),
          note: [
            `files=${names.join('+')}`,
            sigVerify ? `sigVerify=${sigVerify.verificationId}` : '',
            `doc=${cleanAmount} ${currency}`,
            `aroMint=${aro}`,
            'source=document_first_package',
          ]
            .filter(Boolean)
            .join(' | ')
            .slice(0, 512),
          metadata: {
            flow: 'document_first_typed_evidence',
            assetType,
            fieldsDeclaredFromDocument: true,
            signatureVerificationId: sigVerify?.verificationId,
            fileNames: names,
            fileCount: names.length,
            evidenceSlots: Object.fromEntries(Object.entries(slotFiles).map(([k, v]) => [k, v.map((f) => f.name)])),
            enrichmentId: enrich?.enrichmentId,
            enrichmentProvider: enrich?.provider,
            enrichmentSignals: enrich?.signals,
            signerId: signer.trim() || undefined,
            holderWallet: wallet.trim() || undefined,
            walletCompat: true,
            valuationCurrency: currency,
            amountFromDocument: cleanAmount,
            institutionalAroPerUnit: '1',
            aroMintAmount: aro,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(`${data.code ?? res.status}: ${data.message ?? res.statusText}`);
      if (data.processId) {
        try {
          sessionStorage.setItem('ast.lastProcessCode', String(data.processId));
        } catch {
          /* ignore */
        }
        router.push(`/tokenization/${encodeURIComponent(data.processId)}?certificate=1`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }

  const typeLabel = types.find((t) => t.id === assetType)?.label ?? def?.label ?? '';
  return (
    <div className="tk">
      <p className="tk__back"><Link href="/dashboard"><T>← Cabinet</T></Link></p>
      <h1 className="tk__title"><T>New tokenization</T></h1>

      <ol className="tk__steps" aria-label={tx('Progress')}>
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? 'is-on' : i < step ? 'is-done' : ''}>
            <span>{i < step ? '✓' : i + 1}</span>
            {tx(s)}
          </li>
        ))}
      </ol>

      <section className="tk__panel" key={step}>
        {step === 0 && (
          <div className="tk__types">
            {types.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tk__type${assetType === t.id ? ' is-on' : ''}`}
                onClick={() => void pickType(t.id)}
              >
                <b>{tx(t.label)}</b>
                <small>{tx(t.description)}</small>
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="tk__slots">
            {slots.map((sl) => {
              const f = slotFiles[sl.id] ?? [];
              return (
                <label key={sl.id} className={`tk__slot${f.length ? ' is-filled' : ''}`}>
                  <input type="file" multiple accept={sl.acceptHint} onChange={(e) => void setSlot(sl.id, e.target.files)} />
                  <span className="tk__slot-name">
                    {tx(sl.label)}
                    <em>{tx(sl.required ? 'Required' : 'Optional')}</em>
                  </span>
                  <span className="tk__slot-file">
                    {f.length ? `✓ ${f.map((x) => x.name).join(', ')}` : tx('Choose file')}
                  </span>
                </label>
              );
            })}
            <p className="tk__hint mono-s">
              {hashing ? tx('Fingerprinting…') : pkgHash ? `${tx('Package fingerprint')} ${pkgHash.slice(0, 16)}…` : ''}
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="tk__form">
            <div className="tk__seg" role="tablist">
              <button type="button" className={sigMode === 'institutional_attestation' ? 'is-on' : ''} onClick={() => { setSigMode('institutional_attestation'); setSigVerify(null); }}>
                {tx('Attestation')}
              </button>
              <button type="button" className={sigMode === 'x509_detached' ? 'is-on' : ''} onClick={() => { setSigMode('x509_detached'); setSigVerify(null); }}>
                {tx('Certificate')}
              </button>
            </div>
            <label>{tx('Signer')}<input value={signer} onChange={(e) => setSigner(e.target.value)} autoComplete="off" /></label>
            {sigMode === 'institutional_attestation' ? (
              <label>{tx('Attestation')}<input value={attestation} onChange={(e) => { setAttestation(e.target.value); setSigVerify(null); }} autoComplete="off" /></label>
            ) : (
              <>
                <label>{tx('Signer certificate (PEM)')}<textarea rows={4} value={certPem} onChange={(e) => { setCertPem(e.target.value); setSigVerify(null); }} spellCheck={false} /></label>
                <label>{tx('Signature (base64)')}<textarea rows={3} value={sigB64} onChange={(e) => { setSigB64(e.target.value); setSigVerify(null); }} spellCheck={false} /></label>
              </>
            )}
            <div className="tk__row">
              <button type="button" className="primary" disabled={sigBusy || !sigReady} onClick={() => void verifySignature()}>
                {tx(sigBusy ? 'Verifying…' : 'Verify signature')}
              </button>
              {sigVerify?.verified && <span className="tk__ok">{tx('✓ Verified')}</span>}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="tk__form">
            <div className="tk__grid2">
              <label>{tx('Amount on the document')}<input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" /></label>
              <label>{tx('Currency')}
                <select value={currency} onChange={(e) => setCurrency(e.target.value as ValuationCurrencyCode)}>
                  {VALUATION_CURRENCIES.map((c) => <option key={c.code} value={c.code}>{tx(c.label)}</option>)}
                </select>
              </label>
            </div>
            <label>{tx('Holder ID')}<input value={holderId} onChange={(e) => setHolderId(e.target.value)} autoComplete="off" /></label>
            <label>{tx('Asset ID')} <em>{tx('optional')}</em><input value={assetId} onChange={(e) => setAssetId(e.target.value)} autoComplete="off" /></label>
            <label>{tx('Holder wallet')} <em>{tx('optional')}</em><input value={wallet} onChange={(e) => setWallet(e.target.value)} placeholder="0x…" autoComplete="off" spellCheck={false} /></label>
          </div>
        )}

        {step === 4 && (
          <div className="tk__review">
            <dl>
              <div><dt>{tx('Asset')}</dt><dd>{tx(typeLabel)}</dd></div>
              <div><dt>{tx('Documents')}</dt><dd>{allFiles.length}</dd></div>
              <div><dt>{tx('Signature')}</dt><dd>{tx('✓ Verified')}</dd></div>
              <div><dt>{tx('Amount')}</dt><dd>{cleanAmount} {currency}</dd></div>
              <div><dt>{tx('Holder')}</dt><dd>{holderId}</dd></div>
              {assetId && <div><dt>{tx('Asset ID')}</dt><dd>{assetId}</dd></div>}
            </dl>
            <div className="tk__row">
              <span>{tx('Registry check')}</span>
              {enrich ? (
                <span className="tk__ok">{tx('✓ Done')}</span>
              ) : enrichSkipped ? (
                <span className="tk__muted">{tx('Skipped')}</span>
              ) : (
                <>
                  <button type="button" className="secondary" disabled={enrichBusy} onClick={() => void runCheck()}>
                    {tx(enrichBusy ? 'Checking…' : 'Run check')}
                  </button>
                  <button type="button" className="ghost" onClick={() => setEnrichSkipped(true)}>{tx('Skip')}</button>
                </>
              )}
            </div>
          </div>
        )}

        {error && <p className="lg__error" role="alert">{error}</p>}
      </section>

      <div className="tk__nav">
        <button type="button" className="secondary" disabled={step === 0 || busy} onClick={() => setStep(step - 1)}>{tx('Back')}</button>
        {step < 4 ? (
          <button type="button" className="primary" disabled={!stepOk[step]} onClick={() => setStep(step + 1)}>{tx('Continue')}</button>
        ) : (
          <button type="button" className="primary" disabled={busy || !stepOk.every(Boolean)} onClick={() => void submit()}>
            {tx(busy ? 'Submitting…' : 'Submit')}
          </button>
        )}
      </div>
    </div>
  );
}
