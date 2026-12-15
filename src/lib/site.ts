import type { Locale } from './types';

/**
 * Absolute origin for canonicals, hreflang, the sitemap and OG images.
 * NEXT_PUBLIC_SITE_URL wins when set. On Vercel it falls back to the
 * project's production domain, which Vercel exposes at build time, so a
 * deploy never ships localhost URLs. A value without a protocol (a common
 * slip when pasting a domain) gets https:// instead of breaking the build.
 */
function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim() ||
    'http://localhost:3000';
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, '');
}

export const siteUrl = resolveSiteUrl();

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
