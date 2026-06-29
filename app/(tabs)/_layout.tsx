import { Tabs } from "expo-router";
import { Platform } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true, // Set to false if you want the website to take up the entire screen height
        tabBarStyle: Platform.select({
          ios: { position: "absolute" },
          default: {},
        }),
      }}
    >
      {/* This binds directly to your index.tsx file above */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Web View",
          // You can add your custom tab bar icon configuration here
        }}
      />

      {/* This binds to your second page explore.tsx */}
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
        }}
      />
    </Tabs>
  );
}
