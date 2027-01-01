# Balaji Properties

A website for a property consultancy in Ghaziabad, working across Vasundhara,
Indirapuram, Raj Nagar Extension and Vaishali.

Built with React 19, Vite 6, TypeScript, Tailwind CSS 3, React Router 6 and
lucide-react icons. No UI kit, no animation library, no state library.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then build to dist/
npm run preview    # serve the built site on http://localhost:4173
```

Node 20 or newer.

## What is where

```
src/
  lib/
    site.ts          business details (phone, WhatsApp, email, hours, address, map)
    properties.ts    sample listings, budget bands, filtering
    localities.ts    the four localities and their copy
<<<<<<< HEAD
    leads.ts         form validation and the WhatsApp lead handoff
=======
    leads.ts         form validation, duplicate guard, submission
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
    supabase.ts      leads table access, admin sign-in
  components/
    ui/              Button, Field/Input/Select/Textarea, Badge, SectionHeading
    layout/          Navbar, Footer, SiteLayout, Logo
<<<<<<< HEAD
    home/            Hero, SearchCard, FeaturedProperties, Localities, Sell, About, Contact
=======
    home/            Hero, SearchCard, FeaturedProperties, Localities, Sell, About, Testimonials, Contact
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
    property/        PropertyCard
    leads/           LeadModalProvider, LeadForm, SellForm, WhatsAppButton
    seo/             RouteMeta (titles, descriptions, canonical, JSON-LD)
  pages/             Home, Properties, PropertyDetail, Localities, Locality, Sell, About, Contact, Admin, Legal, NotFound
public/
  images/            self-hosted photographs
  fonts/             self-hosted Cormorant Garamond and Inter (latin subsets)
  robots.txt, sitemap.xml
supabase/schema.sql  leads table, guards, RLS policies
docs/                setup guides and the placeholder list
```

## 1. Replace the business details

Everything the business must confirm lives in one file: **`src/lib/site.ts`**.

```ts
<<<<<<< HEAD
phone:    { display: '+91 98991 88264', href: 'tel:+919899188264', placeholder: false },
whatsapp: { display: '+91 98991 88264', number: '919899188264', placeholder: false },
email:    { display: 'hello@example.com', placeholder: true },
hours:    { display: 'Monday to Sunday, 9:00 am to 9:00 pm', placeholder: true },
address:  { line1: '2b/666', area: 'Vasundhara', landmark: '[Landmark to be added]',
            city: 'Ghaziabad', state: 'Uttar Pradesh', pin: '[PIN code to be added]',
            placeholder: true },
map:      { embedUrl: '', placeholder: true },
```

The address is printed from those parts by `addressLines`, so filling the
landmark and pin code is two edits and nothing else.

=======
phone:    { display: '+91 ...', href: 'tel:+91...', placeholder: true },
whatsapp: { display: '+91 ...', number: '91...', placeholder: true },
email:    { display: '...', placeholder: true },
hours:    { display: '...', placeholder: true },
address:  { lines: ['...', '...'], placeholder: true },
map:      { embedUrl: '', placeholder: true },
```

>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
Set the real value and change `placeholder` to `false`. That single flag drives
the "(placeholder)" labels, and the WhatsApp buttons start opening WhatsApp
instead of falling back to the enquiry form.

For a Google map: Maps > Share > Embed a map > copy the `src` of the iframe into
`site.map.embedUrl`.

## 2. Replace the sample listings with real ones

**`src/lib/properties.ts`** holds an array of `Property`. Copy one entry, change
the fields, and add the photographs to `public/images/`.

