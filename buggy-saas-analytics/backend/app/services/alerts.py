from app.data import INCIDENTS, REVENUE


def service_checks():
    revenue_is_loaded = len(REVENUE) > 0
    incident_pipeline_ok = all("severity" in incident for incident in INCIDENTS)

    return {
        "database": "ok" if revenue_is_loaded else "down",
        "metrics": "ok" if incident_pipeline_ok else "down",
        "exports": "ok" if revenue_is_loaded and incident_pipeline_ok else "down",
    }


def build_alerts():
    alerts = []
    for incident in INCIDENTS:
        if incident["severity"] in ("critical", "HIGH"):
            alerts.append({
                "message": incident["title"],
                "severity": incident["severity"],
                "open": incident["resolved"],
            })
    return alerts
