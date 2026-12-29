# AICTE Scrutiny Workstation (SIH26261)

A review desk for synthetic institutional applications. Inspect a seeded dossier, change its inputs and see how the area and staffing estimates change. Built for Smart India Hackathon 2026, problem 26261.

[Open the demo](https://aicte-scrutiny.vercel.app/) · [Read the formulas](lib/aph-engine.ts) · [Run the examples](tests/area.test.mjs)

## Check a calculation

An intake of 100 students per year over four years gives the example 400 students and 1,600 m² of instructional space. Without an explicit sharing arrangement the model applies no discount. At 30% sharing, the lab component falls by 192 m², bringing instructional space to 1,408 m².

The Next.js interface uses [sample dossiers](lib/mock-data.ts). Its built-up area, staffing and compliance rules are deterministic. Forensic annotations, identity checks and external agency responses are simulated. Use synthetic records only.

## Running locally

Web app:

```bash
npm ci
npm run dev
```

Run the area checks on Node.js 24, type-check and build.

```bash
node --test tests/area.test.mjs
npx tsc --noEmit
npm run build
```

Standalone FastAPI service (`backend/main.py`, not wired to the frontend):

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --port 8000
```

Interactive OpenAPI docs are then available at `http://localhost:8000/docs`.

## Scope

The FastAPI service runs separately. The UI uses fixtures and displays sample forensic results. There is no connected model, persistent submission store or authenticated audit service. The browser cryptography examples use demonstration values.

For the separate fixed-deposit workflow, see the [deposit register](https://github.com/aquasimp/aicte-deposit-register).

[Automated checks](.github/workflows/checks.yml) · [Apache-2.0](LICENSE)
