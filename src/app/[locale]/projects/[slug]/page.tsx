import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ExternalLink, Github, Users } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProjectCover } from '@/components/ui/ProjectCover';
import { UnlearningDiagram } from '@/components/ui/UnlearningDiagram';
import { featuredProjects, getProject } from '@/content/projects';
import { canonical, languageAlternates, siteUrl } from '@/lib/site';
import type { Locale, Localized } from '@/lib/types';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    featuredProjects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const typed = locale as Locale;
  return {
    title: project.title[typed],
    description: project.summary[typed],
    alternates: {
      canonical: canonical(typed, `projects/${slug}`),
      languages: languageAlternates(`projects/${slug}`),
    },
    openGraph: {
      type: 'article',
      title: project.title[typed],
      description: project.summary[typed],
      url: canonical(typed, `projects/${slug}`),
    },
  };
}

function Section({
  title,
  items,
  locale,
}: {
  title: string;
  items?: Localized[];
  locale: Locale;
}) {
  if (!items?.length) return null;
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="flex flex-col gap-2 text-[var(--text-muted)]">
        {items.map((item) => (
          <li key={item.en} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]"
            />
            <span>{item[locale]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProject(slug);
  if (!project || !project.links.caseStudy) notFound();

  const t = await getTranslations('caseStudy');
  const tp = await getTranslations('projects');
  const typed = locale as Locale;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title.en,
    alternateName: project.title.ar,
    description: project.summary[typed],
    url: canonical(typed, `projects/${slug}`),
    inLanguage: typed,
    author: { '@type': 'Person', name: 'Ashraf Kahlout' },
    isPartOf: { '@type': 'WebSite', url: siteUrl },
  };

  return (
    <article className="content-width section-pad">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Button asChild variant="ghost" size="sm" className="-ms-3">
        <Link href="/#projects">
          <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" />
          {t('back')}
        </Link>
      </Button>

      <header className="mt-6 flex flex-col gap-4">
        <Eyebrow>{t('eyebrow')}</Eyebrow>
        <h1 className="section-title text-balance">{project.title[typed]}</h1>
        <p className="text-lg text-[var(--accent)]">
          {project.tagline[typed]}
        </p>

        {project.team ? (
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
            <Users className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            {tp('teamBadge', { name: project.team.with[typed] })}
          </p>
        ) : null}
      </header>

      {project.diagram === 'unlearning' ? (
        <div className="card-base mt-10 p-6 md:p-8">
          <UnlearningDiagram />
        </div>
      ) : (
        <div className="mt-10">
          <ProjectCover
            title={project.title[typed]}
            category={project.category}
            art={project.art}
            rounded={false}
            alt={tp('coverAlt', { title: project.title[typed] })}
          />
        </div>
      )}

      <div className="mt-10 flex flex-col gap-10">
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">{t('overview')}</h2>
          <p className="max-w-3xl text-pretty text-[var(--text-muted)]">
            {project.summary[typed]}
          </p>
          <p className="font-mono text-sm text-[var(--text-muted)]">
            {t('role')}: {project.role[typed]}
          </p>
        </section>

        <Section
          title={t('features')}
          items={project.features}
          locale={typed}
        />
        <Section
          title={t('engineering')}
          items={project.engineeringFocus}
          locale={typed}
        />
        <Section title={t('results')} items={project.results} locale={typed} />

        {project.stack?.length ? (
          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-semibold">{t('stack')}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.links.live || project.links.github || project.links.writeups ? (
          <div className="flex flex-wrap gap-3">
            {project.links.live ? (
              <Button asChild>
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {tp('liveDemo')}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
            ) : null}
            {project.links.github ? (
              <Button asChild variant="secondary">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Github className="size-4" aria-hidden="true" />
                  {tp('github')}
                </a>
              </Button>
            ) : null}
            {project.links.writeups ? (
              <Button asChild variant="secondary">
                <a
                  href={project.links.writeups}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {tp('writeups')}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
