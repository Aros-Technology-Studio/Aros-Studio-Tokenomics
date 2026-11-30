export const WIZARD_STEPS = [
  { id: 'asset', title: 'Asset & valuation' },
  { id: 'evidence', title: 'Evidence package' },
  { id: 'review', title: 'Review & hand-off' },
] as const;

export type WizardStepId = (typeof WIZARD_STEPS)[number]['id'];

export const CURRENCIES = ['EUR', 'USD', 'GBP', 'CHF', 'AED'] as const;

export const EVIDENCE_FILES = [
  { name: 'valuation-report-2026.pdf', size: '2.4 MB', kind: 'Valuation' },
  { name: 'title-deed-certified.pdf', size: '880 KB', kind: 'Ownership' },
  { name: 'qes-signature.p7s', size: '6 KB', kind: 'QES' },
] as const;
