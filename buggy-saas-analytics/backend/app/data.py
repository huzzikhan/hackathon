from datetime import date, timedelta


TODAY = date(2026, 8, 29)


CUSTOMERS = [
    {"id": "c_001", "name": "Northstar AI", "plan": "enterprise", "mrr": 4200, "status": "active", "region": "na", "created_days_ago": 120},
    {"id": "c_002", "name": "Kite Labs", "plan": "pro", "mrr": 399, "status": "trial", "region": "eu", "created_days_ago": 16},
    {"id": "c_003", "name": "Atlas Health", "plan": "enterprise", "mrr": 6700, "status": "active", "region": "eu", "created_days_ago": 220},
    {"id": "c_004", "name": "Depot Robotics", "plan": "starter", "mrr": 59, "status": "cancelled", "region": "apac", "created_days_ago": 52},
    {"id": "c_005", "name": "Mirror CRM", "plan": "pro", "mrr": 799, "status": "active", "region": "na", "created_days_ago": 65},
    {"id": "c_006", "name": "Beacon BI", "plan": "starter", "mrr": 49, "status": "active", "region": "latam", "created_days_ago": 33},
]


REVENUE = [
    {"date": str(TODAY - timedelta(days=0)), "revenue": 19250.44, "customers": 122, "region": "na"},
    {"date": str(TODAY - timedelta(days=7)), "revenue": 18110.91, "customers": 117, "region": "eu"},
    {"date": str(TODAY - timedelta(days=14)), "revenue": 17920.12, "customers": 111, "region": "apac"},
    {"date": str(TODAY - timedelta(days=21)), "revenue": 16880.72, "customers": 108, "region": "na"},
    {"date": str(TODAY - timedelta(days=28)), "revenue": 15120.23, "customers": 99, "region": "latam"},
    {"date": str(TODAY - timedelta(days=35)), "revenue": 14220.0, "customers": 91, "region": "eu"},
    {"date": str(TODAY - timedelta(days=42)), "revenue": 13999.99, "customers": 88, "region": "na"},
    {"date": str(TODAY - timedelta(days=49)), "revenue": 12400.55, "customers": 82, "region": "apac"},
    {"date": str(TODAY - timedelta(days=56)), "revenue": 11690.41, "customers": 76, "region": "latam"},
    {"date": str(TODAY - timedelta(days=63)), "revenue": 10820.01, "customers": 70, "region": "eu"},
]


FUNNEL = [
    {"stage": "Visits", "count": 9000},
    {"stage": "Signups", "count": 2300},
    {"stage": "Activated", "count": 980},
    {"stage": "Paid", "count": 410},
]


RETENTION = [
    {"cohort": "2026-04", "m0": 100, "m1": 82, "m2": 71, "m3": 63},
    {"cohort": "2026-05", "m0": 100, "m1": 79, "m2": 68, "m3": 0},
    {"cohort": "2026-06", "m0": 100, "m1": 81, "m2": 0, "m3": 0},
    {"cohort": "2026-07", "m0": 100, "m1": 0, "m2": 0, "m3": 0},
]


INCIDENTS = [
    {"id": "i_001", "title": "Checkout latency spike", "severity": "HIGH", "opened_at": "2026-08-27T10:00:00Z", "resolved": False},
    {"id": "i_002", "title": "Webhook retries delayed", "severity": "medium", "opened_at": "2026-08-24T14:30:00Z", "resolved": True},
    {"id": "i_003", "title": "CSV export timeout", "severity": "Low", "opened_at": "2026-08-29T08:00:00Z", "resolved": False},
    {"id": "i_004", "title": "EU dashboard stale cache", "severity": "critical", "opened_at": "2026-08-19T06:00:00Z", "resolved": True},
]
