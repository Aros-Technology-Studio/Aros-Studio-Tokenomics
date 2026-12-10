import type { Metadata } from 'next';
import { localizedMetadata } from '../../../components/ui/localized-metadata';
import { StubPage } from '../../../components/ui/stub-page';

const META: Metadata = { title: 'Wallet' };

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(META);
}

export default function WalletPage() {
  return (
    <StubPage
      eyebrow="Cabinet"
      title="Wallet"
      lead="Placeholder — real copy to come."
    />
  );
}
