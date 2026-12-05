import { calculateAnnualReclaimedHours, calculateEngineeredLeverage } from "./roi";

export { calculateAnnualReclaimedHours, calculateEngineeredLeverage };

/** Missed opportunities left on the table. */
export function missedJobCost(missedPerWeek: number, closeRatePct: number, avgTicket: number) {
  const weekly = missedPerWeek * (closeRatePct / 100) * avgTicket;
  return {
    weekly,
    monthly: weekly * (52 / 12),
    yearly: weekly * 52,
  };
}

/**
 * Cost-plus price from labor, materials, overhead, and target margin %.
 * Margin is profit / price. Markup on cost = margin / (1 - margin).
 */
export function jobPriceFromMargin(input: {
  workers: number;
  hours: number;
  hourlyPay: number;
  materials: number;
  overhead: number;
  marginPct: number;
}) {
  const labor = input.workers * input.hours * input.hourlyPay;
  const cost = labor + input.materials + input.overhead;
  const margin = Math.min(Math.max(input.marginPct, 0), 95) / 100;
  const price = margin >= 0.999 ? cost : cost / (1 - margin);
  const profit = price - cost;
  const markupPct = cost > 0 ? (profit / cost) * 100 : 0;
  return { labor, cost, price, profit, markupPct, marginPct: margin * 100 };
}

/** Lost revenue when first reply drifts past a target minute window. */
export function responseTimeLeakage(
  leadsPerDay: number,
  avgTicket: number,
  loseRatePct: number,
) {
  const daily = leadsPerDay * (loseRatePct / 100) * avgTicket;
  return {
    daily,
    monthly: daily * 30,
    yearly: daily * 365,
  };
}

export function formatMoney(n: number, lang: "en" | "es" = "en") {
  return new Intl.NumberFormat(lang === "es" ? "es-US" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);
}
