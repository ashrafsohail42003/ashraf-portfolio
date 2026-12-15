import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

export default async function LocaleNotFound() {
  const t = await getTranslations('notFound');

  return (
    <div className="content-width section-pad flex flex-col items-start gap-4">
      <h1 className="section-title">{t('title')}</h1>
      <p className="text-[var(--text-muted)]">{t('body')}</p>
      <Button asChild>
        <Link href="/">{t('cta')}</Link>
      </Button>
    </div>
  );
}
