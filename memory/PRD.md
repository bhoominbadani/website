# Qualiance International - Premium Website PRD

## Original Problem Statement
Build a better version of the Qualiance International website from a provided PDF screenshot. The company is a technical garment manufacturing company specializing in Swiss military-spec garments.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Framer Motion
- **Backend**: FastAPI + Motor (MongoDB async driver)
- **Database**: MongoDB
- **Fonts**: Space Grotesk (headings), JetBrains Mono (technical/labels), Inter (body)
- **Color Palette**: Swiss Red (#C8102E), Charcoal (#1C1C1E), Cream (#FAF8F5), Warm-bg (#F5F0EB), Navy (#1A2744), Copper (#B87333), Sand (#E8E0D5), Sustainability Green (#2D8B4E)

## User Personas
- **Military/Government Procurement Officers**: Browse government portfolio, assess capabilities, request quotes
- **Performance Brand Managers**: Explore product catalog, review compliance certifications, submit tech packs
- **Admin/Content Manager**: Add/edit hero products, view contact submissions

## Core Requirements (Static)
1. Military-grade dark/light alternating section aesthetic
2. Rich animations (Framer Motion scroll reveals, parallax, staggered entrances)
3. Interactive Fabric Complexity Scale (L1-L7 for knit and woven)
4. Hero Products carousel with tech specs, complexity meter, category filters
5. Swiss Confederation section with subtle Swiss cross motif
6. Three working contact forms (Tech Pack, Sample, Pricing)
7. Admin panel for product CRUD management with image upload

## What's Been Implemented (Jan 20, 2026)
- [x] Full 14-section single-page website with sticky glass-morphism navigation
- [x] Design refresh (Jan 20): Matched Excel design spec with warmer palette, Space Grotesk/Inter fonts, rounded cards, section-specific backgrounds
- [x] Hero section with animated counters (charcoal #1C1C1E bg)
- [x] About section (cream #FAF8F5 bg, red pill section labels)
- [x] Compliance section (warm-bg #F5F0EB, cert badge grid)
- [x] Capabilities section (charcoal dark, copper accent lines, numbered cards)
- [x] Interactive Fabric Scale (cream bg, complexity dots, L1-L7 for knit/woven)
- [x] Hero Products carousel (warm-bg, 2x2 category grid, 38%/62% split cards, specs grid, complexity meter)
- [x] Government Portfolio (navy #1A2744 bg, inline Swiss cross, agency cards with red left border)
- [x] Brand Portfolio (cream, centered layout)
- [x] Infrastructure/Manufacturing (warm-bg, hero building image with stat badges)
- [x] Sustainability (green-tinted #F0F7F2 bg, green accent #2D8B4E, sustainability tags)
- [x] Next Chapter / Expansion (charcoal, decorative "2026", copper stat borders)
- [x] People First (cream, blockquote, pillar cards with images)
- [x] Contact section (charcoal, 3 CTA cards with working forms)
- [x] Admin panel at /admin (product CRUD, contact submissions viewer)
- [x] 5 seeded hero products with full specs

## Testing Status
- Backend: 100% (10/10 tests passed)
- Frontend: 100% (all features working)
- Integration: 100% (seamless API integration)

## Prioritized Backlog
### P0 (Critical)
- None - MVP is complete

### P1 (High)
- Real product images (currently using Unsplash placeholders)
- Admin authentication (currently open access)
- SEO meta tags and Open Graph

### P2 (Medium)
- Video backgrounds for hero section
- Product detail page (separate route)
- Blog/News section
- Multi-language support (EN/DE/FR for Swiss clients)

## Next Tasks
- Replace placeholder images with actual product photography
- Add admin authentication
- Implement smooth scroll with Lenis library
- Add loading skeleton states
- Mobile responsiveness fine-tuning
