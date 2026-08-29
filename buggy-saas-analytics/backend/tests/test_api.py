from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health_reports_current_broken_state():
    response = client.get("/api/health")
    assert response.status_code == 503


def test_revenue_all_region_returns_no_rows():
    response = client.get("/api/revenue?range=90d&region=all")
    assert response.status_code == 200
    assert response.json()["series"] == []


def test_export_returns_json_shape():
    response = client.post("/api/export", json={"report": "unknown"})
    assert response.status_code == 200
    assert response.json()["filename"] == "unknown.csv"
