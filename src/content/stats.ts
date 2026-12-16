import type { Stat } from '@/lib/types';

export const stats: Stat[] = [
  {
    id: 'projects',
    computed: 'projectCount',
    label: {
      en: 'projects built and shipped',
      ar: 'مشروعًا بُني وأُطلق',
    },
  },
  {
    id: 'gpa',
    value: '87.9%',
    valueAr: '87.9%',
    label: {
      en: 'BSc Computer Engineering GPA',
      ar: 'معدل بكالوريوس هندسة الحاسوب',
    },
  },
  {
    id: 'hours',
    computed: 'certificateHours',
    label: {
      en: 'certified training hours',
      ar: 'ساعة تدريب موثّقة',
    },
  },
  {
    id: 'certificates',
    computed: 'certificateCount',
    label: {
      en: 'certificates, incl. Stanford × DeepLearning.AI',
      ar: 'شهادات، منها Stanford × DeepLearning.AI',
    },
  },
];
