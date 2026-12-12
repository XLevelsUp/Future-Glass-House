# Future Glass House

Single-page website for **Future Glass House**, Puliyur, Karur: glass solutions for homes, offices and architecture.

Visitors browse the services and glass types, then send a quote request on **WhatsApp**. The site has no contact form and no database.

## Tech stack

| Part | Tool |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion, Lenis (smooth scrolling) |
| Icons | Lucide |
| Fonts | Bricolage Grotesque (headings), DM Sans (body), via `next/font` |
| Hosting | Vercel |

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

`npm run build` and `npm run dev` both write to the `.next` folder. Stop the dev server before running a build.

## Editing content

**Almost all text lives in one file: [`src/data/site.ts`](src/data/site.ts).** Edit it to change:

- Business details: name, phone, WhatsApp number, address (`siteConfig`)
- Hero, About, Why Choose Us and Contact wording
- Services: title, tagline, features, photo
- Glass specifications: the 8 glass types
- Toughened glass section, premium partner logos, footer text

The page, `llms.txt` and the search-engine data all read from this file, so a change there updates every one of them.

### Phone and WhatsApp

```ts
phone: "+91 81223 77617",     // shown on the page
phoneE164: "+918122377617",   // tap-to-call links and search engines
whatsapp: "918122377617",     // wa.me links: country code + number, digits only
```

Every "Get a Quote" button opens WhatsApp with a message already typed in. The messages are in [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts).

### Adding or replacing photos

1. Convert the photo to **WebP** and put it in `public/images/`. Use lower-case file names with hyphens and no spaces, for example `bend-glass.webp`.
2. Set the `image` path for that item in `src/data/site.ts`.
3. When replacing a photo, **give it a new file name**. Next.js caches resized images by file name, so a file overwritten in place may keep showing the old version.

Recommended sizes:

| Where | Ratio | Size |
|---|---|---|
| Glass specifications | 4:3 landscape | 1600 × 1200 px (min. 1200 × 900) |
| Services | 4:3 landscape | 1600 × 1200 px |
| Tall or small photos in Services | 3:4 portrait | set `imageShape: "portrait"` |

Keep the subject in the centre: on desktop the glass-spec photo is cropped close to square. If an item has no `image`, the site shows a "Photo coming soon" placeholder.

## Project structure

```
public/images/            Photos, logo and partner logos (WebP)
src/
├── app/
│   ├── layout.tsx         Fonts, metadata, header, footer, WhatsApp button
│   ├── page.tsx           The single page: the order of the sections
│   ├── globals.css        Brand colours and base styles
│   ├── icon.png           Browser-tab / home-screen icon
│   ├── sitemap.ts         → /sitemap.xml
│   ├── robots.ts          → /robots.txt
│   ├── manifest.ts        → /manifest.webmanifest
│   ├── llms.txt/route.ts  → /llms.txt (plain-text summary for AI tools)
│   ├── opengraph-image.tsx  Link-preview image for social sharing
│   └── not-found.tsx      404 page
├── components/
│   ├── layout/            Navbar, Footer
│   ├── sections/          Hero, About, WhyChooseUs, Partners, Services,
│   │                      GlassSpecifications, ToughenedGlass, Contact
│   ├── ui/                Shared pieces (Button, Section, GlassHouse,
│   │                      WhatsAppFloat, QuoteLink, MediaImage, …)
│   └── StructuredData.tsx Business details for Google (schema.org)
├── data/site.ts           All website content
├── lib/                   WhatsApp links, animation presets
└── types/                 TypeScript types for the content
```

## Design system

- **Colours** are defined in [`src/app/globals.css`](src/app/globals.css):

  | Name | Hex | Used for |
  |---|---|---|
  | Avalanche | `#d4eef8` | Section backgrounds |
  | Mist / Frost | `#edf6fa` / `#e5eef9` | Section backgrounds |
  | Black Pine | `#152026` | Text |
  | Deep Ocean | `#1b3d59` | Primary buttons, dark panels |
  | Windstorm | `#6a97c0` | Accents, highlighted words |
  | Melting Ice | `#b3d5f1` | Light buttons, chips |
  | Cyan | `#04b3dd` | Logo accent |

- **Spacing**: every section uses the shared `Section` component in [`src/components/ui/Section.tsx`](src/components/ui/Section.tsx), so the space between sections is always the same. Change it there, not in individual sections.
- **Mobile first**: layouts are written for phones first, then adjusted for larger screens with `sm:`, `md:` and `lg:` classes.

## Environment variables

Copy `.env.example` to `.env.local` for local overrides.

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | The live address, e.g. `https://www.yourdomain.com`. Used by the sitemap, robots.txt, llms.txt, link previews and search-engine data. If it's empty on Vercel, the Vercel production URL is used; locally it falls back to `http://localhost:3000`. |

## SEO

| URL | Purpose |
|---|---|
| `/sitemap.xml` | Tells search engines which page to index |
| `/robots.txt` | Allows all crawlers, links to the sitemap |
| `/llms.txt` | Plain-text business summary for AI assistants |
| `/manifest.webmanifest` | "Add to Home Screen" name, icon and colours |
| `/opengraph-image` | Preview image for WhatsApp, Facebook, LinkedIn and X |

The page also includes full metadata (title, description, canonical URL, sharing tags) and schema.org `HomeAndConstructionBusiness` data with the address, phone, WhatsApp contact and services.

## Deployment

The site is built for **Vercel**:

1. Import the GitHub repository in Vercel. The framework is detected as Next.js automatically.
2. Under Project → Settings → Environment Variables, set `NEXT_PUBLIC_SITE_URL` to the live domain.
3. Every push to `main` deploys automatically.
