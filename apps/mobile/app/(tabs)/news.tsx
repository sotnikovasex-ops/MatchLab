import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { headlines } from "@/data/mock";
import { colors } from "@/theme/colors";

export default function NewsScreen() {
  return <ScrollView style={styles.page} contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>БУДЬ В КУРСЕ</Text><Text style={styles.title}>Новости</Text>
    <View style={styles.feature}><View style={styles.featureIcon}><Ionicons name="analytics" size={27} color={colors.primary} /></View><Text style={styles.featureTag}>MATCHLAB INSIGHT</Text><Text style={styles.featureTitle}>Футбол — это больше, чем счёт</Text><Text style={styles.featureText}>Разбираем матчи через цифры, форму и ключевые показатели.</Text></View>
    {headlines.map(item => <View key={item.id} style={styles.card}><Text style={styles.category}>{item.category}</Text><Text style={styles.headline}>{item.title}</Text><Text style={styles.source}>{item.source}</Text></View>)}
    <Text style={styles.note}>Лента пока демонстрационная. Подключение новостных источников — следующий этап.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background }, content: { padding: 18, paddingTop: 24 },
  eyebrow: { color: colors.primary, fontWeight: "800", fontSize: 10, letterSpacing: 1.3 }, title: { color: colors.text, fontSize: 28, fontWeight: "900", marginTop: 6, marginBottom: 18 },
  feature: { backgroundColor: "#EAF2FF", borderRadius: 20, padding: 19, marginBottom: 16 }, featureIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", marginBottom: 15 },
  featureTag: { color: colors.primary, fontSize: 9, fontWeight: "900", letterSpacing: 1 }, featureTitle: { color: colors.text, fontSize: 19, fontWeight: "900", marginTop: 7 }, featureText: { color: colors.secondary, fontSize: 12, lineHeight: 18, marginTop: 7 },
  card: { backgroundColor: colors.surface, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 10 },
  category: { color: colors.primary, fontSize: 9, fontWeight: "900", letterSpacing: 1 }, headline: { color: colors.text, fontSize: 14, fontWeight: "800", lineHeight: 20, marginTop: 8 }, source: { color: colors.muted, fontSize: 10, marginTop: 10 },
  note: { color: colors.muted, fontSize: 10, textAlign: "center", marginTop: 8, marginBottom: 22 }
});
