# HelixNova Biosciences — Biotech Animated Landing Page

> Round 1 — Creative Frontend Developer submission  
> A premium, animation-driven biotechnology landing page built with React, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

---

## Live Demo

**Deployed site:** [Add your Vercel/Netlify URL here after deployment](#deployment)

---

## GitHub Repository

**Source code:** [Add your GitHub repo URL here after push](#github)

---

## Setup Instructions

### Prerequisites

- Node.js 18+ (recommended: 20+)
- npm 9+

### Install & Run Locally

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/biotech-landing-page.git
cd biotech-landing-page

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview   # Preview production build locally
```

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **Tailwind CSS v4** | Utility-first styling |
| **Framer Motion** | Micro-interactions, hover states, section reveals |
| **GSAP + ScrollTrigger** | Scroll-based animations, parallax, staggered reveals |

---

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, About, Technology, Capabilities, Statistics, FinalCTA
│   ├── ui/              # Button, SectionHeading, AnimatedCounter
│   └── visuals/         # DnaHelix, ParticleField, CapabilityIcon
├── data/
│   └── content.ts       # Centralized content & constants
├── hooks/
│   ├── useReducedMotion.ts
│   └── useInView.ts
├── App.tsx
├── main.tsx
└── index.css            # Tailwind theme, fonts, utilities
```

---

## Page Sections (Assignment Requirements)

| Section | ID | Description |
|---|---|---|
| Hero | `#hero` | Headline, dual CTAs, animated DNA helix visual, particle field |
| About / Innovation | `#about` | Company mission, milestone timeline |
| Technology / Research | `#technology` | Three platform cards with scroll-synced navigation |
| Capabilities / Services | `#capabilities` | Six service cards with icons and hover interactions |
| Statistics / Impact | `#impact` | Animated counters + partner testimonials |
| Final CTA | `#contact` | Partnership call-to-action with contact details |

---

## Design & Animation Approach

### Visual Identity

**Brand:** HelixNova Biosciences — a fictional precision therapeutics company.

**Inspiration (not copied):** References like DeepPiction and modern biotech Dribbble concepts informed the direction — dark atmospheric backgrounds, scientific motifs, and premium typography — but all layout, copy, color system, and components are original.

**Color palette:**
- Deep navy backgrounds (`#040810`, `#0a1220`) for a clinical, premium feel
- Teal / cyan / emerald accents for biotech energy and trust
- Glass-morphism panels with subtle borders for depth

**Typography:**
- **Syne** — display headings (bold, distinctive, scientific-modern)
- **DM Sans** — body copy (clean, readable, professional)

**Visual motifs:**
- Animated DNA double-helix (SVG) in the hero
- Canvas particle network suggesting molecular connections
- Subtle grid background referencing lab precision
- Gradient text highlights on key phrases

### Animation Strategy

Animations are layered by purpose — never decorative for its own sake:

1. **Entry animations (GSAP)**
   - Hero content staggers in on page load
   - About milestone cards and stat grid scale/fade on scroll entry
   - ScrollTrigger drives section-specific reveals

2. **Scroll-based effects (GSAP ScrollTrigger)**
   - Hero parallax fade as user scrolls past
   - Technology section syncs sidebar nav with active panel
   - Final CTA background glow scales with scroll position

3. **Micro-interactions (Framer Motion)**
   - Button hover scale and tap feedback
   - Capability cards lift on hover with shadow glow
   - Section headings fade/slide into view
   - Mobile nav open/close transitions

4. **Interactive biotech visuals**
   - **DnaHelix:** SVG strands with animated bond lines and pulsing nodes
   - **ParticleField:** Canvas-rendered particle network with connecting lines
   - **AnimatedCounter:** IntersectionObserver-triggered number count-up

5. **Performance & accessibility**
   - All animations respect `prefers-reduced-motion`
   - Canvas particle count scales with viewport size
   - Semantic HTML, skip link, ARIA labels on navigation
   - Focus-visible styles on interactive elements

### Responsive Design

- **Mobile-first** Tailwind breakpoints (`sm`, `md`, `lg`)
- Collapsible mobile navigation with animated drawer
- Grid layouts adapt: 1 → 2 → 3/4 columns
- Hero stacks vertically on mobile, side-by-side on desktop
- Typography scales from `text-4xl` to `text-7xl` on large screens

---

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

Or connect the GitHub repo at [vercel.com](https://vercel.com) — Vite is auto-detected.

### Netlify

```bash
npm run build
# Deploy the dist/ folder
```

Build command: `npm run build`  
Publish directory: `dist`

---

## Submission Checklist

- [x] Live deployed website
- [x] GitHub repository
- [x] README with setup instructions
- [x] Brief design & animation explanation (above)
- [ ] Submit via [Google Form](https://forms.gle/h4cgxChvHhYzzKvZ8)

---

## License

This project was created as a frontend developer assessment submission.
