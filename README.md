# Universal Hospital & Clinic Website Foundation

A reusable, config-driven React + TypeScript + Tailwind CSS foundation for an individual modern hospital or specialty clinic website. Designed to be white-labeled cleanly for different healthcare brands without rebuilding layouts or components.

## Quick Start

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start Vite development server
- `npm run typecheck` — Strict TypeScript verification (`tsc --noEmit`)
- `npm run lint` — ESLint checks across `src/`
- `npm run build` — Type-check and build production bundle into `dist/`
- `npm run preview` — Serve the production build locally

> **Note:** Scripts invoke `node ./node_modules/...` directly so they run reliably even when the project folder path contains `&` on Windows (which breaks `.cmd` shims in `node_modules/.bin`).

## Project Structure

```text
src/
├── assets/
│   ├── icons/          # Custom brand mark SVG component
│   ├── images/
│   │   ├── hospital/   # Campus exterior & arrival photography
│   │   ├── departments/# Cardiology, diagnostics MRI, procedure suites
│   │   └── doctors/    # Physician editorial portraits
│   └── videos/         # Self-hosted hero video drop-in directory + specs
├── components/
│   ├── common/         # ErrorBoundary, RouteFallback, ScrollToTop, SmartImage
│   ├── layout/         # AnnouncementBar, BrandLogo, Header, MobileNav, Footer, ThemeToggle
│   ├── media/          # Video-ready HeroMedia with poster fallback & motion toggle
│   └── ui/             # Badge, Breadcrumb, Button, Card, Container, Input, Section
├── config/             # White-label brand, navigation, and media manifests
├── hooks/              # useDocumentTitle, useLocalStorage, useMediaQuery, useTheme
├── layouts/            # MainLayout & PageShell
├── pages/              # HomePage foundation + lazy-loaded route shells
├── providers/          # ThemeProvider (light / dark / system + LocalStorage)
├── router/             # React Router v7 routes with code splitting
├── styles/             # Tailwind CSS v4 tokens, dark theme variables, animations
├── types/              # Shared TypeScript interfaces
└── utilities/          # Class merging, formatters, safe LocalStorage adapter
```

## Customizing for Another Hospital / Clinic

1. **Brand identity, contact details & Maharashtra compliance records**: Edit `src/config/hospital.config.ts` (replace sample registration number, authority, bed capacity, grievance officer, and `siteUrl`).
2. **Logo mark**: Replace `src/assets/icons/BrandMark.tsx` and `public/favicon.svg`.
3. **Color theme**: Update CSS custom properties inside `src/styles/index.css` (`:root` and `.dark`).
4. **Navigation, services, doctors & multilingual tariff schedule**: Edit `src/config/navigation.config.ts` (includes MMC registration ID slots and EN/MR/HI indicative rate-card schema).
5. **SEO metadata**: Update `public/robots.txt`, `public/sitemap.xml`, and `index.html` Open Graph tags with the hospital's production domain (`StructuredData.tsx` updates JSON-LD `Hospital` schema automatically from `hospitalConfig`).
6. **Photography & hero video**: Replace assets in `src/assets/images/` and update imports in `src/config/media.config.ts`. See `src/assets/videos/README.md` to activate a looping hero video.

## Browser-Side Persistence (LocalStorage)

All persistence flows through `src/utilities/storage.ts` and `useLocalStorage` with cross-tab synchronization and safe fallbacks:
- `hospital.theme.preference` — Light / Dark / System mode
- `hospital.ui.dismissed_announcements` — Dismissed notice banner IDs
- `hospital.ui.hero_motion_paused` — Ambient hero motion preference
- `hospital.appointments.draft` — Auto-saved visit inquiry draft
- `hospital.appointments.saved_inquiries` — Saved local visit requests
