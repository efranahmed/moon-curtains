# CLAUDE.md: Moon Curtains Website

Read this file fully before every task. It is the single source of truth for how we work.
(`.cursorrules` contains the same rules for Cursor. **Keep both files in sync** when you change one.)

## 1. Project
- **Business:** Moon Curtains, a curtain/blinds shop in **Dubai, UAE**.
- **Goal:** a fast, beautiful, **mobile-first catalog** that turns paid traffic from TikTok, Instagram and Facebook into **WhatsApp chats, calls and shop visits**.
- **No e-commerce.** No cart, checkout, payments or user accounts. Every product leads to WhatsApp, call or a visit.
- **Pricing:** prices are **NOT shown** (owner decision). Products show "Price on request" and a "Get Price" / "Get a Quote on WhatsApp" button (`productQuoteLink`). One switch, `siteConfig.showPrices`, turns the stored "From AED XX / m" prices back on; never hard-code prices in copy, FAQ or structured data.
- **Language:** English only (LTR). Currency: AED.
- **Owner:** a final-year CSE student who reads code. Explain non-obvious decisions briefly. Reply in the language the user writes in (often Bengali).

## 2. Stack
- Next.js (App Router) + React + **TypeScript (strict)**
- Tailwind CSS v4 (design tokens live in `src/app/globals.css` under `@theme`)
- Sanity CMS (admin at `/studio`). Products + categories are read through `src/lib/catalog.ts` (Sanity first, `src/data/*.ts` as fallback)
- Hosting on Vercel. Tracking with Meta Pixel, TikTok Pixel and GA4 (Step 7)
- Package manager: **npm**

## 3. Folder structure
```
src/
  app/                   # ROUTES (pages) + backend API routes
    layout.tsx           # root layout: <html>, fonts, site-wide metadata only
    (site)/              # route group (not in the URL): every PUBLIC page
      layout.tsx         # Header, Footer, floating WhatsApp + Call, tracking (SiteChrome)
      page.tsx           # Home
      collections/       # /collections and /collections/[category]
      products/[slug]/   # product detail
      custom/ gallery/ about/ contact/ faq/ privacy/
      lp/[campaign]/     # ad landing pages (one per boost campaign)
    studio/[[...tool]]/  # Sanity admin panel (no site header/footer/tracking)
    api/                 # BACKEND: route handlers (e.g. api/enquiry/route.ts)
  components/
    layout/              # Header (Curtains/Blinds dropdowns), Footer, MobileMenu, FloatingContact (WhatsApp + Call)
    sections/home/       # one file per Home section (Hero, TrustBar, ...)
    product/             # ProductCard, ProductGallery, ProductFilters, ...
    ui/                  # small reusable primitives (Button, Container, SectionHeading, ...)
    common/              # shared non-UI helpers (PagePlaceholder, ...)
    seo/                 # JSON-LD structured data components
  config/site.ts         # business info: phone, WhatsApp, address, hours, socials
  config/navigation.ts   # main menu (Home, About, Curtains ▾, Blinds ▾, Contact)
  data/                  # temporary sample data (replaced by Sanity in Step 6)
  lib/                   # pure helpers: whatsapp.ts, seo.ts, analytics.ts, utils.ts
  hooks/                 # React hooks
  types/                 # shared TypeScript types
public/
  images/{brand,hero,categories,products,gallery,about,testimonials}/
  videos/  icons/
sanity/                  # Sanity schemas + client (Step 6)
docs/ROADMAP.md          # step-by-step plan with checkboxes
```
Rules for placing files:
- A new public page goes in `src/app/(site)/<route>/page.tsx`. Keep pages thin: they compose sections and components.
- A Home section goes in `src/components/sections/home/<Name>.tsx`, one component per file.
- Images go in `public/images/<area>/`, named in kebab-case (`blackout-velvet-grey-1.webp`). Prefer WebP, ≤ 300 KB.
- Business info is always read from `siteConfig`. Never hard-code phone numbers, addresses or links.
- WhatsApp links are always built with `whatsappLink()` / `productEnquiryLink()` from `src/lib/whatsapp.ts`.

## 4. Workflow (MANDATORY)
1. **Small steps only.** One step = one small, testable change (one component, one section, one page). Follow `docs/ROADMAP.md`. Do not jump ahead or bundle unrelated changes.
2. Before coding, state briefly what you will change and which files.
3. After each step, run:
   - `npm run check` (= typecheck + build)
   - Check the page in the browser at **mobile 375px** and desktop.
4. **Git commit after every passing step** with a Conventional Commit message:
   `feat: add header with whatsapp button`, `fix: ...`, `style: ...`, `refactor: ...`, `docs: ...`, `chore: ...`
   Never commit a broken build. Never use `--no-verify`. Never force-push.
5. Tick the step in `docs/ROADMAP.md` in the same commit.
6. If something breaks, roll back with git (`git restore`, `git revert`) instead of piling on fixes.
7. Ask the owner before adding a new dependency, changing the stack, or deleting files.

