# Vedic Pooja Services Website

Frontend-only Next.js site. No backend, no database — bookings are sent via **WhatsApp** or **email** from the visitor's device.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Customise

- **Contact details** – `src/config/siteConfig.ts` (name, phone, WhatsApp number, email, address).
- **Poojas** – `src/data/poojas.ts`, steps in `poojaSteps.ts`, materials in `poojaMaterials.ts`.
- **Priest profile** – `src/data/priest.ts`. **Testimonials** – `src/data/testimonials.ts`.

## Images (local only — no external links)

Put your photos in `public/` using the paths referenced in the data files:

| Purpose | Path |
|---|---|
| Hero banner | `public/images/banners/hero.jpg` |
| Priest photo | `public/images/logo/priest.jpg` |
| Category cards | `public/images/<category>/category.jpg` |
| Pooja images | `public/images/<category>/<pooja>.jpg` (see `image` in `poojas.ts`) |
| Gallery | any `.jpg/.png/.webp` in `public/gallery/` — picked up automatically |

Missing images show a local placeholder (`public/icons/placeholder.svg`) until you add them.
