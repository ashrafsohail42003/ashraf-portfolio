# Ashraf Kahlout Portfolio — Build Spec

Dec 14, 2026 · @Ashraf Sohail Alkahlout

طريقة الاستخدام: افتح مستودع ashraf-portfolio في Claude Code، وأعطه هذا الملف (صدّره Markdown وضعه في جذر المستودع باسم PORTFOLIO\_SPEC.md)، ثم اطلب منه: Read PORTFOLIO\_SPEC.md and build the site exactly as specified.

## 1. Mission and working rules

Rebuild the existing `ashraf-portfolio` repo into a bilingual (English + Arabic with full RTL), production-grade portfolio for **Ashraf Kahlout — ML Engineer**. The section flow is modelled on moamen-yazouri-portfolio.vercel.app; the stats strip, open-to-work badge, notes feed, resume page and book-a-call button are modelled on belalkahlout.com. Copy structure and ideas only: no text, images or code from either site.

**Positioning (use everywhere):** an ML Engineer who understands AI from its mathematical roots, builds it to work, and explains it clearly. Tagline: *AI, without the black box.* / «ذكاء اصطناعي… بلا صندوق أسود».

### Working rules

1. Work on a new branch `redesign/v2`; commit after each phase in section 9.
2. All content lives in typed files under `src/content/`. Components never hardcode user-visible copy.
3. Every user-visible string exists in both `en` and `ar`. Arabic is Modern Standard Arabic; technical terms stay in English (RAG, LangChain, Gradient Descent).
4. Never invent facts, numbers, links or dates. This spec is complete: Ashraf will not supply photos or any further information. A field with no value is left out of the UI (no placeholder, no empty link).
5. Mobile-first. Check every section at 360px, 768px and 1280px, in both locales and both themes.
6. Keep the bundle light: visitors and the owner are on slow, unstable connections. No three.js, no custom cursor, no autoplay video.
7. Respect `prefers-reduced-motion`: every animation in section 7 has a no-motion fallback.

### Definition of done

- `npm run build` passes with zero TypeScript and ESLint errors.
- Lighthouse (mobile) scores ≥ 90 for Performance, Accessibility, Best Practices and SEO on `/en` and `/ar`.
- Every box in the section 9 checklist is ticked.

## 2. Tech stack and architecture

Keep the repo's Next.js 16 + React 19 + Tailwind CSS 4 base; replace the heavy 3D layer with i18n, theming and accessible UI primitives.

### Current repo state (initial commit)

- Single page `src/app/page.tsx` with `Hero`, `About`, `ProjectsBento`, `Skills`, `Experience`, `Contact`, `Navbar`, plus `HeroScene` (three.js), `TechSignals`, `ui/Cursor` and a Lenis smooth-scroll provider.
- Content is hardcoded inside components. The three projects use Unsplash placeholder images and link only to the GitHub profile.
- `public/Ashraf_Kahlout_Resume.pdf` is a plain-text file renamed to `.pdf`; it is not a valid PDF: delete it. The CV is the /resume page (4.17).
- Education entry says "2021 - 2026" and "GPA: 88%"; the correct values are in section 4.

### Dependencies

| Action | Packages |
| --- | --- |
| Keep | next 16, react 19, tailwindcss 4, framer-motion, lucide-react, clsx, tailwind-merge, babel-plugin-react-compiler, lenis (disabled under reduced motion) |
| Remove | three, @react-three/fiber, @react-three/drei, gsap, zustand (only if unused after the rewrite) |
| Add | next-intl, next-themes, shadcn/ui (Tabs, Dialog, Sheet, Tooltip, ToggleGroup), react-hook-form, zod, resend, gray-matter + next-mdx-remote (notes), @vercel/analytics |

Delete `HeroScene.tsx`, `ui/Cursor.tsx` and `TechSignals.tsx`.

### Routing and i18n

