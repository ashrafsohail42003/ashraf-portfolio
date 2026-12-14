import type { ContactChannel } from '@/lib/types';
import { profile } from './profile';

export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    icon: 'mail',
    label: { en: 'Email', ar: 'البريد الإلكتروني' },
    value: profile.email,
    href: `mailto:${profile.email}`,
    copyable: true,
  },
  {
    id: 'linkedin',
    icon: 'linkedin',
    label: { en: 'LinkedIn', ar: 'LinkedIn' },
    value: 'linkedin.com/in/ashraf-kahlout-2b9932340',
    href: profile.social.linkedin,
  },
  {
    id: 'github',
    icon: 'github',
    label: { en: 'GitHub', ar: 'GitHub' },
    value: 'github.com/ashrafsohail42003',
    href: profile.social.github,
  },
  {
    id: 'mostaql',
    icon: 'briefcase',
    label: { en: 'Mostaql', ar: 'مستقل' },
    value: 'mostaql.com/u/ashraf_kahlout',
    href: profile.social.mostaql,
  },
  {
    id: 'upwork',
    icon: 'globe',
    label: { en: 'Upwork', ar: 'Upwork' },
    value: 'upwork.com/freelancers/~0175d6424567685f6f',
    href: profile.social.upwork,
  },
  {
    id: 'instagram',
    icon: 'instagram',
    label: { en: 'Instagram', ar: 'إنستغرام' },
    value: 'instagram.com/ashraf.quantum',
    href: profile.social.instagram,
  },
];
