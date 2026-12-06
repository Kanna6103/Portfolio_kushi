# Modern Creative Portfolio — Photographer, Videographer, Video Editor & Content Creator

A high-performance, cinematic **dark-themed portfolio website** built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**, featuring **Lenis smooth scrolling** and a mood-lit violet neon aesthetic. Designed specifically for multi-disciplinary visual creators: photographers, cinematographers, high-end video editors/colorists, and viral digital content creators.

---

## 🌟 Key Features

1. **Exact Reference Hero Showcase**: Large-scale atmospheric hero banner featuring the signature typography **"PORTFOLIO"** with vertical gradient styling, dramatic purple rim light, client tag (`#NOUR_ELDEEN`), circular white social media badges (Facebook, Instagram, Behance, X, Pinterest), and year badge (`2025`).
2. **Cinematic Dark Theme**: Deep obsidian black backgrounds (`#06050a`), rich dark cards, and glowing violet neon accents (`#9333ea` / `#7c3aed`).
3. **Lenis Smooth Scrolling**: Buttery, luxury physics-based smooth momentum scrolling powered by Lenis.
2. **Hero Section**: Typographic statement, interactive role switcher (*Photographer, Videographer, Video Editor, Content Creator*), live availability status, and 2026 Showreel trigger.
3. **Filterable Photography Archive**: Interactive category filtering (*Editorial, Portrait, Commercial, Street & Travel*), EXIF camera metadata hover badges, and full-resolution lightbox viewer.
4. **Cinematography & Commercial Films**: Embedded video showcase with category tabs, duration chips, role tags, and modal cinema player.
5. **Interactive Before/After Color Grading Slider**: Interactive split-screen comparison slider showcasing raw S-Log3/flat camera profiles versus finished ACES/Kodak film emulation grades.
6. **Viral Content & Social Reach**: 9:16 vertical smartphone format showcase for Instagram Reels, TikTok, and YouTube Shorts with metrics (views, likes, brand collaborations).
7. **Freelance Services & Workflow**: Clear 4-package service breakdown with deliverables checklists and turnaround timelines.
8. **Gear & Hardware Suite**: Production-grade cameras (Sony FX6, Hasselblad 100MP), cinema lenses, and calibrated DaVinci Resolve post-production suite.
9. **Client Testimonials & Brand Logos**: Endorsements from creative directors, marketing leads, and verified global brands.
10. **Interactive Booking / Inquiry Form**: Project type selector chips, budget range options, timeline selection, and instant confirmation feedback.

---

## 🚀 Getting Started

### 1. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Light theme custom styling & scrollbars
│   ├── layout.tsx           # SEO metadata, OpenGraph tags, font configuration
│   └── page.tsx             # Main page orchestrator
├── components/
│   ├── Navbar.tsx           # Floating header with availability indicator
│   ├── Hero.tsx             # Editorial intro & showreel preview
│   ├── PhotographyGallery.tsx # Filterable photo gallery + EXIF pills
│   ├── VideoShowcase.tsx    # Commercial & film cards + modal triggers
│   ├── BeforeAfterColorGrade.tsx # Interactive comparison slider
│   ├── ContentCreatorReels.tsx   # 9:16 vertical social reels
│   ├── ServicesSection.tsx  # Freelance package offerings
│   ├── GearSection.tsx      # Cinema cameras, optics & color suite
│   ├── Testimonials.tsx     # Brand logos & client reviews
│   ├── ContactSection.tsx   # Inquiry form with budget selectors
│   ├── Footer.tsx           # Social handles, copyright & back-to-top
│   └── LightboxModal.tsx    # Modal for full-res photos and video playback
└── data/
    └── portfolio.ts         # Centralized data file (all text, links, photos, videos)
```

---

## ✏️ How to Customize

All client data, text, photos, video links, social media handles, and gear lists are centralized in **[`src/data/portfolio.ts`](file:///d:/Projects/Client-Projects/Portfolio_kushi/src/data/portfolio.ts)**. 

When your client shares their final assets, simply update that file and the entire site updates instantly!
