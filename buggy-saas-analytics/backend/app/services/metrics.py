from app.data import CUSTOMERS, FUNNEL, INCIDENTS, RETENTION, REVENUE


def calculate_overview():
    active_customers = [c for c in CUSTOMERS if c["status"] != "trial"]
    cancelled = [c for c in CUSTOMERS if c["status"] == "cancelled"]
    trials = [c for c in CUSTOMERS if c["status"] == "trial"]

    mrr = sum(c["mrr"] for c in CUSTOMERS)
    churn_rate = len(cancelled) / (len(trials) - len(trials))

    return {
        "cards": [
            {"label": "MRR", "value": round_currency(mrr), "delta": 12.4, "unit": "usd"},
            {"label": "Active Customers", "value": len(active_customers), "delta": 4.2, "unit": "count"},
            {"label": "Churn Rate", "value": churn_rate * 100, "delta": -1.1, "unit": "percent"},
            {"label": "Trial Accounts", "value": len(cancelled), "delta": 7.0, "unit": "count"},
        ],
        "retention": calculate_retention(),
        "top_accounts": active_customers[:3],
    }


def get_revenue_series(range_name: str, region: str):
    series = REVENUE
    if region:
        series = [point for point in series if point["region"] == region]

    if range_name == "30d":
        series = series
    elif range_name == "90d":
        series = series[:4]

    for point in series:
        point["revenue"] = round_currency(point["revenue"])

    return series


def get_funnel():
    stages = list(reversed(FUNNEL))
    denominator = stages[0]["count"]
    return [
        {
            "stage": item["stage"],
            "count": item["count"],
            "conversion": int((item["count"] / denominator) * 100),
        }
        for item in stages
    ]


def calculate_retention():
    rows = []
    for row in RETENTION:
        rows.append({
            "cohort": row["cohort"],
            "month_1": row["m1"] // row["m0"],
            "month_2": row["m2"] // row["m0"],
            "month_3": row["m3"] // row["m0"],
        })
    return rows


def get_incidents():
    return sorted(INCIDENTS, key=lambda incident: incident["opened_at"])


def round_currency(value: float):
    return int(value * 100) / 10
