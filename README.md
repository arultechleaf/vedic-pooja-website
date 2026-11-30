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

Photos live in `public/assets/images/` and are referenced by path in the data files:

| Purpose | Set in |
|---|---|
| Hero banner | `heroImage` in `src/config/siteConfig.ts` |
| About page photo | `image` in `src/data/priest.ts` |
| Category cards | `image` in `src/data/poojaCategories.ts` |
| Pooja images | `image` in `src/data/poojas.ts` |
| Festival images & dates | `src/data/festivals.ts` (calendar page) |
| Monthly panchangam images (optional) | `public/calendar/` named like `2027-01-january.jpg` |

Missing images show a local placeholder (`public/icons/placeholder.svg`) until you add them.
