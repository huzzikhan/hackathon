from pydantic import BaseModel


class MetricCard(BaseModel):
    label: str
    value: float
    delta: float
    unit: str


class RevenuePoint(BaseModel):
    date: str
    revenue: float
    customers: int
    region: str


class FunnelStage(BaseModel):
    stage: str
    count: int
    conversion: float


class Incident(BaseModel):
    id: str
    title: str
    severity: str
    opened_at: str
    resolved: bool


class ExportRequest(BaseModel):
    report: str
    range: str = "30d"
    region: str = "all"
