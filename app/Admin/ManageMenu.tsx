import { useMemo, useState } from "react";
import {
  Alert,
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

type MenuItem = {
  id: string;
  name: string;
  price: number;
  active: boolean;
};

const initialItems: MenuItem[] = [
  { id: "1", name: "Chicken Momo", price: 180, active: true },
  { id: "2", name: "Veg Momo", price: 180, active: true },
  { id: "3", name: "Dal Bhat", price: 180, active: true },
  { id: "4", name: "Tuborg", price: 180, active: true },
];

export default function ManageMenu({ navigation }: any) {
  const [items, setItems] = useState<MenuItem[]>(initialItems);

  const activeCount = useMemo(
    () => items.filter((i) => i.active).length,
    [items],
  );

  const toggleActive = (id: string) => {
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, active: !x.active } : x)),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack?.()}>
          <Text style={styles.backText}>{"←"}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Manage Menu</Text>
        <View style={styles.rightSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.summaryText}>Active items: {activeCount}</Text>

        <View style={styles.grid}>
          {items.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardPrice}>Rs {item.price}</Text>

              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  item.active ? styles.toggleBtnActive : styles.toggleBtnOff,
                ]}
                onPress={() => toggleActive(item.id)}
              >
                <Text style={styles.toggleBtnText}>
                  {item.active ? "Active" : "Inactive"}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.dangerButton}
          onPress={() =>
            Alert.alert(
              "ManageMenu",
              "This is a minimal placeholder screen so the Admin/dashboard button can navigate successfully.",
            )
          }
        >
          <Text style={styles.dangerButtonText}>Info</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EDF4FC" },
  header: {
    height: 56,
    backgroundColor: "#1976D2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  backText: { color: "#FFF", fontSize: 22, fontWeight: "700" },
  title: { color: "#FFF", fontSize: 18, fontWeight: "700" },
  rightSpacer: { width: 24 },
  scrollContent: { padding: 14, paddingBottom: 100 },
  summaryText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0F172A",
    marginBottom: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#D0E3F7",
  },
  cardName: { fontSize: 14, fontWeight: "700", color: "#1E293B" },
  cardPrice: { marginTop: 6, fontSize: 12, color: "#64748B" },
  toggleBtn: {
    marginTop: 10,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },
  toggleBtnActive: { backgroundColor: "#1976D2" },
  toggleBtnOff: { backgroundColor: "#CBD5E1" },
  toggleBtnText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  dangerButton: {
    marginTop: 10,
    backgroundColor: "#FFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 12,
    alignItems: "center",
  },
  dangerButtonText: { color: "#334155", fontWeight: "700" },
});
