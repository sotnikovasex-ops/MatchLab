export type MatchStatus = "scheduled" | "live" | "finished" | "postponed";

export interface MatchSummary {
  id: string;
  competitionId: string;
  homeTeam: string;
  awayTeam: string;
  kickoffAt: string;
  status: MatchStatus;
  homeScore: number | null;
  awayScore: number | null;
}

export interface ApiHealth {
  status: "ok";
  service: string;
  timestamp: string;
}
