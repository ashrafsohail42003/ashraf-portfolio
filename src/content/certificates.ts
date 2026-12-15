import type { Certificate } from '@/lib/types';

export const certificates: Certificate[] = [
  {
    id: 'axsos-ds-ml-bootcamp',
    title: {
      en: 'Data Science and Machine Learning Bootcamp',
      ar: 'معسكر علوم البيانات وتعلّم الآلة',
    },
    issuer: { en: 'Axsos Academy', ar: 'Axsos Academy' },
    date: '2026-08-04',
    hours: 660,
    category: 'ai-data',
    image: '/certificates/axsos-ds-ml-bootcamp.webp',
    file: '/certificates/axsos-ds-ml-bootcamp.pdf',
    credentialId: 'w3qyfxeaxt',
    note: {
      en: 'Competencies: data science fundamentals, introduction to ML, intermediate ML, time-series analysis. 660 clock hours, online, part time.',
      ar: 'الكفايات: أساسيات علوم البيانات، مقدمة في تعلّم الآلة، تعلّم الآلة المتوسط، تحليل السلاسل الزمنية. 660 ساعة تدريبية، عن بُعد، بدوام جزئي.',
    },
  },
  {
    id: 'coursera-supervised-ml',
    title: {
      en: 'Supervised Machine Learning: Regression and Classification',
      ar: 'تعلّم الآلة الموجّه: الانحدار والتصنيف',
    },
    issuer: {
      en: 'DeepLearning.AI & Stanford University (Coursera)',
      ar: 'DeepLearning.AI وStanford University (Coursera)',
    },
    date: '2026-04-26',
    category: 'ai-data',
    image: '/certificates/coursera-supervised-ml.webp',
    file: '/certificates/coursera-supervised-ml.pdf',
    verifyUrl: 'https://coursera.org/verify/FJF8JVXV9KOS',
    note: {
      en: 'Taught by Andrew Ng; identity verified by Coursera.',
      ar: 'بتدريس Andrew Ng، وهوية المتعلّم مؤكّدة من Coursera.',
    },
  },
  {
    id: 'educational-gate-python-l1',
    title: {
      en: 'Python Programming, Level 1',
      ar: 'برمجة Python — المستوى الأول',
    },
    issuer: {
      en: 'The Educational Gate',
      ar: 'البوابة التعليمية',
    },
    date: '2026-02',
    hours: 8,
    category: 'programming',
    image: '/certificates/educational-gate-python-l1.webp',
    note: {
      en: 'Course held from January 18 to February 15.',
      ar: 'انعقد المساق من 18 يناير إلى 15 فبراير.',
    },
  },
  {
    id: 'gsg-react-pro-100h',
    title: {
      en: 'Advanced React Pro Training',
      ar: 'تدريب Advanced React Pro',
    },
    issuer: {
      en: 'Gaza Sky Geeks × Mercy Corps',
      ar: 'Gaza Sky Geeks وMercy Corps',
    },
    date: '2026-01',
    hours: 100,
    category: 'web',
    image: '/certificates/gsg-react-pro-100h.webp',
  },
  {
    id: 'gsg-react-nextjs-90h',
    title: {
      en: 'React & Next.js Training',
      ar: 'تدريب React وNext.js',
    },
    issuer: {
      en: 'Gaza Sky Geeks × Mercy Corps',
      ar: 'Gaza Sky Geeks وMercy Corps',
    },
    hours: 90,
    category: 'web',
    image: '/certificates/gsg-react-nextjs-90h.webp',
  },
];

/** Newest first; undated entries sort last. */
export const sortedCertificates: Certificate[] = [...certificates].sort(
  (a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return b.date.localeCompare(a.date);
  },
);

export const certificateHours: number = certificates.reduce(
  (total, certificate) => total + (certificate.hours ?? 0),
  0,
);

/** 858 certified hours, floored to the nearest 50 → "850+". */
export const certificateHoursFloored: number =
  Math.floor(certificateHours / 50) * 50;

export const certificateCount: number = certificates.length;
