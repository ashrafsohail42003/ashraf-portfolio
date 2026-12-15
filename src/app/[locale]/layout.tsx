import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { preload } from 'react-dom';
import { Analytics } from '@vercel/analytics/next';
import { routing } from '@/i18n/routing';
import { arabicFontFiles, plexMono, plexSans } from '@/lib/fonts';
import { canonical, languageAlternates, ogLocale, siteUrl } from '@/lib/site';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { IntroScreen } from '@/components/layout/IntroScreen';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { hasPublishedNotes } from '@/lib/notes';
import { profile } from '@/content/profile';
import type { Locale } from '@/lib/types';
import '../globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const typed = locale as Locale;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: `%s · ${t('ogSiteName')}` },
    description: t('description'),
    authors: [{ name: profile.name.en }],
    alternates: {
      canonical: canonical(typed),
      languages: languageAlternates(),
    },
    openGraph: {
      type: 'website',
      siteName: t('ogSiteName'),
      title: t('title'),
      description: t('description'),
      url: canonical(typed),
      locale: ogLocale[typed],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
    },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const t = await getTranslations('common');
  const isArabic = locale === 'ar';

  // Only /ar requests the Arabic faces, and preloading them keeps the
  // first paint free of a font swap.
  if (isArabic) {
    for (const href of arabicFontFiles) {
      preload(href, {
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
      });
    }
  }
  const showNotes = hasPublishedNotes();

  return (
    <html
      lang={locale}
      dir={isArabic ? 'rtl' : 'ltr'}
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider>
          <ThemeProvider>
            <div className="site-backdrop" aria-hidden="true" />
            <IntroScreen />
            <SmoothScroll />
            <a href="#main" className="skip-link no-print">
              {t('skipToContent')}
            </a>
            <Navbar
              showNotes={showNotes}
              localeName={profile.name[locale as Locale]}
            />
            <main id="main" className="relative">
              {children}
            </main>
            <Footer showNotes={showNotes} />
            <BackToTop />
          </ThemeProvider>
        </NextIntlClientProvider>
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
