# Snapserve landing page

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

Deploys as-is to Vercel, Netlify or any Node host. Set `NEXT_PUBLIC_SITE_URL` to your live domain (e.g. `https://snapserve.lk`) so link previews on WhatsApp and Facebook work.

## Where things are

| What | File |
| --- | --- |
| All text, features, reports, FAQ, prices, WhatsApp number, emails, social links | `lib/content.ts` (`socials`: leave a `url` empty to hide that icon) |
| Colours (one brand blue) and fonts | `app/globals.css`, `app/layout.tsx` |
| Page section order | `app/page.tsx` |
| Hero + tabbed product preview | `components/Hero.tsx`; screenshots in `public/screens/` |
| Feature filter buttons | `components/Features.tsx` |
| Phone layout (under 768px) | `components/MobilePage.tsx` — short copy lives in `mobile` in `lib/content.ts` |
| Demo form | `components/DemoForm.tsx` |
| Page skeleton | `app/loading.tsx` |
| Privacy policy page | `app/privacy/page.tsx` |

## Product screenshots

The hero's three tabs (owner dashboard, POS billing, cashier drawer) are real screenshots of the Snapserve app in `public/screens/`, taken with demo data for a made-up café ("Kadal Café") so no real restaurant's figures appear. To update one, replace the PNG with the same file name; if its size changes, update `width` and `height` in the `tabs` list in `components/Hero.tsx`.

## Animations and skeletons

- Sections fade and slide up as they scroll into view (`components/Reveal.tsx`).
- Hero: text staggers in, doodles pop in and wiggle on hover, and the tab pill slides between tabs.
- Feature cards animate in when you change the filter; FAQ answers slide open.
- Skeleton loading: the hero preview shows a skeleton on load and on each tab switch, the logo row shows skeleton tiles until fonts/logos load, the demo form shows a skeleton while sending, and `app/loading.tsx` is the page-level skeleton.
- Everything respects the visitor's "reduce motion" setting.

## Demo form

There's no backend: submitting opens the visitor's email app with a ready-made message (name, mobile, best time) to `DEMO_EMAIL` in `lib/content.ts` (currently sivarathans@gmail.com). Visitors without an email app see the address to write to. To receive requests without relying on the visitor's email app, replace the `window.location.href = demoMailLink(...)` line in `components/DemoForm.tsx` and `components/MobilePage.tsx` with a `fetch()` to your API or a form service.

## Before going live — placeholders to replace

- `testimonials` in `lib/content.ts` — real owner quotes.
- Restaurant logos (optional): `brands` in `lib/content.ts` lists the real customers (Rusichchatti, Yarl Samayal, Bun Stop) as name tiles. To show their actual logos, put image files in `public/logos/`, render them with `<Image>` in `components/Logos.tsx` and `components/MobilePage.tsx`, then remove the Playfair Display and Oswald fonts from `app/layout.tsx`.
- FAQ answers in `[brackets]` in `lib/content.ts`.
- Privacy policy text in `app/privacy/page.tsx`.
- Yearly price, if you want it shown (pricing card in `components/Sections.tsx`).
