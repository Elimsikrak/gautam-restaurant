import { CheckCircle, X } from "lucide-react-native";
import {
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";

interface QRModalProps {
  isVisible: boolean;
  onClose: () => void;
  amount: string | number;
  walletName: string;
  paymentStatus: "waiting" | "success";
  onConfirmPayment: () => void;
  style?: ViewStyle;
}

export default function QRModal({
  isVisible,
  onClose,
  amount,
  walletName,
  paymentStatus,
  onConfirmPayment,
  style,
}: QRModalProps) {
  return (
    <Modal
      visible={isVisible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalContainer, style]}>
          {/* Header Action Section */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Payment via {walletName}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={20} color="#64748b" />
            </TouchableOpacity>
          </View>

          {/* Invoice Summary Row */}
          <View style={styles.invoiceSummary}>
            <Text style={styles.summaryLabel}>Amount to pay</Text>
            <Text style={styles.summaryAmount}>Rs. {amount}</Text>
          </View>

          {/* Core QR Canvas Logic Content Workspace */}
          <View style={styles.contentBody}>
            {paymentStatus === "waiting" ? (
              <View style={styles.qrWrapper}>
                {/* Simulated Wireframe Matrix QR Graphic Grid */}
                <View style={styles.mockQRCode}>
                  <View style={[styles.qrCornerBlock, { top: 8, left: 8 }]} />
                  <View style={[styles.qrCornerBlock, { top: 8, right: 8 }]} />
                  <View
                    style={[styles.qrCornerBlock, { bottom: 8, left: 8 }]}
                  />
                  <View style={styles.qrCenterTarget} />
                </View>
                <Text style={styles.merchantText}>
                  {walletName} ID: 9841-XXXXXX
                </Text>
                <Text style={styles.timerText}>Valid for 10:00 min</Text>
                <Text style={styles.statusIndicator}>
                  Waiting for payment...
                </Text>
              </View>
            ) : (
              <View style={styles.successWrapper}>
                <CheckCircle size={56} color="#16a34a" />
                <Text style={styles.successTitle}>Payment Received!</Text>
                <Text style={styles.successSubtitle}>
                  Transaction verified clean and complete.
                </Text>
              </View>
            )}
          </View>

          {/* Footer Interactive Actions */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[
                styles.actionBtn,
                paymentStatus === "waiting"
                  ? styles.disabledBtn
                  : styles.activeBtn,
              ]}
              disabled={paymentStatus === "waiting"}
              onPress={onConfirmPayment}
            >
              <Text style={styles.actionBtnText}>Confirm payment received</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContainer: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
  },
  closeButton: {
    padding: 4,
  },
  invoiceSummary: {
    backgroundColor: "#eff6ff",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#2563eb",
    fontWeight: "500",
  },
  summaryAmount: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1d4ed8",
    marginTop: 4,
  },
  contentBody: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 220,
    marginBottom: 20,
  },
  qrWrapper: {
    alignItems: "center",
  },
  mockQRCode: {
    width: 160,
    height: 160,
    borderWidth: 6,
    borderColor: "#0f172a",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 12,
  },
  qrCornerBlock: {
    position: "absolute",
    width: 32,
    height: 32,
    backgroundColor: "#0f172a",
  },
  qrCenterTarget: {
    width: 24,
    height: 24,
    backgroundColor: "#0f172a",
    borderRadius: 2,
  },
  merchantText: {
    fontSize: 13,
    color: "#334155",
    fontWeight: "600",
  },
  timerText: {
    fontSize: 11,
    color: "#94a3b8",
    marginTop: 2,
  },
  statusIndicator: {
    fontSize: 13,
    color: "#64748b",
    fontStyle: "italic",
    marginTop: 12,
  },
  successWrapper: {
    alignItems: "center",
    paddingHorizontal: 10,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16a34a",
    marginTop: 12,
  },
  successSubtitle: {
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
    marginTop: 6,
  },
  footer: {
    gap: 8,
  },
  actionBtn: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  activeBtn: {
    backgroundColor: "#1e3a8a",
  },
  disabledBtn: {
    backgroundColor: "#cbd5e1",
  },
  actionBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  cancelBtn: {
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtnText: {
    color: "#ef4444",
    fontSize: 14,
    fontWeight: "600",
  },
});
