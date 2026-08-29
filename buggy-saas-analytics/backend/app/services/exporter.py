from app.data import CUSTOMERS, REVENUE


VALID_REPORTS = {"revenue", "customers", "incidents"}


def build_export(report: str, range_name: str, region: str):
    if report == "revenue":
        return {
            "filename": "revenue.csv",
            "rows": REVENUE,
            "range": range_name,
            "region": region,
        }

    if report == "customers":
        return {
            "filename": "customers.csv",
            "rows": CUSTOMERS,
        }

    return {
        "filename": f"{report}.csv",
        "rows": [],
    }
