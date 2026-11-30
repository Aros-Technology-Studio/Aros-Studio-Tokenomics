/** Home page copy. Wording follows docs/AST-CORE-CANON.md (§I, §III, §4.1, §4.2, §X). */

export const TAGLINE_LINES = ['Any institutional asset', 'in any jurisdiction'] as const;

export const MARQUEE_TOP = ['Proof of Transaction', 'NodeChain', 'Any asset', 'Any jurisdiction'] as const;
export const MARQUEE_BOTTOM = ['No pre-mine', 'Post-factum', 'Recorded, not appraised', 'One gate'] as const;

export const CHAIN_STEPS = [
  {
    index: '01',
    title: 'Process',
    body: 'An institution brings an asset whose valuation is already confirmed. AST records it; AST never appraises it.',
    accent: '#8fb6ff',
  },
  {
    index: '02',
    title: 'Proof · PoT',
    body: 'Proof of Transaction is the only gate. Without a positive verdict, value does not arise.',
    accent: '#a9a6ff',
  },
  {
    index: '03',
    title: 'Mint',
    body: 'Emission happens only inside a confirmed process. No pre-mine, no free issuance.',
    accent: '#c69bff',
  },
  {
    index: '04',
    title: 'Commission',
    body: 'Work is paid only after it is done — post-factum, never in advance.',
    accent: '#a6d8ff',
  },
  {
    index: '05',
    title: 'Reserve',
    body: 'What is earned is retained. Every move is written to NodeChain, the sole source of truth.',
    accent: '#8affc8',
  },
] as const;

export const PRINCIPLES = [
  { front: 'One gate', back: 'PoT is the only gate for the origin and change of value.' },
  { front: 'One truth', back: 'A NodeChain record is the only thing that makes an event valid.' },
  { front: 'Recorded, not appraised', back: 'AST records an existing institutional valuation. It does not create value.' },
  { front: 'Paid after the fact', back: 'Payment for executed work is made only post-factum.' },
  { front: 'Deterministic', back: 'Same inputs, same result — every time, on every node.' },
  { front: 'A living token', back: 'The token keeps changing together with the real asset behind it.' },
] as const;
