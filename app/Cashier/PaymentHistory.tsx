import { useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const DUMMY_HISTORY = [
  {
    id: "1",
    name: "Nitin Sarki",
    date: "2025-03-12 1:30 p.m",
    amount: "3200",
    method: "eSewa",
  },
  {
    id: "2",
    name: "Ninja sathy",
    date: "2025-03-12 1:30 p.m",
    amount: "2200",
    method: "IME Pay",
  },
  {
    id: "3",
    name: "Bishal Tamrakar",
    date: "2025-03-12 1:30 p.m",
    amount: "3520",
    method: "eSewa",
  },
];

export default function PaymentHistoryScreen() {
  const [filter, setFilter] = useState("Today");

  return (
    <SafeAreaView style={styles.container}>
      {/* Pills Navigation */}
      <View style={styles.filterRow}>
        {["Today", "7 days", "1 month"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.pill, filter === type && styles.activePill]}
            onPress={() => setFilter(type)}
          >
            <Text
              style={[
                styles.pillText,
                filter === type && styles.activePillText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Transaction List */}
      <FlatList
        data={DUMMY_HISTORY}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.historyCard}>
            <View style={styles.avatarMock} />
            <View style={styles.infoCol}>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
            <Text style={styles.amountText}>NRs. {item.amount}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ebf3fa", padding: 16 },
  filterRow: { flexDirection: "row", marginBottom: 16 },
  pill: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#cbd5e1",
  },
  activePill: { backgroundColor: "#0066cc", borderColor: "#0066cc" },
  pillText: { color: "#475569", fontSize: 13 },
  activePillText: { color: "#fff", fontWeight: "bold" },
  historyCard: {
    flexDirection: "row",
    backgroundColor: "#e2f7f0",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  avatarMock: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#cbd5e1",
    marginRight: 12,
  },
  infoCol: { flex: 1 },
  nameText: { fontWeight: "bold", color: "#1e293b", fontSize: 14 },
  dateText: { color: "#64748b", fontSize: 11, marginTop: 2 },
  amountText: { fontWeight: "bold", color: "#0f172a", fontSize: 14 },
});
