import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";

export default function FavoritesScreen() {
  return <View style={styles.page}>
    <View style={styles.icon}><Ionicons name="star" size={28} color={colors.accent} /></View>
    <Text style={styles.title}>Избранное</Text>
    <Text style={styles.description}>Добавляй любимые команды и турниры — важные матчи и результаты будут собраны здесь.</Text>
    <View style={styles.hint}><Ionicons name="information-circle-outline" size={17} color={colors.primary} /><Text style={styles.hintText}>Нажми на звёздочку рядом с командой или турниром, чтобы сохранить её.</Text></View>
  </View>;
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center", padding: 30 },
  icon: { width: 68, height: 68, borderRadius: 22, backgroundColor: "#FFF7DF", alignItems: "center", justifyContent: "center", marginBottom: 17 },
  title: { color: colors.text, fontSize: 22, fontWeight: "900" }, description: { color: colors.secondary, textAlign: "center", fontSize: 13, lineHeight: 20, marginTop: 9 },
  hint: { flexDirection: "row", gap: 8, alignItems: "flex-start", backgroundColor: colors.primarySoft, padding: 13, borderRadius: 13, marginTop: 22 },
  hintText: { flex: 1, color: colors.secondary, fontSize: 11, lineHeight: 16 }
});
