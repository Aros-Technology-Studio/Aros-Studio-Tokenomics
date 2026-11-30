import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PREVIEW_PROCESSES, findPreviewProcess } from '@/core/fixtures';
import { ProcessStatusView } from '@/features/tokenization';

type ProcessPageProps = { params: Promise<{ processId: string }> };

export const generateStaticParams = () => PREVIEW_PROCESSES.map(({ processId }) => ({ processId }));

export const generateMetadata = async ({ params }: ProcessPageProps): Promise<Metadata> => {
  const { processId } = await params;
  return { title: `Process ${processId}`, description: 'Edge view of the process pipeline to Core and PoT.' };
};

const ProcessPage = async ({ params }: ProcessPageProps) => {
  const { processId } = await params;
  const process = findPreviewProcess(processId);
  if (!process) notFound();
  return <ProcessStatusView process={process} />;
};

export default ProcessPage;
