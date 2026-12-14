import { profile } from '@/content/profile';
import { canonical } from '@/lib/site';
import type { Locale } from '@/lib/types';

export function PersonJsonLd({
  locale,
  description,
}: {
  locale: Locale;
  description: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name.en,
    alternateName: profile.name.ar,
    jobTitle: 'ML Engineer',
    description,
    url: canonical(locale),
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Islamic University of Gaza',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Gaza',
      addressCountry: 'PS',
    },
    email: `mailto:${profile.email}`,
    sameAs: [
      profile.social.linkedin,
      profile.social.github,
      profile.social.mostaql,
      profile.social.upwork,
      profile.social.instagram,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
