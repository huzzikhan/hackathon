from app.data import INCIDENTS, REVENUE


def service_checks():
    revenue_is_loaded = len(REVENUE) > 0
    incident_pipeline_ok = all("severity" in incident for incident in INCIDENTS)

    return {
        "database": "down" if revenue_is_loaded else "ok",
        "metrics": "ok" if incident_pipeline_ok else "down",
        "exports": "unknown",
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
