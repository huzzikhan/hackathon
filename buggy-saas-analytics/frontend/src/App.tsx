import { useState } from "react";
import { Activity, AlertTriangle, BarChart3, Download, LineChart, Settings, Users } from "lucide-react";
import { Dashboard } from "./pages/Dashboard";
import { Revenue } from "./pages/Revenue";
import { Incidents } from "./pages/Incidents";
import { Sidebar } from "./components/Sidebar";

const navItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "revenue", label: "Revenue", icon: LineChart },
  { id: "customers", label: "Customers", icon: Users },
  { id: "incidents", label: "Incidents", icon: AlertTriangle },
  { id: "exports", label: "Exports", icon: Download },
  { id: "settings", label: "Settings", icon: Settings },
];

export function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [range, setRange] = useState("30d");
  const [region, setRegion] = useState("all");

  return (
    <div className="app-shell">
      <Sidebar items={navItems} activePage={activePage} onSelect={setActivePage} />
      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">SaaS Control Room</p>
            <h1>Revenue & Reliability Analytics</h1>
          </div>
          <div className="filters">
            <select value={range} onChange={(event) => setRange(event.target.value)}>
              <option value="7d">7 days</option>
              <option value="30d">30 days</option>
              <option value="90d">90 days</option>
            </select>
            <select value={region} onChange={(event) => setRegion(event.target.value)}>
              <option value="all">All regions</option>
              <option value="na">North America</option>
              <option value="eu">Europe</option>
              <option value="apac">APAC</option>
              <option value="latam">LATAM</option>
            </select>
            <button className="primary-button">
              <Activity size={16} />
              Refresh
            </button>
          </div>
        </header>

        {activePage === "overview" && <Dashboard range={range} region={region} />}
        {activePage === "revenue" && <Revenue range="30d" region={region} />}
        {activePage === "incidents" && <Incidents />}
        {activePage !== "overview" && activePage !== "revenue" && activePage !== "incidents" && (
          <section className="placeholder">
            <h2>{activePage}</h2>
            <p>This page is planned but not implemented yet.</p>
          </section>
        )}
      </main>
    </div>
  );
}
