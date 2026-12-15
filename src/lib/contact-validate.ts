import type { ContactInput } from './contact-schema';

export type ContactFieldErrors = Partial<
  Record<keyof ContactInput, 'errorName' | 'errorEmail' | 'errorMessage'>
>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Client-side mirror of `contactSchema`. Kept dependency-free so zod and the
 * zod resolver stay on the server, where the authoritative check runs.
 */
export function validateContact(values: ContactInput): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = values.name?.trim() ?? '';
  const email = values.email?.trim() ?? '';
  const message = values.message?.trim() ?? '';

  if (name.length < 2 || name.length > 80) errors.name = 'errorName';
  if (!EMAIL.test(email) || email.length > 200) errors.email = 'errorEmail';
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'errorMessage';
  }

  return errors;
}
