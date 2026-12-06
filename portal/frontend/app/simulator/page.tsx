import type { Metadata } from 'next';
import { SimulatorWindow } from '../../components/ui/simulator-window';
import { getLocale } from '../../lib/i18n/server';

export const metadata: Metadata = {
  title: 'Settlement Simulator',
  description:
    'The same institutional process today and with AFC / AST, side by side. Illustrative model: no quotes, service levels or performance claims.',
};

/** Spec: docs/portal/SETTLEMENT-SIMULATOR.md. The simulator itself is public/embed/settlement-simulator.html. */
const LEAD = {
  en: 'Pick a topic, enter your own data, then watch the same process run today and with AFC.',
  ka: 'აირჩიეთ თემა, შეიყვანეთ თქვენი მონაცემები და ნახეთ, როგორ მიმდინარეობს იგივე პროცესი დღეს და AFC-ით.',
};

export default async function SimulatorPage() {
  const lead = LEAD[await getLocale()];
  return (
    <section className="page">
      <div className="pad">
        <header className="sim-head">
          <p className="sim-head__eyebrow">Aros Technologic · AFC &amp; AST</p>
          <h1 className="sim-head__title">Settlement Simulator</h1>
          <p className="sim-head__lead">{lead}</p>
        </header>
        <SimulatorWindow src="/embed/settlement-simulator.html" title="settlement-simulator · illustrative model" />
      </div>
    </section>
  );
}
