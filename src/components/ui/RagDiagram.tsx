import { useTranslations } from 'next-intl';
import { PipelineDiagram } from './PipelineDiagram';

export function RagDiagram({ className }: { className?: string }) {
  const t = useTranslations('featured');
  return (
    <PipelineDiagram
      className={className}
      label={t('diagramLabel')}
      steps={[t('step1'), t('step2'), t('step3'), t('step4'), t('step5')]}
    />
  );
}
