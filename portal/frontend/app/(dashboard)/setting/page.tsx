import type { Metadata } from 'next';
import { localizedMetadata } from '../../../components/ui/localized-metadata';
import { StubPage } from '../../../components/ui/stub-page';

const META: Metadata = { title: 'Setting' };

export function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(META);
}

export default function SettingPage() {
  return (
    <StubPage
      eyebrow="Cabinet"
      title="Setting"
      lead="Placeholder — real copy to come."
    />
  );
}
