import { getLocale, getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { profile } from '@/content/profile';
import type { Locale } from '@/lib/types';
import { Typewriter } from './Typewriter';
import { HeroEmblem } from './HeroEmblem';

export async function Hero() {
  const t = await getTranslations('hero');
  const locale = (await getLocale()) as Locale;
  const [first, second] = profile.nameParts[locale];

  return (
    <section
      aria-labelledby="hero-heading"
      className="content-width grid items-center gap-12 pb-12 pt-10 md:pb-20 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16"
    >
      <div className="flex flex-col items-start gap-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
          <span
            aria-hidden="true"
            className="pulse-dot size-2 rounded-full bg-[var(--accent)]"
          />
          {profile.status[locale]}
        </p>

        <p className="eyebrow-text">{profile.eyebrow[locale]}</p>

        <h1 id="hero-heading" className="hero-name text-balance">
          <span className="text-[var(--text)]">{first} </span>
          <span className="text-[var(--accent)]">{second}</span>
        </h1>

        <p className="flex min-h-14 flex-wrap items-baseline gap-x-2 gap-y-1 text-lg font-medium sm:min-h-8 sm:text-xl">
          <span className="text-[var(--text-muted)]">{t('buildPrefix')}</span>
          <span aria-hidden="true" className="text-[var(--text-muted)]">
            {t('arrow')}
          </span>
          <Typewriter
            phrases={[...profile.rotating[locale]]}
            label={t('rotatingLabel')}
          />
        </p>

        <p className="max-w-xl text-pretty text-[var(--text-muted)]">
          {profile.intro[locale]}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild>
            <Link href="/#projects">
              {t('viewWork')}
              <ArrowRight
                className="size-4 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/resume">{t('viewCv')}</Link>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md pb-24 lg:max-w-none">
        <HeroEmblem />
        <div className="card-base absolute bottom-0 start-0 z-10 w-[15rem] p-4 font-mono text-xs leading-relaxed shadow-lg">
          <p className="text-[var(--text-muted)]">{t('builtOn')}</p>
          <ul className="mt-1.5 flex flex-col gap-1">
            {profile.foundations[locale].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[var(--accent)]">
                  &rsaquo;
                </span>
                <span className="text-[var(--text)]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
