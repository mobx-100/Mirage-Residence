# MIRAGE RESIDENCES

**Coral Quay, Biscayne Bay** — *"An elevated perspective on extraordinary living."*

An interactive 3D luxury residential development showcase and private viewing booking platform built with **Next.js 16 (App Router, Turbopack)**, **React 19**, **Three.js / React Three Fiber v9**, **Tailwind CSS**, **Framer Motion**, and a **Bun + Elysia** backend with real **Nodemailer SMTP** email delivery.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js `16.5.1`, React `19.3.1`, TypeScript, Tailwind CSS, Three.js, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`, Framer Motion, React Hook Form, Zod, Lucide Icons, self-hosted `@fontsource` fonts |
| **Backend** | Bun `1.4+`, Elysia `1.4+`, `@elysiajs/cors`, TypeScript, Zod, Nodemailer |
| **Deployment** | Vercel (Frontend), Render / Railway / Fly.io via Docker (`oven/bun:1-alpine`), Docker Compose |

---

## Project Structure

```text
mirage-residences/
├── frontend/
│   ├── eslint.config.mjs          # ESLint 9 flat config (Next.js 16 + TypeScript)
│   ├── next.config.mjs
│   ├── tailwind.config.ts         # Coastal porcelain, navy, azure & coolgrey tokens
│   ├── Dockerfile
│   ├── .env.example
│   ├── public/
│   │   ├── images/
│   │   │   └── waterfront-enclave.png
│   │   └── panoramas/
│   │       ├── living-dining-kitchen.png
│   │       ├── master-bedroom.png
│   │       └── spa-bathroom.png
│   └── src/
│       ├── app/                   # layout.tsx, page.tsx, globals.css, error/not-found boundaries
│       ├── components/
│       │   ├── hero/              # Navbar, HeroSection (Day/Sunset/Night + floor lighting), About & Location
│       │   ├── building/          # MirageTower (22 floors + 4-level podium), EnvironmentSite, TowerCanvas
│       │   ├── floor-selector/    # Vertical elevation stack + live 3D floor illumination
│       │   ├── apartment/         # FurnishedCutawayModels, FloorCutaway3D, FloorExplorationSection
│       │   ├── floor-plan/        # Architectural SVG floor plans (zoom, pan, room finish inspection)
│       │   ├── virtual-tour/      # True 360° equirectangular sphere viewer
│       │   └── contact/           # Private viewing form (React Hook Form + Zod)
│       ├── data/residences.ts     # Consistent 22-level inventory & room specifications
│       ├── lib/webgl.ts           # WebGL capability check for graceful fallback
│       └── types/residence.ts     # Shared TypeScript interfaces
│
├── backend/
│   ├── src/
│   │   ├── routes/                # GET /api/health, POST /api/bookings
│   │   ├── schemas/               # Zod request validation (dates, phone, email, timeslots)
│   │   ├── services/              # Input sanitizer & Nodemailer HTML email templates
│   │   └── index.ts               # Elysia server, GET /, CORS & error handling
│   ├── Dockerfile                 # FROM oven/bun:1-alpine (supports bun.lock v2)
│   ├── .env.example
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## Implemented Experiences

