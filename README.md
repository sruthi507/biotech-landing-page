# HelixNova Biosciences — Biotech Animated Landing Page

> **Round 1 — Creative Frontend Developer** submission  
> A premium, animation-driven biotechnology landing page built with React, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

---

## Links

| Deliverable | URL |
|---|---|
| **Live site** | https://sruthi507.github.io/biotech-landing-page/ |
| **GitHub repo** | https://github.com/sruthi507/biotech-landing-page |
| **Submission form** | https://forms.gle/h4cgxChvHhYzzKvZ8 |

---

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or higher (20+ recommended)
- [npm](https://www.npmjs.com/) 9 or higher
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sruthi507/biotech-landing-page.git
cd biotech-landing-page
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open in your browser:

```
http://localhost:5173/biotech-landing-page/
```

> **Note:** The app uses a GitHub Pages base path (`/biotech-landing-page/`). Use the full URL above when running locally.

### 4. Build for production

```bash
npm run build
```

Output is generated in the `dist/` folder.

### 5. Preview the production build locally

```bash
npm run preview
```

Then open the URL shown in the terminal (typically `http://localhost:4173/biotech-landing-page/`).

### 6. Lint the project

```bash
npm run lint
```

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool and dev server |
| Tailwind CSS v4 | Utility-first styling |
| Framer Motion | Micro-interactions, hover states, carousel, section reveals |
| GSAP + ScrollTrigger | Scroll-based animations, parallax, staggered entry effects |

---

## Project Structure

```
biotech-landing-page/
├── public/                  # Static assets (favicon)
├── src/
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, About, Technology, Capabilities, Statistics, FinalCTA
│   │   ├── ui/              # Button, SectionHeading, AnimatedCounter, ThemeToggle, CapabilityCard
│   │   └── visuals/         # DnaHelix, ParticleField, CapabilityIcon
│   ├── context/
│   │   └── ThemeContext.tsx # Dark / light theme provider
│   ├── data/
│   │   └── content.ts       # Navigation links, stats, capabilities, technology content
│   ├── hooks/
│   │   ├── useReducedMotion.ts
│   │   ├── useInView.ts
│   │   └── useVisibleCount.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css            # Theme tokens, fonts, global utilities
├── index.html
├── vite.config.ts
├── package.json
└── README.md
```

---

## Page Sections

| Section | Route ID | Description |
|---|---|---|
| Hero | `#hero` | Headline, CTAs, animated DNA helix, particle field background |
| About / Innovation | `#about` | Company mission, tags, milestone timeline |
| Technology / Research | `#technology` | Three platform cards with scroll-synced sidebar navigation |
| Capabilities / Services | `#capabilities` | Draggable carousel with six service cards |
| Statistics / Impact | `#impact` | Animated counters and partner testimonials |
| Final CTA | `#contact` | Partnership call-to-action and contact details |

---

## Features

- Fully responsive layout (mobile, tablet, desktop)
- Dark and light theme toggle with `localStorage` persistence
- Smooth scroll animations and micro-interactions
- Interactive biotech visuals (DNA helix SVG, canvas particle network)
- Capabilities carousel with drag, arrows, dots, and autoplay
- Accessibility: skip link, semantic HTML, ARIA labels, `prefers-reduced-motion` support

---

## Design & Animation Approach

### Visual Identity

**Brand:** HelixNova Biosciences — a fictional precision therapeutics company.

**Inspiration (not copied):** References such as DeepPiction and modern biotech Dribbble concepts informed the overall direction — dark atmospheric backgrounds, scientific motifs, and premium typography — but all layout, copy, color system, and components are original.

**Color palette:**
- Dark mode: deep navy backgrounds with teal / cyan / emerald accents
- Light mode: soft mint backgrounds with deeper teal accents
- Glass-morphism panels and subtle grid backgrounds for depth

**Typography:**
- **Syne** — section headings
- **DM Sans** — body copy
- **Erica One** — hero headline

**Visual motifs:**
- Animated DNA double-helix (SVG) in the hero
- Canvas particle network suggesting molecular connections
- Gradient text highlights on key phrases

### Animation Strategy

Animations are layered by purpose:

1. **Entry animations (GSAP)**
   - Hero content staggers in on page load
   - About milestone cards and statistics grid fade/scale on scroll entry

2. **Scroll-based effects (GSAP ScrollTrigger)**
   - Hero parallax fade on scroll
   - Technology section syncs sidebar navigation with the active panel
   - Final CTA background glow responds to scroll position

3. **Micro-interactions (Framer Motion)**
   - Button hover scale and tap feedback
   - Section headings fade and slide into view
   - Mobile navigation open/close transitions
   - Capabilities carousel spring slide animation

4. **Interactive biotech visuals**
   - **DnaHelix:** SVG strands with animated bond lines and pulsing nodes
   - **ParticleField:** Canvas-rendered particle network with connecting lines (theme-aware colors)
   - **AnimatedCounter:** IntersectionObserver-triggered number count-up

5. **Performance and accessibility**
   - Animations respect `prefers-reduced-motion`
   - Canvas particle count scales with viewport size
   - Semantic HTML, focus-visible styles, and ARIA labels on interactive controls

---

## Deployment

This project is deployed automatically to **GitHub Pages** via a GitHub Actions workflow (`.github/workflows/deploy.yml`).

- **Trigger:** Push to the `master` branch
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Live URL:** https://sruthi507.github.io/biotech-landing-page/

### Manual deploy options

**Vercel**

```bash
npm i -g vercel
vercel --prod
```

**Netlify**

```bash
npm run build
# Upload the dist/ folder to Netlify
```

---

## Submission Checklist

- [x] Live deployed website
- [x] GitHub repository
- [x] README with setup instructions
- [x] Brief design and animation explanation
- [ ] Submit via [Google Form](https://forms.gle/h4cgxChvHhYzzKvZ8)

---

## Author

Created as a frontend developer assessment submission for **Round 1 — Creative Frontend Developer**.
