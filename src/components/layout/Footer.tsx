import { getTranslations, getLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { LogoMark } from '@/components/ui/LogoMark';
import { LocaleSwitch } from './LocaleSwitch';
import { profile } from '@/content/profile';
import { contactChannels } from '@/content/contact';
import type { Locale } from '@/lib/types';

export async function Footer({ showNotes }: { showNotes: boolean }) {
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');
  const locale = (await getLocale()) as Locale;

  const navLinks = [
    { key: 'about', href: '/#about' },
    { key: 'projects', href: '/#projects' },
    { key: 'teaching', href: '/#teaching' },
    { key: 'certificates', href: '/#certificates' },
    { key: 'contact', href: '/#contact' },
  ] as const;

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_60%,transparent)]">
      <div className="content-width grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-9" />
            <span className="font-semibold">{t('role')}</span>
          </div>
          <p className="max-w-xs text-sm text-[var(--text-muted)]">
            {profile.tagline[locale]}
          </p>
        </div>

        <nav aria-label={t('navigate')} className="flex flex-col gap-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {t('navigate')}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={link.href}
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {tn(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('connect')} className="flex flex-col gap-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {t('connect')}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            {contactChannels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href}
                  target={channel.id === 'email' ? undefined : '_blank'}
                  rel={channel.id === 'email' ? undefined : 'noreferrer noopener'}
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {channel.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('resources')} className="flex flex-col gap-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            {t('resources')}
          </h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link
                href="/resume"
                className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                {t('cv')}
              </Link>
            </li>
            {showNotes ? (
              <li>
                <Link
                  href="/notes"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  {t('notes')}
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="content-width flex flex-col items-center justify-between gap-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>{t('copyright')}</p>
          <p>{t('builtWith')}</p>
          <LocaleSwitch />
        </div>
      </div>
    </footer>
  );
}
