# Buggy SaaS Analytics

This is an intentionally buggy application for a multi-agent code review and fixing demo.

Do not treat this as production code. The point of this repository is to give agents a realistic target application with broken endpoints, incorrect calculations, bad UI behavior, weak validation, and failing tests.

## What The App Is Supposed To Do

Buggy SaaS Analytics is a revenue and reliability dashboard for a fictional SaaS company. A user should be able to open the frontend, see business and operations graphs, filter by date range and region, export reports, and verify that the backend API is healthy.

## Demo Endpoint

The endpoint your agents should validate during the demo is:

```bash
GET http://localhost:8000/api/health
```

Before the code is fixed, this endpoint intentionally reports failure. After the agents fix the application, it should return HTTP 200 with:

```json
{
  "status": "ok",
  "service": "buggy-saas-analytics",
  "checks": {
    "database": "ok",
    "metrics": "ok",
    "exports": "ok"
  }
}
```

## Run Locally

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Agent Acceptance Criteria

See `ACCEPTANCE_CRITERIA.md`.

## Intentional Bugs

See `BUGS.md` for the 25 intentionally seeded bugs.
