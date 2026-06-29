import { Utensils, X } from "lucide-react-native";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function PrintReceipt() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <X color="#1E293B" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Receipt</Text>
        <TouchableOpacity style={styles.printBtn}>
          <Text style={styles.printBtnText}>Print</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.receiptPaper}>
          {/* Brand Logo & Info */}
          <View style={styles.brandContainer}>
            <View style={styles.logoCircle}>
              <Utensils color="#1E3A8A" size={24} />
            </View>
            <Text style={styles.brandName}>TABLA</Text>
            <Text style={styles.brandDetails}>
              123 Espresso Street, Central Square{"\n"}Phone: +977525-4321
            </Text>
          </View>

          {/* Metadata Grid */}
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Bill No:</Text>
              <Text style={styles.metaValue}>#8842</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.metaLabel}>Date:</Text>
              <Text style={styles.metaValue}>Oct 24, 2023</Text>
            </View>
          </View>
          <View style={[styles.metaRow, { marginTop: 8 }]}>
            <View>
              <Text style={styles.metaLabel}>Table:</Text>
              <Text style={styles.metaValue}>1</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.metaLabel}>Waiter:</Text>
              <Text style={styles.metaValue}>Sita</Text>
            </View>
          </View>

          <View style={styles.solidDivider} />

          {/* Round 1 */}
          <Text style={styles.roundTitle}>ROUND 1</Text>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Momo Steamed{"\n"}
              <Text style={styles.itemQty}>2 x $8.50</Text>
            </Text>
            <Text style={styles.itemPrice}>$17.00</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Coke 500ml{"\n"}
              <Text style={styles.itemQty}>3 x $2.75</Text>
            </Text>
            <Text style={styles.itemPrice}>$8.25</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Chowmein Veg{"\n"}
              <Text style={styles.itemQty}>1 x $8.00</Text>
            </Text>
            <Text style={styles.itemPrice}>$8.00</Text>
          </View>

          {/* Round 2 */}
          <Text style={styles.roundTitle}>ROUND 2</Text>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Chili Chicken{"\n"}
              <Text style={styles.itemQty}>1 x $14.50</Text>
            </Text>
            <Text style={styles.itemPrice}>$14.50</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Veg Momo{"\n"}
              <Text style={styles.itemQty}>1 x $9.50</Text>
            </Text>
            <Text style={styles.itemPrice}>$9.50</Text>
          </View>
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>
              Fresh Lime{"\n"}
              <Text style={styles.itemQty}>1 x $7.00</Text>
            </Text>
            <Text style={styles.itemPrice}>$7.00</Text>
          </View>

          <View style={styles.solidDivider} />

          {/* Totals */}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>$64.25</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>VAT (10%)</Text>
            <Text style={styles.summaryValue}>$6.43</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Service Charge</Text>
            <Text style={styles.summaryValue}>$0.00</Text>
          </View>

          <View style={styles.solidDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.grandLabel}>GRAND TOTAL</Text>
            <Text style={styles.grandValue}>$70.68</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F1F5F9" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFF",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#1E293B" },
  printBtn: {
    backgroundColor: "#1E3A8A",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  printBtnText: { color: "#FFF", fontSize: 12, fontWeight: "600" },
  scrollContent: { padding: 16 },
  receiptPaper: {
    backgroundColor: "#FFF",
    padding: 24,
    borderRadius: 16,
    borderColor: "#E2E8F0",
    borderWidth: 1,
  },
  brandContainer: { alignItems: "center", marginBottom: 24 },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  brandName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1E3A8A",
    letterSpacing: 1,
  },
  brandDetails: {
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    marginTop: 4,
    lineHeight: 16,
  },
  metaRow: { flexDirection: "row", justifyContent: "space-between" },
  metaLabel: { fontSize: 11, color: "#94A3B8", fontWeight: "500" },
  metaValue: {
    fontSize: 13,
    color: "#334155",
    fontWeight: "700",
    marginTop: 2,
  },
  solidDivider: { height: 1, backgroundColor: "#E2E8F0", marginVertical: 16 },
  roundTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#3B82F6",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: 8,
    marginTop: 8,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  itemName: { fontSize: 13, color: "#334155", fontWeight: "600" },
  itemQty: { fontSize: 11, color: "#64748B", fontWeight: "400" },
  itemPrice: { fontSize: 13, fontWeight: "700", color: "#334155" },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  summaryLabel: { fontSize: 13, color: "#64748B" },
  summaryValue: { fontSize: 13, fontWeight: "600", color: "#334155" },
  grandLabel: { fontSize: 14, fontWeight: "800", color: "#1E3A8A" },
  grandValue: { fontSize: 16, fontWeight: "800", color: "#1E3A8A" },
});
