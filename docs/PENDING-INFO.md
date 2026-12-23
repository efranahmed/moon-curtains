# Pending info from the owner (remind before launch)

Everything below is currently **dummy or provisional** on the site.
Before launch, go through this list with the owner one item at a time, update the code, and tick it off.
Search the code for `TODO` to find each place.

## Must have before launch
- [ ] **Domain**: owner will buy `.ae` (recommended; may need a trade-license copy). Optionally also buy `.com` and redirect it. Update `url` in `src/config/site.ts` (and `NEXT_PUBLIC_SITE_URL` on Vercel).
- [ ] **Opening hours**: currently dummy "Sat–Thu 10:00–22:00". Now edited in Sanity Studio → **Site settings** (shown hours + open days/opens/closes for Google).
- [ ] **Products**: the catalog has 16 DUMMY products (`src/data/products.ts`) with made-up names, codes (MC-W01…), prices and stand-in photos. Replace with real products (name, code, fabric, colors, 2+ photos each) in Sanity Studio → **Product** before launch.
- [ ] **Category names**: 8 provisional names in `src/data/categories.ts` (Wave, Sheer, Blackout & Sheer, Classic & Royal, Swag & Valance, Majlis, Pinch Pleat, Vertical Blinds). Confirm, remove any not sold, and add missing ones in Sanity Studio → **Category** (the header menu in `src/config/navigation.ts` still needs a code change).
- [ ] **Trust promises**: confirm free measurement (all of Dubai?), installation included, delivery time ("3–7 days" in How It Works), and reply speed. Files: `TrustBar.tsx`, `HowItWorks.tsx`, `announcement` in `site.ts`.
- [ ] **FAQ answers**: confirm facts marked `[confirm]` in `src/data/faq.ts`: price ranges, installation included?, motorised option, 3–7 day timing, areas covered, visit length, warranty length.
- [ ] **Extras offered**: confirm the list on `/custom` (motorised tracks, bent tracks, linings, embroidery).
- [ ] **Privacy policy review**: `/privacy` is a good-faith template mentioning UAE data protection law. Have a UAE legal advisor review it before launch.
- [ ] **Ad campaigns**: 3 example landing pages in `src/data/campaigns.ts` (/lp/blackout-curtains, /lp/majlis-curtains, /lp/free-measurement). Replace with the real campaigns and use these URLs in the TikTok/Instagram/Facebook ads.
- [ ] **Tracking IDs**: Meta Pixel ID, TikTok Pixel ID, GA4 Measurement ID → `.env.local` + Vercel env vars (see README "Tracking").
- [ ] **Hero badges / concrete promises**: warranty length (years) and typical installation time (days) to replace "Free Home Measurement" / "Professional Installation" badges in `Hero.tsx`.
- [ ] **Headline numbers**: real "homes done" and "years of experience" in `src/data/stats.ts` (dummy 500+ / 10+ are dev/demo-only).
- [ ] **New category photos + products**: Eyelet, Easy Wave, Motorized, Roller, Venetian, Zebra, Roman, Wooden use stand-in photos and have no products (`src/data/categories.ts`). Confirm which the shop sells; remove the rest from `src/config/navigation.ts`.
- [ ] **Accessories range**: confirm tracks, rods, tiebacks, motors, linings (`Accessories.tsx`).
- [ ] **Phone for calls**: assumed the same as WhatsApp (+971 50 402 6448). Confirm.

## Setup steps for the owner (Sanity admin)
- [ ] **Instant updates (6f)**. The code is ready (`/api/revalidate`). Until this is set up, Studio changes still appear within ~60 s.
  1. Make a long random secret (e.g. a password manager's "generate password", 32+ characters). Never paste it in chat or git.
  2. Vercel → moon-curtains → Settings → Environment Variables → add `SANITY_REVALIDATE_SECRET` = the secret (Production + Preview, type **Secret**). Also add it to `.env.local`.
  3. sanity.io/manage → project *mooncurtains* → API → Webhooks → Create webhook:
     Name `Vercel revalidate`, URL `https://moon-curtains.vercel.app/api/revalidate` (the real domain after launch),
     Dataset `production`, Trigger on Create + Update + Delete, Filter empty, HTTP method POST,
     API version `v2025-01-01`, Drafts off, Secret = the same secret. Save.
  4. Vercel → Deployments → Redeploy. Then edit something in /studio, Publish, and reload the site.
- [ ] **GitHub**: the repo is public and GitHub Pages is on (publishes the README at efranahmed.github.io/moon-curtains). Turn Pages off (repo → Settings → Pages) and consider making the repo private.
- [ ] **Invite the client (6g)**: sanity.io/manage → project → Members → Invite → the client's email, role **Editor**. Needs the client's email address.
- [ ] **At launch**: add the real domain in sanity.io/manage → API → CORS origins (Allow credentials) and update the webhook URL.

## Nice to have (can be added after launch)
- [ ] **Real customer reviews**: the 4 dummy reviews are dev-only (auto-hidden in production). Add real ones in Sanity Studio → **Customer review** (the dummies disappear as soon as the first real one is published).
- [ ] **Google reviews link**: Sanity Studio → Site settings → Google reviews link shows the "Read our Google reviews" button.
- [ ] **Social links**: TikTok, Instagram, Facebook links in Sanity Studio → Site settings (icons already shown, not clickable yet).
- [ ] **Current offer**: the dummy "Free Measurement + Free Installation" offer in `src/data/offer.ts` is dev-only (hidden in production). Add the real offer in Sanity Studio → Current offer (switch "Show on website" off when there is none).
- [ ] **About story**: the story on `/about` (`src/app/(site)/about/page.tsx`) is dummy. Need: founder/owner name (optional), year started, years of experience, team, real project count. Add stats ONLY if true. A team or shop-front photo would help a lot.
- [ ] **Gallery captions**: Dubai area for each project photo (Sanity Studio → Gallery photo → caption).
- [ ] **Bedroom photo**: the Shop by Room bedroom card uses a stand-in (`src/data/rooms.ts`).
- [ ] **Before/After photo pairs**: for a before/after slider.
- [ ] **Hero video** (optional, later): removed for now in favour of the photo slider. If wanted again, use the ORIGINAL phone video (not via WhatsApp).
- [ ] **Reels**: TikTok/Instagram video links for a Reels section.
- [ ] **Photos 3 & 4**: left out because they look like stock or 3D renders. Add them only if they are the owner's own products.

## Already decided
- No email on the site (WhatsApp only).
- English only. Prices are NOT shown: "Price on request" + WhatsApp "Get Price" (`siteConfig.showPrices` turns stored prices back on).
- Demo mode is ON on Vercel (`NEXT_PUBLIC_DEMO_MODE=true`, noindex). Remove it at launch and redeploy.
