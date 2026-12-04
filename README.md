# InteractUp Nexus — Reimagined Digital Platform

A complete, production-oriented reimagination of **InteractUp** (`interactup.in`) built for the **InteractUp Nexus National Hackathon**.

> **Deployment Note:** This repository is built and verified locally only. It has **not** been deployed to any hosting provider.

---

## Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + Strict TypeScript
- **Styling:** Tailwind CSS v4 with dual-theme CSS tokens (Light Editorial Ivory & Midnight Obsidian Dark)
- **3D Experience:** Three.js + React Three Fiber + Drei + Custom GLSL Fresnel Atmosphere Shader (`src/components/three/NexusGlobeCanvas.tsx`), with automatic WebGL & `prefers-reduced-motion` fallback
- **Motion & Scroll:** GSAP ScrollTrigger + Lenis smooth scroll (`Providers.tsx`, `EcosystemJourneySection.tsx`) and Framer Motion `layoutId` transitions (`AudienceLensSection.tsx`, `Navbar.tsx`)
- **State & Validation:** Zustand (`src/lib/store.ts`), Zod schemas (`src/lib/validation.ts`), Next.js API Route Handler (`src/app/api/submissions/route.ts`), Lucide React icons

---

## Routes & Key Features

| Route | Purpose |
| :--- | :--- |
| `/` | Flagship Nexus Homepage with the interactive 3D India-to-Global Network Globe, Adaptive Audience Lens (`Students`, `Colleges`, `Companies`, `Founders`), Verified Impact Metrics, GSAP Progression Journey, and Gallery Spotlight |
| `/discover` | Searchable, audience- & category-filterable Discovery Hub for all verified InteractUp initiatives + filterable Event & Speaker Archive (`#gallery`) with accessible modal |
| `/immersion` | Native University Immersion Program (New Delhi) replacing the old nested `<iframe>` — 4-Stage Pedagogy, 12 Core Competencies, 10 filterable Mind Games, Day 1–7 Modular Itinerary, Delhi Landmarks, and Interactive Cohort Budget Estimator (`₹3,000/student/day`) |
| `/speak-booth` | Resilient 30-Second Speak Booth supporting live browser microphone waveforms + Web Speech API transcription, plus automatic **Text Sprint Mode** fallback with real WPM, filler-word, and clarity diagnostics |
| `/ecosystem` | NGO mission, Corporate & Brand Partnership wing (highlighting speakers from Bain & Company, Paytm, Volvo India), Blueprint Syndicate startup track, and National Core Committee roster |
| `/apply` | Server-validated multi-track intake (`circle`, `event`, `immersion`, `corporate`) backed by Zod and `/api/submissions` |

Global utilities available on every route:
- **Command Palette:** Press `Ctrl+K` / `Cmd+K` (or click **Quick Jump**) to navigate pages, switch Audience Lenses, or open any application track.
- **Theme Switcher:** Light / Midnight Dark mode persisted in `localStorage`.

---

## Local Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` if you want to test optional integrations (leave empty for Verified Demo Mode):
   ```bash
   cp .env.example .env.local
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

---

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Functional vs. Demo-Only Transparency

### Fully Functional Locally
- Multi-route App Router navigation, `Ctrl+K` Command Palette, Light/Dark theme persistence.
- Interactive 3D Network Globe with custom GLSL atmosphere, drag-to-orbit, node pin selection, and automatic fallback when WebGL or reduced motion is active.
- Adaptive Audience Lens switching synchronized with Zustand and the 3D Globe.
- `/discover` live search, category/audience filtering, and gallery modal.
- `/immersion` mind-game filters, modular Day 1–7 tabs, and live ₹ Cohort Budget Estimator deep-linking into `/apply`.
- `/speak-booth` live Web Audio waveform + timer + WPM/filler diagnostics + Text Sprint fallback.
- `/apply` client + server Zod validation at `POST /api/submissions`, anti-spam honeypot protection, error/loading states, and generated reference IDs.

### Demo Mode / Pending External Confirmation
- **MongoDB Atlas Persistence (`/api/submissions`):** Uses the official `mongodb` driver (`src/lib/mongodb.ts`) to store submissions in the `submissions` collection when `MONGODB_URI` is set in `.env.local`. When `MONGODB_URI` is unset, submissions fall back transparently to local server session memory (`Demo Mode`) without faking persistence.
- **Announcements & Streak Arena:** InteractUp's live site loads these dynamically from Firestore; this build explains the integration boundary rather than inventing fake deadlines or scores.
- **National Core Committee Titles:** The 11 member first names observed from `interactup.in` assets are displayed with explicit placeholder role labels pending confirmation from InteractUp.
- **Conceptual Network Nodes:** Beyond verified hubs (New Delhi & Bengaluru) and totals (`45+` colleges, `5,000+` members), regional campus cluster pins on the 3D globe are labeled as conceptual visualizations.

---

## Manual Deployment Instructions (For Prasad)

When you are ready to deploy manually:
1. Push this repository to your GitHub account.
2. Import the project into **Vercel** (or another Node/Next.js host).
3. Configure `MONGODB_URI`, `MONGODB_DB`, and `NEXT_PUBLIC_SITE_URL` in your hosting environment variables (and allow Vercel / `0.0.0.0/0` in MongoDB Atlas Network Access).
4. Trigger your deployment manually from your hosting dashboard.
