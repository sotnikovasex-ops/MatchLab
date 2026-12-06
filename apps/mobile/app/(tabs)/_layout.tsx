import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";

const items = [
  { name: "index", title: "Матчи", icon: "football-outline", active: "football" },
  { name: "tournaments", title: "Турниры", icon: "trophy-outline", active: "trophy" },
  { name: "news", title: "Новости", icon: "newspaper-outline", active: "newspaper" },
  { name: "favorites", title: "Избранное", icon: "star-outline", active: "star" }
] as const;

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { height: 66, paddingTop: 8, paddingBottom: 8, borderTopColor: colors.border, backgroundColor: "#FFFFFF" },
      tabBarLabelStyle: { fontSize: 11, fontWeight: "600" }
    }}>
      {items.map((item) => (
        <Tabs.Screen key={item.name} name={item.name} options={{
          title: item.title,
          tabBarIcon: ({ color, size, focused }) => <Ionicons name={(focused ? item.active : item.icon) as any} color={color} size={size} />
        }} />
      ))}
    </Tabs>
  );
}
