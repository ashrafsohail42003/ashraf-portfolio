import type { ExpertiseGroup } from '@/lib/types';

export const expertise: ExpertiseGroup[] = [
  {
    id: 'llm-rag',
    label: { en: 'LLMs & RAG', ar: 'LLM وRAG' },
    items: [
      'Retrieval-augmented generation',
      'LangChain',
      'Permission-aware retrieval',
      'Prompt design',
      'Agentic workflows',
    ],
  },
  {
    id: 'machine-learning',
    label: { en: 'Machine learning', ar: 'تعلّم الآلة' },
    items: [
      'Regression',
      'Classification',
      'Trees & ensembles',
      'Neural networks',
      'Unsupervised learning',
      'Time-series analysis',
      'Machine unlearning',
    ],
  },
  {
    id: 'math-data',
    label: { en: 'Math & data', ar: 'الرياضيات والبيانات' },
    items: [
      'Linear algebra',
      'Statistics',
      'Probability',
      'Optimization',
      'NumPy',
      'pandas',
      'Data mining',
    ],
  },
  {
    id: 'web',
    label: { en: 'Web', ar: 'الويب' },
    items: [
      'React 19',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Material UI',
      'Supabase',
      'PostgreSQL',
      'Chrome extensions',
    ],
  },
  {
    id: 'tools',
    label: { en: 'Tools', ar: 'الأدوات' },
    items: [
      'Python',
      'Git & GitHub',
      'Google Colab',
      'Kaggle',
      'Claude Code',
      'Vercel',
    ],
  },
];
