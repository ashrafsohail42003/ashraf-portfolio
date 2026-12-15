import { getLocale, getTranslations } from 'next-intl/server';
import {
  Briefcase,
  ExternalLink,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal, RevealItem } from '@/components/ui/Reveal';
import { contactChannels } from '@/content/contact';
import { profile } from '@/content/profile';
import type { ContactChannel, Locale } from '@/lib/types';
import { CopyEmail } from './CopyEmail';
import dynamic from 'next/dynamic';
import { LocalTime } from './LocalTime';

/** Loaded only when a Resend key is configured, keeping zod and
 *  react-hook-form out of the first-load bundle. */
const ContactForm = dynamic(() =>
  import('./ContactForm').then((mod) => mod.ContactForm),
);

const icons: Record<ContactChannel['icon'], LucideIcon> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  briefcase: Briefcase,
  instagram: Instagram,
  globe: Globe,
};

export async function Contact() {
  const t = await getTranslations('contact');
  const locale = (await getLocale()) as Locale;
  const formEnabled = Boolean(process.env.RESEND_API_KEY);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="contact-heading"
        eyebrow={t('eyebrow')}
        top={t('headingTop')}
        accent={t('headingAccent')}
      />

      <p className="mt-6 max-w-2xl text-pretty text-[var(--text-muted)]">
        {t('text')}
      </p>

      <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[var(--text-muted)]">
        <MapPin className="size-4 text-[var(--accent)]" aria-hidden="true" />
        <span>{profile.location[locale]}</span>
        <span aria-hidden="true">·</span>
        <LocalTime />
      </p>

      <div
        className={`mt-10 grid gap-8 ${formEnabled ? 'lg:grid-cols-2 lg:gap-12' : ''}`}
      >
        {formEnabled ? (
          <div className="card-base p-6">
            <ContactForm />
          </div>
        ) : null}

        <Reveal
          as="ul"
          className="grid gap-4 sm:grid-cols-2"
          aria-label={t('channelsLabel')}
        >
          {contactChannels.map((channel) => {
            const Icon = icons[channel.icon];
            const external = channel.id !== 'email';

            return (
              <RevealItem
                as="li"
                key={channel.id}
                className="card-base card-hover flex min-w-0 items-center gap-3 p-4"
              >
                <Icon
                  className="size-5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <a
                    href={channel.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer noopener' : undefined}
                    className="flex min-w-0 flex-col"
                  >
                    <span className="text-sm font-medium">
                      {channel.label[locale]}
                    </span>
                    <span
                      dir="ltr"
                      className="block truncate font-mono text-xs text-[var(--text-muted)] rtl:text-end"
                    >
                      {channel.value}
                    </span>
                  </a>
                </span>
                {channel.copyable ? (
                  <CopyEmail email={channel.value} />
                ) : (
                  <ExternalLink
                    className="size-4 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                )}
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
