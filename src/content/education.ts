import type { EducationEntry } from '@/lib/types';

export const education: EducationEntry[] = [
  {
    id: 'msc',
    degree: {
      en: 'MSc Computer Engineering',
      ar: 'ماجستير هندسة الحاسوب',
    },
    school: {
      en: 'Islamic University of Gaza',
      ar: 'الجامعة الإسلامية بغزة',
    },
    dates: { en: 'Expected May 2027', ar: 'التخرّج المتوقع مايو 2027' },
    detail: {
      en: 'AI-focused coursework. Highlights: Supervised Machine Learning, Data Mining.',
      ar: 'مساقات مركّزة على الذكاء الاصطناعي. أبرزها: تعلّم الآلة الموجّه، والتنقيب في البيانات.',
    },
  },
  {
    id: 'bsc',
    degree: {
      en: 'BSc Computer Engineering',
      ar: 'بكالوريوس هندسة الحاسوب',
    },
    school: {
      en: 'Islamic University of Gaza',
      ar: 'الجامعة الإسلامية بغزة',
    },
    dates: { en: '2021–2025', ar: '2021–2025' },
    detail: {
      en: 'Graduated November 2025, GPA 87.9%.',
      ar: 'تخرّجت في نوفمبر 2025 بمعدل 87.9%.',
    },
  },
];
