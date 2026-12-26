# Portfolio Redesign & `.po` Multi-Language Design

**Date:** 2026-12-26
**Status:** Draft (awaiting user approval)

## 1. Intent & Why

Redesign the Laravel + Inertia + React portfolio (`resources/js/pages/home/*` and `resources/js/pages/portfolio/*`) and rewrite all portfolio copy so that it is **minimalist, comfortable to read, professional, and free of excessive decorative visuals**—inspired by the clean, developer-focused layout of `kevinkantona.com`.

Additionally, add **multi-language support (`id` and `en`) powered by standard `.po` (gettext) files** so visitors can seamlessly switch between Indonesian and English.

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **High readability & minimalist layout:** Clean sans-serif typography (`Plus Jakarta Sans`) with crisp contrast, generous but balanced whitespace, and structured cards/grids without oversized decorative hero images or heavy scroll animations.
- **Clear information hierarchy:** Visitors (recruiters, tech leads, freelance clients) can scan Asmin's role, core stack, experience, education, and selected projects within seconds.
- **Complete content rewrite (`.po`-driven):** Clean, consistent, professional copy in both Indonesian (`lang/id.po`) and English (`lang/en.po`), removing casual/inconsistent phrasing, placeholder `(Target)` certificates, and dummy testimonials/blog posts from the public landing page.
- **Seamless `.po` localization:** Backend `.po` parser in Laravel sharing translations via `HandleInertiaRequests` + a `POST /locale` (or `GET /locale/{locale}`) switcher in the header, persisted in session/cookie.
- **Light & Dark mode:** Clean neutral palette (slate/zinc tones) supporting both light and dark modes via existing `mode-toggle` / theme state.

### Non-Goals
- Redesigning the `/dashboard`, `/projects`, `/blog`, `/certificates`, or `/profile` admin CRUD panels.
- Adding a CMS UI for editing `.po` files (editing `lang/id.po` and `lang/en.po` directly in the repository is expected).
- Displaying dummy blog posts, dummy testimonials, or unattained `(Target)` certificates on the main landing page.

### Anti-Goals
- Heavy editorial serif display headings (`Instrument Serif` / `Cormorant Garamond`) with `21:9` placeholder banners.
- Excessive parallax, blob animations, or decorative clutter that slows down reading.
- Mixing Indonesian and English copy randomly on the same view.

## 3. Constraints

- **Stack:** Laravel 12, Inertia.js v2, React 19, TypeScript, Tailwind CSS v4, Lucide Icons.
- **Data source:** `HomeController` and `PortfolioController` query `User`, `Profile`, `Experience`, `Education`, `Skill`, `Project`, and `SocialLink` from the database (`PortfolioSeeder.php`).
- **`.po` compatibility:** Standard gettext `.po` syntax (`msgid`, `msgstr`, multiline strings, `#` comments).

## 4. Approaches Considered

1. **Approach 1: Backend `.po` Parser + Inertia Shared Props (Selected)**
   - A lightweight PHP `.po` parser service (`App\Services\PoTranslationService`) reads `lang/{locale}.po` (`id` or `en`), caches/parses `msgid` -> `msgstr` pairs, and shares `locale` + `translations` through `HandleInertiaRequests`.
   - React consumes translations via a `useTranslation()` hook (`t(key, fallback?)`).
   - Database records (experiences, educations, projects) remain the source of truth for metadata (dates, URLs, tech stacks, slugs), while display copy and case studies are cleanly keyed in `.po` (with database values as fallback).
   - **Why selected:** Zero heavy build-time dependencies, instant updates when editing `.po` files, and keeps server-rendered `<Head>` titles and client React UI synchronized.

2. **Approach 2: Frontend Vite `.po` Compiler**
   - Compile `.po` to JSON at Vite build time.
   - **Rejected:** Adds build tooling complexity and decouples Laravel's locale state from React.

## 5. Architecture & Design Details

### 5.1 Multi-Language (`.po`) System
- **Files:**
  - `lang/id.po` — Indonesian translations (default or user-selected).
  - `lang/en.po` — English translations.
