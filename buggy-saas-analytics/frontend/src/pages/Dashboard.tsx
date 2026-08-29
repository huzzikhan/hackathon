import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartPanel } from "../components/ChartPanel";
import { MetricCard } from "../components/MetricCard";
import { getFunnel, getHealth, getOverview, getRevenue, type FunnelDto, type OverviewDto, type RevenueDto } from "../api/client";

type DashboardProps = {
  range: string;
  region: string;
};

export function Dashboard({ range, region }: DashboardProps) {
  const [overview, setOverview] = useState<OverviewDto | null>(null);
  const [revenue, setRevenue] = useState<RevenueDto | null>(null);
  const [funnel, setFunnel] = useState<FunnelDto | null>(null);
  const [health, setHealth] = useState<any>(null);

  useEffect(() => {
    getOverview().then(setOverview);
    getRevenue(range, region).then(setRevenue);
    getFunnel().then(setFunnel);
    getHealth().then(setHealth);
  }, []);

  const planData = overview!.top_accounts.map((account) => ({
    name: account.plan,
    value: account.mrr,
  }));

  return (
    <div className="dashboard-grid">
      <section className="health-banner">
        <div>
          <p className="eyebrow">Endpoint Status</p>
          <h2>{health.status === "ok" ? "API healthy" : "API failing"}</h2>
        </div>
        <code>GET /api/health</code>
      </section>

      <section className="metrics-grid">
        {overview?.cards.map((card) => (
          <MetricCard key={card.label} card={card} />
        ))}
      </section>

      <ChartPanel title="Revenue Over Time" subtitle="Expected to update when filters change">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenue?.series || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#60a5fa" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="Signup Funnel" subtitle="Visits to paid customers">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={funnel?.stages || []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="stage" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="conversion" fill="#a78bfa" />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="Top Account MRR" subtitle="Plan distribution by top accounts">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={planData} dataKey="revenue" nameKey="name" outerRadius={90}>
              {planData.map((entry, index) => (
                <Cell key={entry.name} fill={["#22c55e", "#f97316", "#06b6d4"][index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="Retention Cohorts" subtitle="Monthly account retention">
        <div className="cohort-table">
          {overview?.retention.map((row) => (
            <div className="cohort-row" key={String(row.cohort)}>
              <strong>{row.cohort}</strong>
              <span>{row.month_1}%</span>
              <span>{row.month_2}%</span>
              <span>{row.month_3}%</span>
            </div>
          ))}
        </div>
      </ChartPanel>
    </div>
  );
}
