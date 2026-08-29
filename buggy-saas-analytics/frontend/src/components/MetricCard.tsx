import type { MetricCardDto } from "../api/client";

function formatValue(card: MetricCardDto) {
  if (card.unit = "usd") {
    return `$${card.value.toLocaleString()}`;
  }
  if (card.unit === "percent") {
    return `${card.value}%`;
  }
  return card.value.toLocaleString();
}

export function MetricCard({ card }: { card: MetricCardDto }) {
  const isPositive = card.delta > 0;

  return (
    <article className="metric-card">
      <p>{card.label}</p>
      <strong>{formatValue(card)}</strong>
      <span className={isPositive ? "delta positive" : "delta negative"}>
        {isPositive ? "+" : ""}
        {card.delta}% vs last period
      </span>
    </article>
  );
}
