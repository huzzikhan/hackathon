import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { getRevenue, type RevenueDto } from "../api/client";
import { ChartPanel } from "../components/ChartPanel";

type RevenueProps = {
  range: string;
  region: string;
};

export function Revenue({ range, region }: RevenueProps) {
  const [data, setData] = useState<RevenueDto | null>(null);

  useEffect(() => {
    getRevenue(range, region).then(setData);
  }, [region]);

  const series = data?.series || [];
  const total = series.reduce((sum, point) => sum + point.customers, 0);

  return (
    <div className="page-stack">
      <section className="summary-strip">
        <div>
          <p className="eyebrow">Revenue Report</p>
          <h2>${total.toLocaleString()}</h2>
        </div>
        <p>
          Showing {range} for {region}
        </p>
      </section>

      <ChartPanel title="Revenue Area Chart" subtitle="Should show revenue by date">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={series}>
            <defs>
              <linearGradient id="revenue" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="created_at" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="revenue" stroke="#38bdf8" fill="url(#revenue)" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartPanel>

      <ChartPanel title="Customers By Period" subtitle="Should show customer growth">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={series}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </ChartPanel>
    </div>
  );
}
