# MAISON BEAUTÉ — Luxury Makeup Artist Portfolio

A world-class, editorial-grade portfolio website for a makeup artist. Built with React + Vite, Tailwind CSS, GSAP ScrollTrigger, Framer Motion and Lenis smooth scroll. Designed to feel like an international luxury beauty brand — not a template.

---

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build → /dist
npm run preview  # preview the production build
```

---

## Project Structure

```
.
├── main/                     ← YOUR personal photographs (drop files here)
├── work/                     ← YOUR makeup work photographs (drop files here)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           — scroll-aware nav + animated mobile menu
│   │   ├── Hero.jsx             — cinematic hero with line-by-line reveal
│   │   ├── About.jsx            — asymmetrical editorial artist intro
│   │   ├── Portfolio.jsx        — masonry gallery + filters + lightbox
│   │   ├── Lightbox.jsx         — full-screen image viewer (keyboard + touch)
│   │   ├── EditorialStatement.jsx — full-width dark cinematic statement
│   │   ├── Services.jsx         — numbered editorial services list
│   │   ├── FeaturedWork.jsx     — curated "Beauty Editorial" section
│   │   ├── Booking.jsx          — inquiry form + WhatsApp integration
│   │   ├── Footer.jsx           — luxury footer
│   │   └── Placeholder.jsx      — elegant empty-state for missing images
│   ├── lib/
│   │   ├── images.js            ← CENTRALIZED IMAGE DISCOVERY (edit this)
│   │   ├── useSmoothScroll.js   — Lenis + GSAP ScrollTrigger sync
│   │   ├── useReveal.js         — scroll-triggered reveal hooks
│   │   └── useReducedMotion.js  — prefers-reduced-motion helper
│   ├── data/
│   │   └── siteConfig.js        ← BRAND + CONTACT + SERVICES (edit this)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                — Tailwind + custom editorial styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 1. Adding Your Photographs

The website uses **automatic image discovery**. You do NOT need to edit any React components or hardcode image paths.

### Personal photographs → `/main/`

Drop your personal portraits, artist photos and branding shots into the `/main/` folder at the project root.

These are used for:
- Homepage hero portrait
- About section portrait
- Artist introduction

### Makeup work photographs → `/work/`

Drop your client work, bridal looks, editorial shoots, party makeup etc. into the `/work/` folder at the project root.

These are used for:
- Portfolio gallery
- Featured work / beauty editorial
- Category-filtered showcases

### Supported formats

`jpg`, `jpeg`, `png`, `webp`, `avif` (case-insensitive)

### After adding images

```bash
npm run build    # rebuild
# redeploy to your hosting
```

All new images appear automatically. **A rebuild is required** — this is a static site, not live server-side monitoring.

---

## 2. Categorising Work Images

By default, every image in `/work/` appears under **All Work**. Categories are NEVER guessed from filenames — you assign them explicitly.

Open `src/lib/images.js` and edit the `workImageMeta` map:

```js
export const workImageMeta = {
  'bridal-001.jpg': { category: 'bridal', featured: true, caption: 'Ivory lace & rose-gold glow' },
  'party-summer.png': { category: 'party', order: 2, caption: 'Midnight champagne shimmer' },
  'editorial-01.jpg': { category: 'glam', caption: 'Studio editorial' },
}
```

### Available categories

| Key         | Filter label shown on site |
|-------------|----------------------------|
| `bridal`    | Bridal                     |
| `engagement`| Engagement                 |
| `reception` | Reception                  |
| `party`     | Party                      |
| `glam`      | Glam                       |
| `natural`   | Natural Beauty             |

Only categories that have at least one image appear as filters. Uncategorized images always appear under **All Work**.

### Per-image options

| Field      | Type    | Purpose                                            |
|------------|---------|----------------------------------------------------|
| `category` | string  | One of the keys above                              |
| `featured` | boolean | Shows a "Featured" badge; sorts first in galleries |
| `order`    | number  | Lower numbers appear earlier (default 9999)        |
| `caption`  | string  | Editorial caption shown in lightbox + hover        |

---

## 3. Choosing Hero & About Portraits

By default, the first image in `/main/` (alphabetically) is used as the hero portrait. To choose a specific one, open `src/lib/images.js` and edit `mainImageMeta`:

```js
export const mainImageMeta = {
  'portrait-studio-01.jpg': { role: 'hero', caption: 'In the studio' },
  'portrait-natural-02.png': { role: 'about', caption: 'Behind the brush' },
}
```

