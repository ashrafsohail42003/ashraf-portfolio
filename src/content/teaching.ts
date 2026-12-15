import type { TeachingCard } from '@/lib/types';

export const teaching: TeachingCard[] = [
  {
    id: 'linear-algebra',
    doodle: 'matrix',
    title: { en: 'Linear Algebra 1', ar: 'الجبر الخطي 1' },
    body: {
      en: "Trainer for Saudi university students with MET Academy. Recorded explanations from Larson & Falvo's Elementary Linear Algebra, plus a Telegram study community.",
      ar: 'مدرّب الجبر الخطي 1 لطلاب جامعات سعوديين مع أكاديمية MET، بشروحات مسجّلة من كتاب Larson & Falvo ومجتمع دراسي على تيليجرام.',
    },
  },
  {
    id: 'ml-diploma',
    doodle: 'curve',
    title: {
      en: 'Machine Learning Diploma (Arabic)',
      ar: 'دبلومة تعلّم الآلة بالعربية',
    },
    body: {
      en: 'A 20-week ML program for Arab students. The Supervised Learning course is complete and offered free to university students; Unsupervised Learning is in progress, with preparatory courses in math foundations and data for ML.',
      ar: 'برنامج تعلّم آلة مدته 20 أسبوعًا للطلاب العرب. اكتمل مساق Supervised Learning ويُقدّم مجانًا لطلاب الجامعات، والعمل جارٍ على Unsupervised Learning، مع مساقين تمهيديين في أساسيات الرياضيات والبيانات.',
    },
  },
  {
    id: 'network-fundamentals',
    doodle: 'network',
    title: {
      en: 'Network Fundamentals (CEN1501)',
      ar: 'أساسيات الشبكات (CEN1501)',
    },
    body: {
      en: 'Tutoring first-year computer engineering students, explaining live with a stylus on a touchscreen.',
      ar: 'شرح مساق أساسيات الشبكات لطلاب السنة الأولى في هندسة الحاسوب، بالكتابة المباشرة بالقلم الرقمي.',
    },
  },
  {
    id: 'ashraf-quantum',
    doodle: 'atom',
    title: { en: '@ashraf.quantum', ar: '@ashraf.quantum' },
    body: {
      en: 'Quantum computing explained from its mathematical roots, on Instagram.',
      ar: 'الحوسبة الكمّية مشروحة من جذورها الرياضية على إنستغرام.',
    },
  },
];