- **Backend (`App\Services\PoTranslationService` & `LocaleController`):**
  - Parses standard `.po` files (`msgid "..."`, `msgstr "..."`, including multi-line quoted strings and escaped `\n`, `\"`).
  - Supported locales: `['id', 'en']`, defaulting to `'id'` (or `session('locale')` / `cookie('locale')`).
  - Route: `POST /locale` (validates `locale in:id,en`, stores in session + cookie, redirects back).
  - `HandleInertiaRequests::share()` exposes `locale` (`'id' | 'en'`) and `translations` (`Record<string, string>`).
- **Frontend (`resources/js/hooks/use-translation.ts`):**
  - Reads `locale` and `translations` from `usePage().props`.
  - Exports `t(key: string, fallback?: string): string` and `locale`.

### 5.2 Visual Design & Typography
- **Font family:** `Plus Jakarta Sans` for all headings and body text (`font-sans`), with `ui-monospace` (`font-mono`) used sparingly for dates, role tags, and tech stack labels.
- **Color palette:** Neutral, high-contrast minimalist palette (clean white/off-white background `#ffffff` / `#fafafa` with `#09090b` text in light mode; `#09090b` / `#111113` background with `#fafafa` text in dark mode, subtle `border-border`, and muted secondary text). No olive/gold luxury accents.
- **Layout width:** Focused `max-w-4xl` (or `max-w-5xl`) container with clean vertical rhythm (`py-16 sm:py-20`), clear section dividers, and scannable 2-column grids where helpful.

### 5.3 Page Sections (Home: `/`)
1. **Header (`header.tsx`):**
   - Sticky/clean top bar with name/brand (`Asmin`), concise nav links (`About`, `Experience`, `Projects`, `Contact`), **Language Switcher (`ID | EN`)**, and **Theme Toggle (Light/Dark)**.
2. **Hero (`hero.tsx`):**
   - Concise status/role label (e.g., `Software Engineer · Odoo & Fullstack`).
   - Clear headline & 2-sentence value proposition (what Asmin builds and his current focus at Technoindo).
   - Direct CTAs: Primary (`Contact Me` / `Hubungi Saya` or email), Secondary (`View Projects` / `Lihat Proyek` + `Resume`).
3. **About (`about.tsx`):**
   - Clean 2-column layout: narrative summary of Asmin's background (Odoo ERP customization, Laravel + React web apps, Flutter mobile apps, end-to-end ownership from database to deployment) + quick facts (Location: Kendari, Indonesia; Current focus; Education summary).
4. **Experience & Education (`experience.tsx`):**
   - Clean chronological list (no timeline gimmickry) showing role, company, period, employment type, and 2–3 crisp bullet points per role.
   - Compact Education block right below (Universitas Halu Oleo — S.Kom Teknik Informatika, GPA 3.67; SMK 2 Baubau).
5. **Skills / Tech Stack (`skills.tsx`):**
   - Clean grouped grid (4 categories: *ERP & Odoo*, *Backend*, *Frontend & Mobile*, *Database & Infrastructure*) with readable pill/tag lists — no arbitrary percentage progress bars.
6. **Selected Projects (`projects.tsx`):**
   - Clean 2-column card grid (e.g., top 6–8 curated projects, with a link to `/portfolio` for all).
   - Each card shows: Title, 1–2 line clear summary, tech stack tags, and link to `/portfolio/{slug}` (plus live/GitHub icon links if present). No `placehold.co` placeholder banners cluttering the cards.
7. **Contact & Footer (`contact.tsx`):**
   - Simple, inviting closing section ("Have a project or opportunity in mind?") with direct email button, social links (GitHub, LinkedIn, Instagram), and minimal footer copyright.

### 5.4 Portfolio Index & Detail (`/portfolio`, `/portfolio/{slug}`)
- `/portfolio`: Clean filterable or categorized list of all projects matching the new minimalist design and `.po` translations.
- `/portfolio/{slug}`: Clean readable case-study / project detail page with overview, problem & solution, tech stack, and back navigation.

### 5.5 Content Rewrite (`PortfolioSeeder.php` + `lang/id.po` + `lang/en.po`)
- Rewrite all profile bio, experience bullets, education descriptions, and project summaries/case studies in `PortfolioSeeder.php`, `lang/id.po`, and `lang/en.po` so every single item is concise, grammatically clean, professional, and free of placeholder text.
