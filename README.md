# The Dental Home — Preview Website

Preview website for **The Dental Home** (Ground Floor, Al Rehman Shopping
Plaza, Opposite HBL Cantt Branch, Saddar Bazar, Dhaka Road, Cantt, Lahore),
built as a client preview: the clinic reviews the site and tells us what to
fix or add, then decides whether to make it theirs.

- **Stack:** Next.js 15 (App Router, static export) + React 19 + Tailwind CSS 3
- **Deploy:** Vercel git route — repo `hanzlaahmadcheema/the-dental-home`
  → project `the-dental-home` → live at
  https://the-dental-home.vercel.app/
- **Design:** mobile-first, deep plum + honey-gold on warm cream; Bricolage
  Grotesque display type + Public Sans body; WhatsApp-first booking (wa.me
  link from the clinic's verified phone 0304 2727277)
- **Content:** verified from the clinic's public Google listing and listing
  sites (5.0★, 508 reviews); reviews are paraphrases, labelled as such
  on-page; no prices anywhere. Hours are NOT published with times anywhere,
  so the site never states them — it tells patients to call/WhatsApp for
  today's timings. No email or social profiles are published for this clinic,
  so none are listed.

## Develop

```bash
npm install
npm run dev
```

## Build (static export)

```bash
npm run build   # output in out/
```
