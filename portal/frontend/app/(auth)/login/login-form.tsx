'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiBase, loadSession, saveSession } from '../../../lib/auth';
import { useI18n } from '../../../lib/i18n/context';

export function LoginForm() {
  const router = useRouter();
  const { t } = useI18n();
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (loadSession()) router.replace('/dashboard');
  }, [router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      // API contract unchanged: institutionId + token. UI labels: Login + Password.
      const res = await fetch(`${apiBase()}/v1/auth/login`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ institutionId: login.trim(), token: password }),
      });
      let data: { message?: string; sessionId?: string; institutionId?: string; displayName?: string; expiresAt?: string } = {};
      try {
        data = await res.json();
      } catch {
        /* non-JSON response */
      }
      if (!res.ok) {
        throw new Error(res.status === 401 || res.status === 403 ? t('login.invalid') : t('login.unavailable'));
      }
      saveSession({
        sessionId: data.sessionId as string,
        institutionId: data.institutionId as string,
        displayName: data.displayName as string,
        expiresAt: data.expiresAt as string,
      });
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof TypeError ? t('login.unavailable') : err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="lg">
      <section className="lg__about">
        <p className="lg__eyebrow lg__eyebrow--tn">TECHNOlogic · AST</p>
        <h2 className="lg__brand">Aros Studio Tokenomics</h2>
        <p className="lg__text">{t('login.about')}</p>
        <p className="lg__text lg__text--dim">{t('login.about2')}</p>
      </section>
      <form className="lg__panel" onSubmit={onSubmit} noValidate={false}>
        <p className="lg__eyebrow">{t('login.institution')}</p>
        <h1 className="lg__title">{t('login.title')}</h1>
        <p className="lg__lead">{t('login.lead')}</p>

        <div className="lg__field">
          <label htmlFor="login">{t('login.login')}</label>
          <input
            id="login"
            name="login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
          />
        </div>

        <div className="lg__field">
          <label htmlFor="password">{t('login.password')}</label>
          <div className="lg__pw">
            <input
              id="password"
              name="password"
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className="lg__toggle"
              onClick={() => setShow((v) => !v)}
              aria-pressed={show}
            >
              {show ? t('login.hide') : t('login.show')}
            </button>
          </div>
        </div>

        <button className="primary lg__submit" type="submit" disabled={busy}>
          {busy ? t('login.busy') : t('login.submit')}
        </button>
        {error && (
          <p className="lg__error" role="alert">
            {error}
          </p>
        )}
        <p className="lg__foot">{t('login.foot')}</p>
      </form>
    </div>
  );
}
