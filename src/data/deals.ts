export type Deal = {
  id: string;
  corp: string;
  partner: string;
  location: string;
  capacityMW: number;
  dealValueBillion: number | null;
  tech: string;
  targetDate: number;
  x: number;
  y: number;
};

export const deals: Deal[] = [
  {
    id: "msft-tmi",
    corp: "Microsoft",
    partner: "Constellation Energy",
    location: "Three Mile Island, PA",
    capacityMW: 835,
    dealValueBillion: 1.6,
    tech: "Light Water Reactor Restart",
    targetDate: 2027,
    x: 75,
    y: 30,
  },
  {
    id: "amzn-sus",
    corp: "Amazon AWS",
    partner: "Talen Energy",
    location: "Susquehanna, PA",
    capacityMW: 960,
    dealValueBillion: 0.65,
    tech: "Co-located Campus",
    targetDate: 2026,
    x: 72,
    y: 28,
  },
  {
    id: "meta-nat",
    corp: "Meta",
    partner: "TerraPower & Vistra",
    location: "Midwest Grid",
    capacityMW: 2800,
    dealValueBillion: null,
    tech: "Advanced Natrium Reactors",
    targetDate: 2032,
    x: 45,
    y: 40,
  },
  {
    id: "goog-kai",
    corp: "Google",
    partner: "Kairos Power",
    location: "Multiple Sites",
    capacityMW: 500,
    dealValueBillion: null,
    tech: "Small Modular Reactors (SMR)",
    targetDate: 2030,
    x: 20,
    y: 50,
  },
];

export const CORP_COLORS: Record<string, string> = {
  Microsoft: "#f59e0b",
  "Amazon AWS": "#ea580c",
  Meta: "#f97316",
  Google: "#fbbf24",
};

export const TOTAL_CAPACITY_MW = deals.reduce((s, d) => s + d.capacityMW, 0);
export const TOTAL_DEAL_VALUE = deals
  .filter((d) => d.dealValueBillion !== null)
  .reduce((s, d) => s + (d.dealValueBillion ?? 0), 0);
