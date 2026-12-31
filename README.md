<div align="center">

# Prabhanjan Puranik — Dual-View Developer Portfolio (2D + 3D World)

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=111827)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3%20Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.170.0-111827?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.3.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-13.5.1-FFCA28?style=for-the-badge&logo=firebase&logoColor=111827)](https://firebase.google.com/)

An interactive, strict-TypeScript portfolio combining a **classic dark/light 2D developer showcase** (with a built-in CLI terminal) and a lazy-loaded **Three.js / React Three Fiber 3D open world** where you ride a customizable **MotoGP sports bike** across **7 themed landmarks**, explore an **expansive living nature valley**, switch **Day / Golden / Night** lighting with streetlights, and listen to procedural **Web Audio Journey Rock & Ambient travel music** alongside synthesized engine audio.

<img src="./src/assets/pp-animated.jpg" alt="Prabhanjan Puranik — Animated 3D Developer Portrait" width="680" />

[Overview](#overview) · [Architecture & Flow](#dual-view-architecture--flow) · [3D World & MotoGP Bike](#3d-world--motogp-sports-bike) · [Expanded Living Nature](#expanded-living-nature-world) · [Travel Music & Audio](#travel-music--engine-audio) · [Terminal CLI](#interactive-terminal-cli) · [Setup & Deploy](#quick-start)

</div>

---

## Overview

- **Dual-Experience Entry**: Lands on the scrollable 2D portfolio (`mode: '2d'`) and transitions seamlessly into the full-viewport 3D open world (`mode: '3d'`) via the navbar **3D World** button or `?view=3d` URL query (with WebGL capability checks and fallback notice).
- **Synced 2D & 3D Data**: Projects (`ProjectsData.ts` -> `data/world/projects.ts`), Education & Certifications (`EducationData.ts` -> `data/world/education.ts`), Skills (including Python, FastAPI, PostgreSQL, Vite, Webpack, Vitest, Husky, and SonarQube), Experience, and About content stay aligned across both views.
- **100% Type-Safe & Clean**: Enforces TypeScript `"strict": true`, `"noImplicitAny": true`, `"noUnusedLocals": true`, ESLint `--max-warnings=0`, Zod runtime schema validation, and `0` npm audit vulnerabilities.
- **Adaptive & Responsive**: Dynamically tunes DPR, shadows, foliage counts, and particle density (`low` / `medium` / `high`) via `PerformanceGovernor`, respects `prefers-reduced-motion`, and switches seamlessly between desktop `WASD`/Arrow controls and virtual touch joystick controls on mobile/tablet devices.

---

## Dual-View Architecture & Flow

```mermaid
flowchart LR
    Entry["App.tsx (?view=3d or 2D default)"] --> Classic["Classic 2D Portfolio (Navbar + Lazy Sections)"]
    Entry -->|"3D World button (WebGL check + audio unlock)"| World["World3DExperience"]
    Classic --> Terminal["Interactive Terminal CLI"]
    Classic --> Contact2D["Zod + RHF -> Firestore contactSubmissions"]
    World --> Canvas["PortfolioCanvas (R3F + Rider + MotoGP Bike + Nature + Stations)"]
    World --> HUD["PortfolioHud + BikeDashboard (Mood, Music, Paint, Modes, Teleport)"]
    Canvas -->|"Proximity (proximityEngine.ts)"| Panels["7 Station Panels + ContactPanel -> Firestore"]
    HUD --> Music["ambientMusic + rockSynth + bikeAudio (Web Audio API)"]
    Canvas -->|"Journey Progress & Speed"| Music
```

### User Journey Flow
1. **Landing (`mode: '2d'`)**: Visitors browse **About** (Terminal CLI, animated portrait card, tech orbit), **Experience**, **Projects**, **Skills**, **Education & Certifications**, and **Contact** in dark or light mode.
2. **Launch 3D World (`3D World` button / `?view=3d`)**: Checks WebGL support, unlocks Web Audio cleanly on user gesture, lazy-loads `World3DExperience`, and spawns your helmeted rider mounted on the MotoGP sports bike at **Welcome Zone** (`Gateway`).
3. **Ride, Customize & Discover (`mode: '3d'`)**: Steer with `WASD`/Arrows (or touch joystick), switch **5 bike liveries** and **3 ride modes** (`Eco`, `Sport`, `Track`), trigger wheelies/boost flames, dismount (`B`) to walk on foot, toggle **Day / Golden / Night** atmosphere, explore the outer mountains, lakes, waterfall, and camp glade, or enter any of the 7 themed station plazas (`E` / `Enter` or HUD **Journey Map**) to view details and submit contact messages to Firestore.

---

## 3D World & MotoGP Sports Bike

<div align="center">
  <img src="./src/assets/pp-bike-right-profile.jpg" alt="3D World MotoGP Sports Bike & Rider — Championship White Livery" width="680" />
</div>

### MotoGP Prototype (`SportsBikeModel.tsx` + `CharacterModel.tsx`)
- **Two Seamless Modes (`B`)**: While **mounted**, the character wears a full-face aero racing helmet matched to the active bike livery, dark riding gloves, and racing knee sliders alongside their explorer tech backpack. Dismounting swaps back to classic on-foot exploration (stylized hair, translucent orange developer glasses, studio headphones, and wave animation at plazas).
- **MotoGP Prototype Geometry**: Bullet ram-air nose fairing, biplane downforce mustache wings, gold USD front forks, front brake cooling scoops, stegosaurus tail spine fins, under-swingarm aero spoon, twin staggered titanium exhausts with boost afterburners, and a vertical LED rain-light tail bar.
- **5 Selectable Liveries ([`bike.ts`](src/data/world/bike.ts))**: **Factory GP Orange** (`#f97316`), **KRT Racing Green** (`#10b981`), **Team Blue GP** (`#0284c7`), **Championship White** (`#f4f4f5` + amber-gold `#f59e0b`), and **Stealth Carbon** (`#27272a` + `#22d3ee`).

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
| `W` `A` `S` `D` / Arrow Keys | Ride the 3D MotoGP bike (or walk when dismounted) |
| `Space` / `Shift` | Engage Nitro Boost & twin titanium exhaust flames (or sprint on foot) |
| `V` | Hold for Wheelie stunt while riding |
| `H` | Honk dual-tone bike horn with visual pulse ring |
| `L` | Cycle headlights (`Off` / `Low` / `High`) |
| `Z` / `X` / `C` | Toggle Left indicator / Hazards / Right indicator |
| `U` | Toggle neon underglow |
| `M` | Cycle ride modes (`Eco` / `Sport` / `Track`) |
| `B` | Toggle between Sports Bike & On-Foot walk mode |
| `E` / `Enter` | Open the active station's detail panel when inside its plaza |
| `Esc` | Close the open destination panel |
| **Bike Telemetry Dock (`BikeDashboard.tsx`)** | Live speedometer, gear badge, NOS gauge, paint livery picker, and stunt/light controls |
| **HUD Journey Map & Controls** | Fast-travel to any station, switch lighting mood (`Day` / `Golden` / `Night`), tune quality, and toggle audio/music |

</details>

---

## Expanded Living Nature World

Venture off the central winding road anywhere inside the **256 × 277 unit** valley (`WORLD_BOUNDS: -128..128 × -145..132`) across a **480 × 500** multi-biome terrain surrounded by **56 outer mountain peaks** (`NATURE_LANDMARKS` in [`nature.ts`](src/data/world/nature.ts)):

- **Forests, Wildflowers & Fairy-Ring Mushrooms ([`Foliage.tsx`](src/scene/world/Foliage.tsx), [`WorldProps.tsx`](src/scene/world/WorldProps.tsx))**: Instanced pine forests (`220`), broadleaf trees (`115`), golden/amber/emerald canopy groves (`68`), swaying meadow grass (`420`), wildflowers (`260`), low-poly boulders (`125`), and night-glowing mushrooms (`48`).
- **Eastern Scenic Lake (`[38, 0.03, 28]`)**: Pebble embankment, wooden dock with lantern, gently bobbing moored rowboat, and 4 animated swimming Koi fish.
- **Western Cascading Waterfall Cove (`[-56, 0.03, -24]`)**: Multi-tier granite cliff with mossy cap, animated falling whitewater cascade sheet, rising spray mist, expanding plunge splash ring, and timber viewing deck.
- **Animated Wildlife & Countryside Happenings ([`NatureHappeningWorld.tsx`](src/scene/world/NatureHappeningWorld.tsx))**: 14 flapping birds in 3 orbital flocks, 5 drifting hot-air balloons with dusk/night burner lights, 5 spinning hillside wind turbines with night beacons, a pine-glade campfire clearing (A-frame expedition tent, crackling flames, rising embers, log seats), 3 grazing deer, 10 daytime fluttering butterflies, 240 firefly/ambient particles ([`AmbientParticles.tsx`](src/scene/effects/AmbientParticles.tsx)), and a rotating hillside timber windmill.

---

## Travel Music & Engine Audio

- **Zero-Asset Procedural Web Audio ([`ambientMusic.ts`](src/utils/ambientMusic.ts), [`rockSynth.ts`](src/utils/rockSynth.ts), [`bikeAudio.ts`](src/utils/bikeAudio.ts))**:
  - **Journey Rock Mode (Default)**: Synthesizes kick/snare/hi-hat drums, electric bass, tube-overdrive (`WaveShaperNode`) power-chord guitar + cabinet filter, and lead melodies without external MP3 files across 3 progressive journey stages (`Open Road · 106 BPM`, `Driving Crunch · 116 BPM`, `Anthemic Finale · 124 BPM`).
  - **Locomotion & Panel Dynamics**: Moving/sprinting intensifies drums, palm-muted power chords, and lead riffs; stopping relaxes the groove, and opening a station panel switches smoothly to clean guitar arpeggios.
  - **Engine & Synth Controls**: Synthesized inline-4/twin engine hum reacts smoothly to ride mode, speed, and NOS boost (`bikeAudio.ts`), alongside toggleable **Ambient Synth** mode and HUD volume sliders.

---

## Interactive Terminal CLI

Prefer typing commands in Classic 2D mode? Scroll to the built-in developer terminal (`src/components/Terminal/`) and run:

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
| **UI & Styling** | Tailwind CSS `3.4.19`, Material UI (`@mui/material`) `9.6.0`, React Router `7.18.8`, Lucide Icons `1.94.0`, `react-devicons` |
| **Backend & Quality** | Firebase Firestore & Hosting `13.5.1`, ESLint `9.39.5`, `typescript-eslint` `8.76.0` |

---

## Project Structure

<details>
<summary><strong>Browse TypeScript Source Layout (src/)</strong></summary>

```text
src/
├── App.tsx                       # Root Classic 2D <-> 3D World switcher & ?view=3d loader
├── main.tsx                      # Application bootstrap
├── components/
│   ├── About/                    # About.tsx, CurrentlyWidget, TechOrbit, WhatIDo & barrel index.ts
│   ├── ProfileCard/, Terminal/
│   ├── Experience.tsx, Skills.tsx, Projects.tsx, Education.tsx, Contact.tsx
│   ├── Navbar.tsx, GridBackground.tsx, Tilt.tsx
│   └── world3d/
│       ├── World3DExperience.tsx # 3D mode lifecycle, audio sync, responsive quality presets
│       ├── ErrorBoundary.tsx     # WebGL/runtime fallback to 2D view
│       ├── panels/               # Welcome, About, Experience, Skills, Education, Projects, Contact modals
│       └── ui/                   # PortfolioHud, BikeDashboard, LoadingScreen, InteractionPrompt, TouchControls
├── scene/
│   ├── PortfolioCanvas.tsx       # R3F Canvas, camera frustum, shadows, tone mapping, fog
│   ├── camera/                   # CameraFollowController
│   ├── character/                # CharacterController, CharacterModel, SportsBikeModel
│   ├── destinations/buildings/   # 7 themed station landmarks (Gateway, Cottage, Tower, Factory, Hall, Farm, Post Office)
│   ├── effects/                  # AmbientParticles, NightStars, WorldEffects
│   ├── environment/              # SkyDome, LightingAndSky, Terrain, terrainHeight, Mountains, AtmosphereClouds
│   ├── interaction/              # InteractionController + proximityEngine.ts
│   ├── performance/              # PerformanceGovernor
│   ├── utils/                    # resourceUtils.ts
│   └── world/                    # WindingRoad, Streetlights, Signboards, Foliage, WorldProps, NatureHappeningWorld, collisions
├── data/
│   ├── AboutData.ts, ExperienceData.ts, SkillsData.tsx, ProjectsData.ts, EducationData.ts
│   └── world/                    # bike.ts, nature.ts, destinations.ts, profile.ts, projects.ts, skills.ts, education.ts, quality.ts
├── hooks/                        # useKeyboardControls, useInteractionKeys, useMediaQuery, useShouldShowTouchControls, useWebGLSupport
├── schemas/                      # contactSchema.ts (Zod validation)
├── services/                     # firebase.ts, contactService.ts (Firestore contactSubmissions)
├── store/                        # usePortfolioStore.ts (Zustand state + 3D worldRuntime)
├── types/                        # Shared strict interfaces (world, portfolio, classic, ui, modules.d.ts)
└── utils/                        # ambientMusic.ts, rockSynth.ts, bikeAudio.ts, sound.ts, commandExecutor.ts, env.ts, math.ts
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
git clone https://github.com/prabhanjansp/Prabhanjan_Portfolio.git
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

### 4. Available Scripts & Verification

| Script | Command | Purpose |
|:---|:---|:---|
| Dev server | `npm run dev` | Start Vite local development server |
| Typecheck | `npm run typecheck` | Run strict `tsc --noEmit` across the project |
| Lint | `npx eslint . --max-warnings=0` | Run ESLint + `typescript-eslint` with zero warnings allowed |
| Audit | `npm audit` | Verify dependency security (`0 vulnerabilities`) |
| Build | `npm run build` | Build optimized production bundle to `dist/` |
| Preview | `npm run preview` | Preview the production build locally |

### 5. Deploy to Firebase Hosting
```bash
npm run build
firebase deploy
```

</details>