- Locales `en` (default) and `ar` with next-intl locale routing: `/en/...` and `/ar/...`; `/` redirects by `Accept-Language`, falling back to `en`. Use the request-interception file name the installed Next.js version expects (Next 16: `proxy.ts`).
- Routes: `/[locale]` (one-page portfolio), `/[locale]/projects/[slug]` (case studies for featured projects), `/[locale]/notes` and `/[locale]/notes/[slug]`, `/[locale]/resume`.
- `<html lang dir>` comes from the locale: `ar` → `dir="rtl"`.
- Use Tailwind logical utilities only (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`). Directional icons flip in RTL (`rtl:-scale-x-100`).
- UI strings live in `messages/en.json` and `messages/ar.json`; long content uses the `Localized` type below.

### Folder structure

```
src/
  app/[locale]/
    layout.tsx  page.tsx  opengraph-image.tsx
    projects/[slug]/page.tsx
    notes/page.tsx  notes/[slug]/page.tsx
    resume/page.tsx
  app/actions/contact.ts        # server action (Resend, optional)
  app/sitemap.ts  app/robots.ts
  components/
    layout/   Navbar, Footer, ScrollProgress, BackToTop, ThemeToggle, LocaleSwitch, IntroScreen
    sections/ Hero, StatsStrip, About, Journey, Expertise, Projects,
              Teaching, Research, Experience, SkillsStack, Certificates, NotesPreview, Contact
    ui/       shadcn primitives + SectionHeading, Eyebrow, Chip, Card,
              LogoMark, HeroEmblem, ProjectCover, ProjectArt, UnlearningDiagram
  content/
    profile.ts  stats.ts  journey.ts  expertise.ts  projects.ts  teaching.ts
    research.ts  experience.ts  education.ts  skills.ts  certificates.ts  contact.ts
    notes/*.mdx
  i18n/  routing.ts  request.ts
  lib/   utils.ts  types.ts
messages/ en.json  ar.json
public/
  certificates/ *.webp  *.pdf   # from portfolio-assets.zip; no photos, no CV file
```

### Content types

```ts
export type Localized = { en: string; ar: string };

export type Project = {
  slug: string;
  featured: boolean;
  category: 'ai' | 'research' | 'web' | 'tools';
  status: 'production' | 'in-progress' | 'completed' | 'research';
  team?: { with: Localized };   // shows the team badge; Team filter = projects with `team`
  title: Localized;
  tagline: Localized;
  summary: Localized;
  role: Localized;
  features?: Localized[];
  engineeringFocus?: Localized[];
  results?: Localized[];        // only the stated numbers in section 5
  stack?: string[];
  diagram?: 'rag' | 'unlearning'; // otherwise <ProjectCover /> is generated
  links: { live?: string; github?: string; writeups?: string; caseStudy?: boolean };
};

export type Certificate = {
  id: string;
  title: Localized;
  issuer: Localized;
  date?: string;                // ISO yyyy-mm or yyyy-mm-dd; undated sorts last
  hours?: number;
  category: 'ai-data' | 'web' | 'programming';
  image: string;                // /certificates/<id>.webp
  file?: string;                // /certificates/<id>.pdf
  verifyUrl?: string;
  credentialId?: string;
};
```

## 3. Brand and design system

Palette «شغف المنافسة»: deep navy for trust, ember orange for drive, warm sand for teaching warmth. Dark theme is the default; light theme is a full equal, toggled with next-themes (`class` strategy, respects system preference).

### Color tokens (CSS variables in `globals.css`, exposed to Tailwind 4 via `@theme`)

| Token | Dark (default) | Light | Use |
| --- | --- | --- | --- |
| `--bg` | #08152A | #FFF6EE | Page background |
| `--surface` | #0D2340 | #FFFFFF | Cards, dialogs, navbar |
| `--surface-2` | #12305A | #F7EBDD | Chips, tabs, inputs |
| `--border` | #1C3355 | #E8D9C7 | Hairlines (1px) |
| `--text` | #FFF6EE | #0D2340 | Body text and headings |
| `--text-muted` | #A9B4C6 | #5E6470 | Secondary text |
| `--accent` | #F0642A | #C2410C | Eyebrows, highlights, the cube mark, active states |
| `--accent-fg` | #08152A | #FFFFFF | Text on accent buttons |
| `--link` | #7EA6E8 | #2B5BA8 | Inline links |

Checked contrast: text on bg 17:1 (dark) and 14.8:1 (light); muted 8.7:1 and 5.6:1; accent on dark bg 5.7:1; navy text on ember button 5.7:1; white on #C2410C 5.2:1; link 7.4:1 and 6.2:1. Never set body-size text in #F0642A on a light background (3:1).

### Typography (next/font/google, `display: swap`)

| Role | Font | Notes |
| --- | --- | --- |
| English text and headings | IBM Plex Sans | 400 / 500 / 600 |
| Arabic text and headings | IBM Plex Sans Arabic | 400 / 500 / 600; load only on `/ar` |
| Eyebrows, code, numbers | IBM Plex Mono | 400 / 500 |

Scale: hero name `clamp(2.5rem, 6vw, 4.5rem)`, section headings `clamp(2rem, 4vw, 3rem)`, body 1rem / line-height 1.7 (Arabic 1.85). Arabic text never uses letter-spacing or uppercase.

### Signature elements

- **Logo mark:** a cube drawn as a node graph — a 3D neural lattice — in `--accent`, depth carried by node scale and opacity alone. Inline SVG components `<CubeGraph />` (geometry) and `<LogoMark />` (geometry on its rounded tile); also used as favicon and in the OG image.
- **Eyebrow label** above every section heading: a 24px accent line, then the label in Plex Mono, 12px, accent color, wide tracking in English only (e.g. `— PROJECTS` / `— المشاريع`).
- **Two-tone headings:** first line `--text`, second line `--accent` (e.g. "From equations / to working AI.").
- **Whiteboard highlight:** key phrases get a hand-drawn ember underline (inline SVG stroke, animated once on reveal). This is the "teaching" signature.
- **Background:** 24px dot grid at 6% opacity plus two soft radial ember glows (top-end corner and behind the hero emblem) at ≤ 12% opacity. Pure CSS, no images.

### Components

- Radius: cards 16px, buttons and inputs 10px, chips full pill.
- Cards: `--surface` with 1px `--border`; hover raises border to accent at 40% and lifts 2px. No heavy shadows, no glassmorphism blur on large areas.
- Buttons: primary = `--accent` background + `--accent-fg` text; secondary = transparent with 1px border; icon buttons 40px with visible focus ring (2px accent outline, 2px offset).
- Chips (tech tags): Plex Mono 12px on `--surface-2`.
- Max content width 1200px, section vertical padding 96px desktop / 64px mobile.

## 4. Page structure and copy

The home page renders blocks 4.0–4.16 in this order; 4.17 is a separate page. Copy below is final; Arabic is the approved wording, not a draft to re-translate.

### 4.0 Intro screen

First visit per session only (`sessionStorage`), max 1.6s: the cube mark scales in, then the name fades up and the screen lifts away. Skipped entirely under reduced motion. Never blocks content for crawlers (render the page underneath).

### 4.1 Navbar (sticky)

Logo mark + name, links, locale switch (`EN` / `ع`), theme toggle, primary button. Mobile: links move into a shadcn `Sheet`. A 2px ember scroll-progress bar sits on the navbar's bottom edge.

| Item | EN | AR |
| --- | --- | --- |
| Links | About · Journey · Projects · Teaching · Research · Certificates · Notes · Contact | نبذة · المسيرة · المشاريع · التدريس · البحث · الشهادات · الملاحظات · تواصل |
| Button | Let's talk | لنتحدّث |

### 4.2 Hero

Two columns on desktop (text start, emblem end), stacked on mobile. No photo of Ashraf appears anywhere on the site.

| Element | EN | AR |
| --- | --- | --- |
| Status badge (pulsing dot) | Open to remote ML / LLM roles | متاح لفرص عن بُعد في ML وLLM |
| Eyebrow | ML Engineer · Gaza, Palestine | مهندس تعلّم آلي · غزة، فلسطين |
| Name (2nd word in accent) | Ashraf Kahlout | أشرف الكحلوت |
| Rotating line | I build → RAG assistants · LLM agents · ML models that ship · explanations that land | أبني ← مساعدات RAG · وكلاء LLM · نماذج تعلّم آلي تعمل فعلًا · شروحات تصل |
| Intro | I'm an ML Engineer with roots in mathematics. I build LLM and RAG systems that work in the real world, teach machine learning and linear algebra in Arabic, and research how AI systems can truly forget. | مهندس تعلّم آلي جذوري في الرياضيات. أبني أنظمة LLM وRAG تعمل في الواقع، وأدرّس تعلّم الآلة والجبر الخطي بالعربية، وأبحث في كيف تنسى أنظمة الذكاء الاصطناعي فعلًا. |
| Buttons | View my work · View CV (opens /resume) | شاهد أعمالي · السيرة الذاتية |
| Foundations card | built on › Linear Algebra › Statistics › Optimization › Probability | مبني على › الجبر الخطي › الإحصاء › التحسين › الاحتمالات |

Emblem: the cube mark centered on an ember disc, two thin orbit rings, and four floating chips (Python, LangChain, NumPy, Next.js). The foundations card is styled like a terminal (Plex Mono, `›` prompts) and overlaps the emblem's bottom-start corner.

### 4.3 Stats strip

Four stats under the hero. Values marked *computed* come from `content/` so they never drift.

| Value | EN label | AR label |
| --- | --- | --- |
| Hours → seconds | RAG answer time at IUG | زمن الإجابة في نظام RAG بالجامعة |
| 3 → 4.7 | RAG performance rating | تقييم أداء نظام RAG |
| 850+ (*computed*: sum of certificate hours, floored to 50) | certified training hours | ساعة تدريب موثّقة |
| 5 (*computed*: certificates count) | certificates, incl. Stanford × DeepLearning.AI | شهادات، منها Stanford × DeepLearning.AI |

In Arabic the arrows point left (←): «ساعات ← ثوانٍ»، «3 ← 4.7».

### 4.4 About

| Element | EN | AR |
| --- | --- | --- |
| Eyebrow | About | نبذة |
| Heading | From equations / to working AI. | من المعادلة / إلى ذكاء اصطناعي يعمل. |
| Paragraph 1 | My story with mathematics began when a teacher told me I was the smartest student he had ever taught. I competed in city-level math competitions throughout school, and the question I kept asking, "why does this work?", is the one I now ask of every model I build. | بدأت قصتي مع الرياضيات حين قال لي معلّم إنني أذكى طالب درّسه. نافست في مسابقات الرياضيات على مستوى المدينة طوال سنوات المدرسة، والسؤال الذي لازمني حينها، «لماذا يعمل هذا؟»، هو نفسه الذي أطرحه اليوم على كل نموذج أبنيه. |
| Paragraph 2 | In Gaza, on an unstable connection and a modest laptop, I built a RAG assistant for the Islamic University of Gaza. Students and staff now get answers in seconds instead of hours. During the war I volunteered in data work for patients and medical studies, and learned that a model is worth only the difference it makes to people. | في غزة، بإنترنت متقطع وجهاز متواضع، بنيت للجامعة الإسلامية مساعد RAG يحصل منه الطلاب والموظفون على إجاباتهم في ثوانٍ بدل ساعات. وخلال الحرب تطوّعت في العمل على البيانات لخدمة المرضى والدراسات الطبية، فتعلّمت أن قيمة أي نموذج في أثره على الناس. |
| "Currently" list | MSc Computer Engineering (AI-focused), Islamic University of Gaza — expected May 2027 · Building an Arabic Machine Learning diploma · Researching identity unlearning in biometric systems | ماجستير هندسة الحاسوب (بتركيز على الذكاء الاصطناعي)، الجامعة الإسلامية بغزة — التخرّج المتوقع مايو 2027 · أبني دبلومة تعلّم الآلة بالعربية · أبحث في نسيان الهوية في أنظمة القياسات الحيوية |

### 4.5 Featured case study

One wide card: inline SVG pipeline diagram (Student/staff question → Access control → Retriever over university documents → LLM via LangChain → Answer), then the copy. Keep the diagram at exactly these five steps; add no components.

| Element | EN | AR |
| --- | --- | --- |
| Eyebrow | Featured case study | دراسة حالة مميّزة |
| Title | Hours to seconds: a RAG assistant for a university | من ساعات إلى ثوانٍ: مساعد RAG لجامعة |
| Body | Students and staff at the Islamic University of Gaza waited hours for answers. I built a RAG assistant with permission controls, so each user gets accurate answers from the documents they are allowed to see. Answers now arrive in seconds, and the performance rating rose from 3 to 4.7. | كان طلاب الجامعة الإسلامية بغزة وموظفوها ينتظرون ساعات للحصول على إجابة. بنيت مساعد RAG بنظام صلاحيات، فيحصل كل مستخدم على إجابات دقيقة من المستندات المسموح له بها. صارت الإجابة تصل في ثوانٍ، وارتفع تقييم الأداء من 3 إلى 4.7. |
| Button | Read the case study | اقرأ دراسة الحالة |

### 4.6 Journey (vertical timeline, 5 steps)

Heading: "From competitions / to research." / «من المسابقات / إلى البحث.» — Eyebrow: Journey / المسيرة.

| # | Tag (EN / AR) | Title | Body EN | Body AR |
| --- | --- | --- | --- | --- |
| 01 | Foundations / الأساس | Mathematics / الرياضيات | Competed in city-level math competitions throughout school. | نافست في مسابقات الرياضيات على مستوى المدينة طوال سنوات المدرسة. |
| 02 | Degree / الشهادة | BSc Computer Engineering, IUG / بكالوريوس هندسة الحاسوب | Islamic University of Gaza, 2021–2025. Graduated November 2025 with a GPA of 87.9%. | الجامعة الإسلامية بغزة، 2021–2025. تخرّجت في نوفمبر 2025 بمعدل 87.9%. |
| 03 | Web engineering / هندسة الويب | React & Next.js | Gaza Sky Geeks: 90-hour React & Next.js training and 100-hour Advanced React Pro. Frontend Engineering Specialist (Feb–Jun 2025), then Software Engineer Intern at Future Tech Solutions (Jul–Dec 2025). | تدريب React وNext.js لمدة 90 ساعة، ثم Advanced React Pro لمدة 100 ساعة في Gaza Sky Geeks. عملت متخصصًا في هندسة الواجهات (فبراير–يونيو 2025)، ثم متدربًا كمهندس برمجيات في Future Tech Solutions (يوليو–ديسمبر 2025). |
| 04 | Machine learning / تعلّم الآلة | From models to production / من النماذج إلى التشغيل | Supervised Machine Learning (Stanford × DeepLearning.AI, Apr 2026), Axsos Academy Data Science & ML Bootcamp (660 hours, Aug 2026), and the RAG assistant for IUG. | مساق Supervised Machine Learning من Stanford × DeepLearning.AI (أبريل 2026)، ومعسكر علوم البيانات وتعلّم الآلة في Axsos Academy (660 ساعة، أغسطس 2026)، ومساعد RAG للجامعة. |
| 05 | Research & teaching / البحث والتدريس | Going deeper / نحو العمق | MSc Computer Engineering with AI-focused coursework (expected May 2027), research on identity unlearning, and teaching linear algebra and ML in Arabic. | ماجستير هندسة الحاسوب بمساقات مركّزة على الذكاء الاصطناعي (التخرّج المتوقع مايو 2027)، وبحث في نسيان الهوية، وتدريس الجبر الخطي وتعلّم الآلة بالعربية. |

### 4.7 Expertise (shadcn Tabs)

Heading "What I work with" / «أدواتي في العمل». Use exactly these lists.

| Tab (EN / AR) | Items |
| --- | --- |
| LLMs & RAG / LLM وRAG | Retrieval-augmented generation, LangChain, permission-aware retrieval, prompt design, agentic workflows |
| Machine learning / تعلّم الآلة | Regression, classification, trees & ensembles, neural networks, unsupervised learning, time-series analysis, machine unlearning |
| Math & data / الرياضيات والبيانات | Linear algebra, statistics, probability, optimization, NumPy, pandas, data mining |
| Web / الويب | React 19, Next.js, TypeScript, Tailwind CSS, Material UI, Supabase, PostgreSQL, Chrome extensions |
| Tools / الأدوات | Python, Git & GitHub, Google Colab, Kaggle, Claude Code, Vercel |

### 4.8 Projects

Eyebrow Projects / المشاريع; heading "Selected work" / «أعمال مختارة». Filters (ToggleGroup): All · AI & LLM · Research · Web · Tools · Team / الكل · الذكاء الاصطناعي · البحث · الويب · الأدوات · مشاريع الفريق, with a live count ("6 projects" / «6 مشاريع»). Show 6, then a "More projects (N)" / «مشاريع أخرى (N)» button.

Card: generated cover or diagram → number · category · status badge → title → tagline → role → 2-line summary → up to 6 chips (+N) → buttons Live demo / GitHub / Details (عرض مباشر / GitHub / التفاصيل). Hide any button whose link is missing. Details opens a Dialog with Features (المزايا), Engineering focus (التركيز الهندسي), Results (النتائج) and the full stack. Featured projects also link to `/projects/[slug]`. Data: section 5.

Covers: there are no screenshots and none will be added. Each card gets a generated SVG cover (`<ProjectCover />`): `--surface` background, dot grid, a large lucide icon for the category, the project title in Plex Mono, and an ember corner accent. Featured projects use their diagrams instead. Team projects (5.9–5.11) show a badge "Team project · with Belal Alkahlout" / «مشروع فريق · مع بلال الكحلوت», and the Team filter shows only them.

### 4.9 Teaching (new section)

Eyebrow Teaching / التدريس; heading "Explaining is / part of the work." / «الشرح / جزء من العمل.» Four cards, each with a small whiteboard-style SVG doodle.

| Card | EN | AR |
| --- | --- | --- |
| Linear Algebra 1 | Trainer for Saudi university students with MET Academy. Recorded explanations from Larson & Falvo's *Elementary Linear Algebra*, plus a Telegram study community. | مدرّب الجبر الخطي 1 لطلاب جامعات سعوديين مع أكاديمية MET، بشروحات مسجّلة من كتاب Larson & Falvo ومجتمع دراسي على تيليجرام. |
| Machine Learning Diploma (Arabic) | A 20-week ML program for Arab students. The Supervised Learning course is complete and offered free to university students; Unsupervised Learning is in progress, with preparatory courses in math foundations and data for ML. | برنامج تعلّم آلة مدته 20 أسبوعًا للطلاب العرب. اكتمل مساق Supervised Learning ويُقدّم مجانًا لطلاب الجامعات، والعمل جارٍ على Unsupervised Learning، مع مساقين تمهيديين في أساسيات الرياضيات والبيانات. |
| Network Fundamentals (CEN1501) | Tutoring first-year computer engineering students, explaining live with a stylus on a touchscreen. | شرح مساق أساسيات الشبكات لطلاب السنة الأولى في هندسة الحاسوب، بالكتابة المباشرة بالقلم الرقمي. |
| @ashraf.quantum | Quantum computing explained from its mathematical roots, on Instagram. | الحوسبة الكمّية مشروحة من جذورها الرياضية على إنستغرام. |

### 4.10 Research

Eyebrow Research / البحث; heading "Can a model / truly forget you?" / «هل ينساك النموذج / فعلًا؟». One paper card using the `identity-unlearning` project data (section 5): title, status badge, plain-language question, datasets, method chips, and a disabled "Preprint coming soon" / «النسخة الأولية قريبًا» label (not a dead link). Do not show result numbers until Ashraf adds them.

### 4.11 Experience and education

Eyebrow Experience / الخبرة; heading "Professional experience" / «الخبرة المهنية». Newest first; each entry: role, organization, type, location, dates, 1–2 lines, chips.

| Role | Organization | Dates | Location | Line (EN) |
| --- | --- | --- | --- | --- |
| Linear Algebra Trainer | MET Academy | Current | Remote | Recorded lessons and a study community for Saudi university students. |
| Co-developer (team with Belal Alkahlout) | CSHub · OnlineMihna · Portfolio CMS | — | Remote | Full-stack work on Next.js and Supabase products: a learning community, a talent platform and a portfolio CMS. |
| Freelance AI & Web Developer | Mostaql · Khamsat · Freelancer.com | — | Remote | AI and web projects for clients on Arab freelance platforms. |
| Software Engineer Intern | Future Tech Solutions | Jul 2025 – Dec 2025 | Remote | Built Next.js interfaces with Supabase data layers in an agile project team. |
| Frontend Engineering Specialist | Freelance / self-employed | Feb 2025 – Jun 2025 | Gaza | Built reusable React component libraries and scalable folder architectures. |

Education (two cards under experience):

- **MSc Computer Engineering** (AI-focused coursework) — Islamic University of Gaza — expected May 2027. Highlights: Supervised Machine Learning, Data Mining. / ماجستير هندسة الحاسوب (مساقات مركّزة على الذكاء الاصطناعي).
- **BSc Computer Engineering** — Islamic University of Gaza — 2021–2025, graduated November 2025, GPA 87.9%. / بكالوريوس هندسة الحاسوب، المعدل 87.9%.

Arabic lines for experience: translate the EN lines into MSA with the same facts, keeping product names in English.

### 4.12 Skills & stack

Eyebrow Toolkit / الأدوات; heading "Skills & stack" / «المهارات والتقنيات». A big counter (computed: unique items in `skills.ts`) with label "technologies & practices" / «تقنية وممارسة», then category cards with item counts, reusing the 4.7 lists.

### 4.13 Certificates

Eyebrow Certificates / الشهادات; heading "Certificates & training" / «الشهادات والتدريب». Filters: All · AI & Data · Web · Programming / الكل · الذكاء الاصطناعي والبيانات · الويب · البرمجة. Card: thumbnail (click opens a Dialog lightbox), title, issuer, date, hours badge, buttons "View certificate" / «عرض الشهادة» (opens the PDF if present, else the image) and "Verify" / «التحقّق» (only when `verifyUrl` exists). Newest first. Data: section 6.

### 4.14 Lab notes (feed)

Eyebrow Lab notes / دفتر المختبر; heading "Notes from building / and teaching." / «ملاحظات من البناء / والتدريس.» Shows the 3 newest MDX notes; "All notes" / «كل الملاحظات» links to `/notes`, which has tag filters: Case study · Lesson · Research · Teaching / دراسة حالة · درس مستفاد · بحث · تدريس.

Note frontmatter: `title`, `titleAr`, `date`, `tag`, `summary`, `summaryAr`, `lang` (`en` | `ar` | `both`), `draft`. Ship the notes system with no notes: this section, the `/notes` page and the nav link stay hidden until the first note with `draft: false` exists. Never write notes on Ashraf's behalf.

### 4.15 Contact

| Element | EN | AR |
| --- | --- | --- |
| Eyebrow | Contact | تواصل |
| Heading | Let's build / AI that works. | لنبنِ معًا / ذكاءً اصطناعيًا يعمل. |
| Text | A role, a project, or a question about ML: my inbox is open. Send a message here or reach me on any channel below. | فرصة عمل، أو مشروع، أو سؤال عن تعلّم الآلة: بريدي مفتوح. أرسل رسالتك هنا أو تواصل معي عبر أي قناة بالأسفل. |
| Location | Gaza, Palestine · Local time HH:MM (Asia/Gaza, live) | غزة، فلسطين · التوقيت المحلي |
| Form title | Send a message | أرسل رسالة |
| Fields | Your name · Email · Message (0 / 2000) | اسمك · البريد الإلكتروني · الرسالة (0 / 2000) |
| Submit / success / error | Send message · Thanks, your message is on its way. · Couldn't send. Try again or email me directly. | إرسال · شكرًا، وصلتني رسالتك. · تعذّر الإرسال. حاول مجددًا أو راسلني مباشرة على البريد. |

Channels (cards with icon, label, value, external-link icon): Email `ashrafsohail942003@gmail.com` (with copy button), LinkedIn `linkedin.com/in/ashraf-kahlout-2b9932340`, GitHub `github.com/ashrafsohail42003`, Mostaql `mostaql.com/u/ashraf_kahlout`, Upwork `upwork.com/freelancers/~0175d6424567685f6f`, Instagram `instagram.com/ashraf.quantum`. No phone number, WhatsApp or booking link.

Form: react-hook-form + zod (name 2–80 chars, valid email, message 10–2000), hidden honeypot field, server action `app/actions/contact.ts` sending through Resend (`RESEND_API_KEY`; `CONTACT_TO` defaults to `ashrafsohail942003@gmail.com`). Validation messages in both languages. Rate-limit to 3 submissions per IP per hour. If `RESEND_API_KEY` is not set, do not render the form; the channel cards stay.

### 4.16 Footer and floating controls

Footer: logo mark, "Ashraf Kahlout — ML Engineer", tagline *AI, without the black box.* / «ذكاء اصطناعي… بلا صندوق أسود»; columns Navigate / Connect / Resources (CV, Notes); "© 2026 Ashraf Kahlout"; "Built with Next.js, TypeScript & Tailwind CSS"; locale switch. Floating back-to-top button (bottom-end) with an ember progress ring showing scroll position; appears after 600px.

### 4.17 Resume page (`/[locale]/resume`)

A print-friendly web CV built from the same `content/` data: header with contacts, summary, experience, education, projects (featured only), certificates, skills. One button: Save as PDF / «حفظ كملف PDF» (calls window.print()). This page is the only CV; there is no static CV file. `@media print` hides nav and backgrounds.

## 5. Projects data (`src/content/projects.ts`)

Eleven projects in display order; the first two are featured. Projects 5.9–5.11 are team projects built with Belal Alkahlout: their cards carry a "Team project · with Belal Alkahlout" badge and credit him. Translate Features and Engineering focus into MSA Arabic with technical terms in English. No screenshots exist and none will be added: every card uses a generated cover (4.8).

### 5.1 IUG RAG Assistant — featured · ai · production

- **Title:** IUG RAG Assistant / مساعد الجامعة الإسلامية الذكي (RAG)
- **Tagline:** Permission-aware answers for students and staff / إجابات دقيقة بصلاحيات لطلاب الجامعة وموظفيها
- **Summary:** use the 4.5 body text (EN and AR).
- **Role:** Developer / المطوّر
- **Features:** Answers questions from students and employees using university documents · Role-based permissions: each user retrieves only documents allowed for their role · Replaces slow manual replies with instant answers
- **Engineering focus:** Retrieval pipeline built with LangChain · Access control enforced at retrieval time, not only in the UI · Measured impact through the performance rating
- **Results:** Answer time: hours → seconds · Performance rating: 3 → 4.7
- **Stack:** Python, LangChain
- **Visual:** `diagram: 'rag'` (same SVG as 4.5)
- **Links:** case study page only; no public demo or repo (internal university system)

### 5.2 Template Deletion Is Not Erasure — featured · research · research

- **Title:** Template Deletion Is Not Erasure: Identity-Level Membership Leakage and Exact Unlearning in Discriminant Biometric Back-Ends / حذف القالب ليس محوًا: تسرّب العضوية على مستوى الهوية والنسيان الدقيق في أنظمة القياسات الحيوية
- **Tagline:** Does deleting your face template really make a system forget you? / هل ينساك النظام فعلًا حين يُحذف قالب وجهك؟
- **Summary EN:** When a person asks a biometric system to delete their template, their identity can still leak. This paper measures identity-level membership leakage that remains after deletion, and proposes exact, closed-form unlearning for PCA/LDA-type back-ends.
- **Summary AR:** حين يطلب شخص من نظام قياسات حيوية حذف قالبه، قد تبقى هويته قابلة للاستنتاج. يقيس هذا البحث تسرّب العضوية على مستوى الهوية بعد الحذف، ويقترح نسيانًا دقيقًا بصيغة مغلقة لأنظمة من نوع PCA/LDA.
- **Role:** Author, MSc research / المؤلف، بحث ماجستير
- **Engineering focus:** Identity-level membership inference after template deletion · Exact closed-form unlearning for discriminant back-ends · Experiments on LFW and CelebA with free Kaggle and Colab GPUs
- **Status badge:** In preparation for journal submission / قيد الإعداد للنشر في مجلة محكّمة
- **Stack chips:** Python, NumPy, PCA, LDA, LFW, CelebA, Kaggle, Google Colab
- **Visual:** `diagram: 'unlearning'` (enroll → delete template → membership test → exact unlearning)
- **Links:** none until a preprint exists. No result numbers on the site until Ashraf adds them.

### 5.3 MONEYLENS — web

- **Title:** MONEYLENS
- **Tagline:** A decision dashboard for freelancers / لوحة قرارات مالية للمستقلين
- **Summary EN:** A competition app that brings weather, currency rates and stock analytics together, with a Decision Lab that helps freelancers weigh financial choices.
- **Summary AR:** تطبيق مسابقة يجمع الطقس وأسعار العملات وتحليلات الأسهم في مكان واحد، مع «مختبر القرار» الذي يساعد المستقلين على المفاضلة بين خياراتهم المالية.
- **Features:** Weather, currency and stock modules · Decision Lab for freelancers
- **Stack:** Next.js, TypeScript, Claude Code
- **Links:** none (the card shows no link buttons)

### 5.4 Mostaql Radar — tools

- **Title:** Mostaql Radar / رادار مستقل
- **Tagline:** Instant alerts for new freelance projects / تنبيه فوري بمشاريع مستقل الجديدة
- **Summary EN:** A Chrome extension that watches Mostaql for new projects and fires a desktop notification, so I can bid early without keeping the site open.
- **Summary AR:** إضافة كروم تراقب منصة مستقل وترسل إشعارًا على سطح المكتب عند نشر مشروع جديد، فأقدّم عرضي مبكرًا دون إبقاء الموقع مفتوحًا.
- **Engineering focus:** Lean scope by design: background checks, native Windows notification, no extra services
- **Stack:** Chrome Extensions API, JavaScript
- **Links:** none (the card shows no link buttons)

### 5.5 AI Lesson Video Pipeline — ai · in-progress

- **Title:** AI Lesson Video Pipeline / خط إنتاج فيديوهات الدروس بالذكاء الاصطناعي
- **Tagline:** From a teacher's voice to a whiteboard explainer / من صوت المعلّم إلى شرح على السبورة
- **Summary EN:** Turns recorded lesson audio and the textbook into an explainer video: organized ideas, pen-on-whiteboard writing, and 3D segments that lift off the board and return. Built for the Palestinian grade-12 biology curriculum.
- **Summary AR:** يحوّل تسجيل الدرس الصوتي والكتاب المدرسي إلى فيديو شرح: أفكار منظّمة، وكتابة بالقلم على السبورة، ومقاطع ثلاثية الأبعاد تخرج من السبورة وتعود إليها. مبني لمنهاج العلوم الحياتية للصف الثاني عشر الفلسطيني.
- **Features:** Cleaned, trimmed audio paced to the video · Clear Arabic handwriting with English scientific terms · A hook at the start of each lesson
- **Stack:** none listed (no chips)
- **Links:** none (the card shows no link buttons)

### 5.6 E-Commerce Core — web (from the current repo)

- **Tagline:** Multi-store storefront / متجر إلكتروني متعدد المتاجر
- **Summary EN:** A multi-store e-commerce front end with smart search and filters, a modular cart and a buyer dashboard.
- **Summary AR:** واجهة متجر إلكتروني متعدد المتاجر ببحث ذكي وفلاتر، وسلّة شراء مرنة، ولوحة تحكم للمشتري.
- **Engineering focus:** App Router architecture · Context-based state management · Reusable UI components · SEO-ready pages
- **Stack:** Next.js, React, Tailwind CSS, Material UI
- **Links:** none; drop the Unsplash image and use a generated cover

### 5.7 StudyMate — web (from the current repo)

- **Tagline:** Academic planner for students / منظّم دراسي للطلاب
- **Summary EN:** Helps students manage deadlines, grades and study resources in one place.
- **Summary AR:** يساعد الطلاب على إدارة المواعيد النهائية والدرجات ومصادر الدراسة في مكان واحد.
- **Engineering focus:** Supabase real-time database · Personalized scheduling · Modular UI
- **Stack:** React, Supabase
- **Links:** none (the card shows no link buttons)

### 5.8 LOCKED\_IN — tools (from the current repo)

- **Tagline:** Secure task manager / مدير مهام آمن
- **Summary EN:** A task manager with secure authentication and a folder-based workspace.
- **Summary AR:** تطبيق لإدارة المهام بتسجيل دخول آمن ومساحة عمل منظّمة في مجلدات.
- **Engineering focus:** Secure auth · Folder system logic · Responsive dashboard
- **Stack:** Next.js, PHP
- **Links:** none (the card shows no link buttons)

### 5.9 CSHub — team project · web · production

- **Team:** built with Belal Alkahlout (founder) / مشروع فريق مع بلال الكحلوت (المؤسّس)
- **Title:** CSHub
- **Tagline:** A community learning platform for CS students / منصة تعلّم مجتمعية لطلاب علوم الحاسوب
- **Summary EN:** A learning platform for computer science students who lack strong university resources, starting with students in Gaza. It brings a community feed, free and paid courses with labs, and a paid micro-task marketplace into one place.
- **Summary AR:** منصة تعلّم لطلاب علوم الحاسوب الذين تنقصهم موارد جامعية قوية، وتبدأ بطلاب غزة. تجمع في مكان واحد مجتمعًا للنقاش، ودورات مجانية ومدفوعة مع مختبرات، وسوقًا لمهام صغيرة مدفوعة.
- **Role:** Co-developer / مطوّر مشارك
- **Features:** Community feed for questions and discussion · Instructor-led courses, free and paid, with labs · Micro-task marketplace with up to three contributors per task · Guided learning pathways
- **Engineering focus:** Next.js as the backend (Server Components, Server Actions, Route Handlers) on Supabase, with no separate service · Authorization enforced in four layers: edge middleware, server layouts, every privileged action, and Postgres Row-Level Security · End-to-end TypeScript from Supabase-generated types · Plain SQL migrations, no ORM; decisions recorded as ADRs
- **Stack:** TypeScript, React, Next.js, Supabase, PostgreSQL, Zod, Tailwind CSS, shadcn/ui, Vercel
- **Links:** live `https://cshub.io` · GitHub `https://github.com/Belal-sk99/cshub`

### 5.10 OnlineMihna — team project · web · production

- **Team:** built with Belal Alkahlout / مشروع فريق مع بلال الكحلوت
- **Title:** OnlineMihna
- **Tagline:** A talent platform for jobseekers and employers / منصة مواهب تربط الباحثين عن عمل بأصحاب العمل
- **Summary EN:** A jobseeker and employer platform with public talent profiles, CV autofill from uploaded PDFs, and tooling that turns ad-campaign leads into signed-up users.
- **Summary AR:** منصة تربط الباحثين عن عمل بأصحاب العمل، فيها ملفات مواهب عامة، وتعبئة تلقائية للسيرة الذاتية من ملف PDF، وأدوات تحوّل عملاء الحملات الإعلانية إلى مستخدمين مسجّلين.
- **Role:** Co-developer / مطوّر مشارك
- **Features:** Profile Quality Score (0–100) that ranks complete, verified profiles first · CV autofill from PDF uploads · Bulk invite CLI that turns ad-lead CSV files into magic-link signups · Jobseeker contact details gated for employers
- **Engineering focus:** One scoring rule written in TypeScript and mirrored by a PostgreSQL function, a trigger-maintained indexed column and a parity script · Security fix that replaced a render-only contact gate with a column-level grant allowlist in Postgres · Invite CLI that is dry-run by default, idempotent through a sent-log, throttled, and stops cleanly on provider rate limits · Production PDF parsing fixed across Next.js standalone bundling and an Alpine binary mismatch
- **Results:** Talent listing moved from in-memory sorting of 2,000 rows to indexed database ordering · 100 sampled production rows matched across all three score layers · Invite batches finish in minutes, with safe reruns and no stranded accounts
- **Stack:** TypeScript, Next.js, Supabase, PostgreSQL, PostgREST, Node.js, pdf-parse, Docker, Railway
- **Links:** no public demo. One link button "Engineering write-ups" / «التفاصيل الهندسية» → `https://belalkahlout.com/projects/onlinemihna`

### 5.11 Developer Portfolio CMS — team project · web · production

- **Team:** built with Belal Alkahlout / مشروع فريق مع بلال الكحلوت
- **Title:** Developer Portfolio CMS / موقع أعمال بلوحة إدارة محتوى
- **Tagline:** A portfolio run from its own admin panel / موقع أعمال يُدار من لوحة تحكم خاصة به
- **Summary EN:** A production developer portfolio with a full admin CMS. Projects, engineering write-ups and notes are managed from the admin panel and served as statically regenerated pages.
- **Summary AR:** موقع أعمال لمطوّر يعمل فعليًا، مع نظام إدارة محتوى كامل: المشاريع والمقالات الهندسية والملاحظات تُدار من لوحة التحكم وتُعرض كصفحات ثابتة تُحدّث تلقائيًا.
- **Role:** Co-developer / مطوّر مشارك
- **Engineering focus:** Next.js 16 incremental static regeneration with Supabase · A separate cookieless client for public reads keeps public pages static, while the cookie-aware client serves only the admin
- **Stack:** Next.js 16, TypeScript, Supabase
- **Links:** live `https://belalkahlout.com`

Not included: freelance bids that were not delivered, the delivery app, «أغراضي» and the fiqh book app.

## 6. Certificates data (`src/content/certificates.ts`)

Five certificates, 858 certified hours in total. The image and PDF files come in `portfolio-assets.zip` (sent with this spec): unzip it at the repo root so the files land in `public/certificates/`.

| id | Title (EN / AR) | Issuer | Date | Hours | Category | Verify / ID | Files |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `axsos-ds-ml-bootcamp` | Data Science and Machine Learning Bootcamp / معسكر علوم البيانات وتعلّم الآلة | Axsos Academy | 2026-08-04 | 660 | ai-data | Certificate ID `w3qyfxeaxt` | .webp, .pdf |
| `coursera-supervised-ml` | Supervised Machine Learning: Regression and Classification / تعلّم الآلة الموجّه: الانحدار والتصنيف | DeepLearning.AI & Stanford University (Coursera) | 2026-04-26 | — | ai-data | [coursera.org/verify/FJF8JVXV9KOS](https://coursera.org/verify/FJF8JVXV9KOS) | .webp, .pdf |
| `gsg-react-pro-100h` | Advanced React Pro Training / تدريب Advanced React Pro | Gaza Sky Geeks × Mercy Corps | 2026-01 | 100 | web | — | .webp |
| `gsg-react-nextjs-90h` | React & Next.js Training / تدريب React وNext.js | Gaza Sky Geeks × Mercy Corps | — (no date shown) | 90 | web | — | .webp |
| `educational-gate-python-l1` | Python Programming, Level 1 / برمجة Python — المستوى الأول | The Educational Gate / البوابة التعليمية | 2026-02 (course Jan 18 – Feb 15) | 8 | programming | — | .webp |

Extra lines shown in the certificate dialog:

- **Axsos:** Competencies: data science fundamentals, introduction to ML, intermediate ML, time-series analysis. 660 clock hours, online, part time. / الكفايات: أساسيات علوم البيانات، مقدمة في تعلّم الآلة، تعلّم الآلة المتوسط، تحليل السلاسل الزمنية.
- **Coursera:** Taught by Andrew Ng; identity verified by Coursera. / بتدريس Andrew Ng، وهوية المتعلّم مؤكّدة من Coursera.

Rules:

- Sort newest first; undated entries go last.
- `next/image` with `sizes`, lazy loading, and a fixed aspect-ratio frame (the Python certificate is portrait A4; render it with `object-contain` on a sand background).
- The stats strip (4.3) and certificate count read from this file.
- To add a certificate later: drop `<id>.webp` (and `<id>.pdf` if any) into `public/certificates/` and add one object to the array. Nothing else changes.

## 7. Motion and interactions

Motion is calm and purposeful: one entrance per element, nothing loops except the status dot and the orbit. All motion uses Framer Motion with `useReducedMotion()`; the fallback for every item is "show final state instantly".

| Element | Behaviour | Timing |
| --- | --- | --- |
| Intro screen | cube mark scales in, name fades up, screen slides up | ≤ 1.6s total, once per session |
| Section reveal | Fade + 16px rise when 20% in view (`whileInView`, `once: true`); children stagger | 0.5s, stagger 0.06s |
| Hero rotating line | Typewriter: type, hold, delete, next phrase; caret in accent | 45ms/char, hold 1.8s; respects locale direction |
| Orbit chips | Chips drift slowly along the two rings | 40s per revolution; pauses on hover and when off-screen |
| Stats strip | Numbers count up once | 1.2s ease-out |
| Whiteboard underline | SVG stroke draws under key phrases | 0.6s on first reveal |
| Navbar | Background blur + border appear after 24px scroll; scroll-progress bar fills | live |
| Project and certificate filters | Cards re-layout with `layout` animation | 0.3s |
| Dialogs | Fade + scale from 0.96; focus trapped; Esc and overlay close | 0.2s |
| Back-to-top | Ring shows scroll %; smooth scroll to top | appears after 600px |
| Copy email | Icon swaps to check for 1.5s + toast "Copied" / «تم النسخ» | — |
| Local time | Updates every 30s (Asia/Gaza) | — |

RTL: horizontal entrance offsets flip in Arabic (use `x: isRtl ? -16 : 16`). Lenis smooth scrolling is off on touch devices and under reduced motion.

## 8. SEO, accessibility and performance

### SEO

| Item | EN | AR |
| --- | --- | --- |
| `<title>` | Ashraf Kahlout — ML Engineer · LLMs, RAG & Agentic AI | أشرف الكحلوت — مهندس تعلّم آلي · LLM وRAG |
| Description | ML Engineer from Gaza building LLM and RAG systems, teaching machine learning in Arabic, and researching machine unlearning. | مهندس تعلّم آلي من غزة يبني أنظمة LLM وRAG، ويدرّس تعلّم الآلة بالعربية، ويبحث في نسيان الآلة. |
| OG site name | Ashraf Kahlout Portfolio | معرض أعمال أشرف الكحلوت |

- `opengraph-image.tsx` per locale (1200×630, navy background, cube mark, name, tagline); Twitter card `summary_large_image`.
- `alternates.languages` for `en` and `ar` plus `x-default`; canonical URLs; `og:locale` `en_US` / `ar_PS`.
- JSON-LD `Person` on the home page: name, alternateName "أشرف الكحلوت", jobTitle "ML Engineer", alumniOf Islamic University of Gaza, address Gaza, Palestine, `sameAs` = LinkedIn, GitHub, Mostaql, Upwork, Instagram. Projects pages add `CreativeWork`; notes add `Article`.
- `sitemap.ts` (both locales, projects, notes) and `robots.ts`. Site URL from `NEXT_PUBLIC_SITE_URL`.

### Accessibility

- WCAG 2.2 AA. Contrast values in section 3 are already checked; keep them.
- One `h1` per page; sections use `h2` with `aria-labelledby`; landmarks `header`, `nav`, `main`, `footer`.
- "Skip to content" link; visible focus rings; every icon-only button has an `aria-label` in the active locale.
- Tabs, dialogs and sheets come from Radix (keyboard and screen-reader ready). Certificate and project images have meaningful `alt` in both languages.
- The typewriter line exposes the full phrase list to screen readers (`aria-live="off"` on the animated span, visually hidden static text).

### Performance budget

- First-load JS for the home route ≤ 180 KB gzipped; LCP ≤ 2.5s and CLS ≤ 0.05 on a throttled mobile profile.
- Server Components by default; `"use client"` only for interactive islands (navbar, theme, typewriter, filters, dialogs, form, back-to-top).
- Images: WebP/AVIF via `next/image`, explicit `sizes`, `priority` nowhere (the hero has no photo). Fonts subset (`latin` / `arabic`) with `display: swap`.
- Deploy on Vercel with `@vercel/analytics`; no other third-party scripts.

## 9. Task order and acceptance checklist

Build in eight phases, one commit each. Stop and report after each phase with a short summary and any blockers.

1. **Setup** — branch `redesign/v2`; remove the packages and files listed in section 2; install new packages; `shadcn` init (Tailwind 4); design tokens and fonts from section 3; next-themes; next-intl routing with empty `messages/en.json` and `messages/ar.json`.
2. **Content layer** — `lib/types.ts` and every file in `src/content/` from sections 4–6, exactly as written; unzip `portfolio-assets.zip`.
3. **Shell** — Navbar (with mobile Sheet), Footer, LocaleSwitch, ThemeToggle, ScrollProgress, BackToTop, IntroScreen, dot-grid background, `<LogoMark />`.
4. **Home sections** — 4.2 to 4.16 in order, each checked in both locales and themes at 360 / 768 / 1280px before moving on.
5. **Inner pages** — `/projects/[slug]` case studies for the two featured projects, `/notes` + `/notes/[slug]` with draft handling, `/resume` with print styles.
6. **Contact** — server action, zod schema, honeypot, rate limit, Resend; `.env.example` with `RESEND_API_KEY`, `CONTACT_TO`, `NEXT_PUBLIC_SITE_URL`.
7. **SEO** — metadata, alternates, OG images, JSON-LD, sitemap, robots.
8. **QA and docs** — run the checklist below, fix everything, rewrite `README.md` (run locally; add a project, a certificate or a note), open a pull request.

### Acceptance checklist

- [ ] `npm run build` and `npm run lint` pass with zero errors.
- [ ] `/en` and `/ar` render every section; `/ar` has `dir="rtl"`, mirrored layout, IBM Plex Sans Arabic and flipped arrows.
- [ ] No user-visible string is hardcoded in a component; every string exists in both languages.
- [ ] No placeholder text, empty link or photo of Ashraf appears anywhere.
- [ ] Theme toggle works, follows system preference on first visit, persists, and causes no flash on load.
- [ ] Project filters, live count, "More projects" and the Details dialog work; buttons with missing links are hidden; team projects carry the Belal Alkahlout badge and the Team filter shows exactly 5.9–5.11.
- [ ] Certificates: filters, lightbox, View certificate and Verify work; the stats strip shows 850+ hours and 5 certificates computed from data.
- [ ] Contact form validates in both languages, blocks the honeypot, shows success and error states, and delivers to the inbox when env vars are set.
- [ ] Copy-email button and live Gaza local time work.
- [ ] With reduced motion enabled, nothing animates and nothing is hidden.
- [ ] Keyboard-only: every link, tab, filter, dialog and form field is reachable with a visible focus ring; Esc closes dialogs.
- [ ] Lighthouse mobile ≥ 90 in all four categories on `/en` and `/ar`.
- [ ] Home route first-load JS ≤ 180 KB gzipped; no three.js or gsap in the bundle.
- [ ] OG images render for both locales; sitemap lists both locales, project pages and published notes.
- [ ] The broken resume file is deleted; View CV opens `/resume`, which prints cleanly to PDF.

## 10. Owner input: none required / لا شيء مطلوب منك

المواصفات مكتملة بما فيها: لا صورة شخصية ولا معلومات إضافية، وأي حقل ليس له قيمة لا يظهر في الموقع.

إعداد اختياري واحد عند النشر على Vercel: مفتاح `RESEND_API_KEY` من حساب Resend مجاني لتفعيل نموذج التواصل. بدونه يختفي النموذج وتبقى قنوات التواصل تعمل. ويُضبط `NEXT_PUBLIC_SITE_URL` على رابط Vercel، أو على نطاق خاص إن اشتريته لاحقًا.