1. **Immersive 3D Hero (`Day` / `Sunset` / `Night` + Floor Lighting)**: Full-screen interactive 3D tower with clamped `OrbitControls`, live atmosphere switching (**Day**, **Sunset**, **Night**), and raycast floor lighting directly on the Hero tower.
2. **Interactive 3D Floor Selector**: Vertical 22-level stack (`Penthouse` down to `Level 01`) synchronized with the 3D tower—selecting or hovering any floor illuminates its geometry, dims surrounding levels, and smoothly frames the camera.
3. **Fully Furnished 3D Floor Plate Cutaway**: Interactive 3D cutaway showing the central elevator atrium and furnished suites (living room sectionals, dining sets, waterfall kitchen islands with barstools, bedrooms with glowing bedside lamps, spa bathrooms, and furnished terraces) with distinct `Available` vs `Reserved` visual states.
4. **Detailed Interactive Floor Plan**: Parametric CAD-style SVG floor plans for all 5 residence layouts (`2 Bed`, `3 Bed Corner`, `4 Bed Premium`, `East/West Penthouse`) featuring zoom in/out, drag-to-pan, reset view, and room-by-room finish/dimension inspection.
5. **360° Virtual Room Tour**: Real Three.js inward-projected equirectangular sphere viewer for **Living · Dining · Kitchen**, **Master Bedroom Suite**, and **Master Spa Bath** with drag-to-look, FOV zoom, auto-drift toggle, and fullscreen mode.
6. **Private Viewing Booking & Real SMTP Emails**: Validated booking workflow (`POST /api/bookings`) with per-IP rate limiting, honeypot spam protection, and HTML email delivery for both the sales team notification and the visitor's **Viewing Slot Confirmed** email.

---

## Local Setup

### Prerequisites

- **Node.js** `20+` (tested on `v22.23.1`)
- **Bun** `1.4+` (tested on `v1.4.5`)

*(If `bun` is installed at `~/.bun/bin/bun` but not in your shell `PATH`, add it first:)*

```bash
export PATH="$HOME/.bun/bin:$PATH"
```

### 1. Backend Setup

```bash
cd backend
bun install
cp .env.example .env
```

