export type ProviderMatchStatus = "scheduled" | "live" | "finished" | "postponed" | "cancelled";

export interface NormalizedMatch {
  id: string;
  competition: { code: string; name: string };
  utcDate: string;
  status: ProviderMatchStatus;
  minute: number | null;
  matchday: number | null;
  homeTeam: { id: number; name: string; shortName: string; crest: string | null };
  awayTeam: { id: number; name: string; shortName: string; crest: string | null };
  score: { home: number | null; away: number | null; halfTimeHome: number | null; halfTimeAway: number | null };
}

export interface NormalizedStandingRow {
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
}

export interface FootballProvider {
  getMatches(options?: { dateFrom?: string; dateTo?: string; competition?: string }): Promise<NormalizedMatch[]>;
  getStandings(competition: string): Promise<NormalizedStandingRow[]>;
  getCompetitions(): Promise<Array<{ code: string; name: string; area: string; emblem: string | null }>>;
}
