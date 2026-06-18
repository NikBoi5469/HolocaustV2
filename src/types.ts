export interface BentoItem {
  id: string;
  gridSpan: string; // e.g. "md:col-span-2 md:row-span-1"
  title: string;
  year: string;
  tag: string;
  summary: string;
  details: string[];
  visualType: "chart" | "quote" | "map" | "document";
  metric?: string;
  metricLabel?: string;
}

export interface GhettoCard {
  id: string;
  name: string;
  country: string;
  established: string;
  population: string;
  fact: string;
  description: string;
  evidenceQuote: string;
  evidenceSource: string;
}

export interface CampData {
  id: string;
  name: string;
  location: string;
  years: string;
  type: string;
  estimatedDeaths: string;
  details: string;
  latLong: string;
}

export interface Artifact {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  fullQuote?: string;
  quotedBy?: string;
  visualEmoji?: string;
  visualShorthand: string;
}

export interface Topic {
  id: number;
  slug: string;
  title: string;
  period: string;
  shortDesc: string;
}
