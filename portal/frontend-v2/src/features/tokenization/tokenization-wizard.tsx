'use client';

import { useState } from 'react';
import { Stagger } from '@/core/motion';
import { Badge, Button, ButtonLink, Card, Field, PreviewMarker, SectionHeading, SelectInput, TextInput } from '@/core/ui';
import { Stepper } from './components/stepper';
import { CURRENCIES, EVIDENCE_FILES, WIZARD_STEPS, type WizardStepId } from './consts/wizard';

const PREVIEW_HASH = 'sha256:41ad0f93e2b7c58a16d4e09b3f7a2c81d5e6f0a9b8c7d6e5f4a3b2c1d0e9f8a7';

export const TokenizationWizard = () => {
  const [step, setStep] = useState<WizardStepId>('asset');
  const index = WIZARD_STEPS.findIndex((item) => item.id === step);
  const goTo = (offset: number) => setStep(WIZARD_STEPS[index + offset].id);

  return (
    <Stagger className="flex flex-col gap-8">
      <SectionHeading eyebrow="Tokenization" title="New primary package" actions={<PreviewMarker />}>
        Prepare the valuation and evidence. The portal hashes the package and hands it to Core — it never mints.
      </SectionHeading>
      <Stepper current={step} />
      <Card data-stagger padding="lg" className="flex flex-col gap-6">
        {step === 'asset' && (
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Asset name">
              <TextInput defaultValue="Trade receivables pool Q4" />
            </Field>
            <Field label="Process type">
              <SelectInput defaultValue="primary_tokenization">
                <option value="primary_tokenization">Primary tokenization</option>
              </SelectInput>
            </Field>
            <Field label="Valuation" hint="Already confirmed by the institution's valuer.">
              <TextInput inputMode="decimal" defaultValue="4250000" className="font-mono tabular-nums" />
            </Field>
            <Field label="Currency">
              <SelectInput defaultValue="USD">
                {CURRENCIES.map((currency) => (
                  <option key={currency}>{currency}</option>
                ))}
              </SelectInput>
            </Field>
          </div>
        )}
        {step === 'evidence' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border px-6 py-10 text-center">
              <span className="text-sm font-medium">Drop evidence files here</span>
              <span className="text-xs text-subtle-foreground">Hashed in the browser · originals stay with the institution</span>
            </div>
            <ul className="flex flex-col gap-2">
              {EVIDENCE_FILES.map((file) => (
                <li key={file.name} className="flex items-center justify-between gap-4 rounded-2xl bg-background/50 px-4 py-3 shadow-ring">
                  <span className="truncate font-mono text-sm">{file.name}</span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="font-mono text-xs text-subtle-foreground tabular-nums">{file.size}</span>
                    <Badge tone="ok">{file.kind}</Badge>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {step === 'review' && (
          <dl className="grid gap-4 text-sm md:grid-cols-2">
            {[
              ['Asset', 'Trade receivables pool Q4'],
              ['Valuation', '$4,250,000 USD'],
              ['Files', `${EVIDENCE_FILES.length} hashed`],
              ['Destination', 'Core Orchestrator (SoT)'],
            ].map(([term, value]) => (
              <div key={term} className="flex flex-col gap-1 rounded-2xl bg-background/50 p-4 shadow-ring">
                <dt className="text-xs text-subtle-foreground">{term}</dt>
                <dd className="font-medium tabular-nums">{value}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-1 rounded-2xl bg-background/50 p-4 shadow-ring md:col-span-2">
              <dt className="text-xs text-subtle-foreground">Document package hash</dt>
              <dd className="font-mono text-xs break-all text-brand">{PREVIEW_HASH}</dd>
            </div>
          </dl>
        )}
        <div className="flex flex-wrap justify-between gap-3 border-t border-border/60 pt-6">
          <Button intent="ghost" onClick={() => goTo(-1)} disabled={index === 0}>
            ← Back
          </Button>
          {step === 'review' ? (
            <ButtonLink href="/tokenization/prc_2b8d44e0">Hand off to Core (preview)</ButtonLink>
          ) : (
            <Button onClick={() => goTo(1)}>Continue →</Button>
          )}
        </div>
      </Card>
    </Stagger>
  );
};
