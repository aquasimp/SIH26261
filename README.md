# AICTE Scrutiny Workstation (SIH26261)

Prototype document-review workstation built for Smart India Hackathon 2026 (Problem Statement 26261). Reviewers inspect seeded institutional dossiers, run Approval Process Handbook (APH) norm calculations, browse simulated forensic anomalies, and walk through an audit log view.

Demo deployment: https://aicte-scrutiny.vercel.app/

> Status note: this prototype overlaps with `SIH26265` and is a candidate for archiving rather than active maintenance.

## What is actually implemented

- `lib/aph-engine.ts` — deterministic built-up area, faculty ratio, and ICI compliance calculations.
- `lib/crypto-utils.ts` — browser Web Crypto helpers (SHA-256 chain hashing and HMAC-SHA256 signing).
- Next.js App Router UI (`next: ^15.2.1`, React 19, Tailwind CSS v4) backed by fixture data in `lib/mock-data.ts` and `components/workbench/ForensicDocumentCanvas.tsx` inside `/applications/[id]`.

## Running locally

Web app:

```bash
npm install
npm run dev
```

Type-check and build:

```bash
npx tsc --noEmit
npm run build
```

Standalone FastAPI service (`backend/main.py`, not wired to the frontend):

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --port 8000
```

Interactive OpenAPI docs are then available at `http://localhost:8000/docs`.

## What is mocked or missing

- **Disconnected backend & advertised models:** The frontend never calls `backend/main.py`. The FastAPI file lists model names such as `TruFor (Noiseprint++ + ResAware)`, `NFA-ViT`, and `RetinaFace + ArcFace 512-D`, none of which are implemented or loaded.
- **Static demo routes:** Forensic analysis, DigiLocker, and EPFO routes return hardcoded/simulated data. `POST /api/applications` and `POST /api/audit` do not persist writes; there is no database or authentication layer.
- **Client-side secrets in simulation:** `app/authority-bridge/page.tsx` embeds mock `clientSecret` literals directly in browser code to demonstrate Web Crypto HMAC-SHA256 signing.
- **Default mismatch:** `alliedLabSharingFraction` defaults to `0.30` in `app/api/compliance/calculate/route.ts`, `0.0` in `lib/aph-engine.ts`, and `0.15` (`allied_lab_sharing`) in `backend/main.py`.
- **Tooling & license:** No test suite, no CI workflow, and ESLint is not installed (so `npm run lint` prompts interactively). Licensed under [Apache-2.0](LICENSE).
