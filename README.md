# MIRAGE RESIDENCES

**Coral Quay, Biscayne Bay** — *"An elevated perspective on extraordinary living."*

An interactive 3D luxury residential development showcase and private viewing platform built with **Next.js (App Router)**, **Three.js / React Three Fiber**, **Tailwind CSS**, **Framer Motion**, and a **Bun + Elysia** backend with real **Nodemailer SMTP** delivery.

---

## Architecture Overview

```text
mirage-residences/
├── frontend/
│   ├── src/
│   │   ├── app/                  # App Router layout, self-hosted typography, main flow
│   │   ├── components/
│   │   │   ├── hero/             # Top navigation, 3D Hero (Day/Sunset/Night + floor lighting), About & Location
│   │   │   ├── building/         # Procedural 3D Tower (22 floors + 4-level podium), site & bay water
│   │   │   ├── floor-selector/   # Vertical elevation stack + live 3D floor illumination
│   │   │   ├── apartment/        # Fully furnished 3D Floor Cutaway scene + unit specification panel
│   │   │   ├── floor-plan/       # Interactive SVG architectural plan (zoom, pan, room specs)
│   │   │   ├── virtual-tour/     # Real 360° equirectangular sphere viewer (3 interior rooms)
│   │   │   └── contact/          # React Hook Form + Zod private viewing booking form
│   │   ├── data/                 # Consistent 22-floor residence inventory & room specifications
│   │   ├── lib/                  # WebGL detection utilities
│   │   └── types/                # Shared TypeScript interfaces
│   ├── public/
│   │   ├── panoramas/            # Local 2048x1024 2:1 equirectangular room panoramas
│   │   └── images/               # Local waterfront architectural imagery
│   ├── Dockerfile
│   └── .env.example
│
├── backend/
│   ├── src/
│   │   ├── routes/               # GET /api/health, POST /api/bookings
│   │   ├── schemas/              # Zod request validation schemas
│   │   ├── services/             # Input sanitization & Nodemailer HTML SMTP transport
│   │   └── index.ts              # Elysia app, CORS & error handling
│   ├── Dockerfile
│   ├── .env.example
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

## Implemented Experiences

1. **Immersive 3D Architectural Hero (`Day` / `Sunset` / `Night` + Floor Lighting)**: Full-screen React Three Fiber scene featuring a 22-level contemporary tower above a 4-level steel-blue louvered podium, cantilevered rounded balconies, floor-to-ceiling tinted glazing, infinity pool amenity terrace, landscaped palm promenade, and Biscayne Bay water plane. Visitors can switch between **Day**, **Sunset**, and **Night** atmospheres and hover or click any floor directly on the Hero tower to illuminate it and inspect availability.
2. **Interactive Floor Selector**: Select any floor from the vertical stack (`Penthouse` down to `Level 01`) or click directly on the 3D tower via raycasting. Selected floors illuminate in coastal azure while surrounding levels subtly dim, and the camera smoothly frames the chosen elevation.
3. **Fully Furnished 3D Floor Plate Cutaway**: Inspect a richly furnished 3D cutaway of the selected floor's central elevator core and residence wings—including living room sectionals, dining sets, waterfall kitchen islands with barstools, beds with glowing bedside lamps, spa bathrooms, and furnished terraces (`Available` vs `Reserved` visual states).
4. **Detailed Interactive Floor Plan**: Architectural CAD-style floor plans tailored per layout variant (`2 Bed`, `3 Bed Corner`, `4 Bed Premium`, `East/West Penthouse`) supporting zoom in/out, drag-to-pan, reset view, and room-by-room dimension and finish inspection.
5. **360° Virtual Room Tour**: True Three.js inward-projected equirectangular sphere viewer across three spaces (*Living · Dining · Kitchen*, *Master Bedroom Suite*, and *Master Spa Bath*) with drag-to-look, FOV zoom, auto-drift toggle, and fullscreen support.
6. **Private Viewing Booking & Real SMTP Delivery**: Validated client and server flow using Zod + React Hook Form -> Elysia `POST /api/bookings` -> HTML-templated Nodemailer SMTP delivery to the sales team + confirmation email to the visitor.

---

## Local Development Setup

### Prerequisites

- **Node.js** 20+ (tested on `v22.23.1`)
- **Bun** 1.2+ (tested on `v1.4.5`)

### 1. Configure Environment Variables

Create `backend/.env` from `backend/.env.example`:

```bash
cp backend/.env.example backend/.env
```

Fill in real SMTP credentials (for Gmail, enable 2-Step Verification and generate a 16-character **App Password**):

```env
PORT=4000
FRONTEND_URL=http://localhost:3000

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
SMTP_FROM="Mirage Residences Concierge <your-email@gmail.com>"
SALES_EMAIL=sales@mirageresidences.com
```

Create `frontend/.env.local` from `frontend/.env.example`:

```bash
cp frontend/.env.example frontend/.env.local
```

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

### 2. Install Dependencies & Run Backend

```bash
cd backend
bun install
bun run dev
```

The Elysia API runs at `http://localhost:4000`:
- `GET /api/health` — Returns service status and whether SMTP variables are configured.
- `POST /api/bookings` — Validates, rate-limits, sanitizes, and sends real SMTP emails.

### 3. Install Dependencies & Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Verification Commands

```bash
# Frontend checks
cd frontend
npm run typecheck
npm run lint
npm run build

# Backend typecheck
cd backend
./node_modules/.bin/tsc --noEmit
```

---

## Asset & Modeling Attribution

| Asset | Location | Source & Licensing |
| --- | --- | --- |
| 3D Mirage Tower & Site | `frontend/src/components/building/` | Custom procedural Three.js / React Three Fiber geometry authored for this project |
| Furnished 3D Floor Cutaway | `frontend/src/components/apartment/` | Custom procedural Three.js cutaway & furniture geometry authored for this project |
| Architectural SVG Floor Plans | `frontend/src/components/floor-plan/` | Custom vector floor plans authored for this project |
| Living · Dining · Kitchen 360° Panorama | `frontend/public/panoramas/living-dining-kitchen.png` | Custom AI-generated architectural visualization (2048×1024 seamless 2:1 equirectangular PNG) |
| Master Bedroom 360° Panorama | `frontend/public/panoramas/master-bedroom.png` | Custom AI-generated architectural visualization (2048×1024 seamless 2:1 equirectangular PNG) |
| Master Spa Bath 360° Panorama | `frontend/public/panoramas/spa-bathroom.png` | Custom AI-generated architectural visualization (2048×1024 seamless 2:1 equirectangular PNG) |
| Coral Quay Waterfront Image | `frontend/public/images/waterfront-enclave.png` | Custom AI-generated architectural editorial visual |

All visual assets are stored locally under `frontend/public/` with zero external runtime asset dependencies or watermarks.

---

## Deployment

### Option A: Docker Compose

Ensure `backend/.env` is populated, then build and run both services:

```bash
docker compose up --build -d
```

### Option B: Separate Cloud Deployments

- **Frontend (Vercel / Netlify / Node Host)**:
  - Root directory: `frontend`
  - Build command: `npm run build`
  - Environment variable: `NEXT_PUBLIC_API_URL=https://api.yourdomain.com`
- **Backend (Fly.io / Railway / Render / VPS with Bun)**:
  - Root directory: `backend`
  - Start command: `bun run src/index.ts`
  - Set `PORT`, `FRONTEND_URL` (your production frontend URL for CORS), and all `SMTP_*` + `SALES_EMAIL` environment variables in the platform's secret manager.
