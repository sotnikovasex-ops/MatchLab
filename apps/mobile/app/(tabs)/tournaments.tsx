import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { tournaments as demoTournaments } from "@/data/mock";
import { fetchCompetitions, type ApiCompetition } from "@/data/api";
import { colors } from "@/theme/colors";

export default function TournamentsScreen() {
  const [apiCompetitions, setApiCompetitions] = useState<ApiCompetition[] | null>(null);
  useEffect(() => { let active = true; fetchCompetitions().then((data) => { if (active && data) setApiCompetitions(data); }); return () => { active = false; }; }, []);
  const items = apiCompetitions?.map((item) => ({ id: item.code, name: item.name, country: item.area, emblem: "⚽", teams: "Данные API" })) ?? demoTournaments;
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>СЕЗОН 2026/27</Text><Text style={styles.title}>Турниры</Text>
    <Text style={styles.description}>Следи за таблицами, результатами и формой команд в главных лигах.</Text>
    {items.map((t) => <View key={t.id} style={styles.card}>
      <View style={styles.emblem}><Text style={styles.flag}>{t.emblem}</Text></View>
      <View style={styles.info}><Text style={styles.name}>{t.name}</Text><Text style={styles.country}>{t.country} · {t.teams === "Данные API" ? t.teams : `${t.teams} команд`}</Text></View>
      <Ionicons name="chevron-forward" color={colors.muted} size={19} />
    </View>)}
  </ScrollView>;
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 18, paddingTop: 24 },
  eyebrow: { color: colors.primary, fontWeight: "800", fontSize: 10, letterSpacing: 1.3 }, title: { color: colors.text, fontSize: 28, fontWeight: "900", marginTop: 6 },
  description: { color: colors.secondary, fontSize: 13, lineHeight: 19, marginTop: 7, marginBottom: 22 },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 15, flexDirection: "row", alignItems: "center", marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  emblem: { width: 46, height: 46, borderRadius: 14, backgroundColor: colors.surfaceMuted, alignItems: "center", justifyContent: "center" },
  flag: { fontSize: 23 }, info: { flex: 1, marginLeft: 13 }, name: { color: colors.text, fontWeight: "800", fontSize: 14 }, country: { color: colors.secondary, fontSize: 11, marginTop: 4 }
});
