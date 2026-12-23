# Moon Curtains: Roadmap

We build in small steps. After **every** step: run the checks → test in the browser → `git commit`.
Tick the box when a step is committed.

## Step 1: Project setup
- [x] Folder structure, Next.js + TypeScript + Tailwind config
- [x] Placeholder pages for every route
- [x] `CLAUDE.md`, `.cursorrules`, `.gitignore`, `.env.example`
- [x] Install Node.js + Git, `npm install`, `npm run dev` works, first commit

## Step 2: Layout shell
- [x] Fonts (Inter + Playfair Display), icon set, Container
- [x] Brand colors (navy #07233f + gold #d1a037) + real logo, favicon, OG image
- [x] Header (logo, nav, WhatsApp button, call icon, mobile drawer menu)
- [x] Footer
- [x] Floating WhatsApp button (desktop) + mobile bottom CTA bar

## Step 3: Home page (one section per sub-step)
- [x] Hero (brand banner + overlapping CTA card, ButtonLink primitive)
- [x] Trust bar
- [x] Shop by category (8 provisional categories, real install photos)
- [x] Shop by room (mobile swipe row, links to /collections?room=)
- [x] Best sellers (featured products)
- [x] How it works
- [x] Our Work gallery (mosaic + CTA tile; before/after needs photo pairs)
- [x] Testimonials (dummy reviews dev-only, auto-hidden in production)
- [ ] Reels (needs TikTok/Instagram video links)
- [x] Showroom visit (Google Map embed, lazy-loaded)
- [x] Offer banner (dummy offer dev-only) + Final CTA

## Step 4: Catalog
- [x] Sample data in `src/data/` (16 dummy products, launch blocker: replace)
- [x] ProductCard, Collections page, Category page + room/color filters
- [x] Product detail page + "Order on WhatsApp" + Product/Breadcrumb JSON-LD

## Step 5: Other pages
- [x] Contact (contact cards, WhatsApp enquiry form, showroom map)
- [x] FAQ (14 Q&As, accordion, FAQPage schema)
- [x] About (story, values, process, showroom, CTA)
- [x] Gallery (17 real install photos, masonry + zoom)
- [x] Custom Curtains (styles, fabrics, extras, process, FAQ)
- [x] Ad landing pages /lp/[campaign] (3 example campaigns, Ref code in WhatsApp, noindex)

## Step 6: Sanity CMS
- [x] 6a. Packages, Studio at `/studio` (outside the site layout), Product + Category schemas
- [x] 6b. Studio registered for moon-curtains.vercel.app (CORS) + project ID/dataset env vars on Vercel
- [x] 6c. Import current products + categories into Sanity
- [x] 6d. Site reads products + categories from Sanity (GROQ), `src/data` as fallback
- [x] 6e. Gallery, reviews, offer and site-settings schemas
- [x] 6f. Revalidation webhook (Publish updates the site in seconds) (code done; owner adds the webhook + secret, see docs/PENDING-INFO.md)
- [ ] 6g. Invite the client as an editor

## Step 7: SEO + tracking + performance
- [x] Metadata, OpenGraph, canonical, sitemap, robots, manifest, LocalBusiness schema (done early)
- [x] Product + Breadcrumb schema
- [x] FAQ schema
- [x] Meta Pixel, TikTok Pixel, GA4 + Lead events on WhatsApp/Call clicks (needs IDs)
- [x] Privacy policy page (legal review pending)
- [x] Local audit: Accessibility 100, Best Practices 100, SEO 100, CLS 0, 0 npm vulnerabilities, 0 broken links
- [x] PageSpeed Insights on the live URL (mobile, 23 Dec 2026): Home 100, Collections 99, Product 100; Accessibility + Best Practices 100. SEO shows 69 only because demo mode is noindex: re-test after launch

## Step 8: Launch
- [ ] Go through `docs/PENDING-INFO.md` with the owner, one item at a time
- [ ] Deploy to Vercel, connect domain, final security check
