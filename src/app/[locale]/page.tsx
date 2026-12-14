import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { Hero } from '@/components/sections/Hero';
import { StatsStrip } from '@/components/sections/StatsStrip';
import { About } from '@/components/sections/About';
import { FeaturedCase } from '@/components/sections/FeaturedCase';
import { Journey } from '@/components/sections/Journey';
import { Expertise } from '@/components/sections/Expertise';
import { Projects } from '@/components/sections/Projects';
import { Teaching } from '@/components/sections/Teaching';
import { Research } from '@/components/sections/Research';
import { Experience } from '@/components/sections/Experience';
import { SkillsStack } from '@/components/sections/SkillsStack';
import { Certificates } from '@/components/sections/Certificates';
import { NotesPreview } from '@/components/sections/NotesPreview';
import { Contact } from '@/components/sections/Contact';
import { PersonJsonLd } from '@/components/seo/PersonJsonLd';
import type { Locale } from '@/lib/types';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('meta');

  return (
    <>
      <PersonJsonLd locale={locale as Locale} description={t('description')} />
      <Hero />
      <StatsStrip />
      <About />
      <FeaturedCase />
      <Journey />
      <Expertise />
      <Projects />
      <Teaching />
      <Research />
      <Experience />
      <SkillsStack />
      <Certificates />
      <NotesPreview />
      <Contact />
    </>
  );
}
