'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadSession, portalFetch } from '../../../lib/auth';
import { T } from '../../../components/ui/t';
import { useI18n } from '../../../lib/i18n/context';

type LoginRow = { at: string; mode: string; ok: boolean; result: string; ip: string; userAgent: string };

/** Sign-in register (spec: docs/portal/PORTAL-LOGIN-AND-THEME.md). */
export default function SettingPage() {
  const router = useRouter();
  const { tx, locale } = useI18n();
  const [rows, setRows] = useState<LoginRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const s = loadSession();
    if (!s) {
      router.replace('/login');
      return;
    }
    void portalFetch('/v1/auth/logins', { sessionId: s.sessionId })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? res.statusText);
        setRows(data.logins ?? []);
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, [router]);

  return (
    <div className="card">
      <h1><T>Sign-in history</T></h1>
      {error && <p className="err">{error}</p>}
      {rows.length === 0 && !error ? (
        <p className="muted"><T>No sign-ins recorded yet.</T></p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th><T>When</T></th>
                <th><T>Result</T></th>
                <th><T>Method</T></th>
                <th>IP</th>
                <th><T>Device</T></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={`${r.at}-${i}`}>
                  <td className="muted">{new Date(r.at).toLocaleString(locale === 'ka' ? 'ka-GE' : undefined)}</td>
                  <td>{r.ok ? tx('Signed in') : tx('Failed')}</td>
                  <td className="muted">{r.mode}</td>
                  <td className="muted"><code>{r.ip}</code></td>
                  <td className="muted">{r.userAgent.slice(0, 60)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
