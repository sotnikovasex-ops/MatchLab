import type { Match } from "./mock";

type ProviderMatch = {
  id: string;
  competition: { name: string };
  utcDate: string;
  status: "scheduled" | "live" | "finished" | "postponed" | "cancelled";
  minute: number | null;
  homeTeam: { name: string; shortName: string };
  awayTeam: { name: string; shortName: string };
  score: { home: number | null; away: number | null };
};

export async function fetchTodayMatches(): Promise<Match[] | null> {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL;
  if (!baseUrl) return null;
  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/v1/matches`, {
      headers: { Accept: "application/json" }
    });
    if (!response.ok) return null;
    const payload = await response.json() as { data?: ProviderMatch[] };
    if (!Array.isArray(payload.data)) return null;
    const mapped: Match[] = payload.data.map((item) => ({
      id: item.id,
      league: item.competition.name,
      time: item.status === "finished" ? "Завершён" : new Date(item.utcDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: (item.status === "live" ? "live" : item.status === "finished" ? "finished" : "upcoming") as Match["status"],
      home: item.homeTeam.shortName || item.homeTeam.name,
      away: item.awayTeam.shortName || item.awayTeam.name,
      homeScore: item.score.home ?? undefined,
      awayScore: item.score.away ?? undefined,
      minute: item.minute ? `${item.minute}′` : "LIVE"
    }));
    return mapped;
  } catch {
    return null;
  }
}

export type ApiCompetition = { code: string; name: string; area: string; emblem: string | null };

export async function fetchCompetitions(): Promise<ApiCompetition[] | null> {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL;
  if (!baseUrl) return null;
  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/v1/competitions`);
    if (!response.ok) return null;
    const payload = await response.json() as { data?: ApiCompetition[] };
    return Array.isArray(payload.data) ? payload.data : null;
  } catch {
    return null;
  }
}

export type ApiStandingRow = {
  position: number;
  team: { id: number; name: string; crest: string | null };
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
};

export async function fetchStandings(code: string): Promise<ApiStandingRow[] | null> {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL;
  if (!baseUrl) return null;
  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/api/v1/competitions/${encodeURIComponent(code)}/standings`);
    if (!response.ok) return null;
    const payload = await response.json() as { data?: ApiStandingRow[] };
    return Array.isArray(payload.data) ? payload.data : null;
  } catch {
    return null;
  }
}
