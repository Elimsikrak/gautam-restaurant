import { ArrowLeft, CheckCircle2 } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function QRPaymentScreen({ route, navigation }: any) {
  // Safe extraction defaults fallback validation variables
  const { amount = "0.00", wallet = "Digital Wallet" } = route.params || {};
  const [paymentStatus, setPaymentStatus] = useState<"waiting" | "confirmed">(
    "waiting",
  );

  useEffect(() => {
    // Mimic real-time webhook socket pooling validation updates
    const timer = setTimeout(() => {
      setPaymentStatus("confirmed");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Target Nav Return Stack Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#334155" size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gateway Execution</Text>
      </View>

      <View style={styles.invoiceBox}>
        <Text style={styles.subtext}>Amount to pay</Text>
        <Text style={styles.amountDisplay}>Rs. {amount}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{wallet}</Text>
        </View>
      </View>

      {/* QR Node Simulation Container */}
      <View style={styles.qrWorkspace}>
        {paymentStatus === "waiting" ? (
          <View style={styles.qrCenterWrapper}>
            {/* Mock QR graphic mapping block box framework elements */}
            <View style={styles.mockQRGraphic}>
              <View style={[styles.cornerSquare, { top: 10, left: 10 }]} />
              <View style={[styles.cornerSquare, { top: 10, right: 10 }]} />
              <View style={[styles.cornerSquare, { bottom: 10, left: 10 }]} />
              <View style={styles.qrInnerTargetDot} />
            </View>
            <Text style={styles.walletMetaText}>
              {wallet} Merchant ID: 9841-XXXXXX
            </Text>
            <Text style={styles.expiryTimerText}>Expires in 10:00 min</Text>
          </View>
        ) : (
          <View style={styles.successStateWrapper}>
            <CheckCircle2 size={64} color="#16a34a" />
            <Text style={styles.successText}>
              Payment Verified Successfully
            </Text>
          </View>
        )}
      </View>

      {/* Bottom Interface Interactions Layer Footer */}
      <View style={styles.footerActions}>
        <TouchableOpacity
          style={[
            styles.primaryActionBtn,
            paymentStatus === "waiting" && styles.disabledBtn,
          ]}
          disabled={paymentStatus === "waiting"}
          onPress={() => navigation.navigate("BillingDashboard")}
        >
          <Text style={styles.primaryActionText}>Confirm Payment Received</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryCancelBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.secondaryCancelText}>Cancel Transaction</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", padding: 20 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 16,
    color: "#334155",
  },
  invoiceBox: {
    backgroundColor: "#e0f2fe",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  subtext: { color: "#0369a1", fontSize: 14, fontWeight: "500" },
  amountDisplay: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0369a1",
    marginVertical: 6,
  },
  badge: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: { color: "#0369a1", fontSize: 12, fontWeight: "bold" },
  qrWorkspace: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  qrCenterWrapper: { alignItems: "center" },
  mockQRGraphic: {
    width: 200,
    height: 200,
    borderWidth: 8,
    borderColor: "#1e293b",
    borderRadius: 12,
    padding: 10,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 16,
  },
  cornerSquare: {
    position: "absolute",
    width: 40,
    height: 40,
    backgroundColor: "#1e293b",
  },
  qrInnerTargetDot: {
    width: 30,
    height: 30,
    backgroundColor: "#1e293b",
    borderRadius: 4,
  },
  walletMetaText: { fontSize: 13, color: "#475569", fontWeight: "500" },
  expiryTimerText: { fontSize: 12, color: "#94a3b8", marginTop: 4 },
  successStateWrapper: { alignItems: "center" },
  successText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#16a34a",
    marginTop: 16,
  },
  footerActions: { marginTop: 24 },
  primaryActionBtn: {
    backgroundColor: "#1e40af",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  disabledBtn: { backgroundColor: "#cbd5e1" },
  primaryActionText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  secondaryCancelBtn: { padding: 16, alignItems: "center" },
  secondaryCancelText: { color: "#ef4444", fontWeight: "600", fontSize: 14 },
});
