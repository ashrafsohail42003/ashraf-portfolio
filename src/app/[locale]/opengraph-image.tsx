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
        <svg width="96" height="96" viewBox="0 0 80 80">
          <path
            d="M14 22h52L40 68 14 22Z"
            fill="none"
            stroke="#F0642A"
            strokeWidth="5"
            strokeLinejoin="round"
          />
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
