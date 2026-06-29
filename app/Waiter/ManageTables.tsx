import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = (width - 44) / 2;

const TABLES_DATA = [
  { id: "1", name: "Table 1", seats: 2, status: "Occupied" },
  { id: "2", name: "Table 2", seats: 2, status: "Available" },
  { id: "3", name: "Table 3", seats: 2, status: "Occupied" },
  { id: "4", name: "Table 4", seats: 2, status: "Occupied" },
  { id: "5", name: "Table 5", seats: 2, status: "Reserved" },
  { id: "6", name: "Table 6", seats: 2, status: "Occupied" },
  { id: "7", name: "Table 7", seats: 2, status: "Occupied" },
  { id: "8", name: "Table 8", seats: 2, status: "Occupied" },
];

export default function ManageTables() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

  // Handle data filtering dynamically based on selection
  const filteredData = TABLES_DATA.filter((table) => {
    if (activeFilter === "All") return true;
    return table.status === activeFilter;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <MaterialIcons name="arrow-back" size={24} color="#1565C0" />
        </TouchableOpacity>

        <View style={styles.titleBadge}>
          <Text style={styles.titleText}>Tables</Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => router.replace("/Waiter/login")}
          activeOpacity={0.7}
        >
          <MaterialIcons name="logout" size={20} color="#1565C0" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subHeading}>Manage tables and orders</Text>

      {/* Filter Row */}
      <View style={styles.filterContainer}>
        {["All", "Available", "Occupied", "Reserved"].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterChip,
              activeFilter === filter && styles.activeFilterChip,
            ]}
            onPress={() => setActiveFilter(filter)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.filterChipText,
                activeFilter === filter && styles.activeFilterChipText,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tables Grid */}
      <FlatList
        data={filteredData}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.tableCard}>
            <View style={styles.cardHeaderRow}>
              <MaterialIcons name="grid-on" size={24} color="#42A5F5" />
              <View style={styles.tableMeta}>
                <Text style={styles.tableName}>{item.name}</Text>
                <Text style={styles.tableSeats}>{item.seats} seats</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.newOrderBtn}
              onPress={() => router.push("/Waiter/MenuCatalog")}
              activeOpacity={0.7}
            >
              <Text style={styles.newOrderText}>New Order</Text>
            </TouchableOpacity>

            <View
              style={[
                styles.statusBadge,
                item.status === "Available" && styles.statusAvailable,
                item.status === "Reserved" && styles.statusReserved,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  item.status === "Available" && styles.statusTextAvailable,
                  item.status === "Reserved" && styles.statusTextReserved,
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EBF3FE" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  titleBadge: {
    backgroundColor: "#1565C0",
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderRadius: 20,
  },
  titleText: { color: "#FFF", fontWeight: "700", fontSize: 18 },
  logoutButton: { flexDirection: "row", alignItems: "center" },
  logoutText: {
    color: "#1565C0",
    fontWeight: "600",
    marginLeft: 6,
    fontSize: 15,
  },
  subHeading: {
    fontSize: 15,
    color: "#555",
    paddingHorizontal: 16,
    marginTop: 16,
  },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 14,
    marginBottom: 8,
    justifyContent: "space-between",
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#E0E8F5",
  },
  activeFilterChip: { backgroundColor: "#1565C0", borderColor: "#1565C0" },
  filterChipText: { fontSize: 13, color: "#555", fontWeight: "500" },
  activeFilterChipText: { color: "#FFF", fontWeight: "600" },
  gridContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24 },
  columnWrapper: { justifyContent: "space-between", marginBottom: 16 },
  tableCard: {
    width: ITEM_WIDTH,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    // Deep shadows to match image_f4e587.png
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  cardHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginBottom: 14,
  },
  tableMeta: { marginLeft: 10 },
  tableName: { fontSize: 16, fontWeight: "700", color: "#42A5F5" },
  tableSeats: { fontSize: 12, color: "#777", marginTop: 2 },
  newOrderBtn: {
    backgroundColor: "#E8F4FD",
    width: "100%",
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  newOrderText: { color: "#42A5F5", fontSize: 13, fontWeight: "600" },
  statusBadge: {
    backgroundColor: "#FFEBEE",
    width: "100%",
    paddingVertical: 6,
    borderRadius: 10,
    alignItems: "center",
  },
  statusAvailable: { backgroundColor: "#E8F5E9" },
  statusReserved: { backgroundColor: "#FFF3E0" },
  statusText: { color: "#EF5350", fontSize: 12, fontWeight: "700" },
  statusTextAvailable: { color: "#4CAF50" },
  statusTextReserved: { color: "#FF9800" },
});
