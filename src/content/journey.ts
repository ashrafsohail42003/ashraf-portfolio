import type { JourneyStep } from '@/lib/types';

export const journey: JourneyStep[] = [
  {
    id: '01',
    tag: { en: 'Foundations', ar: 'الأساس' },
    title: { en: 'Mathematics', ar: 'الرياضيات' },
    body: {
      en: 'Competed in city-level math competitions throughout school.',
      ar: 'نافست في مسابقات الرياضيات على مستوى المدينة طوال سنوات المدرسة.',
    },
  },
  {
    id: '02',
    tag: { en: 'Degree', ar: 'الشهادة' },
    title: {
      en: 'BSc Computer Engineering, IUG',
      ar: 'بكالوريوس هندسة الحاسوب',
    },
    body: {
      en: 'Islamic University of Gaza, 2021–2025. Graduated November 2025 with a GPA of 87.9%.',
      ar: 'الجامعة الإسلامية بغزة، 2021–2025. تخرّجت في نوفمبر 2025 بمعدل 87.9%.',
    },
  },
  {
    id: '03',
    tag: { en: 'Web engineering', ar: 'هندسة الويب' },
    title: { en: 'React & Next.js', ar: 'React وNext.js' },
    body: {
      en: 'Gaza Sky Geeks: 90-hour React & Next.js training and 100-hour Advanced React Pro. Frontend Engineering Specialist (Feb–Jun 2025), then Software Engineer Intern at Future Tech Solutions (Jul–Dec 2025).',
      ar: 'تدريب React وNext.js لمدة 90 ساعة، ثم Advanced React Pro لمدة 100 ساعة في Gaza Sky Geeks. عملت متخصصًا في هندسة الواجهات (فبراير–يونيو 2025)، ثم متدربًا كمهندس برمجيات في Future Tech Solutions (يوليو–ديسمبر 2025).',
    },
  },
  {
    id: '04',
    tag: { en: 'Machine learning', ar: 'تعلّم الآلة' },
    title: {
      en: 'From models to production',
      ar: 'من النماذج إلى التشغيل',
    },
    body: {
      en: 'Supervised Machine Learning (Stanford × DeepLearning.AI, Apr 2026), Axsos Academy Data Science & ML Bootcamp (660 hours, Aug 2026), and the RAG assistant for IUG.',
      ar: 'مساق Supervised Machine Learning من Stanford وDeepLearning.AI (أبريل 2026)، ومعسكر علوم البيانات وتعلّم الآلة في Axsos Academy (660 ساعة، أغسطس 2026)، ومساعد RAG للجامعة.',
    },
  },
  {
    id: '05',
    tag: { en: 'Research & teaching', ar: 'البحث والتدريس' },
    title: { en: 'Going deeper', ar: 'نحو العمق' },
    body: {
      en: 'MSc Computer Engineering with AI-focused coursework (expected May 2027), research on identity unlearning, and teaching linear algebra and ML in Arabic.',
      ar: 'ماجستير هندسة الحاسوب بمساقات مركّزة على الذكاء الاصطناعي (التخرّج المتوقع مايو 2027)، وبحث في نسيان الهوية، وتدريس الجبر الخطي وتعلّم الآلة بالعربية.',
    },
  },
];
