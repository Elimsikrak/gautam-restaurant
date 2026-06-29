import {
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PrintBill() {
  const router = useRouter();
  const safeNavigate = (route: string) => {
    try {
      router.push(route as never);
    } catch {
      // no-op
    }
  };
  const handlePrintAction = () => {
    Alert.alert("Print", "Sending document to printer...");
  };

  return (
    <View style={styles.container}>
      {/* Receipt Title Bar */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerIcon}
        >
          <Ionicons name="close" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Receipt</Text>

        <TouchableOpacity
          style={styles.topPrintBtn}
          onPress={handlePrintAction}
        >
          <Text style={styles.topPrintBtnText}>Print</Text>
        </TouchableOpacity>
      </View>

      {/* Main Document Content */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Restaurant Branding Header */}
        <View style={styles.brandContainer}>
          <View style={styles.logoCircle}>
            <FontAwesome5 name="utensils" size={24} color="#1D60B6" />
          </View>
          <Text style={styles.restaurantName}>TABLA</Text>
          <Text style={styles.restaurantSubText}>
            123 Espresso Street, Central Square
          </Text>
          <Text style={styles.restaurantSubText}>Phone: +977 525-4321</Text>
        </View>

        {/* Invoice Metadata Rows */}
        <View style={styles.metaBlock}>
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

          <View style={[styles.metaRow, { marginTop: 12 }]}>
            <View>
              <Text style={styles.metaLabel}>Table:</Text>
              <Text style={styles.metaValue}>1</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.metaLabel}>Waiter:</Text>
              <Text style={styles.metaValue}>Sita</Text>
            </View>
          </View>
        </View>

        {/* Dashed Separator */}
        <View style={styles.dashedLine} />

        {/* --- ROUND 1 ITEMS --- */}
        <View style={styles.roundBadge}>
          <Text style={styles.roundBadgeText}>ROUND 1</Text>
        </View>

        <View style={styles.itemRow}>
          <View>
            <Text style={styles.itemName}>Momo Steamed</Text>
            <Text style={styles.itemMeta}>2 x $8.50</Text>
          </View>
          <Text style={styles.itemPrice}>$17.00</Text>
        </View>

        <View style={styles.itemRow}>
          <View>
            <Text style={styles.itemName}>Coke 500ml</Text>
            <Text style={styles.itemMeta}>3 x $2.75</Text>
          </View>
          <Text style={styles.itemPrice}>$8.25</Text>
        </View>

        <View style={styles.itemRow}>
          <View>
            <Text style={styles.itemName}>Chowmein Veg</Text>
            <Text style={styles.itemMeta}>1 x $8.00</Text>
          </View>
          <Text style={styles.itemPrice}>$8.00</Text>
        </View>

        {/* --- ROUND 2 ITEMS --- */}
        <View style={[styles.roundBadge, { marginTop: 10 }]}>
          <Text style={styles.roundBadgeText}>ROUND 2</Text>
        </View>

        <View style={styles.itemRow}>
          <View>
            <Text style={styles.itemName}>Chili Chicken</Text>
            <Text style={styles.itemMeta}>1 x $14.50</Text>
          </View>
          <Text style={styles.itemPrice}>$14.50</Text>
        </View>

        <View style={styles.itemRow}>
          <View>
            <Text style={styles.itemName}>Veg Momo</Text>
            <Text style={styles.itemMeta}>1 x $9.50</Text>
          </View>
          <Text style={styles.itemPrice}>$9.50</Text>
        </View>

        <View style={styles.itemRow}>
          <View>
            <Text style={styles.itemName}>Fresh Lime</Text>
            <Text style={styles.itemMeta}>1 x $7.00</Text>
          </View>
          <Text style={styles.itemPrice}>$7.00</Text>
        </View>

        {/* Solid Divider */}
        <View style={styles.solidLine} />

        {/* Breakdown Calculation Costs */}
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

        {/* Grand Total Wrapper */}
        <View style={styles.totalWrapper}>
          <View style={styles.summaryRow}>
            <Text style={styles.grandTotalText}>GRAND TOTAL</Text>
            <Text style={styles.grandTotalText}>$70.68</Text>
          </View>
        </View>

        {/* QR Code and Footer Layout */}
        <View style={styles.footerSection}>
          <Text style={styles.feedbackHeading}>Feedback & Payment</Text>

          <View style={styles.qrWrapper}>
            <FontAwesome5 name="qrcode" size={56} color="#1A1A1A" />
          </View>

          <Text style={styles.greetingText}>
            "Thank you for dining with us!"
          </Text>
        </View>

        {/* Print Receipt Action Trigger */}
        <TouchableOpacity
          style={styles.primaryPrintBtn}
          onPress={() => safeNavigate("PrintReceipt")}
        >
          <MaterialCommunityIcons
            name="printer"
            size={18}
            color="#FFF"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.primaryPrintBtnText}>Print Receipt</Text>
        </TouchableOpacity>

        {/* Share Digital Bill Action Trigger */}
        <TouchableOpacity
          style={styles.secondaryShareBtn}
          onPress={() => safeNavigate("ShareBill")}
        >
          <Ionicons
            name="share-social-outline"
            size={18}
            color="#1D60B6"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.secondaryShareBtnText}>Share Digital Bill</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDF5FD",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: "#E2E8F0",
  },
  headerIcon: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#111" },
  topPrintBtn: {
    backgroundColor: "#1D60B6",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  topPrintBtnText: { color: "#FFF", fontSize: 13, fontWeight: "700" },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  brandContainer: { alignItems: "center", marginBottom: 20 },
  logoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#D6E6FB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F2C59",
    letterSpacing: 1,
  },
  restaurantSubText: {
    fontSize: 11,
    color: "#5C6370",
    marginTop: 3,
    textAlign: "center",
  },
  metaBlock: { marginVertical: 10 },
  metaRow: { flexDirection: "row", justifyContent: "space-between" },
  metaLabel: { fontSize: 11, color: "#7A8294", marginBottom: 2 },
  metaValue: { fontSize: 13, fontWeight: "700", color: "#1A202C" },
  dashedLine: {
    borderStyle: "dashed",
    borderWidth: 0.6,
    borderColor: "#A0AEC0",
    borderRadius: 1,
    marginVertical: 16,
  },
  roundBadge: {
    backgroundColor: "#D6E6FB",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 12,
  },
  roundBadgeText: { fontSize: 11, fontWeight: "700", color: "#1D60B6" },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  itemName: { fontSize: 14, fontWeight: "600", color: "#2D3748" },
  itemMeta: { fontSize: 11, color: "#718096", marginTop: 2 },
  itemPrice: { fontSize: 14, fontWeight: "600", color: "#2D3748" },
  solidLine: { height: 1, backgroundColor: "#CBD5E0", marginVertical: 14 },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  summaryLabel: { fontSize: 13, color: "#4A5568" },
  summaryValue: { fontSize: 13, fontWeight: "600", color: "#2D3748" },
  totalWrapper: {
    borderTopWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: "#0F2C59",
    paddingVertical: 8,
    marginVertical: 12,
  },
  grandTotalText: { fontSize: 15, fontWeight: "800", color: "#0F2C59" },
  footerSection: { alignItems: "center", marginVertical: 24 },
  feedbackHeading: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0F2C59",
    marginBottom: 12,
  },
  qrWrapper: {
    padding: 14,
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  greetingText: {
    fontStyle: "italic",
    fontSize: 12,
    color: "#718096",
    marginTop: 14,
  },
  primaryPrintBtn: {
    backgroundColor: "#1D60B6",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 24,
    marginTop: 10,
  },
  primaryPrintBtnText: { color: "#FFF", fontWeight: "700", fontSize: 14 },
  secondaryShareBtn: {
    backgroundColor: "transparent",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#1D60B6",
    marginTop: 12,
  },
  secondaryShareBtnText: { color: "#1D60B6", fontWeight: "700", fontSize: 14 },
});
