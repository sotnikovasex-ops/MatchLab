import type { FootballProvider, NormalizedMatch, NormalizedStandingRow } from "./types.js";

const BASE_URL = "https://api.football-data.org/v4";
const ALLOWED_COMPETITIONS = ["PL", "PD", "SA", "BL1", "FL1", "CL"] as const;
type CompetitionCode = (typeof ALLOWED_COMPETITIONS)[number];

type Json = Record<string, any>;

function normalizeStatus(status: string): NormalizedMatch["status"] {
  if (["IN_PLAY", "PAUSED", "LIVE"].includes(status)) return "live";
  if (status === "FINISHED") return "finished";
  if (["POSTPONED", "SUSPENDED"].includes(status)) return "postponed";
  if (status === "CANCELLED") return "cancelled";
  return "scheduled";
}

export class FootballDataProvider implements FootballProvider {
  private cache = new Map<string, { expiresAt: number; data: unknown }>();
  constructor(private readonly token: string, private readonly ttlMs = 30_000) {}

  private async request<T>(path: string): Promise<T> {
    const cached = this.cache.get(path);
    if (cached && cached.expiresAt > Date.now()) return cached.data as T;
    const response = await fetch(`${BASE_URL}${path}`, {
      headers: { "X-Auth-Token": this.token, Accept: "application/json" },
      signal: AbortSignal.timeout(12_000)
    });
    if (!response.ok) {
      const message = response.status === 429 ? "Football data provider rate limit reached" :
        response.status === 403 ? "Competition or resource is not included in the provider plan" :
        `Football data provider returned HTTP ${response.status}`;
      throw Object.assign(new Error(message), { statusCode: response.status === 429 ? 503 : response.status });
    }
    const data = await response.json() as T;
    this.cache.set(path, { expiresAt: Date.now() + this.ttlMs, data });
    return data;
  }

  async getMatches(options: { dateFrom?: string; dateTo?: string; competition?: string } = {}): Promise<NormalizedMatch[]> {
    const params = new URLSearchParams();
    if (options.dateFrom) params.set("dateFrom", options.dateFrom);
    if (options.dateTo) params.set("dateTo", options.dateTo);
    const code = options.competition?.toUpperCase();
    const path = code && ALLOWED_COMPETITIONS.includes(code as CompetitionCode)
      ? `/competitions/${code}/matches?${params}`
      : `/matches?${params}`;
    const payload = await this.request<{ matches?: Json[] }>(path);
    return (payload.matches ?? []).map((m): NormalizedMatch => ({
      id: String(m.id),
      competition: { code: m.competition?.code ?? "", name: m.competition?.name ?? "Unknown competition" },
      utcDate: m.utcDate,
      status: normalizeStatus(m.status),
      minute: m.minute ?? null,
      matchday: m.matchday ?? null,
      homeTeam: { id: m.homeTeam?.id ?? 0, name: m.homeTeam?.name ?? "TBD", shortName: m.homeTeam?.shortName ?? m.homeTeam?.name ?? "TBD", crest: m.homeTeam?.crest ?? null },
      awayTeam: { id: m.awayTeam?.id ?? 0, name: m.awayTeam?.name ?? "TBD", shortName: m.awayTeam?.shortName ?? m.awayTeam?.name ?? "TBD", crest: m.awayTeam?.crest ?? null },
      score: {
        home: m.score?.fullTime?.home ?? null, away: m.score?.fullTime?.away ?? null,
        halfTimeHome: m.score?.halfTime?.home ?? null, halfTimeAway: m.score?.halfTime?.away ?? null
      }
    }));
  }

  async getStandings(competition: string): Promise<NormalizedStandingRow[]> {
    const code = competition.toUpperCase();
    if (!ALLOWED_COMPETITIONS.includes(code as CompetitionCode)) throw Object.assign(new Error("Unsupported competition code"), { statusCode: 400 });
    const payload = await this.request<{ standings?: Json[] }>(`/competitions/${code}/standings`);
    const table = (payload.standings ?? []).find((s) => s.type === "TOTAL") ?? payload.standings?.[0];
    return (table?.table ?? []).map((row): NormalizedStandingRow => ({
      position: row.position, team: { id: row.team?.id ?? 0, name: row.team?.name ?? "Unknown", crest: row.team?.crest ?? null },
      playedGames: row.playedGames ?? 0, won: row.won ?? 0, draw: row.draw ?? 0, lost: row.lost ?? 0,
      points: row.points ?? 0, goalsFor: row.goalsFor ?? 0, goalsAgainst: row.goalsAgainst ?? 0, goalDifference: row.goalDifference ?? 0
    }));
  }

  async getCompetitions() {
    const payload = await this.request<{ competitions?: Json[] }>("/competitions");
    return (payload.competitions ?? [])
      .filter((c) => ALLOWED_COMPETITIONS.includes(c.code as CompetitionCode))
      .map((c) => ({ code: c.code, name: c.name, area: c.area?.name ?? "", emblem: c.emblem ?? null }));
  }
}