Edit `backend/.env` with your SMTP credentials (see [Environment Variables](#environment-variables) below), then start the API server:

```bash
bun --watch src/index.ts
```

Verify the API is running:

- `GET http://localhost:4000/` → API index JSON
- `GET http://localhost:4000/api/health` → `{"status":"ok","service":"mirage-residences-api",...,"smtpConfigured":true}`

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

---

## Environment Variables

Never commit `.env` or `.env.local` files (ignored by [.gitignore](file:///home/mob_100/Documents/portfolio/project%202/.gitignore)).

### Backend (`backend/.env`)

| Variable | Required | Description | Example |
| --- | --- | --- | --- |
| `PORT` | No | API listening port (defaults to `4000`) | `4000` |
| `FRONTEND_URL` | Yes | Allowed CORS origin(s), comma-separated, no trailing slash | `http://localhost:3000` |
| `SMTP_HOST` | Yes | Outgoing SMTP server hostname | `smtp-relay.brevo.com` |
| `SMTP_PORT` | Yes | SMTP port (`465` for SSL/TLS, `587` for STARTTLS) | `587` |
| `SMTP_USER` | Yes | SMTP authentication username / login | `9a1b2c001@smtp-brevo.com` |
| `SMTP_PASS` | Yes | SMTP key or App Password (no surrounding `< >` brackets) | `xsmtpsib-...` |
| `SMTP_FROM` | Yes | Verified sender identity in RFC 5322 format | `"Mirage Residences Concierge" <you@gmail.com>` |
| `SALES_EMAIL` | Yes | Destination inbox for booking leads | `sales@yourdomain.com` |

#### Recommended SMTP Providers
- **Brevo (recommended without a custom domain — 300 real emails/day free)**:
  Verify your Gmail address under **Senders, Domains & IPs → Senders**, generate an SMTP Key under **SMTP & API → SMTP**, and ensure **Security → Authorized IPs** is disabled (or includes your server IP) so cloud deployments aren't rejected with `525 5.7.1 Unauthorized IP address`.
- **Gmail SMTP**: Use `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, and a 16-character **Google App Password** (2-Step Verification must be enabled; standard account passwords fail with `535-5.7.8`).
- **Resend**: Use `SMTP_HOST=smtp.resend.com`, `SMTP_PORT=465`, `SMTP_USER=resend`, and your Resend API key (requires a verified domain in Resend to send confirmation emails to arbitrary visitor addresses).

### Frontend (`frontend/.env.local`)

| Variable | Required | Description | Example |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Yes | Base URL of the Bun + Elysia backend (no trailing slash) | `http://localhost:4000` |

---

## Verification & Quality Checks

```bash
# Frontend TypeScript, ESLint 9, and production Next.js 16 build
cd frontend
npm run typecheck
npm run lint
npm run build

# Backend TypeScript check
cd backend
./node_modules/.bin/tsc --noEmit
```

---

## Deployment

### Option 1: Vercel (Frontend) + Render / Railway (Backend)

1. **Deploy Backend on Render (Docker)**:
   - Connect your GitHub repository and set **Root Directory** to `backend`.
   - Choose **Docker** (uses [backend/Dockerfile](file:///home/mob_100/Documents/portfolio/project%202/backend/Dockerfile) with `oven/bun:1-alpine`, compatible with `bun.lock` v2).
   - Add all backend environment variables (`PORT`, `FRONTEND_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SALES_EMAIL`) in the Render dashboard.
   - Verify `https://<your-backend>.onrender.com/api/health` returns `"smtpConfigured": true`.

2. **Deploy Frontend on Vercel**:
   - Import the same repository in Vercel and set **Root Directory** to `frontend`.
   - Framework Preset: **Next.js** (`npm run build`).
   - Add `NEXT_PUBLIC_API_URL=https://<your-backend>.onrender.com` (no trailing slash).
   - Deploy and copy the live Vercel URL (`https://<your-app>.vercel.app`).

3. **Sync CORS on Backend**:
   - Set `FRONTEND_URL=https://<your-app>.vercel.app` in your backend host's environment variables and restart/redeploy so browser booking submissions succeed.

### Option 2: Docker Compose (Single Host / VPS)

Populate `backend/.env`, update `FRONTEND_URL` and `NEXT_PUBLIC_API_URL` in [docker-compose.yml](file:///home/mob_100/Documents/portfolio/project%202/docker-compose.yml), and start both containers:

```bash
docker compose up --build -d
```

---

## Assets & Attribution

All visual, 3D, and font assets are bundled locally—no external runtime URLs or watermarked stock assets are used.

| Asset / Module | Location | Source & Licensing |
| --- | --- | --- |
| **3D Mirage Tower, Podium & Waterfront Site** | `frontend/src/components/building/MirageTower.tsx`, `EnvironmentSite.tsx`, `towerConfig.ts` | Custom procedural Three.js / React Three Fiber geometry authored for this project |
| **Furnished 3D Floor Cutaway & Furniture** | `frontend/src/components/apartment/FloorCutaway3D.tsx`, `FurnishedCutawayModels.tsx` | Custom procedural Three.js cutaway walls, fixtures, and furniture authored for this project |
| **Interactive SVG Floor Plans** | `frontend/src/components/floor-plan/floorPlanLayouts.ts`, `FloorPlanViewer.tsx` | Custom parametric vector CAD floor plans authored for this project |
| **360° Living · Dining · Kitchen Panorama** | `frontend/public/panoramas/living-dining-kitchen.png` | Custom AI-generated architectural visualization (`2048×1024`, seamless 2:1 equirectangular PNG) |
| **360° Master Bedroom Suite Panorama** | `frontend/public/panoramas/master-bedroom.png` | Custom AI-generated architectural visualization (`2048×1024`, seamless 2:1 equirectangular PNG) |
| **360° Master Spa Bath Panorama** | `frontend/public/panoramas/spa-bathroom.png` | Custom AI-generated architectural visualization (`2048×1024`, seamless 2:1 equirectangular PNG) |
| **Coral Quay Waterfront Editorial Photo** | `frontend/public/images/waterfront-enclave.png` | Custom AI-generated architectural visual |
| **Typography** | `@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono` | Self-hosted open-source fonts (SIL Open Font License 1.1) |
