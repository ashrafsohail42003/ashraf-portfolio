import { IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';

export const plexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-plex-sans',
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

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
});
