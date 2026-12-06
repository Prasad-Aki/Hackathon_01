# InteractUp Nexus

A next-generation, multi-audience digital platform reimagining **[interactup.in](https://www.interactup.in/)** — built for the **InteractUp Nexus National Hackathon**.

**Live Demo:** [hackathon-01-livid.vercel.app](https://hackathon-01-livid.vercel.app/)

---

## Overview

InteractUp is a registered national-level youth NGO empowering young people across India through public speaking arenas, curated peer wellness circles, university immersion cohorts, entrepreneurship syndicates, and national competitions.

Rather than cloning a static brochure site, **InteractUp Nexus** unifies InteractUp's ecosystem into an interactive, full-stack web application tailored to four distinct audiences:

1. **Students & Young Professionals** — Discover competitions, speaking arenas, fluency coaching, and peer support circles.
2. **Colleges & Educational Institutions** — Explore the New Delhi University Immersion Program, pedagogy, mind games, and cohort budget estimation.
3. **Companies, Brands & Partners** — Access structured collaboration tracks across co-hosted competitions, executive talks, and talent engagement.
4. **Founders & Aspiring Entrepreneurs** — Connect with Blueprint Syndicate Partners, Mind Nutrients skill exchanges, and youth summit pathways.

---

## Key Features

- **Interactive 3D India-to-Global Network Globe (`/`):** Built with Three.js, React Three Fiber, Drei, and a custom GLSL Fresnel atmospheric rim shader. Includes clickable hub pins, WebGL error boundaries, and automatic `prefers-reduced-motion` fallbacks.
- **Dynamic Audience Lens (`/`):** Real-time state-driven switching (`Students`, `Colleges`, `Companies`, `Founders`) powered by Zustand and Framer Motion (`layoutId`) that adapts narratives, recommended actions, CTAs, and the 3D globe focus.
- **Opportunity Discovery & Archive (`/discover`):** Searchable and filterable hub covering InteractUp's initiatives alongside an interactive Event & Speaker Archive modal.
- **Native University Immersion & Cohort Estimator (`/immersion`):** Replaces legacy iframe embedding with a unified experience featuring the 4-stage pedagogy, 12 competencies, 10 filterable Mind Games, Day 1–7 modular schedules, Delhi exposure highlights, and an interactive Cohort Budget Estimator (`₹3,000/student/day`) that pre-fills proposal requests.
- **Resilient 30-Second Speak Booth (`/speak-booth`):** Interactive stage-confidence arena featuring a surprise prompt generator, live Web Audio API waveform visualization, speech-to-text support, and an automatic **Text Sprint Mode** fallback with WPM, filler-word, and clarity diagnostics.
- **Ecosystem & Corporate Partnerships (`/ecosystem`):** Dedicated partner engagement pathways, Blueprint Syndicate overview, and National Core Committee roster.
- **Server-Validated Intake & Persistence (`/apply` & `/api/submissions`):** Multi-track application forms (`circle`, `event`, `immersion`, `corporate`) validated client- and server-side with Zod, protected by honeypot anti-spam checks, and persisted to **MongoDB Atlas** (with a graceful in-memory session fallback when unconfigured).
- **Accessible Navigation & Theme System:** Dual Light/Dark theme architecture, GSAP `ScrollTrigger` + Lenis smooth scroll choreography, and `Ctrl+K` / `Cmd+K` keyboard quick navigation.

---

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Flagship homepage with 3D Network Globe, Audience Lens, Verified Metrics, and Progression Journey |
| `/discover` | Searchable & filterable Opportunities Explorer and Experience Gallery |
| `/immersion` | University Immersion Program (New Delhi), Mind Games Deck, Itinerary, and Cohort Estimator |
| `/speak-booth` | 30-Second Speak Booth with live audio waveforms and Text Sprint diagnostics |
| `/ecosystem` | NGO mission, Corporate Partnership tracks, Startup Syndicate, and Core Committee |
| `/apply` | Unified multi-track application and proposal portal |
| `/api/submissions` | `GET` health/status check & `POST` Zod-validated MongoDB submission endpoint |

---

## Tech Stack

- **Framework & Language:** Next.js 15 (App Router), React 19, TypeScript (strict)
- **Styling & Icons:** Tailwind CSS v4, CSS Design Tokens, Lucide React
- **3D & WebGL:** Three.js, `@react-three/fiber`, `@react-three/drei`, Custom GLSL Shaders
- **Animation & Scroll:** Framer Motion, GSAP (`ScrollTrigger`), Lenis
- **State, Validation & Database:** Zustand, Zod, MongoDB Node.js Driver (`mongodb`)
- **Deployment:** Vercel

---

## Getting Started Locally

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd interactup.in
npm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory (or copy `.env.example`):

```env
MONGODB_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority"
MONGODB_DB="interactup_nexus"
```

> If `MONGODB_URI` is left empty, the application automatically runs in local session fallback mode so all forms and routes remain testable without external credentials.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Verification Scripts

```bash
npm run typecheck   # Strict TypeScript check
npm run lint        # ESLint verification
npm run build       # Production Next.js build
npm run start       # Serve production build locally
```

---

## Development & AI Tools Disclosure

- **Product Direction, Integration & Deployment:** Directed, reviewed, integrated with MongoDB Atlas, and deployed manually on Vercel by **Prasad**.
- **AI Assistance:** Built with assistance from **Antigravity** (Google DeepMind's agentic AI coding assistant, powered by Gemini 4 Hydrogen) for UI/UX auditing, full-stack Next.js/Three.js implementation, validation wiring, and build verification, alongside **ChatGPT** during early hackathon brief exploration.
- **Content Integrity:** Organizational information, initiatives, and speaker highlights are sourced from `interactup.in` and official hackathon materials without fabricating unverified claims or deadlines.
