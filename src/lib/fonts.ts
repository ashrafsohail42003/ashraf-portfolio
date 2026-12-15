import localFont from 'next/font/local';

/**
 * IBM Plex Sans and Mono (Latin subset) are bundled from src/fonts rather
 * than fetched from Google Fonts at build time, so a build never fails on a
 * network call. Files come from @fontsource (SIL Open Font License 1.1).
 */
export const plexSans = localFont({
  src: [
    { path: '../fonts/ibm-plex-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/ibm-plex-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-plex-sans',
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
});

/**
 * IBM Plex Sans Arabic is self-hosted in public/fonts and declared in
 * globals.css, so its files are requested only where Arabic text appears
 * and /ar can preload them explicitly.
 */
export const arabicFontFiles = [
  '/fonts/ibm-plex-sans-arabic-400.woff2',
  '/fonts/ibm-plex-sans-arabic-600.woff2',
];

export const plexMono = localFont({
  src: [
    { path: '../fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-plex-mono',
  fallback: ['ui-monospace', 'Consolas', 'monospace'],
});
