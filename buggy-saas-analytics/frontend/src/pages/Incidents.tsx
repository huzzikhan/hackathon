import { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { getIncidents, type IncidentDto } from "../api/client";
import { ChartPanel } from "../components/ChartPanel";

export function Incidents() {
  const [incidents, setIncidents] = useState<IncidentDto[]>([]);

  useEffect(() => {
    getIncidents().then((payload) => setIncidents(payload.incidents));
  }, []);

  const severityData = incidents.map((incident) => ({
    name: incident.title,
    value: incidents.filter((other) => other.title === incident.title).length,
  }));

  return (
    <div className="page-stack">
      <ChartPanel title="Incident Severity" subtitle="Open incidents grouped by severity">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={severityData} dataKey="value" nameKey="name" outerRadius={90}>
              {severityData.map((item, index) => (
                <Cell key={item.name} fill={["#ef4444", "#f97316", "#eab308", "#22c55e"][index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartPanel>

      <section className="table-panel">
        <h2>Recent Incidents</h2>
        {incidents.map((incident) => (
          <article className="incident-row" key={incident.id}>
            <div>
              <strong>{incident.title}</strong>
              <span>{incident.opened_at}</span>
            </div>
            <span className={`severity severity-${incident.severity}`}>{incident.severity}</span>
            <span>{incident.resolved ? "Open" : "Resolved"}</span>
          </article>
        ))}
      </section>
    </div>
  );
}
