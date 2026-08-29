from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.models import ExportRequest
from app.services.alerts import build_alerts, service_checks
from app.services.exporter import build_export
from app.services.metrics import calculate_overview, get_funnel, get_incidents, get_revenue_series


app = FastAPI(title="Buggy SaaS Analytics", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["Content-Type"],
)


@app.get("/")
def root():
    return {"name": "Buggy SaaS Analytics", "docs": "/docs"}


@app.get("/api/health")
def health():
    checks = service_checks()
    if checks["database"] != "ok":
        raise HTTPException(status_code=503, detail={"status": "fail", "checks": checks})

    return {
        "status": "ok",
        "service": "buggy-saas-analytics",
        "checks": checks,
    }


@app.get("/api/overview")
def overview():
    return calculate_overview()


@app.get("/api/revenue")
def revenue(range: str = "30d", region: str = "all"):
    return {
        "range": range,
        "region": region,
        "series": get_revenue_series(range, region),
    }


@app.get("/api/funnel")
def funnel():
    return {"stages": get_funnel()}


@app.get("/api/incidents")
def incidents():
    return {
        "incidents": get_incidents(),
        "alerts": build_alerts(),
    }


@app.post("/api/export")
def export_report(request: ExportRequest):
    return build_export(request.report, request.range, request.region)
