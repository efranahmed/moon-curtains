# Moon Curtains Website

Showroom website for **Moon Curtains**, a curtain shop in Dubai.
It is a catalog with no online checkout: visitors browse designs, then contact us on WhatsApp, call us, or visit the shop.

## Getting started
```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

## Scripts
| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (must pass before every commit) |
| `npm run typecheck` | TypeScript check |
| `npm run check` | Typecheck + build (run before every commit) |

## Docs
- Project rules for AI assistants and developers: [CLAUDE.md](CLAUDE.md)
- Step-by-step plan: [docs/ROADMAP.md](docs/ROADMAP.md)

## Tracking (Meta Pixel, TikTok Pixel, Google Analytics 4)
Add the IDs to `.env.local` (locally) and to the Vercel project's Environment Variables (live site):
```
NEXT_PUBLIC_META_PIXEL_ID=...      # Meta Events Manager → Data sources → Pixel ID
NEXT_PUBLIC_TIKTOK_PIXEL_ID=...    # TikTok Ads Manager → Assets → Events → Web Events
NEXT_PUBLIC_GA_ID=G-...            # Google Analytics → Admin → Data streams → Measurement ID
```
Without an ID that tool simply doesn't load. Events are sent automatically:
- any WhatsApp link click → `Lead` (Meta), `Contact` (TikTok), `generate_lead` (GA4)
- any phone link click → `Contact` / `contact`
- page views, including client-side navigation

Use the `Lead` event to optimise Meta/TikTok ad campaigns.

## Deploying (Vercel)
1. Push this repo to GitHub (private).
2. On vercel.com → **Add New → Project** → import the repo (framework: Next.js, defaults are fine).
3. **Environment Variables**:
   - Client preview / demo: `NEXT_PUBLIC_DEMO_MODE` = `true` (hidden from Google, sample content + "Preview version" bar).
   - Real launch: remove it (or set `false`), and set `NEXT_PUBLIC_SITE_URL` = `https://<your-domain>`.
   - Tracking IDs (optional): see "Tracking" above.
4. Deploy. Every `git push` to `main` redeploys automatically.
