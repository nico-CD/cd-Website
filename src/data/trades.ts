export const DEMO_HUB_URL = "https://demo.carrillodynamics.com";

export type TradeLink = {
  id: string;
  labelEn: string;
  labelEs: string;
  hubTrade: string | null;
};

export const TRADE_LINKS: TradeLink[] = [
  { id: "waste", labelEn: "Waste", labelEs: "Residuos", hubTrade: "waste" },
  { id: "hvac", labelEn: "HVAC", labelEs: "HVAC", hubTrade: "hvac" },
  { id: "construction", labelEn: "General contracting", labelEs: "Contratación general", hubTrade: "construction" },
  { id: "landscaping", labelEn: "Landscaping", labelEs: "Paisajismo", hubTrade: "landscaping" },
  {
    id: "custom",
    labelEn: "Custom shop app",
    labelEs: "App a medida",
    hubTrade: "custom",
  },
];

export function hubTradeUrl(trade: string | null) {
  if (!trade) return DEMO_HUB_URL;
  return `${DEMO_HUB_URL}/?trade=${trade}`;
}
