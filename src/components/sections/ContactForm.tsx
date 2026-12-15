'use client';

import { useState } from 'react';
import { useForm, type Resolver } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { sendContactMessage } from '@/app/actions/contact';
import type { ContactErrorKey, ContactInput } from '@/lib/contact-schema';
import { validateContact } from '@/lib/contact-validate';

const resolver: Resolver<ContactInput> = async (values) => {
  const issues = validateContact(values);
  const errors = Object.fromEntries(
    Object.entries(issues).map(([field, key]) => [
      field,
      { type: 'validate', message: key },
    ]),
  );
  return Object.keys(errors).length
    ? { values: {}, errors }
    : { values, errors: {} };
};

const fieldClass =
  'w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

export function ContactForm() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'sent' | 'failed'>('idle');
  const [serverError, setServerError] = useState<ContactErrorKey>('error');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver,
    defaultValues: { name: '', email: '', message: '', website: '' },
  });

  const messageLength = watch('message')?.length ?? 0;

  const onSubmit = handleSubmit(async (values) => {
    const data = new FormData();
    data.set('name', values.name);
    data.set('email', values.email);
    data.set('message', values.message);
    data.set('website', values.website ?? '');

    const result = await sendContactMessage(null, data);

    if (result.ok) {
      setStatus('sent');
      reset();
    } else {
      setServerError(result.error);
      setStatus('failed');
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <h3 className="text-base font-semibold">{t('formTitle')}</h3>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-sm">
          {t('name')}
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          className={fieldClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          {...register('name')}
        />
        {errors.name ? (
          <p id="contact-name-error" className="text-xs text-[var(--accent)]">
            {t('errorName')}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="text-sm">
          {t('email')}
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          dir="ltr"
          className={`${fieldClass} text-start`}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          {...register('email')}
        />
        {errors.email ? (
          <p id="contact-email-error" className="text-xs text-[var(--accent)]">
            {t('errorEmail')}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="contact-message" className="text-sm">
            {t('message')}
          </label>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {t('counter', { count: messageLength })}
          </span>
        </div>
        <textarea
          id="contact-message"
          rows={5}
          maxLength={2000}
          className={`${fieldClass} resize-y`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? 'contact-message-error' : undefined
          }
          {...register('message')}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="text-xs text-[var(--accent)]"
          >
            {t('errorMessage')}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-website">{t('honeypotLabel')}</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="self-start">
        <Send className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        {isSubmitting ? t('sending') : t('submit')}
      </Button>

      <p role="status" aria-live="polite" className="min-h-5 text-sm">
        {status === 'sent' ? (
          <span className="text-[var(--accent)]">{t('success')}</span>
        ) : status === 'failed' ? (
          <span className="text-[var(--accent)]">{t(serverError)}</span>
        ) : null}
      </p>
    </form>
  );
}
