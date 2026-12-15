import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { LogoMark } from '@/components/ui/LogoMark';
import { PrintButton } from '@/components/sections/PrintButton';
import { profile } from '@/content/profile';
import { contactChannels } from '@/content/contact';
import { experience } from '@/content/experience';
import { education } from '@/content/education';
import { featuredProjects } from '@/content/projects';
import { sortedCertificates } from '@/content/certificates';
import { skillGroups } from '@/content/skills';
import { canonical, languageAlternates } from '@/lib/site';
import type { Locale } from '@/lib/types';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'resume' });
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const typed = locale as Locale;

  return {
    title: t('title'),
    description: meta('description'),
    alternates: {
      canonical: canonical(typed, 'resume'),
      languages: languageAlternates('resume'),
    },
  };
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('resume');
  const tc = await getTranslations('caseStudy');
  const typed = locale as Locale;

  return (
    <div className="content-width section-pad max-w-4xl">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <Button asChild variant="ghost" size="sm" className="-ms-3">
          <Link href="/">
            <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            {t('backHome')}
          </Link>
        </Button>
        <PrintButton label={t('save')} />
      </div>

      <header className="mt-8 flex flex-col gap-3 border-b border-[var(--border)] pb-6">
        <div className="flex items-center gap-3">
          <LogoMark className="size-10 no-print" />
          <div>
            <h1 className="text-2xl font-semibold">{profile.name[typed]}</h1>
            <p className="text-[var(--accent)]">{profile.role[typed]}</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--text-muted)]">
          <li>{profile.location[typed]}</li>
          {contactChannels.map((channel) => (
            <li key={channel.id}>
              <a href={channel.href} dir="ltr">
                {channel.value}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-8 print-break-inside-avoid">
        <h2 className="text-lg font-semibold">{t('summary')}</h2>
        <p className="mt-2 text-pretty text-[var(--text-muted)]">
          {profile.intro[typed]}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t('experience')}</h2>
        <ul className="mt-3 flex flex-col gap-5">
          {experience.map((entry) => (
            <li key={entry.id} className="print-break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">
                  {entry.role[typed]}
                  <span className="text-[var(--text-muted)]">
                    {' · '}
                    {entry.organization}
                  </span>
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {entry.dates ? `${entry.dates[typed]} · ` : ''}
                  {entry.location[typed]}
                </p>
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {entry.body[typed]}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t('education')}</h2>
        <ul className="mt-3 flex flex-col gap-4">
          {education.map((entry) => (
            <li key={entry.id} className="print-break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">
                  {entry.degree[typed]}
                  <span className="text-[var(--text-muted)]">
                    {' · '}
                    {entry.school[typed]}
                  </span>
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {entry.dates[typed]}
                </p>
              </div>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {entry.detail[typed]}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t('projects')}</h2>
        <ul className="mt-3 flex flex-col gap-4">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="print-break-inside-avoid">
              <h3 className="font-medium">{project.title[typed]}</h3>
              <p className="text-sm text-[var(--accent)]">
                {project.tagline[typed]}
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {project.summary[typed]}
              </p>
              {project.stack?.length ? (
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  {tc('stack')}: {project.stack.join(', ')}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t('certificates')}</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {sortedCertificates.map((certificate) => (
            <li
              key={certificate.id}
              className="flex flex-wrap items-baseline justify-between gap-2 text-sm print-break-inside-avoid"
            >
              <span>
                {certificate.title[typed]}
                <span className="text-[var(--text-muted)]">
                  {' · '}
                  {certificate.issuer[typed]}
                </span>
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {[certificate.date, certificate.hours ? `${certificate.hours}h` : null]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 print-break-inside-avoid">
        <h2 className="text-lg font-semibold">{t('skills')}</h2>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {skillGroups.map((group) => (
            <li key={group.id}>
              <span className="font-medium">{group.label[typed]}: </span>
              <span className="text-[var(--text-muted)]">
                {group.items.join(', ')}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
