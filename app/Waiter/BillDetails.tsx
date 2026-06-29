import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type RootStackParamList = {
  WaiterDashboard: undefined;
  BillDetails: { tableId?: string; billId?: string };
  PrintReceipt: undefined;
  ShareBill: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "BillDetails">;

export default function BillDetails({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        ></TouchableOpacity>
        <Text style={styles.headerTitle}>Table 1 • Bill Detail</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Payment Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusLeft}>
            <Text style={styles.statusIcon}>📋</Text>
            <View>
              <Text style={styles.statusLabel}>Payment Status:</Text>
              <Text style={styles.statusValueUnpaid}>UNPAID</Text>
            </View>
          </View>
          <View style={styles.badgeDue}>
            <Text style={styles.badgeText}>DUE NOW</Text>
          </View>
        </View>

        {/* Round 1 Summary */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🥣 Round 1 Summary</Text>
            <Text style={styles.statusTagServed}>Served</Text>
          </View>
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>Momo Steamed</Text>
              <Text style={styles.itemSub}>2 x $8.50</Text>
            </View>
            <Text style={styles.itemPrice}>$17.00</Text>
          </View>
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>Coke 500ml</Text>
              <Text style={styles.itemSub}>3 x $2.75</Text>
            </View>
            <Text style={styles.itemPrice}>$8.25</Text>
          </View>
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>Chowmein Veg</Text>
              <Text style={styles.itemSub}>1 x $8.00</Text>
            </View>
            <Text style={styles.itemPrice}>$8.00</Text>
          </View>
          <View style={styles.dividerDot} />
          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalLabel}>Subtotal Round 1</Text>
            <Text style={styles.subtotalPrice}>$33.25</Text>
          </View>
        </View>

        {/* Round 2 Summary */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🍳 Round 2 Summary</Text>
            <Text style={styles.statusTagKitchen}>In Kitchen</Text>
          </View>
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>Chili Chicken</Text>
              <Text style={styles.itemSub}>1 x $14.50</Text>
            </View>
            <Text style={styles.itemPrice}>$14.50</Text>
          </View>
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>Veg Momo</Text>
              <Text style={styles.itemSub}>1 x $9.50</Text>
            </View>
            <Text style={styles.itemPrice}>$9.50</Text>
          </View>
          <View style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>Fresh Lime</Text>
              <Text style={styles.itemSub}>1 x $7.00</Text>
            </View>
            <Text style={styles.itemPrice}>$7.00</Text>
          </View>
          <View style={styles.dividerDot} />
          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalLabel}>Subtotal Round 2</Text>
            <Text style={styles.subtotalPrice}>$31.00</Text>
          </View>
        </View>

        {/* Tax & Charges */}
        <View style={styles.sectionCard}>
          <Text style={styles.taxHeading}>TAX & CHARGES</Text>
          <View style={styles.taxRow}>
            <Text style={styles.taxLabel}>VAT (10%)</Text>
            <Text style={styles.taxValue}>$6.43</Text>
          </View>
          <View style={styles.taxRow}>
            <Text style={styles.taxLabel}>Service Charge</Text>
            <TouchableOpacity style={styles.addChargeBtn}>
              <Text style={styles.addChargeText}>+ Add Charge</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Grand Total */}
        <View style={styles.grandTotalCard}>
          <View>
            <Text style={styles.totalLabel}>GRAND TOTAL</Text>
            <Text style={styles.totalAmount}>$70.68</Text>
          </View>
          <View style={styles.itemsBadge}>
            <Text style={styles.itemsBadgeText}>6 Items total</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>💳 Proceed to Payment</Text>
        </TouchableOpacity>
        {/* keeping payment modal here*/}

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation?.navigate?.("PrintReceipt")}
        >
          <Text style={styles.secondaryButtonText}>🖨️ Print Bill</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F7FA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderColor: "#E5E9F0",
  },
  backButton: { marginRight: 16 },
  headerArrow: { fontSize: 22, color: "#0052A3", fontWeight: "bold" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#0052A3" },
  scrollContent: { padding: 12 },
  statusCard: {
    flexDirection: "row",
    backgroundColor: "#FEECEB",
    padding: 12,
    borderRadius: 8,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  statusLeft: { flexDirection: "row", alignItems: "center" },
  statusIcon: { fontSize: 20, marginRight: 8 },
  statusLabel: { fontSize: 13, color: "#C92519" },
  statusValueUnpaid: { fontSize: 15, fontWeight: "700", color: "#C92519" },
  badgeDue: {
    backgroundColor: "#C92519",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
  },
  badgeText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  sectionCard: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E9F0",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: "600", color: "#334155" },
  statusTagServed: {
    backgroundColor: "#E0EBFF",
    color: "#0052A3",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
    overflow: "hidden",
  },
  statusTagKitchen: {
    backgroundColor: "#FFEAD2",
    color: "#B45309",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    fontSize: 12,
    overflow: "hidden",
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  itemName: { fontSize: 14, fontWeight: "600", color: "#1E293B" },
  itemSub: { fontSize: 12, color: "#64748B", marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: "600", color: "#1E293B" },
  dividerDot: {
    borderStyle: "dashed",
    borderWidth: 0.5,
    borderColor: "#CBD5E1",
    marginVertical: 8,
  },
  subtotalRow: { flexDirection: "row", justifyContent: "space-between" },
  subtotalLabel: { fontSize: 12, color: "#64748B" },
  subtotalPrice: { fontSize: 13, fontWeight: "600", color: "#1E293B" },
  taxHeading: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    marginBottom: 8,
  },
  taxRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 4,
  },
  taxLabel: { fontSize: 13, color: "#475569" },
  taxValue: { fontSize: 13, fontWeight: "600", color: "#1E293B" },
  addChargeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: "#E0EBFF",
    borderRadius: 4,
  },
  addChargeText: { color: "#0052A3", fontSize: 12, fontWeight: "600" },
  grandTotalCard: {
    flexDirection: "row",
    backgroundColor: "#0052A3",
    padding: 16,
    borderRadius: 8,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  totalLabel: { color: "#BFDBFE", fontSize: 11, fontWeight: "600" },
  totalAmount: { color: "#FFF", fontSize: 26, fontWeight: "700", marginTop: 4 },
  itemsBadge: {
    backgroundColor: "#1D4ED8",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  itemsBadgeText: { color: "#FFF", fontSize: 12 },
  footer: {
    padding: 12,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderColor: "#E5E9F0",
  },
  primaryButton: {
    backgroundColor: "#0052A3",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 8,
  },
  primaryButtonText: { color: "#FFF", fontWeight: "600", fontSize: 15 },
  secondaryButton: {
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 6,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0052A3",
  },
  secondaryButtonText: { color: "#0052A3", fontWeight: "600", fontSize: 15 },
});
