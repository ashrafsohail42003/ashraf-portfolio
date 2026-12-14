import type { Stat } from '@/lib/types';

export const stats: Stat[] = [
  {
    id: 'answer-time',
    value: 'Hours → seconds',
    valueAr: 'ساعات ← ثوانٍ',
    label: {
      en: 'RAG answer time at IUG',
      ar: 'زمن الإجابة في نظام RAG بالجامعة',
    },
  },
  {
    id: 'rating',
    value: '3 → 4.7',
    valueAr: '3 ← 4.7',
    label: {
      en: 'RAG performance rating',
      ar: 'تقييم أداء نظام RAG',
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
