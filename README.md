# Sabrina Do

**A personal portfolio built as a 3D darkroom you can walk into**

[![Live site](https://img.shields.io/badge/Live-sabrina--do.vercel.app-black?style=for-the-badge&logo=vercel)](https://sabrina-do.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

![Sabrina Do personal website](https://sabrina-do.vercel.app/opengraph-image)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Editing Content](#editing-content)
- [Project Structure](#project-structure)
- [Development](#development)
- [Deployment](#deployment)
- [How It Works](#how-it-works)

---

## Overview

I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.

This is my personal site, and the home page is a room: a 3D darkroom rendered in the browser with Three.js. The resume hangs on the center wall, projects are placed around the room, and the portrait opens the About section. Clickable objects carry a soft outline glow so it is clear what can be opened, and everything in the room has a plain, readable equivalent for anyone who would rather scroll than explore.

Live at [sabrina-do.vercel.app](https://sabrina-do.vercel.app).

### Key Capabilities

- **3D darkroom home**: a Three.js room with the resume wall in the center and projects arranged around it
- **Highlighted projects**: Darkroom, PodiGuard, and Palimpzest lead the `/projects` index
- **Hover previews**: project rows open a floating preview that follows the cursor (tap-to-preview on touch)
- **Short and long reads**: every project has a concise summary up front and a longer detail page behind the click
- **Print-friendly resume**: a clean `/resume` page plus a downloadable PDF

---

## Features

### The Room

- **Resume wall**: the resume is the centerpiece of the room and opens the full resume page
- **Projects around the room**: framed project pieces open their project pages
- **Portrait**: opens the About section
- **Outline glow**: clickable objects are outlined even before hover, so nothing is a guessing game
- **Graceful fallback**: if WebGL is unavailable, the site falls back to the normal readable pages

### Projects

- **Highlighted section**: Darkroom, PodiGuard, and Palimpzest, shown only in the Highlighted section of `/projects`
- **Best and full index**: the rest of the work follows below, from hackathon builds to class projects
- **Hover preview modal**: a floating preview follows the cursor with smoothing and tilt; on touch, the first tap previews and the second opens
- **Two depths of writing**: a one-sentence description and short highlights on the list and project top, then longer detail sections for readers who want the full story, including what was hard

### Pages

- `/` — the 3D darkroom room
- `/home` — the readable home page
- `/projects` — highlighted projects plus the full index
- `/projects/[slug]` — one project, short version first, long version below
- `/portfolio` — portfolio index
- `/photos` — photography entry point
- `/resume` — print-friendly resume with PDF download

Motion respects `prefers-reduced-motion` throughout.

---

## Tech Stack

### Frontend

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **UI**: React 19, hand-written CSS (no component library)
- **3D**: Three.js (WebGL), with canvas-generated textures for the room's prints and screens

### Hosting

- **Hosting**: Vercel
- **Content**: a single typed content file in the repo — no CMS, no database, no environment variables

---

## Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **npm**: package manager

### 1. Clone the Repository

```bash
git clone https://github.com/sabpdo/Personal-Website.git
cd Personal-Website
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:3000`. No environment variables are needed.

---

## Editing Content

All text — profile, projects, resume — lives in **`lib/content.ts`**. Edit that one file to update the site:

- `description` is the short, one-sentence version shown on list views
- `highlights` and `complexity` show on the project page
- `detail` sections carry the long-form writing

No phone number is published anywhere on the site.

---

## Project Structure

```
Personal-Website/
├── app/
│   ├── page.tsx              # 3D darkroom home
│   ├── home/                 # Readable home page
│   ├── projects/             # Project index and [slug] detail pages
│   ├── portfolio/            # Portfolio index
│   ├── photos/               # Photography entry point
│   ├── resume/               # Print-friendly resume
│   ├── room/                 # Room route
│   ├── opengraph-image.tsx   # Social preview image
│   └── globals.css           # Site styles
├── components/
│   ├── Darkroom.tsx          # Three.js room scene
│   ├── PortfolioRoom.tsx     # Room composition
│   ├── ProjectList.tsx       # Project rows with hover previews
│   ├── HomeContent.tsx       # Home page content
│   ├── ResumeContent.tsx     # Resume content
│   └── SiteNav.tsx           # Navigation
├── lib/
│   └── content.ts            # All site text: profile, projects, resume
└── public/                   # Project images and static assets
```

---

## Development

```bash
npm run dev        # development server
npm run build      # production build
npm start          # production server
npm run typecheck  # TypeScript check
```

---

## Deployment

Deployed on Vercel (project `sabrina-do`) from this repo (`sabpdo/Personal-Website`). Pushes to `main` auto-deploy once the Vercel Git connection is enabled. There are no environment variables to configure.

---

## How It Works

### The 3D Room

The room is a Three.js scene built from simple geometry and canvas textures: walls, framed prints, a desk, and the resume on the center wall. Each clickable object is raycast for hover and click, and carries a distinct outline glow so interactivity reads at a glance. If WebGL fails to initialize, the page falls back to the standard home content instead of showing a blank room.

### Short First, Long Second

Project writing is layered on purpose. The index shows one sentence per project. The project page adds short highlights and a note on what was complex, and only then the long detail sections. A recruiter skimming for thirty seconds and an engineer reading for ten minutes both get a version written for them.

### One Content File

Keeping every word in `lib/content.ts` means content edits never touch layout code, and the same data drives the room, the index, the detail pages, and the resume.
