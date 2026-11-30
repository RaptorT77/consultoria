# Changelog - Director Consulting Group

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.3.0] - 2026-11-30

### Added
- **Full-Stack Search Engine Optimization (SEO Architecture):**
  - **Technical SEO:** Generated clean `public/robots.txt` and XML sitemap `public/sitemap.xml` with Google image metadata schema for all critical industrial assets.
  - **On-Page SEO & Metadata:** Re-engineered `<head>` with primary Mexican industrial keywords (`Turnaround Industrial, Automatización y Consultoría en Manufactura México`), CTR-optimized meta description, canonical URL, geo-targeting tags (`MX-NLE`, Monterrey coordinates), OpenGraph, and Twitter Cards with absolute HTTPS preview assets.
  - **Structured Data (Schema.org Graph):** Implemented multi-entity JSON-LD containing `WebSite`, `ProfessionalService` / `Organization` (regional hubs Monterrey, Puebla, Tijuana, contact points, offers), `BreadcrumbList` (site navigation structure), and `FAQPage` (4 rich questions and answers for Google Rich Snippets).
  - **Core Web Vitals:** Preload directives for brand logo and `fetchpriority="high"` eager loading on Hero celda robótica image (`IMG-001`).

## [3.2.0] - 2026-11-30

### Added
- **Official Brand Logo Integration:**
  - Integrated official Director Consulting Group brand identity featuring the stylized interlocking "D" and industrial cogwheel emblem with engineering navy and bronze gradients.
  - Generated full suite of high-resolution, anti-aliased brand assets in `public/images/brand/`:
    - `logo_horizontal_transparent.png`: Balanced horizontal lockup for the Navigation Header (`Header.tsx`), sized harmoniously at `h-10 sm:h-12`.
    - `logo_horizontal_dark_mode.png`: High-contrast dark mode lockup for the Footer (`Footer.tsx`) and Contact Hub (`ContactSection.tsx`).
    - `logo_stacked.png` and `logo_stacked_transparent.png`: High-resolution vertical lockup for social cards and documentation.
    - `logo_emblem.png`: Standalone icon mark.
    - `favicon.png`, `favicon-32x32.png`, `favicon-64x64.png`, and `apple-touch-icon.png` (180x180): High-DPI browser tab icons and touch icons.
  - Replaced temporary logo placeholders and generic SVG marks with the official corporate identity.

## [3.1.0] - 2026-11-30

### Added
- **Disaggregated Client & Partner Logo Grid (`IMG-003 | PDF Pág. 2`):**
  - High-precision segmentation of the composite client reference mosaic into individual corporate brand assets (`public/images/logos/`).
  - Preserved 100% of original brand colors, wordmarks, and geometric integrity with zero invention or modification.
  - Interactive category filtering with real-time counters: *Todos* (40+ marcas), *Automotriz OEM*, *Tier 1 / Proveedores*, *Industrial y Alimentos*, and *Sector Público e Infraestructura*.
  - Clean executive card design: crisp white surfaces, `#E5E5E5` borders, smooth hover elevation (`-translate-y-0.5`), and `#FE3800` accent borders.
  - Collapsible traceability viewer allowing instantaneous comparison with the authorized original composite scan (`IMG-003 | PDF Pág. 2`).
  - Automated test coverage in `tests/unit/traceability.test.ts` verifying the physical existence of every single client logo asset on disk.

## [3.0.0] - 2026-11-30

### Changed
- **Visual Design, Palette & Typography Overhaul (HCAA Reference Alignment):**
  - Integrated exact HCAA Industrial Orange Palette from `https://www.hcaa.com.mx/`: Primary Orange (`#FE3800`), Hover Orange (`#D93000`), Pure Black (`#000000`), Dark Text (`#111111`), Muted Text (`#666666`), Light Border (`#E5E5E5`), and Dark Border (`#333333`).
  - Switched global typography to Google Fonts `DM Sans` (`font-main: 'DM Sans', sans-serif`) in weights 400 (Regular), 500 (Medium), and 700 (Bold).
  - Adopted HCAA heading style: `font-weight: 700`, `line-height: 1.15`, with `clamp(2.5rem, 5vw, 5rem)` on Hero title.
  - Redesigned Header to high-contrast clean white surface (`rgba(255, 255, 255, 0.95)` with `backdrop-filter: blur(10px)` and `border-bottom: 1px solid #E5E5E5`) with uppercase 700 navigation links and letter-spacing `0.05em`.
  - Updated buttons to HCAA specifications: `.btn-primary` (solid/ghost `#FE3800` with scale hover) and `.btn-white` ghost on dark backgrounds.
  - Transformed cards to clean white surfaces with `#E5E5E5` borders and active hover elevation (`transform: translateY(-5px); border-color: #FE3800`).
  - Upgraded modals to HCAA dark mode layout with `#000000` background and `#333333` technical borders.
  - Restyled Footer with pure black background (`#000000`) and top accent line `2px solid #FE3800`.
  - 100% of textual content, biographies, data, images from PDF, and traceability matrices preserved without modification.

