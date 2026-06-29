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
  BillDetails: undefined;
  PrintReceipt: undefined;
  ShareBill: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "PrintReceipt">;

export default function PrintReceipt({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.closeBtn}
        >
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Receipt</Text>
        <TouchableOpacity style={styles.topPrintBtn}>
          <Text style={styles.topPrintText}>Print</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.receiptPaper}>
          <Text style={styles.brandIcon}>🍴</Text>
          <Text style={styles.brandName}>TABLA</Text>
          <Text style={styles.brandMeta}>
            123 Espresso Street, Central Square{"\n"}Phone: +977525-4321
          </Text>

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
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Table:</Text>
              <Text style={styles.metaValue}>1</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.metaLabel}>Waiter:</Text>
              <Text style={styles.metaValue}>Sita</Text>
            </View>
          </View>

          <View style={styles.dividerLine} />

          <Text style={styles.roundHeading}>ROUND 1</Text>
          <View style={styles.receiptItem}>
            <Text style={styles.itemTitle}>Momo Steamed (2x)</Text>
            <Text style={styles.itemCost}>$17.00</Text>
          </View>
          <View style={styles.receiptItem}>
            <Text style={styles.itemTitle}>Coke 500ml (3x)</Text>
            <Text style={styles.itemCost}>$8.25</Text>
          </View>

          <Text style={styles.roundHeading}>ROUND 2</Text>
          <View style={styles.receiptItem}>
            <Text style={styles.itemTitle}>Chili Chicken (1x)</Text>
            <Text style={styles.itemCost}>$14.50</Text>
          </View>

          <View style={styles.dividerLine} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>$64.25</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>VAT (10%)</Text>
            <Text style={styles.summaryValue}>$6.43</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Grand Total</Text>
            <Text style={styles.grandValue}>$70.68</Text>
          </View>

          {/* QR Container */}
          <View style={styles.qrContainer}>
            <Text style={styles.qrLabel}>Feedback & Payment</Text>
            <View style={styles.qrBox}>
              <Text style={styles.qrMock}>[ QR Code Box ]</Text>
            </View>
            <Text style={styles.thankYou}>"Thank you for dining with us!"</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footers */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>🖨️ Print Receipt</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => navigation.navigate("ShareBill")}
        >
          <Text style={styles.secondaryButtonText}>Share Digital Bill</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E2EEF8" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFF",
  },
  closeBtn: { padding: 4 },
  closeText: { fontSize: 20, color: "#334155" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#1E293B" },
  topPrintBtn: {
    backgroundColor: "#0052A3",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  topPrintText: { color: "#FFF", fontSize: 13, fontWeight: "600" },
  scrollContent: { padding: 16 },
  receiptPaper: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  brandIcon: { fontSize: 28, marginBottom: 4 },
  brandName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1E293B",
    letterSpacing: 1,
  },
  brandMeta: {
    fontSize: 11,
    color: "#64748B",
    textAlign: "center",
    marginVertical: 6,
    lineHeight: 14,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 8,
  },
  metaLabel: { fontSize: 11, color: "#94A3B8" },
  metaValue: { fontSize: 12, fontWeight: "600", color: "#334155" },
  dividerLine: {
    width: "100%",
    borderBottomWidth: 1,
    borderColor: "#E2E8F0",
    marginVertical: 12,
    borderStyle: "dashed",
  },
  roundHeading: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0052A3",
    alignSelf: "flex-start",
    marginVertical: 6,
  },
  receiptItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 3,
  },
  itemTitle: { fontSize: 13, color: "#334155" },
  itemCost: { fontSize: 13, fontWeight: "600", color: "#1E293B" },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 3,
  },
  summaryLabel: { fontSize: 13, color: "#64748B" },
  summaryValue: { fontSize: 13, color: "#334155" },
  grandValue: { fontSize: 15, fontWeight: "700", color: "#0052A3" },
  qrContainer: { alignItems: "center", marginTop: 20 },
  qrLabel: { fontSize: 12, fontWeight: "600", color: "#475569" },
  qrBox: {
    width: 100,
    height: 100,
    backgroundColor: "#1E293B",
    borderRadius: 8,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  qrMock: { color: "#FFF", fontSize: 10 },
  thankYou: { fontSize: 12, fontStyle: "italic", color: "#64748B" },
  footer: { padding: 12, backgroundColor: "#FFF" },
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
