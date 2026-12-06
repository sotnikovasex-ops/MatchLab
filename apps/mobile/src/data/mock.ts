export type Match = {
  id: string; league: string; time: string; status: "live" | "upcoming" | "finished";
  home: string; away: string; homeScore?: number; awayScore?: number; minute?: string;
};

export const matches: Match[] = [
  { id: "m1", league: "Англия · Премьер-лига", time: "LIVE", status: "live", home: "Арсенал", away: "Челси", homeScore: 2, awayScore: 1, minute: "67′" },
  { id: "m2", league: "Испания · Ла Лига", time: "LIVE", status: "live", home: "Реал Мадрид", away: "Севилья", homeScore: 1, awayScore: 0, minute: "54′" },
  { id: "m3", league: "Италия · Серия А", time: "20:45", status: "upcoming", home: "Интер", away: "Ювентус" },
  { id: "m4", league: "Германия · Бундеслига", time: "21:30", status: "upcoming", home: "Бавария", away: "Боруссия Д" },
  { id: "m5", league: "Лига чемпионов", time: "Завершён", status: "finished", home: "ПСЖ", away: "Барселона", homeScore: 2, awayScore: 2 }
];

export const tournaments = [
  { id: "epl", name: "Премьер-лига", country: "Англия", emblem: "🏴", teams: 20 },
  { id: "laliga", name: "Ла Лига", country: "Испания", emblem: "🇪🇸", teams: 20 },
  { id: "seriea", name: "Серия А", country: "Италия", emblem: "🇮🇹", teams: 20 },
  { id: "bundesliga", name: "Бундеслига", country: "Германия", emblem: "🇩🇪", teams: 18 },
  { id: "ligue1", name: "Лига 1", country: "Франция", emblem: "🇫🇷", teams: 18 },
  { id: "ucl", name: "Лига чемпионов", country: "Европа", emblem: "⭐", teams: 36 }
];

export const headlines = [
  { id: "n1", category: "АНАЛИТИКА", title: "Гонка за чемпионство: кто лучше готов к решающему отрезку сезона?", source: "MatchLab · 12 минут назад" },
  { id: "n2", category: "ТРАНСФЕРЫ", title: "Главные трансферные слухи недели: обзор европейских лиг", source: "MatchLab · 1 час назад" },
  { id: "n3", category: "СТАТИСТИКА", title: "Какие команды создают больше всего голевых моментов?", source: "MatchLab · 3 часа назад" }
];
