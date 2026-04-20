# Dwi Maharani Purwati — Portfolio

Dark luxury portfolio built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

## Stack

| Tech | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS v3 | Styling |
| Google Fonts — Syne + Space Mono | Typography |
| CSS Animations | Starfield, shimmer, typewriter, float |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open browser
http://localhost:3000
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          ← CSS variables, keyframes, base styles
│   ├── layout.tsx           ← Root layout (fonts, cursor, metadata)
│   └── page.tsx             ← Page composition
├── components/
│   ├── hero/
│   │   ├── Hero.tsx         ← Main hero section (assembles all sub-components)
│   │   ├── HeroBadge.tsx    ← "Available for opportunities" pill
│   │   ├── HeroName.tsx     ← Animated gradient name
│   │   ├── HeroTypewriter.tsx ← Cycling role titles with typewriter effect
│   │   ├── HeroCTA.tsx      ← Primary / secondary / download buttons
│   │   ├── HeroStats.tsx    ← GPA, projects, certs stats bar
│   │   ├── HeroSocials.tsx  ← LinkedIn, GitHub, Email icons
│   │   ├── FloatingTags.tsx ← Ambient floating code tags background
│   │   ├── StarField.tsx    ← Procedural twinkling stars
│   │   ├── ScrollIndicator.tsx ← Animated scroll-down arrow
│   │   └── index.ts         ← Barrel exports
│   ├── CustomCursor.tsx     ← Gold dot + trailing ring cursor
│   └── Navbar.tsx           ← Sticky nav with active section detection
├── data/
│   └── portfolio.ts         ← ALL content (edit this to update the site)
└── hooks/
    ├── useCustomCursor.ts   ← Cursor dot + ring animation logic
    ├── useScrollReveal.ts   ← IntersectionObserver scroll reveal
    └── useTypewriter.ts     ← Typewriter / delete / loop logic
```

## Customization

### Update content
Edit **`src/data/portfolio.ts`** — all text, links, skills, projects, and experience live here.

### Add your CV PDF
Put your CV PDF in `/public/cv-dwi-maharani-purwati.pdf` so the Download CV button works.

### Color theme
All colors are CSS custom properties in `globals.css` under `:root`. Change `--gold` and `--gold-light` to switch the accent color.

### Add sections
Each section follows the same pattern:
1. Create `src/components/SectionName.tsx`
2. Add `id="section-name"` to the `<section>` element
3. Import and replace the `<PlaceholderSection>` in `page.tsx`

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

---

**© 2025 Dwi Maharani Purwati**
