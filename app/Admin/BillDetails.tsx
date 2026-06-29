import { ArrowLeft, Plus, Printer, Smartphone } from "lucide-react-native";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function BillDetails() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <ArrowLeft color="#1E3A8A" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Table 1 • Bill Detail</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Payment Status banner */}
        <View style={styles.statusBanner}>
          <View>
            <Text style={styles.statusLabel}>Payment Status:</Text>
            <Text style={styles.statusUnpaid}>UNPAID</Text>
          </View>
          <View style={styles.dueBadge}>
            <Text style={styles.dueText}>DUE NOW</Text>
          </View>
        </View>

        {/* Round 1 Summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.sectionTitle}>✓ Round 1 Summary</Text>
            <Text style={styles.statusTextDone}>Served</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Momo Steamed {"\n"}
              <Text style={styles.itemQty}>2 x $8.50</Text>
            </Text>
            <Text style={styles.itemPrice}>$17.00</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Coke 500ml {"\n"}
              <Text style={styles.itemQty}>3 x $2.75</Text>
            </Text>
            <Text style={styles.itemPrice}>$8.25</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Chowmein Veg {"\n"}
              <Text style={styles.itemQty}>1 x $8.00</Text>
            </Text>
            <Text style={styles.itemPrice}>$8.00</Text>
          </View>
          <View style={styles.dividerDashed} />
          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalLabel}>Subtotal Round 1</Text>
            <Text style={styles.subtotalLabel}>$33.25</Text>
          </View>
        </View>

        {/* Round 2 Summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.sectionTitle}>🫕 Round 2 Summary</Text>
            <Text style={styles.statusTextPending}>In Kitchen</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Chili Chicken {"\n"}
              <Text style={styles.itemQty}>1 x $14.50</Text>
            </Text>
            <Text style={styles.itemPrice}>$14.50</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Veg Momo {"\n"}
              <Text style={styles.itemQty}>1 x $9.50</Text>
            </Text>
            <Text style={styles.itemPrice}>$9.50</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Fresh Lime {"\n"}
              <Text style={styles.itemQty}>1 x $7.00</Text>
            </Text>
            <Text style={styles.itemPrice}>$7.00</Text>
          </View>
          <View style={styles.dividerDashed} />
          <View style={styles.subtotalRow}>
            <Text style={styles.subtotalLabel}>Subtotal Round 2</Text>
            <Text style={styles.subtotalLabel}>$31.00</Text>
          </View>
        </View>

        {/* Tax & Charges */}
        <View style={styles.card}>
          <Text style={styles.taxTitle}>TAX & CHARGES</Text>
          <View style={styles.itemRow}>
            <Text style={styles.taxLabel}>VAT (10%)</Text>
            <Text style={styles.itemPrice}>$6.43</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.taxLabel}>Service Charge</Text>
            <TouchableOpacity style={styles.addChargeBtn}>
              <Plus size={14} color="#1E3A8A" />
              <Text style={styles.addChargeText}>Add Charge</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Grand Total Footer Card */}
        <View style={styles.grandTotalCard}>
          <View>
            <Text style={styles.grandTotalLabel}>GRAND TOTAL</Text>
            <Text style={styles.grandTotalAmount}>$70.68</Text>
          </View>
          <View style={styles.itemCountBadge}>
            <Text style={styles.itemCountText}>6 Items total</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.btnPrimary}>
          <Smartphone color="#FFF" size={20} style={styles.btnIcon} />
          <Text style={styles.btnPrimaryText}>Proceed to Payment</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnSecondary}>
          <Printer color="#1E3A8A" size={20} style={styles.btnIcon} />
          <Text style={styles.btnSecondaryText}>Print Bill</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFF",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#1E293B" },
  scrollContent: { padding: 16 },
  statusBanner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FEE2E2",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  statusLabel: { fontSize: 12, color: "#991B1B", fontWeight: "500" },
  statusUnpaid: { fontSize: 18, fontWeight: "800", color: "#DC2626" },
  dueBadge: {
    backgroundColor: "#DC2626",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  dueText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  card: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: "700", color: "#1E3A8A" },
  statusTextDone: { color: "#64748B", fontSize: 12, fontWeight: "500" },
  statusTextPending: {
    color: "#3B82F6",
    fontSize: 12,
    fontWeight: "500",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 6,
  },
  itemName: { fontSize: 14, color: "#1E293B", fontWeight: "600" },
  itemQty: { fontSize: 12, color: "#64748B", fontWeight: "400" },
  itemPrice: { fontSize: 14, fontWeight: "700", color: "#1E293B" },
  dividerDashed: {
    borderStyle: "dashed",
    borderWidth: 0.5,
    borderColor: "#CBD5E1",
    marginVertical: 12,
  },
  subtotalRow: { flexDirection: "row", justifyContent: "space-between" },
  subtotalLabel: { fontSize: 13, color: "#64748B", fontWeight: "500" },
  taxTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    marginBottom: 8,
  },
  taxLabel: { fontSize: 14, color: "#475569" },
  addChargeBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addChargeText: {
    color: "#1E3A8A",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 4,
  },
  grandTotalCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1E3A8A",
    padding: 20,
    borderRadius: 12,
  },
  grandTotalLabel: { color: "#93C5FD", fontSize: 12, fontWeight: "600" },
  grandTotalAmount: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 4,
  },
  itemCountBadge: {
    backgroundColor: "#172554",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  itemCountText: { color: "#93C5FD", fontSize: 12, fontWeight: "500" },
  footer: {
    padding: 16,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  btnPrimary: {
    flexDirection: "row",
    backgroundColor: "#1E3A8A",
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  btnPrimaryText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  btnSecondary: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E3A8A",
  },
  btnSecondaryText: { color: "#1E3A8A", fontSize: 16, fontWeight: "700" },
  btnIcon: { marginRight: 8 },
});
