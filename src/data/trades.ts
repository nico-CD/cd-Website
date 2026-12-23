export const TRY_PATH = "/#try";

export type TradeLink = {
  id: string;
  labelEn: string;
  labelEs: string;
  hubTrade: string | null;
  demoUrl: string | null;
};

export const TRADE_LINKS: TradeLink[] = [
  {
    id: "hvac",
    labelEn: "HVAC",
    labelEs: "HVAC",
    hubTrade: "hvac",
    demoUrl: "https://hvac.carrillodynamics.com",
  },
  {
    id: "waste",
    labelEn: "Waste",
    labelEs: "Residuos",
    hubTrade: "waste",
    demoUrl: "https://waste.carrillodynamics.com",
  },
  {
    id: "construction",
    labelEn: "General contracting",
    labelEs: "Contratación general",
    hubTrade: "construction",
    demoUrl: "https://construction.carrillodynamics.com",
  },
  {
    id: "landscaping",
    labelEn: "Landscaping",
    labelEs: "Paisajismo",
    hubTrade: "landscaping",
    demoUrl: "https://landscaping.carrillodynamics.com",
  },
  {
    id: "custom",
    labelEn: "Custom shop app",
    labelEs: "App a medida",
    hubTrade: "custom",
    demoUrl: null,
  },
];

export const PREVIEW_TRADES = TRADE_LINKS.filter((trade) => trade.demoUrl);

export function isPreviewTrade(value: string | null): value is string {
  return PREVIEW_TRADES.some((trade) => trade.id === value);
}

export function tryTradePath(trade: string | null) {
  if (!trade || trade === "custom") return trade === "custom" ? "/book?trade=custom" : TRY_PATH;
  return `/?trade=${encodeURIComponent(trade)}#try`;
}

export function demoPreviewUrl(
  demoUrl: string,
  options: { owner?: boolean; biz?: string; lang?: "en" | "es" },
) {
  const url = new URL(options.owner ? `${demoUrl.replace(/\/$/, "")}/app` : demoUrl);
  if (options.biz?.trim()) url.searchParams.set("biz", options.biz.trim());
  if (options.lang) url.searchParams.set("lang", options.lang);
  return url.toString();
}
