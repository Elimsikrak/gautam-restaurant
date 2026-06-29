import { useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
// 1. Import useRouter from expo-router for back navigation
import { useRouter } from "expo-router";

// Mock data reflecting your exact UI designs and Nepali Currency (RS)
const INITIAL_ORDERS = [
  {
    id: "ORD001",
    table: "Table 5",
    items: "2× Momo\n1× Lemonade",
    time: "10 min ago",
    status: "Preparing",
    price: "RS 550",
  },
  {
    id: "ORD002",
    table: "Table 2",
    items: "1× Buffalo wings\n2× Tuborg",
    time: "25 min ago",
    status: "Served",
    price: "RS 849",
  },
  {
    id: "ORD003",
    table: "Table 7",
    items: "1× Biryani\n1× Momo\n1× Mango Shake",
    time: "1 hour ago",
    status: "Ready",
    price: "RS 940",
  },
  {
    id: "ORD004",
    table: "Table 3",
    items: "1× JD",
    time: "2 hours ago",
    status: "Cancelled",
    price: "RS 850",
  },
];

const FILTER_TABS = ["All", "Preparing", "Served", "Ready"];

export default function OrdersScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("All");

  // Filter logic based on top status pill bars
  const filteredOrders = INITIAL_ORDERS.filter((order) => {
    if (activeTab === "All") return true;
    return order.status.toLowerCase() === activeTab.toLowerCase();
  });

  // Dynamic styling colors helper matching your layout visual guidelines
  const getStatusStyles = (status: string) => {
    switch (status) {
      case "Preparing":
        return { bg: "#FFEFE6", text: "#FF7A30", icon: "🍳 " };
      case "Served":
        return { bg: "#EBF3FF", text: "#2F80ED", icon: "🔹 " };
      case "Ready":
        return { bg: "#E6F9F0", text: "#27AE60", icon: "✅ " };
      default:
        return { bg: "#FFEBEB", text: "#EB5757", icon: "❌ " }; // Cancelled
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header Navigation Section */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()} // Safely returns back to the kitchen dashboard
          activeOpacity={0.7}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={styles.titleBadge}>
          <Text style={styles.titleText}>orders</Text>
        </View>
      </View>

      {/* Horizontal Status Filter Tabs */}
      <View style={styles.tabContainer}>
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tabButton, isActive && styles.activeTabButton]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Filtered Orders List Feed */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const badge = getStatusStyles(item.status);
          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View>
                  <Text style={styles.orderId}>{item.id}</Text>
                  <Text style={styles.tableText}>{item.table}</Text>
                </View>
                <Text style={styles.timeText}>🕒 {item.time}</Text>
              </View>

              <Text style={styles.itemsText}>{item.items}</Text>

              <View style={styles.cardFooter}>
                <View
                  style={[styles.statusBadge, { backgroundColor: badge.bg }]}
                >
                  <Text style={[styles.statusText, { color: badge.text }]}>
                    {badge.icon}
                    {item.status}
                  </Text>
                </View>
                <Text style={styles.priceText}>{item.price}</Text>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7FAFC",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    marginRight: 16,
    paddingVertical: 4,
  },
  backArrow: {
    fontSize: 26,
    color: "#0047BA",
    fontWeight: "bold",
  },
  titleBadge: {
    backgroundColor: "#0047BA",
    paddingHorizontal: 28,
    paddingVertical: 6,
    borderRadius: 24,
  },
  titleText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
    textTransform: "lowercase",
  },

  // Status filter pill navigation layout
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  activeTabButton: {
    backgroundColor: "#0047BA",
    borderColor: "#0047BA",
  },
  tabText: {
    color: "#4A5568",
    fontWeight: "600",
    fontSize: 13,
  },
  activeTabText: {
    color: "#FFF",
  },

  // Interactive Card Ticket layout
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#A0AEC0",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1A202C",
  },
  tableText: {
    fontSize: 14,
    color: "#718096",
    marginTop: 2,
    fontWeight: "500",
  },
  timeText: {
    fontSize: 12,
    color: "#718096",
    fontWeight: "500",
  },
  itemsText: {
    fontSize: 14,
    color: "#2D3748",
    lineHeight: 22,
    marginBottom: 16,
    fontWeight: "500",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "700",
  },
  priceText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1A202C",
  },
});