```ts
{
  id: 'bp-101',                         // unique
  slug: '3-bhk-vasundhara-sector-4',    // used in the URL /property/<slug>
  title: '3 BHK apartment, Vasundhara',
  deal: 'rent',                         // 'buy' | 'rent'
  type: 'Apartment',                    // see propertyTypes
  locality: 'vasundhara',               // slug from localities.ts
  localityName: 'Vasundhara',
  bhk: 3, bathrooms: 3, areaSqft: 1450,
  price: 22000,                         // rupees, monthly for rent
  floor: '3rd of 8',
  furnishing: 'Semi-furnished',
  image: '/images/property-1.jpg',
  gallery: ['/images/property-1.jpg', '/images/property-3.jpg'],
  summary: 'One or two sentences.',
  highlights: ['Covered parking', 'Lift'],
  isSample: true,                       // set to false for a real listing
}
```

Set `isSample: false` on a real listing and the "Sample" tag and the "Sample
price" line disappear. Delete the samples once real ones are in. Keep the
photographs around 900px wide and under 150KB each.

Localities are in **`src/lib/localities.ts`**: name, slug, description,
property types and photograph.

## 3. Make the enquiry form live

The form validates, blocks duplicates and never shows a thank-you unless the
write actually succeeded. It needs a backend. Supabase is the recommended one:

1. Read **`docs/supabase-setup.md`** and follow it. It covers creating the
   project, running `supabase/schema.sql`, creating the admin user and testing.
2. `cp .env.example .env`, then set:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

3. `npm run build`.

The anon key is designed to be public. The `service_role` key must never appear
in this project: nothing in the frontend uses it, and the RLS policies are what
protect the leads.

A plain form service (Formspree and similar) also works: set
`VITE_LEADS_ENDPOINT` instead. See `docs/leads-setup.md`.

### The lead dashboard

`/admin`, not linked from the navigation. Sign in with a Supabase user that is
listed in `public.admins`. Leads are listed newest first, filterable by locality
and interest, with a status dropdown and a follow-up note field.

## 4. Deploy

Any static host. Netlify, Vercel or Cloudflare Pages all work.

- Build command: `npm run build`
- Output directory: `dist`
- Node 20+
- Because the site uses client-side routing, add a rewrite so every path serves
  `index.html`:
  - Netlify: `/* /index.html 200` in `public/_redirects`
  - Vercel: a rewrite of `/(.*)` to `/index.html`
  - Cloudflare Pages: it handles single-page apps automatically

Then set the environment variables in the host's dashboard and update the
domain in `public/sitemap.xml` and `public/robots.txt`.

## 5. Put it on GitHub

```bash
cd balaji-properties
git init
git add .
git commit -m "Balaji Properties website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/balaji-properties.git
git push -u origin main
```

Create the empty repository on GitHub first (no README, no .gitignore), then run
the commands above. `node_modules`, `dist` and `.env` are already ignored.

## Before it goes live

`docs/placeholders.md` lists every value that is still a placeholder. Nothing on
the site invents a business fact: no years of experience, no deal counts, no
testimonials, and every sample listing is labelled.

## Accessibility and performance notes

- Skip link, focus styles, labelled form fields, `aria-invalid` and `role="alert"`
  on errors, focus trap and Escape to close the enquiry panel.
- Fonts are self-hosted, images lazy-load, and the whole site is one small JS
  bundle (about 105KB gzipped) plus CSS.
- `prefers-reduced-motion` is respected.
<<<<<<< HEAD

## Deploying

The site is a static bundle. Nothing on the server runs code.

```bash
npm run build     # type-checks, then writes dist/
```

Output folder: **`dist/`**. Upload that folder to any static host. There is no
environment variable to set unless you want the optional lead database (see
`docs/leads-setup.md`).

Routing is client-side, so the host must send unknown paths to `index.html`.
`public/_redirects` already does that for Netlify and Cloudflare Pages. On
Vercel add a rewrite of `/(.*)` to `/index.html`; on GitHub Pages copy
`dist/index.html` to `dist/404.html`.

Free hosts that work as it stands: Netlify (drag `dist` onto app.netlify.com/drop),
Cloudflare Pages, Vercel. A custom domain is optional; every host gives a free
subdomain, which is enough for a Google Business Profile.
=======
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
