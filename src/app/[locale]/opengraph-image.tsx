import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { profile } from '@/content/profile';
import type { Locale } from '@/lib/types';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Ashraf Kahlout — ML Engineer';

/**
 * IBM Plex Sans Arabic covers Latin and Arabic, and is one of the few
 * families satori can shape Arabic with, so both locales share it.
 */
const fontData = fs.readFileSync(
  path.join(process.cwd(), 'src/assets/fonts/IBMPlexSansArabic-SemiBold.ttf'),
);

/**
 * Satori shapes each Arabic word right-to-left but still lays the words out
 * left-to-right, so Arabic lines are reversed here to read correctly in the
 * rendered image. It affects this image only, never the page.
 */
const forImage = (text: string, isArabic: boolean) =>
  isArabic ? text.split(' ').reverse().join(' ') : text;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const typed = locale as Locale;
  const isArabic = typed === 'ar';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: isArabic ? 'flex-end' : 'flex-start',
          padding: '80px',
          backgroundColor: '#08152A',
          color: '#FFF6EE',
          fontSize: 48,
          fontFamily: 'IBM Plex Sans Arabic',
        }}
      >
        <svg width="104" height="104" viewBox="0 0 40 40">
          <path
            d="M16 9h15v15H16z"
            fill="none"
            stroke="#F0642A"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />
          <path
            d="M9 16 16 9M24 16 31 9M24 31l7-7M9 31l7-7"
            fill="none"
            stroke="#F0642A"
            strokeOpacity="0.6"
            strokeWidth="1.6"
          />
          <path d="M9 16h15v15H9z" fill="none" stroke="#F0642A" strokeWidth="2" />
          <circle cx="16" cy="9" r="2.1" fill="#F0642A" fillOpacity="0.55" />
          <circle cx="31" cy="9" r="2.1" fill="#F0642A" fillOpacity="0.55" />
          <circle cx="31" cy="24" r="2.1" fill="#F0642A" fillOpacity="0.55" />
          <circle cx="16" cy="24" r="2.1" fill="#F0642A" fillOpacity="0.55" />
          <circle cx="9" cy="16" r="2.9" fill="#F0642A" />
          <circle cx="24" cy="16" r="2.9" fill="#F0642A" />
          <circle cx="24" cy="31" r="2.9" fill="#F0642A" />
          <circle cx="9" cy="31" r="2.9" fill="#F0642A" />
        </svg>
        <div
          style={{
            marginTop: 36,
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: isArabic ? 0 : -1,
          }}
        >
          {forImage(profile.name[typed], isArabic)}
        </div>
        <div style={{ marginTop: 12, fontSize: 36, color: '#A9B4C6' }}>
          {forImage(t('ogSiteName'), isArabic)}
        </div>
        <div style={{ marginTop: 28, fontSize: 32, color: '#F0642A' }}>
          {forImage(profile.tagline[typed], isArabic)}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'IBM Plex Sans Arabic',
          data: fontData,
          weight: 600,
          style: 'normal',
        },
      ],
    },
  );
}
