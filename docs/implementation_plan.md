# Implementation Plan: Dolbis.pl Redesign

This plan outlines the steps required to transition the `dolbis` project from a proof-of-concept (placeholder) state to a fully functional, modern website, based on the content and structure of [dolbis.pl](https://dolbis.pl).

## 1. Visual Language & Architecture

The site will follow the "modern, dark-themed, sophisticated" aesthetic established in the new `HomePage`. 

### Key Design Principles:
- **Dark Mode First:** Black/Dark Grey background with frosted glass (glassmorphism) effects.
- **Micro-interactions:** Extensive use of `framer-motion` for transitions and state changes.
- **Typography:** Montserrat (San Serif) for a clean, professional look.
- **Media-Rich:** High-quality imagery of plants and realizations.

### Architecture:
- **Shared Layout:** Implement a `Navbar` and `Footer` in `src/app/layout.tsx`.
- **Modular Components:** Create reusable UI components in `src/components` (e.g., `Card`, `SectionHeader`, `ServiceItem`, `PlantGrid`).

---

## 2. Shared Components Implementation

### Navbar
- **Logo:** Modernized "DOL-BIS" logo.
- **Navigation Links:**
  - Home
  - Projects & Realizations
  - Our Offer (Dropdown: Design, Services, Assortment)
  - Fuel / Briquettes
  - About Us
  - Contact
- **Style:** Sticky, frosted glass background, active state animations.

### Footer
- **Quick Links:** Sitemap.
- **Contact Info:** Phone numbers, address, email.
- **Social Media:** Links to Facebook/Instagram.
- **Copyright:** Legal notice.

---

## 3. Page-by-Page Requirements

### About Us (`/about`)
- **Content:** Migrate "Gardening with Tradition" text.
- **Key Sections:** 
  - History (from 1980s).
  - Mission: "Reflecting your imagination."
  - Family tradition since 1994.
- **Visuals:** Archive photos mixed with modern nursery shots.

### Our Offer (`/offer`)
This page should act as a hub or be split into sub-pages:
- **Plant Assortment:** Grid view of categories (Deciduous, Coniferous, Perennials, Roses, Fruit, Solitary).
- **Gardening Services:** List of core services (Setup, Lawns, Chipping, Irrigation).
- **Maintenance:** Dedicated section for seasonal care (Pruning, Fertilizing).

### Projects & Realizations (`/projects`)
- **Structure:** Case Study Gallery.
- **Categories:**
  - Commercial / Developer Projects (e.g., IQ Development, Budlex).
  - Private Gardens.
- **Features:** Full-screen image lightbox, "Before & After" sliders if assets available.

### Fuel / Briquettes (`/fuel`)
- **Product:** Coniferous briquettes (10kg packs).
- **Highlights:** Ecological, high calorific value, low ash (fertilizer).
- **Firewood:** Deciduous/Coniferous seasoned wood.

### Contact (`/contact`)
- **Details:** Address (ul. Zamczysko 14a), NIP, Opening Hours.
- **Interaction:**
  - Integrated Google Maps.
  - Quick Quote / Contact Form (Next.js Server Actions).
  - Click-to-call links for specialized departments.

### FAQ (`/faq`)
- **Content:** Care tips, seasonal advice, general gardening questions.
- **Style:** Accordion components.

### Privacy Policy (`/privacy`)
- **Content:** GDPR compliance and data handling info.

---

## 4. Technical Implementation Phases

| Phase | Task | Tools |
| :--- | :--- | :--- |
| **P1** | **Global Layout** | Navbar, Footer, Layout.tsx |
| **P2** | **Offer & Assortment** | Dynamic Grids, Product Cards |
| **P3** | **Projects Gallery** | Framer Motion, Image Optimization |
| **P4** | **Forms & Backend** | Server Actions, Prisma (for FAQ/Quotes) |
| **P5** | **Content Migration** | Copywriting from dolbis.pl |
| **P6** | **Optimization** | LCP, SEO (Metadata API), Mobile QA |

---

*Plan drafted by Gemini CLI for the Dolbis.pl Redesign Project.*
