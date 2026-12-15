import { z } from 'zod';

export type ContactErrorKey =
  | 'errorName'
  | 'errorEmail'
  | 'errorMessage'
  | 'errorRateLimit'
  | 'error';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'errorName').max(80, 'errorName'),
  email: z.email('errorEmail').max(200, 'errorEmail'),
  message: z
    .string()
    .trim()
    .min(10, 'errorMessage')
    .max(2000, 'errorMessage'),
  /** Honeypot. Any value is parsed, so the action can accept a bot's
   *  submission silently instead of answering it with a visible error. */
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult =
  | { ok: true }
  | { ok: false; error: ContactErrorKey };