## [2.1.0] - 2026-11-30

### Fixed
- **Subpath Asset Resolution on GitHub Pages:**
  - Implemented `getAssetUrl` utility in `src/utils/assetUrl.ts` resolving relative and absolute `/images/` paths to the active `BASE_URL` (`/consultoria/`).
  - Corrected Hero robot cell image (`IMG-001`) 404 error on GitHub Pages, ensuring instantaneous 200 OK loading.
  - Linked `TraceableImage` and all modal headshots through `getAssetUrl` for robust asset resolution across local and production environments.

### Changed
- **Screen Distribution & Responsive Layout:**
  - Expanded Container bounds from restrictive 1170px to expansive widescreen layout `max-w-7xl 2xl:max-w-[1380px]`, eliminating oversized empty sidebars on desktop monitors.
  - Aligned Top Utility Bar with main page container width.
  - Upgraded Header navigation responsiveness: full menu rendered on laptops and desktops (`lg:flex`), with accessible hamburger drawer on tablets and mobile devices (`lg:hidden`).
  - Enhanced Hero section grid distribution: balanced columns, ambient lighting glow, and high-impact industrial visual presentation.

## [2.0.0] - 2026-11-30

### Changed
- **Visual Design & Typography Overhaul (Xosol Reference Alignment):**
  - Upgraded font family to Google Fonts `Work Sans` across all headings, body text, buttons, navigation, and modal dialogues.
  - Implemented exact color palette inspired by Xosol Leadership: Midnight Navy (`#051934`), Industrial Orange (`#F36F21`), and Cool Smoke Surface (`#F2F5F8`).
  - Standardized container width to `1170px` (`max-w-xosol`), matching Xosol's exact desktop layout.
  - Restructured Leadership Directory cards into two organizational tiers (*Dirección Ejecutiva y de Operaciones* and *Especialistas en Calidad, Materiales y Marco Jurídico*) with 4:5 portrait aspect ratio, hover image zoom, orange top accent bar, and explicit `Leer Biografía →` action links.
  - Redesigned Biography Modal with asymmetric 5/7 column layout (left: 41.7% portrait photo; right: 58.3% technical biography, credentials, and PDF source attribution).
  - Modernized Hero, Credibility Bar, Services Grid, Turnaround Methodology, and Contact Form with sharp geometry, crisp borders, and full mobile/tablet responsive behavior.
  - 100% of textual content, biographical details, and metrics preserved without alteration from source PDF.

## [1.0.0] - 2026-11-30

### Added
- **Core Architecture:**
  - Modern React 19 + TypeScript + Vite build pipeline with Tailwind CSS.
  - Strict Design System implementation matching corporate palette (#0B2545, #1F4E79, #E8721C, #F4F6F8, #5A6472, #FFFFFF).
  - 18 comprehensive documentation specifications in `/docs`.
  - Complete Content Traceability Matrix (`docs/13-content-traceability-matrix.md`) mapping all statements to `20261112_JI&FIX OEM Manufacturing Solutions.pdf`.
  - Asset Traceability Matrix (`docs/15-image-and-asset-traceability-matrix.md`) linking all images directly to the PDF source.
- **Components & Sections:**
  - Header with sticky navigation, logo branding / placeholder, and accessible mobile drawer.
  - Hero Section featuring guaranteed productivity value proposition and robot cell asset (`IMG-001`).
  - Credibility Bar showcasing weekly production chart (`IMG-002`) and Tier 1 / OEM client mosaic (`IMG-003`).
  - Core Services Grid detailing Administrative Consulting, Automation/Robotics, Mechanical Design, and TPM Industrial Maintenance.
  - Turnaround Methodology Section defining machine-level scope, 2.5-month blocks, and productivity warranties.
  - Turnaround Case Study Section with before/today comparative flow of Volkswagen Line 7 (+35% output) and real-time OEE dashboard (`IMG-014`, `IMG-015`).
  - Leadership Directory with verified profiles for Gildardo Torres, Francisco Alvarez, Fernando Martinez, Francisco Heredia, Legal Directorate, and COO José Antonio de Jesús Galicia.
  - Interactive Contact Module with strict field validation, plant location markers (Monterrey, Puebla, Tijuana), and operational hotlines.
  - Corporate Footer with legal notices, strict placeholders, and accessibility statements.
- **Testing & Quality:**
  - Unit tests for UI components and form validation logic.
  - WCAG 2.2 AA accessibility verification.
  - Automated CI workflow in `.github/workflows/ci.yml`.
