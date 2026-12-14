'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, FileCheck } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { sortedCertificates } from '@/content/certificates';
import type { Certificate, CertificateCategory, Locale } from '@/lib/types';

type Filter = 'all' | CertificateCategory;

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'all' },
  { key: 'ai-data', label: 'aiData' },
  { key: 'web', label: 'web' },
  { key: 'programming', label: 'programming' },
];

function formatDate(date: string | undefined, locale: Locale): string | null {
  if (!date) return null;
  const parts = date.split('-').map(Number);
  const value = new Date(Date.UTC(parts[0], (parts[1] ?? 1) - 1, parts[2] ?? 1));
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    ...(parts.length > 2 ? { day: 'numeric' } : {}),
    timeZone: 'UTC',
    numberingSystem: 'latn',
  }).format(value);
}

function CertificateItem({ certificate }: { certificate: Certificate }) {
  const t = useTranslations('certificates');
  const tc = useTranslations('common');
  const locale = useLocale() as Locale;

  const title = certificate.title[locale];
  const issuer = certificate.issuer[locale];
  const alt = t('imageAlt', { title, issuer });
  const date = formatDate(certificate.date, locale);
  const isPortrait = certificate.id === 'educational-gate-python-l1';

  return (
    <article className="card-base card-hover flex h-full flex-col overflow-hidden">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={t('openLightbox', { title })}
            className="group relative block w-full overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]"
          >
            <span className="relative block aspect-[4/3] w-full">
              <Image
                src={certificate.image}
                alt={alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={isPortrait ? 'object-contain p-2' : 'object-cover'}
              />
            </span>
          </button>
        </DialogTrigger>
        <DialogContent closeLabel={tc('close')} className="w-[min(60rem,calc(100vw-2rem))]">
          <div className="overflow-y-auto p-6">
            <DialogTitle className="pe-8 text-base font-semibold">
              {title}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-[var(--text-muted)]">
              {issuer}
            </DialogDescription>
            <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[var(--surface-2)]">
              <Image
                src={certificate.image}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 100vw, 60rem"
                className="object-contain"
              />
            </div>
            {certificate.note ? (
              <p className="mt-4 text-sm text-[var(--text-muted)]">
                {certificate.note[locale]}
              </p>
            ) : null}
            {certificate.credentialId ? (
              <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                {t('credentialId', { id: certificate.credentialId })}
              </p>
            ) : null}
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-sm font-semibold leading-snug">{title}</h3>
        <p className="text-sm text-[var(--text-muted)]">{issuer}</p>
        <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          {date ? <span>{date}</span> : null}
          {certificate.hours ? (
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 text-[var(--accent)]">
              {t('hours', { count: certificate.hours })}
            </span>
          ) : null}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <Button asChild size="sm" variant="secondary">
            <a
              href={certificate.file ?? certificate.image}
              target="_blank"
              rel="noreferrer noopener"
            >
              <FileCheck className="size-3.5" aria-hidden="true" />
              {t('view')}
            </a>
          </Button>
          {certificate.verifyUrl ? (
            <Button asChild size="sm" variant="secondary">
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t('verify')}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Certificates() {
  const t = useTranslations('certificates');
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(
    () =>
      sortedCertificates.filter(
        (certificate) => filter === 'all' || certificate.category === filter,
      ),
    [filter],
  );

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="content-width section-pad scroll-mt-20"
    >
      <SectionHeading
        id="certificates-heading"
        eyebrow={t('eyebrow')}
        top={t('heading')}
      />

      <ToggleGroup
        type="single"
        value={filter}
        onValueChange={(value) => value && setFilter(value as Filter)}
        aria-label={t('filterLabel')}
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => (
          <ToggleGroupItem key={item.key} value={item.key}>
            {t(item.label)}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <motion.ul
        layout={!reduceMotion}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((certificate) => (
            <motion.li
              key={certificate.id}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <CertificateItem certificate={certificate} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
