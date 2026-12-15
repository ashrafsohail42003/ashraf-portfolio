import type { Localized } from '@/lib/types';

export const profile = {
  name: { en: 'Ashraf Kahlout', ar: 'أشرف الكحلوت' } satisfies Localized,
  /** The hero renders the second word in the accent colour. */
  nameParts: {
    en: ['Ashraf', 'Kahlout'],
    ar: ['أشرف', 'الكحلوت'],
  },
  role: { en: 'ML Engineer', ar: 'مهندس تعلّم آلي' } satisfies Localized,
  tagline: {
    en: 'AI, without the black box.',
    ar: 'ذكاء اصطناعي… بلا صندوق أسود',
  } satisfies Localized,
  location: { en: 'Gaza, Palestine', ar: 'غزة، فلسطين' } satisfies Localized,
  timezone: 'Asia/Gaza',
  email: 'ashrafsohail942003@gmail.com',
  status: {
    en: 'Open to remote ML / LLM roles',
    ar: 'متاح لفرص عن بُعد في ML وLLM',
  } satisfies Localized,
  eyebrow: {
    en: 'ML Engineer · Gaza, Palestine',
    ar: 'مهندس تعلّم آلي · غزة، فلسطين',
  } satisfies Localized,
  rotating: {
    en: [
      'RAG assistants',
      'LLM agents',
      'ML models that ship',
      'explanations that land',
    ],
    ar: [
      'مساعدات RAG',
      'وكلاء LLM',
      'نماذج تعلّم آلي تعمل فعلًا',
      'شروحات تصل',
    ],
  },
  intro: {
    en: "I'm an ML Engineer with roots in mathematics. I build LLM and RAG systems that work in the real world, teach machine learning and linear algebra in Arabic, and research how AI systems can truly forget.",
    ar: 'مهندس تعلّم آلي جذوري في الرياضيات. أبني أنظمة LLM وRAG تعمل في الواقع، وأدرّس تعلّم الآلة والجبر الخطي بالعربية، وأبحث في كيف تنسى أنظمة الذكاء الاصطناعي فعلًا.',
  } satisfies Localized,
  foundations: {
    en: ['Linear Algebra', 'Statistics', 'Optimization', 'Probability'],
    ar: ['الجبر الخطي', 'الإحصاء', 'التحسين', 'الاحتمالات'],
  },
  orbitChips: ['Python', 'LangChain', 'NumPy', 'Next.js'],
  social: {
    linkedin: 'https://linkedin.com/in/ashraf-kahlout-2b9932340',
    github: 'https://github.com/ashrafsohail42003',
    mostaql: 'https://mostaql.com/u/ashraf_kahlout',
    upwork: 'https://www.upwork.com/freelancers/~0175d6424567685f6f',
    instagram: 'https://instagram.com/ashraf.quantum',
  },
} as const;
