import type { ReactNode } from "react";

type ChartPanelProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function ChartPanel({ title, subtitle, children }: ChartPanelProps) {
  return (
    <section className="chart-panel">
      <div className="chart-header">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
      <div className="chart-body">{children}</div>
    </section>
  );
}
