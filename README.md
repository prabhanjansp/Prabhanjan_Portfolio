<div align="center">

# Prabhanjan Puranik — Dual-View Developer Portfolio (2D + 3D World)

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=111827)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3%20Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.170.0-111827?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-13.5.1-FFCA28?style=for-the-badge&logo=firebase&logoColor=111827)](https://firebase.google.com/)

An interactive, strict-TypeScript portfolio combining a **classic dark/light 2D developer showcase** (with a built-in CLI terminal) and a lazy-loaded **Three.js / React Three Fiber 3D open world** featuring 7 themed landmarks, day/golden/night streetlight illumination, responsive touch joystick controls, and procedural Web Audio Journey Rock & Ambient travel music.

<img src="./src/assets/pp-animated.jpg" alt="Prabhanjan Puranik — Animated 3D Developer Portrait" width="680" />

[Overview](#overview) · [Architecture](#dual-view-architecture) · [3D World Landmarks](#3d-world-landmarks) · [Travel Music & Atmosphere](#travel-music--atmosphere) · [Terminal CLI](#interactive-terminal-cli) · [Setup & Deploy](#quick-start)

</div>

---

## Overview

- **Dual-Experience Entry**: Lands directly on the classic scrollable 2D portfolio (`mode: '2d'`) and switches smoothly into the full-viewport 3D world (`mode: '3d'`) via the navbar **3D World** button or `?view=3d` URL parameter (with automatic WebGL detection and fallback notice).
- **100% Type-Safe Codebase**: Configured with TypeScript `"strict": true`, `"noImplicitAny": true`, Zod schema validation for forms, and `@typescript-eslint/no-explicit-any: "error"`.
- **Consistent Visual Identity**: Built on the portfolio's `zinc-900` / `zinc-950` surface system accented with **orange (`#f97316`)**, **rose (`#f43f5e`)**, **indigo (`#6366f1`)**, **emerald (`#10b981`)**, and **amber (`#f59e0b`)**, paired with `JetBrains Mono`.
- **Adaptive & Responsive**: Automatically scales quality (`low` / `medium` / `high`) via `PerformanceGovernor`, respects `prefers-reduced-motion`, and switches cleanly between `WASD`/Arrow keys on desktop and a virtual touch joystick on mobile/tablet screens.

---

## Dual-View Architecture

```mermaid
flowchart LR
    Entry["App.tsx (URL ?view=3d or 2D default)"] --> Classic["Classic 2D View (Navbar + Lazy Sections)"]
    Entry -->|"3D World button (WebGL check + audio unlock)"| World["World3DExperience"]
    Classic --> Terminal["Interactive Terminal CLI"]
    Classic --> ContactForm["Zod + RHF -> Firestore contactSubmissions"]
    World --> Canvas["PortfolioCanvas (R3F + Character + Camera + Terrain)"]
    World --> HUD["PortfolioHud (Mood, Sound, Journey Rock / Ambient, Teleport)"]
    Canvas --> Landmarks["7 Themed Stations + Night Streetlights"]
    HUD --> Music["ambientMusic + rockSynth (Web Audio Synthesizer)"]
    Canvas -->|"Journey Stage & Locomotion"| Music
```

---

## 3D World Landmarks

Walk along the winding stone road (`roadPath.ts`) or fast-travel from the HUD quick-jump bar to visit all **7 themed zones**, each powered by its own architectural landmark and interactive overlay panel:

<details open>
<summary><strong>Explore the 7 Themed Stations (Click to collapse)</strong></summary>

| # | Station | Architectural Theme | Accent | Landmark Component |
|:-:|:---|:---|:---:|---|
| 1 | **Welcome Zone** | Grand Gateway | `#f97316` | [`WelcomePavilion.tsx`](src/scene/destinations/buildings/WelcomePavilion.tsx) |
| 2 | **About Me** | Story Cottage | `#10b981` | [`AboutStudio.tsx`](src/scene/destinations/buildings/AboutStudio.tsx) |
| 3 | **Experience** | Tech Tower | `#6366f1` | [`ExperienceOffice.tsx`](src/scene/destinations/buildings/ExperienceOffice.tsx) |
| 4 | **Skills Factory** | Engineering Factory | `#fb923c` | [`SkillsLab.tsx`](src/scene/destinations/buildings/SkillsLab.tsx) |
| 5 | **Education & Credentials** | University Hall | `#f59e0b` | [`EducationHall.tsx`](src/scene/destinations/buildings/EducationHall.tsx) |
| 6 | **Projects Farm** | Code Farm | `#f43f5e` | [`ProjectsGallery.tsx`](src/scene/destinations/buildings/ProjectsGallery.tsx) |
| 7 | **Contact Post Office** | Post Office Beacon | `#818cf8` | [`ContactBeacon.tsx`](src/scene/destinations/buildings/ContactBeacon.tsx) |

</details>

<details>
<summary><strong>Controls & HUD Shortcuts</strong></summary>

| Input | Action |
|:---|:---|
| `W` `A` `S` `D` / Arrow Keys | Walk through the 3D world |
| `Shift` (Left / Right) | Sprint faster between stations |
| `E` or `Enter` | Open the active station's detail panel when inside its plaza |
| `Esc` | Close the open destination panel |
| **Virtual Joystick & Prompt** | Auto-enabled on touch devices (overridable in HUD Settings: `Auto` / `On` / `Off`) |
| **HUD Teleport Pill Bar** | Jump directly to any of the 7 stations and track journey progress (`0%–100%`) |

</details>

---

## Travel Music & Atmosphere

- **3 Lighting Moods + Night Streetlights**: Switch between **Day**, **Golden**, and **Night** right from the top HUD. At night, [`NightStars.tsx`](src/scene/effects/NightStars.tsx) and [`Streetlights.tsx`](src/scene/world/Streetlights.tsx) illuminate pathways and landmark plazas.
- **Zero-Asset Procedural Web Audio ([`ambientMusic.ts`](src/utils/ambientMusic.ts) + [`rockSynth.ts`](src/utils/rockSynth.ts))**:
  - **Journey Rock Mode (Default)**: Synthesizes kick/snare/hi-hat drums, electric bass, tube-overdrive (`WaveShaperNode`) power-chord guitar + cabinet filter, and lead melodies without external MP3 files.
    - **Stage 1 · Open Road (`106 BPM`, 0%–33%)**: Warm E-Mixolydian classic road rock across Welcome & About.
    - **Stage 2 · Driving Crunch (`116 BPM`, 34%–67%)**: Tighter palm-muted industrial rock riffs across Experience & Skills Factory.
    - **Stage 3 · Anthemic Finale (`124 BPM`, 68%–100%)**: Uplifting stadium rock lead melody across Education, Projects Farm & Contact Post Office.
  - **Locomotion & Panel Dynamics**: Walking (`walk`) or holding `Shift` (`sprint`) kicks in full drums, palm-muted power chords, and lead motifs; stopping (`idle`) relaxes the groove, and opening any station panel (`isPanelOpen`) transitions smoothly to clean electric guitar arpeggios.
  - **Ambient Synth Mode & HUD Controls**: Switch anytime between **Journey Rock** and **Ambient Synth** inside HUD Settings, adjust **Music Volume** (`0%–100%`), or mute quickly from the top HUD bar.

---

## Interactive Terminal CLI

Prefer typing commands in Classic 2D mode? Scroll to the built-in developer terminal (`src/components/Terminal/`) and run any of these commands:

<details>
<summary><strong>View Supported Terminal Commands</strong></summary>

| Category | Commands | Description |
|:---|:---|:---|
| **Core** | `help`, `whoami`, `ls`, `pwd`, `date`, `clear`, `exit` | Inspect system info, list portfolio sections, or reset terminal state |
| **Read Sections** | `cat about`, `cat skills`, `cat experience`, `cat education` | Print bio, skill levels, experience log, or academic history inline |
| **Navigate** | `home`, `projects`, `skills`, `contact`, `education` | Scroll smoothly to the target section on the page |
| **Resume** | `download cv`, `download-cv`, `dl cv` | Triggers immediate download of `Prabhanjan_Puranik_CV.pdf` |

</details>

---

## Tech Stack

| Layer | Technologies |
|:---|:---|
| **Core & Language** | React `18.3.1`, TypeScript `6.0.3` (strict), Vite `7.3.8` |
| **3D Engine & Motion** | Three.js `0.170.0`, `@react-three/fiber` `8.18.0`, `@react-three/drei` `9.122.0`, GSAP `3.15.1`, Framer Motion `15.0.3` |
| **State & Validation** | Zustand `5.1.0`, React Hook Form `7.94.0`, Zod `4.6.7`, `@hookform/resolvers` |
| **UI & Styling** | Tailwind CSS `3.4.19`, Material UI (`@mui/material`) `9.6.0`, React Router `7.18.8`, Lucide Icons `1.94.0` |
| **Backend & Tooling** | Firebase Firestore & Hosting `13.5.1`, `typescript-eslint` `8.76.0`, ESLint `9.39.5` |

---

## Project Structure

<details>
<summary><strong>Browse TypeScript Source Layout (src/)</strong></summary>

```text
src/
├── App.tsx                      # Root Classic 2D <-> 3D World switcher & ?view=3d loader
├── main.tsx                     # Application bootstrap
├── components/
│   ├── About/, Terminal/, ProfileCard/
│   ├── About.tsx, Experience.tsx, Skills.tsx, Projects.tsx, Education.tsx, Contact.tsx
│   ├── Navbar.tsx, GridBackground.tsx, Tilt.tsx
│   └── world3d/
│       ├── World3DExperience.tsx # 3D mode lifecycle, audio sync, responsive quality presets
│       ├── ErrorBoundary.tsx     # WebGL/runtime fallback to 2D view
│       ├── panels/               # Welcome, About, Experience, Skills, Education, Projects, Contact modals
│       └── ui/                   # PortfolioHud, LoadingScreen, InteractionPrompt, TouchControls, VirtualJoystick
├── scene/
│   ├── PortfolioCanvas.tsx       # R3F Canvas, shadows, tone mapping, fog, HUD integration
│   ├── camera/                   # CameraFollowController
│   ├── character/                # CharacterController + enhanced CharacterModel
│   ├── destinations/buildings/   # 7 themed station landmarks (Gateway, Cottage, Tower, Factory, Hall, Farm, Post Office)
│   ├── effects/                  # AmbientParticles, NightStars, WorldEffects
│   ├── environment/              # SkyDome, LightingAndSky, Terrain, Mountains, AtmosphereClouds
│   ├── interaction/              # InteractionController
│   ├── performance/              # PerformanceGovernor
│   └── world/                    # WindingRoad, Streetlights, Signboards, Foliage, WorldProps, collisions
├── data/
│   ├── AboutData.ts, ExperienceData.ts, SkillsData.tsx, ProjectsData.ts, EducationData.ts
│   └── world/                    # Config-driven 3D destinations, profile, content & quality presets
├── hooks/                        # useKeyboardControls, useInteractionKeys, useDeviceClass, useWebGLSupport, ...
├── interaction/                  # proximityEngine.ts
├── schemas/                      # contactSchema.ts (Zod validation)
├── services/                     # firebase.ts, contactService.ts (Firestore contactSubmissions)
├── store/                        # usePortfolioStore.ts (Zustand state + 3D worldRuntime)
├── types/                        # Shared strict interfaces (world, portfolio, classic, ui, modules.d.ts)
└── utils/                        # ambientMusic.ts, rockSynth.ts, sound.ts, commandExecutor.ts, env.ts, math.ts
```

</details>

---

## Quick Start

<details open>
<summary><strong>Local Development, Environment Setup & Deployment</strong></summary>

### 1. Prerequisites
- **Node.js** 18+ and **npm**
- A modern browser with **WebGL** support for 3D World mode

### 2. Install & Run
```bash
git clone <your-repo-url>
cd Prabhanjan_Portfolio
npm install
npm run dev
```
Open `http://localhost:5173` (or `http://localhost:5173/?view=3d` to launch directly into the 3D world).

### 3. Environment Variables (Optional for Local 2D/3D Browsing, Required for Contact Persistence)
Create a `.env` file in the project root using your Firebase web app config:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```
Contact submissions from both 2D and 3D Contact Post Office forms are validated with Zod (`contactSchema.ts`) and saved to Firestore's `contactSubmissions` collection.

### 4. Available Scripts

| Script | Command | Purpose |
|:---|:---|:---|
| Dev server | `npm run dev` | Start Vite local development server |
| Typecheck | `npm run typecheck` | Run strict `tsc --noEmit` across the project |
| Lint | `npm run lint` | Run ESLint + `typescript-eslint` (`no-explicit-any` enforced) |
| Build | `npm run build` | Build optimized production bundle to `dist/` |
| Preview | `npm run preview` | Preview the production build locally |

### 5. Deploy to Firebase Hosting
```bash
npm run build
firebase deploy
```

</details>
