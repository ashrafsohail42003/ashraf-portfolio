# Ashraf Kahlout — Portfolio

A bilingual (English / Arabic) portfolio for **Ashraf Kahlout, ML Engineer**.

> AI, without the black box. — ذكاء اصطناعي… بلا صندوق أسود

Both languages are first-class: `/en` is left-to-right, `/ar` is a fully mirrored
right-to-left layout with its own typeface. Every user-visible string lives in a
content or message file, never in a component.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, React Compiler) |
| Language | TypeScript, React 19 |
| Styling | Tailwind CSS 4 with CSS custom properties |
| i18n | next-intl (`en` default, `ar`), locale prefix always present |
| Theming | next-themes — dark by default, follows the system on first visit |
| UI primitives | Radix (Dialog, Tabs, Toggle Group) in shadcn style |
| Contact | React Server Action + zod + Resend |
| Notes | MDX via gray-matter and next-mdx-remote |
| Motion | CSS keyframes driven by IntersectionObserver — no animation library |

## Run it locally

Requires **Node 20 or newer**.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Then open <http://localhost:3000> — you will be redirected to `/en` or `/ar`
depending on your browser's language.

Other scripts:

```bash
npm run build
```

```bash
npm run start
```

```bash
npm run lint
```

### Environment variables

All three are optional in development. Copy them from `.env.example`.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute base URL used for canonicals, `hreflang`, the sitemap and OG images. **Read at build time.** On Vercel it can stay unset: the build falls back to the project's production domain. Set it once you add a custom domain. |
| `RESEND_API_KEY` | Enables the contact form. Without it the form is not rendered at all and the contact section shows only the channel list. |
| `CONTACT_TO` | Inbox that receives form submissions. Falls back to the address in `src/content/profile.ts`. |

## Where the content lives

Nothing user-visible is hardcoded in a component. There are two places to edit:

- **`src/content/*.ts`** — typed data: profile, projects, certificates, experience,
  education, teaching, research, skills, contact channels, stats, journey.
  Every text field is a `Localized` object: `{ en: '…', ar: '…' }`.
- **`messages/en.json` and `messages/ar.json`** — UI chrome: labels, buttons,
  headings, form errors, empty states. **The two files must hold the same keys.**

Types for all content live in `src/lib/types.ts`. If the build complains, that is
the file to read first.

### A rule worth keeping

A field with no value is left out, never filled with a placeholder. Optional
fields (`date`, `hours`, `verifyUrl`, `links.live`, `dates`, …) are omitted
entirely when unknown, and the UI hides the corresponding element rather than
rendering an empty link or a dash.

## Adding a project

Add an entry to the array in `src/content/projects.ts`. Order in the file is the
order on the page.

```ts
{
  slug: 'my-project',          // URL segment, also the React key
  featured: false,             // true = large card at the top of the home page
  category: 'ai',              // 'ai' | 'research' | 'web' | 'tools'
  status: 'production',        // 'production' | 'in-progress' | 'completed' | 'research'
  title:   { en: 'My Project', ar: 'مشروعي' },
  tagline: { en: 'One line that says why it matters.', ar: '…' },
  summary: { en: 'A paragraph for the card and the dialog.', ar: '…' },
  role:    { en: 'Sole developer', ar: 'مطوّر منفرد' },
  stack: ['Python', 'LangChain'],
  links: { github: 'https://github.com/…' },
}
```

Useful extras:

- `team: { with: { en: 'Name', ar: 'الاسم' } }` adds the team credit badge and
  puts the project in the **Team** filter.
- `features`, `engineeringFocus`, `results` are arrays of `Localized` and render
  as lists in the Details dialog.
- `links.caseStudy: true` generates a full page at `/[locale]/projects/<slug>`.
- `diagram: 'rag' | 'unlearning'` draws the matching inline SVG diagram.
- Omit any link you do not have — the button disappears instead of pointing nowhere.

The filter counts, the "More projects" button and the category tabs are all
derived from this array; nothing else needs touching.

## Adding a certificate

1. Put the image in `public/certificates/<id>.webp`. If you also have the PDF,
   put it in `public/certificates/<id>.pdf`.
2. Add an entry to `src/content/certificates.ts`:

```ts
{
  id: 'issuer-course-name',    // must match the file names above
  title:  { en: 'Course Name', ar: 'اسم المساق' },
  issuer: { en: 'Issuer', ar: 'الجهة' },
  date: '2026-08-04',          // ISO; omit if unknown — undated entries sort last
  hours: 660,                  // omit if the certificate states no hours
  category: 'ai-data',         // 'ai-data' | 'web' | 'programming'
  image: '/certificates/issuer-course-name.webp',
  file: '/certificates/issuer-course-name.pdf',   // optional
  verifyUrl: 'https://…',                         // optional
}
```

The "5 certificates" and "850+ training hours" figures in the stats strip are
computed from this array — add a certificate and they update themselves.

## Writing a note

Notes are MDX files in `src/content/notes/`. The directory ships empty, so the
Notes nav link, the home-page preview and `/notes` stay hidden until the first
published note exists.

Create `src/content/notes/my-note.mdx` — the file name becomes the slug:

```mdx
---
title: Retrieval that respects permissions
titleAr: استرجاع يحترم الصلاحيات
date: 2026-12-01
tag: case-study          # case-study | lesson | research | teaching
summary: What I learned wiring row-level security into a RAG pipeline.
summaryAr: ما تعلّمته من ربط أمان مستوى الصف بمسار RAG.
lang: both               # both | en | ar
draft: false             # notes are drafts unless this is explicitly false
---

Your MDX body goes here.
```

`draft` defaults to **true**: a note stays invisible — and out of the sitemap —
until you set `draft: false`.

## Project layout

```
src/
  app/[locale]/        routes: home, projects/[slug], notes, resume, OG images
  app/actions/         the contact server action
  components/ui/       primitives: button, dialog, sheet, tabs, cards, diagrams
  components/layout/   navbar, footer, theme toggle, locale switch, intro screen
  components/sections/ one file per home-page section
  content/             all site data (see above) + notes/*.mdx
  i18n/                next-intl routing, navigation helpers, request config
  lib/                 types, site metadata helpers, notes reader, hooks
  proxy.ts             locale negotiation (Next 16's renamed middleware)
messages/              en.json, ar.json
public/certificates/   certificate images and PDFs
public/fonts/          self-hosted Arabic woff2 subsets
```

## Notes on the implementation

- **Arabic fonts are self-hosted** in `public/fonts` and declared with a
  `unicode-range`, preloaded only on `/ar`. English pages download no Arabic font.
- **The motion layer is pure CSS.** `prefers-reduced-motion` is honoured
  throughout: every animation has a final-state fallback, so nothing is left
  hidden when motion is off.
- **The contact form is lazy-loaded** and only when `RESEND_API_KEY` is set. zod
  validates on the server; the client mirrors the same rules in a small
  dependency-free resolver so the zod bundle never reaches the browser.
- **The honeypot accepts silently.** A bot that fills the hidden `website` field
  gets a success response and no email is sent.
- **Rate limiting** is in-memory, 3 submissions per IP per hour. It resets on
  deploy; swap in a shared store if you need it to survive restarts.

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the real origin **before** the build, then
`npm run build`. On Vercel, Web Analytics is included automatically and is
skipped everywhere else.
