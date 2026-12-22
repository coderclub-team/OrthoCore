# AmmayapparSurgicare Website

Production-ready multi-page corporate website for **AmmayapparSurgicare** (orthopedic implants & surgical instruments supplier, Salem, Tamil Nadu).

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router (lazy-loaded routes)
- Framer Motion (scroll reveals, reduced-motion support)
- React Helmet Async (per-page SEO metadata)
- Lucide React icons

## Setup
```bash
npm install
npm run dev
```

## Scripts
- `npm run dev` — start dev server
- `npm run build` — typecheck + production build (`dist/`)
- `npm run preview` — preview production build
- `npm run lint` — run oxlint

## Project Structure
```text
src/
  components/
    common/      # Button, Container, SectionHeading, SEO, Breadcrumbs, ScrollReveal, Logo
    contact/     # FloatingContactActions
    layout/      # Header, Footer
    products/    # ProductCard
  config/
    site.ts      # SINGLE SOURCE for business name/contact/address/SEO defaults
    contact.ts   # WhatsApp/tel/maps link builders + enquiry message templates
  data/
    categories.ts  # Product categories
    products.ts    # Sample product catalog (data-driven)
  pages/         # Home, About, Products, ProductDetails, Quality, Contact, PrivacyPolicy, NotFound
  routes/        # AppRoutes (code-split)
  hooks/         # useScrollPosition
  lib/           # utils
```

## Key Configuration (before launch)
Update `src/config/site.ts` with verified details:
- `phone` / `phoneDisplay` / `whatsapp` (real numbers; WhatsApp uses digits-only format like `919XXXXXXXXX`)
- `email`
- `address` and `googleMapsDestination` (full real office address)
- `workingHours`
- `url` (production domain) and `ogImage`

Also update `public/robots.txt` and `public/sitemap.xml` with the real domain.

## Contact & Lead Actions
- Floating actions (all pages): WhatsApp chat (prefilled message), direct call (`tel:`), Google Maps directions (`/dir/?api=1&destination=...`).
- Product enquiry buttons prefill WhatsApp with the product name.
- Contact form: client-side validation; submits via `mailto:` fallback (no fake backend). **Integration point:** replace `onSubmit` in `src/pages/Contact.tsx` with your API/email service.

## Content / Data
- Products/categories are sample listings in `src/data/products.ts` and `src/data/categories.ts` (marked as sample in UI). Replace with real catalog, real product photos, and verified specs.
- No prices, certifications, or fabricated clinical/spec claims are included.

## SEO & Accessibility
- Per-page title/description/canonical/OG/Twitter via `SEO` component.
- JSON-LD `MedicalBusiness` schema (verified fields only) in `src/components/common/StructuredData.tsx`.
- Semantic landmarks, skip link, keyboard-accessible nav/menu, focus-visible styles, aria labels for icon controls, reduced-motion support.
- `public/robots.txt`, `public/sitemap.xml`.

## Missing / Required Before Launch
- Verified phone number, WhatsApp number, email, full office address.
- Confirmed business hours.
- Real logo asset (replace `src/components/common/Logo.tsx`).
- Real product catalog: names, categories, photos, descriptions, verified specs.
- Actual business photos (current images are licensed Unsplash placeholders).
- Legal review of Privacy Policy/Terms; add Terms page if required.
- Any certification claims/logos only with valid documentation.
- Confirm domain and update `site.url`, sitemap, robots, canonical base.
