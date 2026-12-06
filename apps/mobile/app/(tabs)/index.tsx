import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { matches as demoMatches, type Match } from "@/data/mock";
import { fetchTodayMatches } from "@/data/api";
import { colors } from "@/theme/colors";

function MatchCard({ match }: { match: (typeof matches)[number] }) {
  const live = match.status === "live";
  return (
    <View style={styles.matchCard}>
      <View style={styles.leagueRow}>
        <Text style={styles.league}>{match.league}</Text>
        <Text style={[styles.time, live && styles.liveText]}>{live ? match.minute : match.time}</Text>
      </View>
      <View style={styles.teams}>
        <View style={styles.team}><View style={styles.crest}><Text style={styles.crestText}>{match.home.slice(0, 1)}</Text></View><Text style={styles.teamName}>{match.home}</Text></View>
        <Text style={styles.score}>{match.homeScore ?? "–"} : {match.awayScore ?? "–"}</Text>
        <View style={styles.team}><View style={styles.crest}><Text style={styles.crestText}>{match.away.slice(0, 1)}</Text></View><Text style={styles.teamName}>{match.away}</Text></View>
      </View>
      {live && <View style={styles.liveLine}><View style={styles.liveDot} /><Text style={styles.liveCaption}>Матч в прямом эфире</Text><Text style={styles.statsLink}>Статистика <Ionicons name="chevron-forward" size={12} /></Text></View>}
    </View>
  );
}

export default function MatchesScreen() {
  const [matches, setMatches] = useState<Match[]>(demoMatches);
  const [usingLiveData, setUsingLiveData] = useState(false);
  useEffect(() => { let active = true; fetchTodayMatches().then((data) => { if (active && data) { setMatches(data); setUsingLiveData(true); } }); return () => { active = false; }; }, []);
  const liveMatches = matches.filter(m => m.status === "live");
  const otherMatches = matches.filter(m => m.status !== "live");
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View><Text style={styles.brand}>MATCH<Text style={styles.brandBlue}>LAB</Text></Text><Text style={styles.subtitle}>Футбол в цифрах</Text></View>
        <View style={styles.headerIcon}><Ionicons name="notifications-outline" size={21} color={colors.text} /></View>
      </View>
      <View style={styles.dateBar}><Text style={styles.dateText}>{new Date().toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" }).toUpperCase()}</Text><Text style={styles.allDates}>Календарь <Ionicons name="calendar-outline" size={13} /></Text></View>
      <View style={styles.sectionTitle}><Text style={styles.heading}>Сейчас в игре</Text><View style={styles.livePill}><View style={styles.liveDot} /><Text style={styles.livePillText}>LIVE</Text></View></View>
      {liveMatches.map(match => <MatchCard key={match.id} match={match} />)}
      <Text style={[styles.heading, { marginTop: 22, marginBottom: 12 }]}>Сегодня</Text>
      {otherMatches.map(match => <MatchCard key={match.id} match={match} />)}
      <Text style={styles.disclaimer}>{usingLiveData ? "Данные: football-data.org" : "Демо-режим · добавь API URL и токен для реальных матчей"}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 18, paddingTop: 16, paddingBottom: 30 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  brand: { fontSize: 23, fontWeight: "900", letterSpacing: 1.2, color: colors.text }, brandBlue: { color: colors.primary },
  subtitle: { fontSize: 12, color: colors.secondary, marginTop: 2 }, headerIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center" },
  dateBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  dateText: { fontSize: 10, fontWeight: "800", letterSpacing: 1, color: colors.secondary }, allDates: { color: colors.primary, fontSize: 12, fontWeight: "700" },
  sectionTitle: { flexDirection: "row", alignItems: "center", gap: 9, marginBottom: 12 }, heading: { color: colors.text, fontSize: 19, fontWeight: "800" },
  livePill: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: colors.liveSoft, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 },
  livePillText: { color: colors.live, fontSize: 10, fontWeight: "900" }, liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.live },
  matchCard: { backgroundColor: colors.surface, borderRadius: 17, padding: 15, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  leagueRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 }, league: { color: colors.secondary, fontSize: 11, fontWeight: "600" },
  time: { color: colors.secondary, fontSize: 11, fontWeight: "700" }, liveText: { color: colors.live },
  teams: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  team: { flex: 1, alignItems: "center", gap: 7 }, crest: { width: 35, height: 35, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: "center", justifyContent: "center" },
  crestText: { color: colors.primary, fontSize: 16, fontWeight: "900" }, teamName: { color: colors.text, fontSize: 12, fontWeight: "700", textAlign: "center" },
  score: { fontSize: 22, fontWeight: "900", color: colors.text, paddingHorizontal: 8, fontVariant: ["tabular-nums"] },
  liveLine: { flexDirection: "row", alignItems: "center", marginTop: 13, paddingTop: 11, borderTopWidth: 1, borderTopColor: colors.border },
  liveCaption: { color: colors.live, fontSize: 10, fontWeight: "600", marginLeft: 6 }, statsLink: { color: colors.primary, fontSize: 10, fontWeight: "700", marginLeft: "auto" },
  disclaimer: { textAlign: "center", color: colors.muted, fontSize: 10, marginTop: 14 }
});
