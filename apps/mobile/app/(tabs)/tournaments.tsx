import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { tournaments as demoTournaments } from "@/data/mock";
import { fetchCompetitions, fetchStandings, type ApiCompetition, type ApiStandingRow } from "@/data/api";
import { colors } from "@/theme/colors";

export default function TournamentsScreen() {
  const [apiCompetitions, setApiCompetitions] = useState<ApiCompetition[] | null>(null);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [standings, setStandings] = useState<ApiStandingRow[] | null>(null);
  const [loadingTable, setLoadingTable] = useState(false);
  useEffect(() => {
    let active = true;
    fetchCompetitions().then(data => { if (active && data) setApiCompetitions(data); });
    return () => { active = false; };
  }, []);
  const items = apiCompetitions?.map(item => ({ id: item.code, name: item.name, country: item.area, emblem: "⚽", teams: "Данные API" })) ?? demoTournaments;

  async function toggleCompetition(code: string) {
    if (selectedCode === code) { setSelectedCode(null); setStandings(null); return; }
    setSelectedCode(code); setStandings(null); setLoadingTable(true);
    const rows = await fetchStandings(code);
    setStandings(rows); setLoadingTable(false);
  }

  return <ScrollView style={styles.page} contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>СЕЗОН 2026/27</Text><Text style={styles.title}>Турниры</Text>
    <Text style={styles.description}>Открой турнир, чтобы посмотреть актуальную турнирную таблицу.</Text>
    {items.map(t => <View key={t.id}>
      <Pressable onPress={() => toggleCompetition(t.id)} style={styles.card}>
        <View style={styles.emblem}><Text style={styles.flag}>{t.emblem}</Text></View>
        <View style={styles.info}><Text style={styles.name}>{t.name}</Text><Text style={styles.country}>{t.country} · {typeof t.teams === "string" ? t.teams : `${t.teams} команд`}</Text></View>
        <Ionicons name={selectedCode === t.id ? "chevron-up" : "chevron-forward"} color={colors.muted} size={19} />
      </Pressable>
      {selectedCode === t.id && <View style={styles.tableCard}>
        {loadingTable ? <Text style={styles.tableMessage}>Загружаем таблицу…</Text> : standings ? <>
          <View style={styles.tableHeader}><Text style={styles.pos}>#</Text><Text style={styles.club}>Клуб</Text><Text style={styles.stat}>И</Text><Text style={styles.stat}>В</Text><Text style={styles.stat}>Н</Text><Text style={styles.stat}>П</Text><Text style={styles.points}>О</Text></View>
          {standings.map(row => <View key={row.team.id} style={styles.tableRow}>
            <Text style={styles.pos}>{row.position}</Text><Text numberOfLines={1} style={styles.clubName}>{row.team.name}</Text>
            <Text style={styles.stat}>{row.playedGames}</Text><Text style={styles.stat}>{row.won}</Text><Text style={styles.stat}>{row.draw}</Text><Text style={styles.stat}>{row.lost}</Text><Text style={styles.points}>{row.points}</Text>
          </View>)}
        </> : <Text style={styles.tableMessage}>Таблица недоступна. Настрой API-токен football-data.org на сервере и подключи приложение к MatchLab API.</Text>}
      </View>}
    </View>)}
  </ScrollView>;
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 18, paddingTop: 24, paddingBottom: 30 },
  eyebrow: { color: colors.primary, fontWeight: "800", fontSize: 10, letterSpacing: 1.3 }, title: { color: colors.text, fontSize: 28, fontWeight: "900", marginTop: 6 },
  description: { color: colors.secondary, fontSize: 13, lineHeight: 19, marginTop: 7, marginBottom: 22 },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 15, flexDirection: "row", alignItems: "center", marginBottom: 8, borderWidth: 1, borderColor: colors.border },
  emblem: { width: 46, height: 46, borderRadius: 14, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center" },
  flag: { fontSize: 23 }, info: { flex: 1, marginLeft: 13 }, name: { color: colors.text, fontWeight: "800", fontSize: 14 }, country: { color: colors.secondary, fontSize: 11, marginTop: 4 },
  tableCard: { backgroundColor: colors.surface, borderRadius: 14, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  tableHeader: { flexDirection: "row", alignItems: "center", paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  tableRow: { flexDirection: "row", alignItems: "center", paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.border },
  pos: { width: 22, color: colors.secondary, fontSize: 10, textAlign: "center" },
  club: { flex: 1, color: colors.secondary, fontSize: 10, fontWeight: "700" }, clubName: { flex: 1, color: colors.text, fontSize: 11, fontWeight: "600" },
  stat: { width: 23, color: colors.secondary, fontSize: 10, textAlign: "center" }, points: { width: 25, color: colors.text, fontSize: 11, textAlign: "center", fontWeight: "900" },
  tableMessage: { color: colors.secondary, fontSize: 11, lineHeight: 17, padding: 5 }
});
