import type { Metadata } from 'next';
import { localizedMetadata } from '../../components/ui/localized-metadata';
import { DocumentRequest } from '../../components/ui/document-request';

const META: Metadata = {
  title: 'White paper',
  description:
    'AST and AFC white paper: first principles, formal model, formulas and boundaries.',
};

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(META);
}

/** Not published: sent on request to a verified institutional address (owner direction 2026-11-22). The pack stays in content-packs/. */
export default function WhitepaperPage() {
  return <DocumentRequest title="White paper" />;
}
