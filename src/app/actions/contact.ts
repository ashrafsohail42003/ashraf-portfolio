'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { contactSchema, type ContactResult } from '@/lib/contact-schema';
import { profile } from '@/content/profile';

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 3;

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((at) => now - at < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }

  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((at) => now - at >= WINDOW_MS)) hits.delete(key);
    }
  }

  return false;
}

export async function sendContactMessage(
  _previous: ContactResult | null,
  formData: FormData,
): Promise<ContactResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: 'error' };

  const parsed = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
    website: formData.get('website') ?? '',
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const key = issue?.message;
    if (key === 'errorName' || key === 'errorEmail' || key === 'errorMessage') {
      return { ok: false, error: key };
    }
    return { ok: false, error: 'error' };
  }

  // Honeypot filled: accept silently without sending.
  if (parsed.data.website) return { ok: true };

  const headerList = await headers();
  const ip =
    headerList.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    headerList.get('x-real-ip') ||
    'unknown';

  if (rateLimited(ip)) return { ok: false, error: 'errorRateLimit' };

  const to = process.env.CONTACT_TO ?? profile.email;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to,
      replyTo: parsed.data.email,
      subject: `Portfolio message from ${parsed.data.name}`,
      text: `From: ${parsed.data.name} <${parsed.data.email}>\n\n${parsed.data.message}`,
    });

    if (error) return { ok: false, error: 'error' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'error' };
  }
}
