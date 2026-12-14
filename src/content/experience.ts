import type { ExperienceEntry } from '@/lib/types';

export const experience: ExperienceEntry[] = [
  {
    id: 'met-academy',
    role: { en: 'Linear Algebra Trainer', ar: 'مدرّب الجبر الخطي' },
    organization: 'MET Academy',
    type: { en: 'Part time', ar: 'دوام جزئي' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    dates: { en: 'Current', ar: 'حاليًا' },
    body: {
      en: 'Recorded lessons and a study community for Saudi university students.',
      ar: 'دروس مسجّلة ومجتمع دراسي لطلاب جامعات سعوديين.',
    },
    chips: ['Linear algebra', 'Teaching'],
  },
  {
    id: 'team-belal',
    role: {
      en: 'Co-developer (team with Belal Alkahlout)',
      ar: 'مطوّر مشارك (فريق مع بلال الكحلوت)',
    },
    organization: 'CSHub · OnlineMihna · Portfolio CMS',
    type: { en: 'Team project', ar: 'مشروع فريق' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    dates: { en: '—', ar: '—' },
    body: {
      en: 'Full-stack work on Next.js and Supabase products: a learning community, a talent platform and a portfolio CMS.',
      ar: 'عمل متكامل على منتجات Next.js وSupabase: مجتمع تعلّم، ومنصة مواهب، ونظام إدارة محتوى لموقع أعمال.',
    },
    chips: ['Next.js', 'Supabase', 'PostgreSQL', 'TypeScript'],
  },
  {
    id: 'freelance-ai-web',
    role: {
      en: 'Freelance AI & Web Developer',
      ar: 'مطوّر ذكاء اصطناعي وويب مستقل',
    },
    organization: 'Mostaql · Khamsat · Freelancer.com',
    type: { en: 'Freelance', ar: 'عمل حر' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    dates: { en: '—', ar: '—' },
    body: {
      en: 'AI and web projects for clients on Arab freelance platforms.',
      ar: 'مشاريع ذكاء اصطناعي وويب لعملاء على منصات العمل الحر العربية.',
    },
    chips: ['Python', 'Next.js', 'React'],
  },
  {
    id: 'future-tech',
    role: { en: 'Software Engineer Intern', ar: 'متدرّب مهندس برمجيات' },
    organization: 'Future Tech Solutions',
    type: { en: 'Internship', ar: 'تدريب' },
    location: { en: 'Remote', ar: 'عن بُعد' },
    dates: {
      en: 'Jul 2025 – Dec 2025',
      ar: 'يوليو 2025 – ديسمبر 2025',
    },
    body: {
      en: 'Built Next.js interfaces with Supabase data layers in an agile project team.',
      ar: 'بنيت واجهات Next.js بطبقات بيانات على Supabase ضمن فريق مشروع يعمل بمنهجية أجايل.',
    },
    chips: ['Next.js', 'Supabase', 'Agile'],
  },
  {
    id: 'frontend-specialist',
    role: {
      en: 'Frontend Engineering Specialist',
      ar: 'متخصّص هندسة الواجهات الأمامية',
    },
    organization: 'Freelance / self-employed',
    type: { en: 'Freelance', ar: 'عمل حر' },
    location: { en: 'Gaza', ar: 'غزة' },
    dates: { en: 'Feb 2025 – Jun 2025', ar: 'فبراير 2025 – يونيو 2025' },
    body: {
      en: 'Built reusable React component libraries and scalable folder architectures.',
      ar: 'بنيت مكتبات مكوّنات React قابلة لإعادة الاستخدام وبُنى مجلدات قابلة للتوسّع.',
    },
    chips: ['React', 'TypeScript', 'Component libraries'],
  },
];
