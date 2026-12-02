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
  { id: "plumbing", labelEn: "Plumbing", labelEs: "Plomería", hubTrade: "plumbing" },
  { id: "electrical", labelEn: "Electrical", labelEs: "Eléctrico", hubTrade: "electrical" },
  { id: "roofing", labelEn: "Roofing", labelEs: "Techado", hubTrade: "roofing" },
  { id: "construction", labelEn: "Construction", labelEs: "Construcción", hubTrade: "construction" },
  { id: "towing", labelEn: "Towing", labelEs: "Grúas", hubTrade: "towing" },
  { id: "landscaping", labelEn: "Landscaping", labelEs: "Paisajismo", hubTrade: "landscaping" },
  { id: "cleaning", labelEn: "Cleaning", labelEs: "Limpieza", hubTrade: "cleaning" },
  { id: "barber", labelEn: "Barber", labelEs: "Barbería", hubTrade: "barber" },
  { id: "beauty", labelEn: "Beauty", labelEs: "Belleza", hubTrade: "beauty" },
  {
    id: "custom",
    labelEn: "Custom builds as needed",
    labelEs: "A medida según se necesite",
    hubTrade: "custom",
  },
];

export function hubTradeUrl(trade: string | null) {
  if (!trade) return DEMO_HUB_URL;
  return `${DEMO_HUB_URL}/?trade=${trade}`;
}
