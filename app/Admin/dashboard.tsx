import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const CARD_WIDTH = (width - 44) / 2;

export default function AdminDashboard({ navigation }: any) {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Welcome Back Banner */}
        <View style={styles.heroBanner}>
          <Text style={styles.heroTitle}>Welcome Back !</Text>
          <Text style={styles.heroSubtitle}>Ready to serve great food 🍳</Text>
        </View>

        {/* Operational Statistics Cards */}
        <View style={styles.statsCardContainer}>
          <View style={styles.statInlineRow}>
            <View style={styles.iconCircleBg}>
              <Ionicons name="cash-outline" size={20} color="#2E7D32" />
            </View>
            <Text style={styles.statLabelText}>Today Sales</Text>
            <Text style={styles.statValueText}>Rs 2145</Text>
          </View>

          <View style={styles.statInlineRow}>
            <View style={styles.iconCircleBg}>
              <Ionicons
                name="document-text-outline"
                size={20}
                color="#1565C0"
              />
            </View>
            <Text style={styles.statLabelText}>Active Orders</Text>
            <Text style={styles.statValueText}>12</Text>
          </View>

          <View style={styles.statInlineRow}>
            <View style={styles.iconCircleBg}>
              <Ionicons name="pie-chart-outline" size={20} color="#C62828" />
            </View>
            <Text style={styles.statLabelText}>Tables Occupied</Text>
            <Text style={styles.statValueText}>5/7</Text>
          </View>
        </View>

        {/* Quick Actions Grid Panel Layout */}
        <Text style={styles.sectionHeadingText}>Quick Actions</Text>
        <View style={styles.actionGridRow}>
          <TouchableOpacity
            style={styles.gridActionItem}
            onPress={() => router.push("/Admin/ManageMenu")}
          >
            <MaterialCommunityIcons
              name="silverware-fork-knife"
              size={32}
              color="#FFF"
            />
            <Text style={styles.gridActionLabelText}>Manage Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.gridActionItem}
            onPress={() => router.push("/Admin/ManageUsers")}
          >
            <Ionicons name="people" size={32} color="#FFF" />
            <Text style={styles.gridActionLabelText}>Manage Users</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.gridActionItem}
            onPress={() => router.push("/Waiter/ManageTables")}
          >
            <FontAwesome5 name="table" size={28} color="#FFF" />
            <Text style={styles.gridActionLabelText}>Manage Tables</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.gridActionItem}
            onPress={() => router.push("/Admin/Reports")}
          >
            <Ionicons name="bar-chart" size={32} color="#FFF" />
            <Text style={styles.gridActionLabelText}>Reports</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Operational Activity List */}
        <Text style={styles.sectionHeadingText}>Recent Activity</Text>
        <View style={styles.recentItemRow}>
          <View style={styles.activityNumberBadge}>
            <Text style={styles.badgeText}>1</Text>
          </View>
          <View style={styles.activityInfoMetaBlock}>
            <Text style={styles.activityHeaderTitle}>Table 5</Text>
            <Text style={styles.activityTimeSubText}>10 min ago</Text>
          </View>
          <View style={styles.rightPriceStatusBlock}>
            <Text style={styles.activityPriceText}>Rs 125</Text>
            <Text style={styles.completedStatusLabelText}>Completed</Text>
          </View>
        </View>

        <View style={styles.recentItemRow}>
          <View style={styles.activityNumberBadge}>
            <Text style={styles.badgeText}>2</Text>
          </View>
          <View style={styles.activityInfoMetaBlock}>
            <Text style={styles.activityHeaderTitle}>Table 2</Text>
            <Text style={styles.activityTimeSubText}>25 min ago</Text>
          </View>
          <View style={styles.rightPriceStatusBlock}>
            <Text style={styles.activityPriceText}>Rs 89</Text>
            <Text style={styles.completedStatusLabelText}>Completed</Text>
          </View>
        </View>
      </ScrollView>

      {/* Persistent Base Global Navigation Footer */}
      <View style={styles.bottomTabBarContainer}>
        <TouchableOpacity style={styles.activeTabItem}>
          <Ionicons name="grid" size={20} color="#FFF" />
          <Text style={styles.tabBarLabelText}>Table</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/Admin/ManageMenu")}
          style={styles.inactiveTabItem}
        >
          <Ionicons name="book-outline" size={20} color="#B3E5FC" />
          <Text style={styles.inactiveTabBarLabelText}>Menus</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/Admin/Reports")}
          style={styles.inactiveTabItem}
        >
          <Ionicons name="stats-chart-outline" size={20} color="#B3E5FC" />
          <Text style={styles.inactiveTabBarLabelText}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push("/Admin/CafeSetting")}
          style={styles.inactiveTabItem}
        >
          <Ionicons name="settings-outline" size={20} color="#B3E5FC" />
          <Text style={styles.inactiveTabBarLabelText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EDF4FC" },
  scrollContainer: { paddingBottom: 100 },
  heroBanner: {
    backgroundColor: "#1976D2",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
  },
  heroTitle: { fontSize: 24, fontWeight: "800", color: "#FFF" },
  heroSubtitle: { fontSize: 13, color: "#E0E0E0", marginTop: 4 },
  statsCardContainer: {
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 16,
    padding: 16,
    elevation: 4,
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  statInlineRow: { flexDirection: "row", alignItems: "center" },
  iconCircleBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  statLabelText: { fontSize: 14, fontWeight: "600", color: "#475569", flex: 1 },
  statValueText: { fontSize: 15, fontWeight: "700", color: "#0F172A" },
  sectionHeadingText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
    marginLeft: 16,
    marginTop: 24,
    marginBottom: 12,
  },
  actionGridRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    justifyContent: "space-between",
  },
  gridActionItem: {
    width: CARD_WIDTH,
    height: 110,
    backgroundColor: "#2196F3",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },
  gridActionLabelText: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 10,
  },
  recentItemRow: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  activityNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: { fontWeight: "700", color: "#64748B" },
  activityInfoMetaBlock: { marginLeft: 12, flex: 1 },
  activityHeaderTitle: { fontSize: 14, fontWeight: "700", color: "#1E293B" },
  activityTimeSubText: { fontSize: 11, color: "#94A3B8", marginTop: 2 },
  rightPriceStatusBlock: { alignItems: "flex-end" },
  activityPriceText: { fontSize: 14, fontWeight: "700", color: "#1E293B" },
  completedStatusLabelText: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "600",
    marginTop: 2,
  },
  bottomTabBarContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#1976D2",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  activeTabItem: { alignItems: "center", justifyContent: "center" },
  inactiveTabItem: { alignItems: "center", justifyContent: "center" },
  tabBarLabelText: {
    color: "#FFF",
    fontSize: 10,
    marginTop: 4,
    fontWeight: "600",
  },
  inactiveTabBarLabelText: { color: "#B3E5FC", fontSize: 10, marginTop: 4 },
});
