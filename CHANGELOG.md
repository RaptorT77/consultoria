# Changelog - Director Consulting Group

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