## 5. Coding rules
- TypeScript strict. No `any`. Shared types go in `src/types`.
- Server Components by default. Add `"use client"` only when a component needs state, effects or browser APIs, and keep client components small.
- Use `next/image` for every image (with `alt`, `sizes`, `priority` only for the hero). Use `next/link` for internal links.
- Tailwind utility classes only, using brand tokens (`bg-brand`, `text-brand-accent`, `bg-surface`). No inline styles and no new CSS files unless needed.
- Mobile-first: style the base for mobile, then add `md:` and `lg:`.
- Accessibility: semantic HTML, one `<h1>` per page, visible focus states, `aria-label` on icon-only buttons, color contrast AA.
- Performance: target LCP < 2.5s on 4G. Lazy-load below-the-fold media. Don't autoplay heavy videos on mobile.
- Names: components in `PascalCase.tsx`, helpers in `camelCase.ts`, routes and folders in `kebab-case`.
- Keep components under ~150 lines. Split them when they grow.
- Content and copy in English, short and benefit-focused, with a clear CTA in every section.

## 5b. SEO rules (MANDATORY for every page, section and image)
Target searches: "curtains Dubai", "blackout curtains Dubai", "majlis curtains", "curtain shop Dragon Mart", etc.
- **Every page exports metadata** via `pageMetadata()` from `src/lib/seo.ts`: a unique title (≤ 60 chars, keyword first, e.g. "Blackout Curtains in Dubai") and a unique description (120–160 chars, mentions Dubai + a benefit + CTA). Dynamic routes use `generateMetadata`.
- **Canonical URL** on every page (`pageMetadata` sets it). Ad landing pages (`/lp/*`) are `noindex` (duplicate content).
- **Headings:** exactly one `<h1>` per page containing the main keyword. Sections use `<h2>`, items `<h3>`. Never skip levels or style a `<div>` as a heading.
- **Semantic HTML:** `<header> <nav> <main> <section aria-labelledby> <footer>`, lists as `<ul>/<ol>`, links as `<a>`/`<Link>` (never `onClick` divs).
- **Images:**
  - Descriptive kebab-case file names with keywords (`majlis-sheer-curtains-dubai.webp`, not `IMG_1234.jpg`).
  - Meaningful `alt` text that describes the photo (style + color + room). Use `alt=""` only for decorative images.
  - WebP, ≤ 300 KB, max 1600 px wide. Always `next/image` with correct `width/height` or `fill` + `sizes` (prevents layout shift, CLS).
  - `priority` only on the above-the-fold hero image. Everything else lazy-loads.
- **Internal links:** link categories ↔ products ↔ gallery with descriptive anchor text ("Explore blackout curtains", not "click here").
- **Structured data (JSON-LD):** LocalBusiness on every page (`src/components/seo/`). Add `Product` schema on product pages, `FAQPage` on /faq and `BreadcrumbList` on category/product pages. Data must match visible content and must be true (no fake reviews or ratings).
- **New routes** must be added to `src/app/sitemap.ts`. Private/utility routes are disallowed in `src/app/robots.ts`.
- **Performance is SEO:** keep Lighthouse SEO and Performance ≥ 90 on mobile. No heavy client JS. Prefer Server Components and static generation (`generateStaticParams`).
- **Content:** real, specific copy about Dubai (areas, villas, majlis, heat and sun). No keyword stuffing, no duplicate text across pages.
- Business name, address and phone (NAP) must be identical everywhere (always from `siteConfig`).

## 6. Security rules
- **No passwords, payments or card data, ever.** The site has no login, cart or checkout. Do not add them.
- **Secrets:** only in `.env.local` (git-ignored). Never commit `.env*` files except `.env.example`. Never put secrets in `NEXT_PUBLIC_*` variables. `SANITY_API_TOKEN` is server-only.
- **User data (enquiry form):** the Contact form currently hands off to WhatsApp (`src/components/contact/EnquiryForm.tsx`). Answers become a pre-filled WhatsApp message and **nothing is sent to or stored on our server**. Keep client-side length limits and required-field checks.
  - If a server-side enquiry API is ever added (`src/app/api/enquiry`): validate and sanitize on the **server**, with length limits, never trusting the client. Add a honeypot field and basic rate limiting. Collect only what is needed, never log full personal data, never put it in URLs, and describe the data use in `/privacy`.
- Don't use `dangerouslySetInnerHTML` (exception: JSON-LD schema built from our own data).
- External links use `rel="noopener noreferrer"`.
- Security headers live in `next.config.ts`. Don't remove them.
- Before launch: run `npm audit`, and check that no secrets are in git history (`git log -p | findstr /i "token key secret"`).

## 7. Don'ts
- ❌ No cart, checkout, payment gateway, user accounts or login.
- ❌ No copying another site's code, text or images (reference sites are for ideas only).
- ❌ No hard-coded contact info outside `src/config/site.ts`.
- ❌ No big multi-feature changes in one step. No committing broken builds.
- ❌ No new dependencies or UI libraries without asking.
- ❌ No secrets in code or git. No `console.log` left in committed code.
- ❌ No lorem ipsum in finished sections. Use realistic curtain copy marked `// TODO` where real data is missing.

## 8. Commands
| Command | Purpose |
|---|---|
| `npm run dev` | dev server at http://localhost:3000 |
| `npm run typecheck` | TypeScript |
| `npm run build` | production build (must pass before commit) |