- `role: 'hero'` — the portrait shown in the homepage hero
- `role: 'about'` — the portrait shown in the About section

---

## 4. Configuring Brand, Contact & Services

Open `src/data/siteConfig.js` and edit the values. Placeholder values are wrapped in `【…】` so they are easy to find.

### What to configure

```js
brand: {
  name: 'MAISON BEAUTÉ',          // your brand name
  tagline: 'Makeup Artistry',
  closingStatement: 'MADE WITH ARTISTRY. REMEMBERED FOR BEAUTY.',
},
artist: {
  name: 'Your Name',
  intro: 'Your personal introduction...',
},
contact: {
  whatsapp: '9779801234567',      // digits only, with country code
  whatsappDisplay: '+977 980 123 4567',
  instagram: { handle: '@yourhandle', url: 'https://instagram.com/yourhandle' },
  email: 'hello@yourdomain.com',
  phone: '+977 980 123 4567',
  location: 'Kathmandu, Nepal',
  serviceArea: 'Available on location & in-studio',
},
```

### Booking flow

The inquiry form, when submitted, opens WhatsApp with the user's details pre-filled. This requires a valid `whatsapp` number (international format, digits only). While the number is still a placeholder, the form shows a configuration note instead of the WhatsApp button.

### Services

Edit the `services` array in `siteConfig.js` to change service names, descriptions or order. Prices are intentionally not shown — each service displays "ENQUIRE FOR PRICING".

---

## 5. Design System

### Color palette

| Token              | Hex       | Use                          |
|--------------------|-----------|------------------------------|
| `ivory`            | `#F7F3EE` | Primary background           |
| `sand`             | `#EAE0D5` | Secondary background         |
| `champagne`        | `#B49A75` | Accent                       |
| `champagne-dark`   | `#8E764F` | Accent (text)                |
| `ink`              | `#24211F` | Primary text                 |
| `muted`            | `#85776C` | Secondary text               |
| `charcoal`         | `#1A1816` | Dark sections                |

### Typography

- **Cormorant Garamond** — editorial headlines
- **Playfair Display** — expressive brand lockup
- **Manrope** — body text, eyebrows, buttons

---

## 6. Animation & Motion

- **Lenis** — smooth scrolling (synced with GSAP ScrollTrigger)
- **GSAP ScrollTrigger** — scroll-triggered reveals, parallax, word-by-word statement
- **Framer Motion** — hero entrance, mobile menu, lightbox transitions, filter animations
- **CSS transitions** — hover states, button fills

All animations respect `prefers-reduced-motion`. When reduced motion is preferred, Lenis is disabled and reveals are instant.

---

## 7. Responsive Design

- Mobile-first layout with carefully composed mobile hero
- Asymmetrical editorial layouts reflow to stacked on mobile
- Touch-friendly lightbox with swipe navigation
- Animated full-screen mobile menu
- Responsive typography via `clamp()`

---

## 8. Accessibility

- Semantic HTML (header, nav, main, section, article, figure, footer)
- Keyboard-navigable lightbox (← → Esc)
- ARIA labels on icon buttons
- `prefers-reduced-motion` respected throughout
- Sufficient contrast on all text

---

## 9. Deployment

This is a static site. Build and deploy:

```bash
npm run build
# Deploy the /dist folder to any static host:
#   - Vercel / Netlify / Cloudflare Pages
#   - GitHub Pages
#   - Any web server (nginx, Apache, S3 + CloudFront)
```

For the preview in this sandbox, the dev server runs on port 3000. For a public, shareable link, ask for the site to be published.

---

## 10. Quality Checklist

- [x] All sections complete (Hero, About, Portfolio, Editorial Statement, Services, Featured Work, Booking, Footer)
- [x] Personal photographs come from `/main/`
- [x] Makeup portfolio photographs come from `/work/`
- [x] Dynamic image discovery via `import.meta.glob`
- [x] Uncategorized images appear in All Work
- [x] Gallery filters only show configured categories
- [x] Lightbox with prev/next + keyboard + touch
- [x] Navigation works (smooth scroll to sections)
- [x] Booking form with WhatsApp integration
- [x] Mobile layouts polished
- [x] Animations smooth + reduced-motion aware
- [x] No broken image paths (elegant placeholders when empty)
- [x] No console errors
