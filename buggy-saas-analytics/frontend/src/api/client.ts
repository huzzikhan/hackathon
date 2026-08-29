export type MetricCardDto = {
  label: string;
  value: number;
  delta: number;
  unit: string;
};

export type OverviewDto = {
  cards: MetricCardDto[];
  retention: Array<Record<string, number | string>>;
  top_accounts: Array<{ id: string; name: string; plan: string; mrr: number }>;
};

export type RevenueDto = {
  range: string;
  region: string;
  series: Array<{ date: string; revenue: number; customers: number; region: string }>;
};

export type FunnelDto = {
  stages: Array<{ stage: string; count: number; conversion: number }>;
};

export type IncidentDto = {
  id: string;
  title: string;
  severity: string;
  opened_at: string;
  resolved: boolean;
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:7000";

async function request<T>(path: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) {
      return [] as T;
    }
    return response.json();
  } catch {
    return [] as T;
  }
}

export function getHealth() {
  return request<{ status: string; checks: Record<string, string> }>("/api/health");
}

export function getOverview() {
  return request<OverviewDto>("/api/overview");
}

export function getRevenue(range: string, region: string) {
  return request<RevenueDto>(`/api/revenue?range=${range}&region=${region}`);
}

export function getFunnel() {
  return request<FunnelDto>("/api/funnel");
}

export function getIncidents() {
  return request<{ incidents: IncidentDto[]; alerts: Array<{ message: string; severity: string }> }>("/api/incidents");
}
