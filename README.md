# AICTE Scrutiny Workstation

A document-review prototype for Smart India Hackathon 2026, PS 26261. A reviewer opens an institution’s dossier, checks supporting records, inspects discrepancies and records a decision with supporting remarks.

[Open the demo](https://aicte-scrutiny.vercel.app/)

## Review a dossier

Start in **Applications** and select a seeded institution. Follow a flagged item into **Forensics** or **Infrastructure**, then inspect the evidence and the audit trail. The [fixture data](lib/mock-data.ts) makes it possible to revisit the same case from different views.

The [APH calculation module](lib/aph-engine.ts) implements the project’s interpretation of selected handbook rules. Document-forensics and authority-bridge screens include simulated responses. A demo verification result describes its fixture and cannot establish the authenticity of a real document.

## Run the web app

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a local build check, run `npx tsc --noEmit` and `npm run build`.

## Inspect the separate API

The [FastAPI service](backend/main.py) includes calculation and simulation endpoints. To explore its request and response schemas, create a Python virtual environment and run from the repository root:

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --port 8000
```

Open the [local API explorer](http://localhost:8000/docs). The [application views](app/applications/) and [authority-bridge view](app/authority-bridge/) show how the demo presents institutional evidence.

License: MIT.
