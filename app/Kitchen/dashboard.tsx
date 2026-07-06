import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useApp } from "../../context/AppContext";

export default function KitchenDashboard({ navigation }: any) {
  const router = useRouter();
  const { orders: appOrders, setOrders } = useApp();

  const orders = useMemo(() => appOrders ?? [], [appOrders]);

  const markAsReady = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "Ready" } : o)),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topCardPanel}>
        <Text style={styles.panelMainTitle}>Kitchen Dashboard</Text>

        <View style={styles.metricRow}>
          <View style={styles.metricBox}>
            <Ionicons
              name="time-outline"
              size={20}
              color="#FFF"
              style={styles.metricIcon}
            />
            <Text style={styles.countNumber}>
              {orders.filter((o) => o.status === "Pending").length}
            </Text>
            <Text style={styles.countLabel}>Pending</Text>
          </View>

          <View style={styles.metricBox}>
            <Ionicons
              name="checkmark-done-outline"
              size={20}
              color="#FFF"
              style={styles.metricIcon}
            />
            <Text style={styles.countNumber}>
              {orders.filter((o) => o.status === "Preparing").length}
            </Text>
            <Text style={styles.countLabel}>Preparing</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 24,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.ticketCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardIdText}>{item.id}</Text>
                <Text style={styles.cardTableText}>{item.table}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Ionicons
                  name="restaurant-outline"
                  size={12}
                  color="#FF9F43"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>

            <Text style={styles.itemsBlockText}>
              {Array.isArray((item as any).items)
                ? (item as any).items
                    .map((it: any) => `${it.quantity}× ${it.name}`)
                    .join("\n")
                : (item as any).items}
            </Text>

            {item.status !== "Ready" && (
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => markAsReady(item.id)}
              >
                <Text style={styles.actionBtnText}>Mark as Ready</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => router.push("/Kitchen/orders")}
        >
          <Ionicons name="document-text-outline" size={22} color="#FFF" />
          <Text style={styles.bottomTabTextActive}>Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => router.push("/Kitchen/profile")}
        >
          <Ionicons name="person-circle-outline" size={22} color="#FFF" />
          <Text style={styles.bottomTabText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  topCardPanel: {
    backgroundColor: "#1976D2",
    padding: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginHorizontal: 12,
    marginTop: 8,
  },
  panelMainTitle: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 24,
  },
  metricRow: {
    flexDirection: "row",
    gap: 16,
  },
  metricBox: {
    flex: 1,
    backgroundColor: "#42A5F5",
    borderRadius: 16,
    padding: 16,
  },
  metricIcon: {
    marginBottom: 4,
  },
  countNumber: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "700",
  },
  countLabel: {
    color: "#E3F2FD",
    fontSize: 14,
    marginTop: 2,
  },
  ticketCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardIdText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
  },
  cardTableText: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF3E0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FF9800",
  },
  itemsBlockText: {
    fontSize: 15,
    color: "#475569",
    marginVertical: 16,
    lineHeight: 22,
  },
  actionBtn: {
    backgroundColor: "#42A5F5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#42A5F5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  actionBtnText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 15,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: "#0D47A1",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  bottomTab: {
    alignItems: "center",
    justifyContent: "center",
  },
  bottomTabTextActive: {
    color: "#FFF",
    fontSize: 11,
    marginTop: 2,
    fontWeight: "500",
  },
  bottomTabText: {
    color: "#90CAF9",
    fontSize: 11,
    marginTop: 2,
    fontWeight: "500",
  },
});
