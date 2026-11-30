export const POT_STEPS = [
  { index: '01', title: 'Admission', body: 'The institution submits a valuation and a hashed evidence package at the edge.' },
  { index: '02', title: 'Hand-off', body: 'The BFF forwards the process to the Core Orchestrator — the only source of truth.' },
  { index: '03', title: 'Verification', body: 'Core checks the package against Canon rules before anything moves.' },
  { index: '04', title: 'Proof of Transaction', body: 'A positive PoT verdict is recorded on NodeChain. No verdict, no value.' },
  { index: '05', title: 'Settle', body: 'Only then does Core record the token. No pre-mine, no free issuance.' },
] as const;

export const PRINCIPLES = [
  { title: 'Edge is not SoT', body: 'The portal admits and displays. Core decides and records.' },
  { title: 'Every move remembered', body: 'NodeChain keeps the full lifecycle of each token.' },
  { title: 'Any jurisdiction', body: 'Valuation currency and evidence travel with the asset.' },
] as const;
