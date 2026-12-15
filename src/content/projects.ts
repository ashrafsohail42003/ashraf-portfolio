import type { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    slug: 'iug-rag-assistant',
    featured: true,
    category: 'ai',
    status: 'production',
    title: {
      en: 'IUG RAG Assistant',
      ar: 'مساعد الجامعة الإسلامية الذكي (RAG)',
    },
    tagline: {
      en: 'Permission-aware answers for students and staff',
      ar: 'إجابات دقيقة بصلاحيات لطلاب الجامعة وموظفيها',
    },
    summary: {
      en: 'Students and staff at the Islamic University of Gaza waited hours for answers. I built a RAG assistant with permission controls, so each user gets accurate answers from the documents they are allowed to see. Answers now arrive in seconds, and the performance rating rose from 3 to 4.7.',
      ar: 'كان طلاب الجامعة الإسلامية بغزة وموظفوها ينتظرون ساعات للحصول على إجابة. بنيت مساعد RAG بنظام صلاحيات، فيحصل كل مستخدم على إجابات دقيقة من المستندات المسموح له بها. صارت الإجابة تصل في ثوانٍ، وارتفع تقييم الأداء من 3 إلى 4.7.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    features: [
      {
        en: 'Answers questions from students and employees using university documents',
        ar: 'يجيب عن أسئلة الطلاب والموظفين اعتمادًا على مستندات الجامعة',
      },
      {
        en: 'Role-based permissions: each user retrieves only documents allowed for their role',
        ar: 'صلاحيات حسب الدور: لا يسترجع كل مستخدم إلا المستندات المسموح بها لدوره',
      },
      {
        en: 'Replaces slow manual replies with instant answers',
        ar: 'يستبدل بالردود اليدوية البطيئة إجاباتٍ فورية',
      },
    ],
    engineeringFocus: [
      {
        en: 'Retrieval pipeline built with LangChain',
        ar: 'خط استرجاع مبني باستخدام LangChain',
      },
      {
        en: 'Access control enforced at retrieval time, not only in the UI',
        ar: 'تطبيق الصلاحيات عند الاسترجاع نفسه، لا في الواجهة وحدها',
      },
      {
        en: 'Measured impact through the performance rating',
        ar: 'قياس الأثر عبر تقييم الأداء',
      },
    ],
    results: [
      {
        en: 'Answer time: hours → seconds',
        ar: 'زمن الإجابة: ساعات ← ثوانٍ',
      },
      {
        en: 'Performance rating: 3 → 4.7',
        ar: 'تقييم الأداء: 3 ← 4.7',
      },
    ],
    stack: ['Python', 'LangChain'],
    diagram: 'rag',
    links: { caseStudy: true },
  },
  {
    slug: 'identity-unlearning',
    featured: true,
    category: 'research',
    status: 'research',
    title: {
      en: 'Template Deletion Is Not Erasure: Identity-Level Membership Leakage and Exact Unlearning in Discriminant Biometric Back-Ends',
      ar: 'حذف القالب ليس محوًا: تسرّب العضوية على مستوى الهوية والنسيان الدقيق في أنظمة القياسات الحيوية',
    },
    tagline: {
      en: 'Does deleting your face template really make a system forget you?',
      ar: 'هل ينساك النظام فعلًا حين يُحذف قالب وجهك؟',
    },
    summary: {
      en: 'When a person asks a biometric system to delete their template, their identity can still leak. This paper measures identity-level membership leakage that remains after deletion, and proposes exact, closed-form unlearning for PCA/LDA-type back-ends.',
      ar: 'حين يطلب شخص من نظام قياسات حيوية حذف قالبه، قد تبقى هويته قابلة للاستنتاج. يقيس هذا البحث تسرّب العضوية على مستوى الهوية بعد الحذف، ويقترح نسيانًا دقيقًا بصيغة مغلقة لأنظمة من نوع PCA/LDA.',
    },
    role: { en: 'Author, MSc research', ar: 'المؤلف، بحث ماجستير' },
    engineeringFocus: [
      {
        en: 'Identity-level membership inference after template deletion',
        ar: 'استنتاج العضوية على مستوى الهوية بعد حذف القالب',
      },
      {
        en: 'Exact closed-form unlearning for discriminant back-ends',
        ar: 'نسيان دقيق بصيغة مغلقة للأنظمة الخلفية من النوع التمييزي (discriminant)',
      },
      {
        en: 'Experiments on LFW and CelebA with free Kaggle and Colab GPUs',
        ar: 'تجارب على LFW وCelebA بوحدات معالجة رسومية مجانية من Kaggle وColab',
      },
    ],
    stack: [
      'Python',
      'NumPy',
      'PCA',
      'LDA',
      'LFW',
      'CelebA',
      'Kaggle',
      'Google Colab',
    ],
    diagram: 'unlearning',
    links: { caseStudy: true },
  },
  {
    slug: 'moneylens',
    featured: false,
    category: 'web',
    status: 'completed',
    title: { en: 'MONEYLENS', ar: 'MONEYLENS' },
    tagline: {
      en: 'A decision dashboard for freelancers',
      ar: 'لوحة قرارات مالية للمستقلين',
    },
    summary: {
      en: 'A competition app that brings weather, currency rates and stock analytics together, with a Decision Lab that helps freelancers weigh financial choices.',
      ar: 'تطبيق مسابقة يجمع الطقس وأسعار العملات وتحليلات الأسهم في مكان واحد، مع «مختبر القرار» الذي يساعد المستقلين على المفاضلة بين خياراتهم المالية.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    features: [
      {
        en: 'Weather, currency and stock modules',
        ar: 'وحدات للطقس وأسعار العملات والأسهم',
      },
      {
        en: 'Decision Lab for freelancers',
        ar: '«مختبر القرار» للمستقلين',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Claude Code'],
    links: {},
  },
  {
    slug: 'mostaql-radar',
    featured: false,
    category: 'tools',
    status: 'completed',
    title: { en: 'Mostaql Radar', ar: 'رادار مستقل' },
    tagline: {
      en: 'Instant alerts for new freelance projects',
      ar: 'تنبيه فوري بمشاريع مستقل الجديدة',
    },
    summary: {
      en: 'A Chrome extension that watches Mostaql for new projects and fires a desktop notification, so I can bid early without keeping the site open.',
      ar: 'إضافة كروم تراقب منصة مستقل وترسل إشعارًا على سطح المكتب عند نشر مشروع جديد، فأقدّم عرضي مبكرًا دون إبقاء الموقع مفتوحًا.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    engineeringFocus: [
      {
        en: 'Lean scope by design: background checks, native Windows notification, no extra services',
        ar: 'نطاق محدود بالقصد: فحص دوري في الخلفية، وإشعار Windows أصلي، دون خدمات إضافية',
      },
    ],
    stack: ['Chrome Extensions API', 'JavaScript'],
    links: {},
  },
  {
    slug: 'ai-lesson-video-pipeline',
    featured: false,
    category: 'ai',
    status: 'in-progress',
    title: {
      en: 'AI Lesson Video Pipeline',
      ar: 'خط إنتاج فيديوهات الدروس بالذكاء الاصطناعي',
    },
    tagline: {
      en: "From a teacher's voice to a whiteboard explainer",
      ar: 'من صوت المعلّم إلى شرح على السبورة',
    },
    summary: {
      en: 'Turns recorded lesson audio and the textbook into an explainer video: organized ideas, pen-on-whiteboard writing, and 3D segments that lift off the board and return. Built for the Palestinian grade-12 biology curriculum.',
      ar: 'يحوّل تسجيل الدرس الصوتي والكتاب المدرسي إلى فيديو شرح: أفكار منظّمة، وكتابة بالقلم على السبورة، ومقاطع ثلاثية الأبعاد تخرج من السبورة وتعود إليها. مبني لمنهاج العلوم الحياتية للصف الثاني عشر الفلسطيني.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    features: [
      {
        en: 'Cleaned, trimmed audio paced to the video',
        ar: 'صوت منقّى ومقصوص بإيقاع يناسب الفيديو',
      },
      {
        en: 'Clear Arabic handwriting with English scientific terms',
        ar: 'خط عربي واضح مع المصطلحات العلمية بالإنجليزية',
      },
      {
        en: 'A hook at the start of each lesson',
        ar: 'مقدّمة جاذبة في بداية كل درس',
      },
    ],
    links: {},
  },
  {
    slug: 'e-commerce-core',
    featured: false,
    category: 'web',
    status: 'completed',
    title: { en: 'E-Commerce Core', ar: 'E-Commerce Core' },
    tagline: {
      en: 'Multi-store storefront',
      ar: 'متجر إلكتروني متعدد المتاجر',
    },
    summary: {
      en: 'A multi-store e-commerce front end with smart search and filters, a modular cart and a buyer dashboard.',
      ar: 'واجهة متجر إلكتروني متعدد المتاجر ببحث ذكي وفلاتر، وسلّة شراء مرنة، ولوحة تحكم للمشتري.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    engineeringFocus: [
      { en: 'App Router architecture', ar: 'معمارية App Router' },
      {
        en: 'Context-based state management',
        ar: 'إدارة الحالة عبر Context',
      },
      {
        en: 'Reusable UI components',
        ar: 'مكوّنات واجهة قابلة لإعادة الاستخدام',
      },
      { en: 'SEO-ready pages', ar: 'صفحات مهيّأة لمحركات البحث' },
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Material UI'],
    links: {},
  },
  {
    slug: 'studymate',
    featured: false,
    category: 'web',
    status: 'completed',
    title: { en: 'StudyMate', ar: 'StudyMate' },
    tagline: {
      en: 'Academic planner for students',
      ar: 'منظّم دراسي للطلاب',
    },
    summary: {
      en: 'Helps students manage deadlines, grades and study resources in one place.',
      ar: 'يساعد الطلاب على إدارة المواعيد النهائية والدرجات ومصادر الدراسة في مكان واحد.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    engineeringFocus: [
      {
        en: 'Supabase real-time database',
        ar: 'قاعدة بيانات آنية على Supabase',
      },
      { en: 'Personalized scheduling', ar: 'جدولة مخصّصة لكل طالب' },
      { en: 'Modular UI', ar: 'واجهة معيارية' },
    ],
    stack: ['React', 'Supabase'],
    links: {},
  },
  {
    slug: 'locked-in',
    featured: false,
    category: 'tools',
    status: 'completed',
    title: { en: 'LOCKED_IN', ar: 'LOCKED_IN' },
    tagline: { en: 'Secure task manager', ar: 'مدير مهام آمن' },
    summary: {
      en: 'A task manager with secure authentication and a folder-based workspace.',
      ar: 'تطبيق لإدارة المهام بتسجيل دخول آمن ومساحة عمل منظّمة في مجلدات.',
    },
    role: { en: 'Developer', ar: 'المطوّر' },
    engineeringFocus: [
      { en: 'Secure auth', ar: 'تسجيل دخول آمن' },
      { en: 'Folder system logic', ar: 'منطق نظام المجلدات' },
      { en: 'Responsive dashboard', ar: 'لوحة تحكم متجاوبة' },
    ],
    stack: ['Next.js', 'PHP'],
    links: {},
  },
  {
    slug: 'cshub',
    featured: false,
    category: 'web',
    status: 'production',
    team: {
      with: { en: 'Belal Alkahlout (founder)', ar: 'بلال الكحلوت (المؤسّس)' },
    },
    title: { en: 'CSHub', ar: 'CSHub' },
    tagline: {
      en: 'A community learning platform for CS students',
      ar: 'منصة تعلّم مجتمعية لطلاب علوم الحاسوب',
    },
    summary: {
      en: 'A learning platform for computer science students who lack strong university resources, starting with students in Gaza. It brings a community feed, free and paid courses with labs, and a paid micro-task marketplace into one place.',
      ar: 'منصة تعلّم لطلاب علوم الحاسوب الذين تنقصهم موارد جامعية قوية، وتبدأ بطلاب غزة. تجمع في مكان واحد مجتمعًا للنقاش، ودورات مجانية ومدفوعة مع مختبرات، وسوقًا لمهام صغيرة مدفوعة.',
    },
    role: { en: 'Co-developer', ar: 'مطوّر مشارك' },
    features: [
      {
        en: 'Community feed for questions and discussion',
        ar: 'مجتمع للأسئلة والنقاش',
      },
      {
        en: 'Instructor-led courses, free and paid, with labs',
        ar: 'دورات بإشراف مدرّبين، مجانية ومدفوعة، مع مختبرات',
      },
      {
        en: 'Micro-task marketplace with up to three contributors per task',
        ar: 'سوق لمهام صغيرة يتيح حتى ثلاثة مساهمين لكل مهمة',
      },
      { en: 'Guided learning pathways', ar: 'مسارات تعلّم موجّهة' },
    ],
    engineeringFocus: [
      {
        en: 'Next.js as the backend (Server Components, Server Actions, Route Handlers) on Supabase, with no separate service',
        ar: 'Next.js بوصفه الواجهة الخلفية (Server Components وServer Actions وRoute Handlers) فوق Supabase، دون خدمة منفصلة',
      },
      {
        en: 'Authorization enforced in four layers: edge middleware, server layouts, every privileged action, and Postgres Row-Level Security',
        ar: 'التحقق من الصلاحيات في أربع طبقات: الوسيط على الحافة، وتخطيطات الخادم، وكل إجراء ذي صلاحية، وRow-Level Security في Postgres',
      },
      {
        en: 'End-to-end TypeScript from Supabase-generated types',
        ar: 'TypeScript من الطرف إلى الطرف انطلاقًا من الأنواع المولّدة من Supabase',
      },
      {
        en: 'Plain SQL migrations, no ORM; decisions recorded as ADRs',
        ar: 'ترحيلات SQL خالصة بلا ORM، مع توثيق القرارات في سجلات ADR',
      },
    ],
    stack: [
      'TypeScript',
      'React',
      'Next.js',
      'Supabase',
      'PostgreSQL',
      'Zod',
      'Tailwind CSS',
      'shadcn/ui',
      'Vercel',
    ],
    links: {
      live: 'https://cshub.io',
      github: 'https://github.com/Belal-sk99/cshub',
    },
  },
  {
    slug: 'onlinemihna',
    featured: false,
    category: 'web',
    status: 'production',
    team: { with: { en: 'Belal Alkahlout', ar: 'بلال الكحلوت' } },
    title: { en: 'OnlineMihna', ar: 'OnlineMihna' },
    tagline: {
      en: 'A talent platform for jobseekers and employers',
      ar: 'منصة مواهب تربط الباحثين عن عمل بأصحاب العمل',
    },
    summary: {
      en: 'A jobseeker and employer platform with public talent profiles, CV autofill from uploaded PDFs, and tooling that turns ad-campaign leads into signed-up users.',
      ar: 'منصة تربط الباحثين عن عمل بأصحاب العمل، فيها ملفات مواهب عامة، وتعبئة تلقائية للسيرة الذاتية من ملف PDF، وأدوات تحوّل عملاء الحملات الإعلانية إلى مستخدمين مسجّلين.',
    },
    role: { en: 'Co-developer', ar: 'مطوّر مشارك' },
    features: [
      {
        en: 'Profile Quality Score (0–100) that ranks complete, verified profiles first',
        ar: 'مؤشّر جودة الملف (0–100) يقدّم الملفات المكتملة والموثّقة في الترتيب',
      },
      {
        en: 'CV autofill from PDF uploads',
        ar: 'تعبئة تلقائية للسيرة الذاتية من ملفات PDF المرفوعة',
      },
      {
        en: 'Bulk invite CLI that turns ad-lead CSV files into magic-link signups',
        ar: 'أداة سطر أوامر للدعوات الجماعية تحوّل ملفات CSV لعملاء الحملات إلى تسجيلات عبر روابط سحرية',
      },
      {
        en: 'Jobseeker contact details gated for employers',
        ar: 'بيانات تواصل الباحثين عن عمل محجوبة لغير أصحاب العمل',
      },
    ],
    engineeringFocus: [
      {
        en: 'One scoring rule written in TypeScript and mirrored by a PostgreSQL function, a trigger-maintained indexed column and a parity script',
        ar: 'قاعدة تقييم واحدة مكتوبة بـTypeScript تقابلها دالة PostgreSQL، وعمود مفهرس يحدّثه مُشغِّل، وبرنامج يتحقّق من تطابقها',
      },
      {
        en: 'Security fix that replaced a render-only contact gate with a column-level grant allowlist in Postgres',
        ar: 'إصلاح أمني استبدل بحجبٍ يقع في العرض فقط قائمةَ صلاحيات على مستوى الأعمدة في Postgres',
      },
      {
        en: 'Invite CLI that is dry-run by default, idempotent through a sent-log, throttled, and stops cleanly on provider rate limits',
        ar: 'أداة الدعوات تعمل بوضع تجريبي افتراضيًا، وآمنة عند إعادة التشغيل عبر سجل الإرسال، ومحكومة المعدّل، وتتوقف بسلاسة عند حدود المزوّد',
      },
      {
        en: 'Production PDF parsing fixed across Next.js standalone bundling and an Alpine binary mismatch',
        ar: 'إصلاح تحليل ملفات PDF في بيئة التشغيل عبر حزم Next.js المستقلة وعدم توافق ثنائيات Alpine',
      },
    ],
    results: [
      {
        en: 'Talent listing moved from in-memory sorting of 2,000 rows to indexed database ordering',
        ar: 'انتقل عرض المواهب من ترتيب 2000 صف في الذاكرة إلى ترتيب مفهرس في قاعدة البيانات',
      },
      {
        en: '100 sampled production rows matched across all three score layers',
        ar: 'تطابقت 100 عيّنة من بيانات التشغيل عبر طبقات التقييم الثلاث',
      },
      {
        en: 'Invite batches finish in minutes, with safe reruns and no stranded accounts',
        ar: 'تنتهي دفعات الدعوات في دقائق، مع إعادة تشغيل آمنة ودون حسابات معلّقة',
      },
    ],
    stack: [
      'TypeScript',
      'Next.js',
      'Supabase',
      'PostgreSQL',
      'PostgREST',
      'Node.js',
      'pdf-parse',
      'Docker',
      'Railway',
    ],
    links: { writeups: 'https://belalkahlout.com/projects/onlinemihna' },
  },
  {
    slug: 'portfolio-cms',
    featured: false,
    category: 'web',
    status: 'production',
    team: { with: { en: 'Belal Alkahlout', ar: 'بلال الكحلوت' } },
    title: {
      en: 'Developer Portfolio CMS',
      ar: 'موقع أعمال بلوحة إدارة محتوى',
    },
    tagline: {
      en: 'A portfolio run from its own admin panel',
      ar: 'موقع أعمال يُدار من لوحة تحكم خاصة به',
    },
    summary: {
      en: 'A production developer portfolio with a full admin CMS. Projects, engineering write-ups and notes are managed from the admin panel and served as statically regenerated pages.',
      ar: 'موقع أعمال لمطوّر يعمل فعليًا، مع نظام إدارة محتوى كامل: المشاريع والمقالات الهندسية والملاحظات تُدار من لوحة التحكم وتُعرض كصفحات ثابتة تُحدّث تلقائيًا.',
    },
    role: { en: 'Co-developer', ar: 'مطوّر مشارك' },
    engineeringFocus: [
      {
        en: 'Next.js 16 incremental static regeneration with Supabase',
        ar: 'توليد ثابت تدريجي في Next.js 16 مع Supabase',
      },
      {
        en: 'A separate cookieless client for public reads keeps public pages static, while the cookie-aware client serves only the admin',
        ar: 'عميل منفصل بلا كوكيز للقراءات العامة يُبقي الصفحات العامة ثابتة، بينما يخدم العميل المدرك للكوكيز لوحة الإدارة وحدها',
      },
    ],
    stack: ['Next.js 16', 'TypeScript', 'Supabase'],
    links: { live: 'https://belalkahlout.com' },
  },
];

export const featuredProjects: Project[] = projects.filter((p) => p.featured);

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
