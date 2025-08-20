import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: () => "🏠" }} />
      <Tabs.Screen name="food" options={{ title: "Food & Drinks", tabBarIcon: () => "🍲" }} />
      <Tabs.Screen name="events" options={{ title: "Events & Festivals", tabBarIcon: () => "🎉" }} />
      <Tabs.Screen name="favorites" options={{ title: "Favorites", tabBarIcon: () => "⭐" }} />
      <Tabs.Screen name="map" options={{ title: "Map", tabBarIcon: () => "🗺️" }} />
    </Tabs>
  );
}
