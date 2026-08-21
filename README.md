<div align="center">

<img src="https://bharatidefence.com/images/50years(black).png" alt="Bharati Defence Logo" height="80" />

# Bharati Defence & Infrastructure Limited

### Official Corporate Website

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-4.18-white?logo=shadcnui&logoColor=black)](https://ui.shadcn.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

*Designed, Developed, Made in Bharat.*

</div>

---

## Overview

This is the official corporate website for **Bharati Defence & Infrastructure Limited (BDIL)** — a 50+ year legacy company at the forefront of India's defence modernisation. Built with a modern tech stack and a striking **Black & Neon Green** glassmorphic design language, the site showcases BDIL's three core defence verticals: Bharati Exicom, Bharati Unmanned, and Bharati Maritime.

## ✨ Features

- 🎬 **Cinematic video hero** — autoplaying background video on the homepage
- 🪟 **Glassmorphism UI** — frosted glass cards with neon green glow effects
- 🛸 **Defence-themed preloader** — animated radar scanner on initial load
- 🔄 **Page transitions** — smooth fade/slide animations on every route change
- 📐 **Scroll reveal animations** — directional reveal via Framer Motion on all sections
- 🧭 **Floating pill navbar** — glassmorphic floating navigation that shrinks on scroll
- 📱 **Fully responsive** — optimised for mobile, tablet, and desktop
- 🗺️ **Embedded Google Maps** — interactive office location in the footer

## 🗂️ Project Structure

```
BDIL/
├── app/
│   ├── page.tsx              # Homepage (Exicom-inspired layout)
│   ├── layout.tsx            # Root layout with fonts & preloader
│   ├── template.tsx          # Page transition wrapper
│   ├── globals.css           # Global styles & Tailwind v4 theme tokens
│   ├── clients/              # Our Clients page
│   ├── gallery/              # Gallery page
│   ├── management/           # Our Management team page
│   └── unmanned/             # Unmanned Systems vertical page
├── components/
│   ├── Navbar.tsx            # Floating glassmorphic navbar
│   ├── Footer.tsx            # 4-column dark footer with map
│   ├── AnimatedSection.tsx   # Directional scroll-reveal wrapper
│   ├── Preloader.tsx         # Radar-themed defence preloader
│   └── ui/                   # shadcn/ui components (Card, Badge, Button)
├── lib/
│   └── utils.ts              # shadcn utility helpers
├── public/                   # Static assets
└── .vscode/
    └── settings.json         # Suppresses Tailwind v4 CSS IDE warnings
```

## 🧱 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16.3 | App framework (App Router) |
| [React](https://react.dev/) | 19 | UI rendering |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | v4 | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com/) | 4.18 | Accessible UI components |
| [Framer Motion](https://www.framer.com/motion/) | 13 | Animations & page transitions |
| [Lucide React](https://lucide.dev/) | 1.33 | Icons |

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **npm** 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/BDIL.git
cd BDIL

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev       # Start dev server (Turbopack)
npm run build     # Create production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

## 🎨 Design System

The site uses a custom **Black & Neon Green** design system defined in `globals.css`:

| Token | Value | Usage |
|---|---|---|
| `--background` | `#000000` | Page backgrounds |
| `--accent` | `#39FF14` | Neon green highlights, borders, glows |
| `--foreground` | `#e2e8f0` | Body text |
| `--card` | `#0a0a0a` | Card backgrounds |
| `--border` | `rgba(255,255,255,0.1)` | Subtle borders |

### Key Design Patterns

- **Glassmorphism**: `bg-white/5 backdrop-blur-md border border-white/10`
- **Neon glow**: `hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]`
- **Ambient blobs**: Large blurred neon circles as background atmosphere
- **Floating navbar**: `rounded-full border bg-black/50 backdrop-blur-lg`

## 📄 Pages

| Route | Description |
|---|---|
| `/` | Homepage — video hero, about section, capabilities grid |
| `/unmanned` | Unmanned Systems vertical — video hero, image cards, mission capabilities |
| `/management` | Leadership team grid with shadcn Cards |
| `/clients` | Client logo grid (Defence & govt. agencies) |
| `/gallery` | Event and deployment photo gallery |

## 🔗 Social & Contact

- 🌐 Website: [bharatidefence.com](https://bharatidefence.com)
- 💼 LinkedIn: [Bharati Defence & Infrastructure Limited](https://www.linkedin.com/company/bharati-defence-and-infrastructure-limited/)
- 🐦 X (Twitter): [@BharatiDefence](https://x.com/BharatiDefence)
- 📧 Email: info@bharatidefence.com
- 📞 Phone: +91 222883 0262
- 📍 Address: 1001, Quantum Tower, Rambaug Lane, Off S.V. Road, Malad (West), Mumbai – 400064

---

<div align="center">

*Built with ❤️ for Bharat's Defence Future*

</div>
