import type { Metadata } from 'next';
import { localizedMetadata } from '../../components/ui/localized-metadata';
import { SimulatorWindow } from '../../components/ui/simulator-window';
import { getLocale } from '../../lib/i18n/server';
import { T } from '../../components/ui/t';
import { KA_TEXT } from '../../lib/i18n/ka-text';

const META: Metadata = {
  title: 'Settlement Simulator',
  description:
    'The same institutional process today and with AFC / AST, side by side. Illustrative model: no quotes, service levels or performance claims.',
};

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(META);
}

/** Spec: docs/portal/SETTLEMENT-SIMULATOR.md. The simulator itself is public/embed/settlement-simulator.html. */
const LEAD = {
  en: 'Pick a topic, enter your own data, then watch the same process run today and with AFC.',
  ka: 'აირჩიეთ თემა, შეიყვანეთ თქვენი მონაცემები და ნახეთ, როგორ მიმდინარეობს იგივე პროცესი დღეს და AFC-ით.',
};

export default async function SimulatorPage() {
  const locale = await getLocale();
  const lead = LEAD[locale];
  const frameTitle = 'settlement-simulator · illustrative model';
  return (
    <section className="page">
      <div className="pad">
        <header className="sim-head">
          <p className="sim-head__eyebrow"><T>Aros Technologic · AFC & AST</T></p>
          <h1 className="sim-head__title"><T>Settlement Simulator</T></h1>
          <p className="sim-head__lead">{lead}</p>
        </header>
        <SimulatorWindow src="/embed/settlement-simulator.html" title={locale === 'ka' ? KA_TEXT[frameTitle] : frameTitle} />
      </div>
    </section>
  );
}
