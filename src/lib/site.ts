import type { Locale } from './types';

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ??
  'http://localhost:3000';

export const locales: Locale[] = ['en', 'ar'];

export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_PS',
};

/** `alternates.languages` for both locales plus x-default. */
export function languageAlternates(path = ''): Record<string, string> {
  const suffix = path.replace(/^\/?/, '');
  const build = (locale: Locale) =>
    `${siteUrl}/${locale}${suffix ? `/${suffix}` : ''}`;
  return {
    en: build('en'),
    ar: build('ar'),
    'x-default': build('en'),
  };
}

export function canonical(locale: Locale, path = ''): string {
  const suffix = path.replace(/^\/?/, '');
  return `${siteUrl}/${locale}${suffix ? `/${suffix}` : ''}`;
}
