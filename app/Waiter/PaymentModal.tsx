import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type PaymentMethod = "cash" | "card" | "qr";
type QrProvider = "eSewa" | "Khalti" | "Bank QR";

interface PaymentModalProps {
  isVisible: boolean;
  onClose: () => void;
  tableId?: string;
  amount?: number;
  onPaymentSuccess?: (method: string) => void;
}

export default function PaymentModal({
  isVisible,
  onClose,
  tableId = "Table T3",
  amount = 1255,
  onPaymentSuccess,
}: PaymentModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("qr");
  const [qrProvider, setQrProvider] = useState<QrProvider>("eSewa");
  const [timeLeft, setTimeLeft] = useState<number>(600); // 10 minutes

  // Reset modal state on visibility change
  useEffect(() => {
    if (isVisible) {
      setStep(1);
      setSelectedMethod("qr");
      setQrProvider("eSewa");
      setTimeLeft(600);
    }
  }, [isVisible]);

  // QR Expiration countdown timer
  useEffect(() => {
    if (step !== 2 || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [step, timeLeft]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleProceed = () => {
    if (selectedMethod === "qr") {
      setStep(2);
    } else {
      handleComplete(selectedMethod.toUpperCase());
    }
  };

  const handleComplete = (finalMethod: string) => {
    if (onPaymentSuccess) {
      onPaymentSuccess(finalMethod);
    } else {
      Alert.alert("Payment Success", `Payment processed via ${finalMethod}`);
      onClose?.();
    }
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.modalContainer}>
          {/* STEP 1: SELECT PAYMENT METHOD */}
          {step === 1 && (
            <View style={styles.contentWrapper}>
              <View style={styles.header}>
                <View>
                  <Text style={styles.title}>Select payment method</Text>
                  <Text style={styles.subtitle}>
                    {tableId} · Rs. {amount.toLocaleString()}
                  </Text>
                </View>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.optionsList}>
                <TouchableOpacity
                  style={[
                    styles.methodCard,
                    selectedMethod === "cash" && styles.selectedCard,
                  ]}
                  onPress={() => setSelectedMethod("cash")}
                >
                  <View style={styles.row}>
                    <Text style={styles.cardIcon}>💵</Text>
                    <Text style={styles.cardText}>Cash</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.methodCard,
                    selectedMethod === "card" && styles.selectedCard,
                  ]}
                  onPress={() => setSelectedMethod("card")}
                >
                  <View style={styles.row}>
                    <Text style={styles.cardIcon}>💳</Text>
                    <Text style={styles.cardText}>Card</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.methodCard,
                    selectedMethod === "qr" && styles.selectedCard,
                  ]}
                  onPress={() => setSelectedMethod("qr")}
                >
                  <View style={styles.row}>
                    <Text style={styles.cardIcon}>📱</Text>
                    <Text style={styles.cardText}>eSewa / QR</Text>
                  </View>
                  <View style={styles.badgeRow}>
                    <View style={styles.fastBadge}>
                      <Text style={styles.badgeText}>FAST</Text>
                    </View>
                    <View style={styles.checkCircle}>
                      <Text style={styles.checkText}>✓</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              <Text style={styles.secureText}>
                Payments are processed securely through the TablaPOS terminal.
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleProceed}
              >
                <Text style={styles.primaryButtonText}>Proceed to Payment</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* STEP 2: QR DISPLAY */}
          {step === 2 && (
            <View style={styles.contentWrapper}>
              <View style={styles.headerSquare}>
                <TouchableOpacity
                  onPress={() => setStep(1)}
                  style={styles.backButton}
                >
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
                <Text style={styles.headerSquareTitle}>Payment</Text>
                <View style={{ width: 24 }} />
              </View>

              <View style={styles.amountContainer}>
                <Text style={styles.amountSub}>Amount to pay</Text>
                <Text style={styles.amountMain}>
                  Rs. {amount.toLocaleString()}
                </Text>
                <Text style={styles.amountSub}>{tableId}</Text>
              </View>

              <View style={styles.tabContainer}>
                {(["eSewa", "Khalti", "Bank QR"] as QrProvider[]).map(
                  (provider) => (
                    <TouchableOpacity
                      key={provider}
                      style={[
                        styles.tabButton,
                        qrProvider === provider && styles.tabButtonActive,
                      ]}
                      onPress={() => setQrProvider(provider)}
                    >
                      <Text
                        style={[
                          styles.tabText,
                          qrProvider === provider && styles.tabTextActive,
                        ]}
                      >
                        {provider}
                      </Text>
                    </TouchableOpacity>
                  ),
                )}
              </View>

              <View style={styles.qrCard}>
                <Text style={styles.scanToPay}>Scan to pay</Text>
                <View style={styles.qrFrame}>
                  <Image
                    source={{
                      uri: `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${qrProvider}-Pay-${amount}`,
                    }}
                    style={styles.qrImage}
                  />
                </View>
                <Text style={styles.providerId}>
                  {qrProvider} ID: 9841-XXXXXX
                </Text>
                <Text style={styles.timerText}>
                  Valid for {formatTime(timeLeft)} min
                </Text>
              </View>

              <View style={styles.loaderContainer}>
                <ActivityIndicator size="small" color="#024196" />
                <Text style={styles.loaderText}>Waiting for payment...</Text>
              </View>

              <View style={styles.footerActionContainer}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={() => handleComplete(`QR (${qrProvider})`)}
                >
                  <Text style={styles.primaryButtonText}>
                    Confirm payment received
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: "80%",
  },
  contentWrapper: {
    padding: 24,
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  headerSquare: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerSquareTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E293B",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },
  closeButton: {
    backgroundColor: "#E2E8F0",
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  backButton: {
    padding: 4,
  },
  closeText: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "600",
  },
  optionsList: {
    gap: 12,
    marginBottom: 24,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 14,
    padding: 18,
    justifyContent: "space-between",
  },
  selectedCard: {
    borderColor: "#024196",
    backgroundColor: "#F0F6FF",
    borderWidth: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardIcon: {
    fontSize: 22,
    marginRight: 14,
  },
  cardText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#334155",
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  fastBadge: {
    backgroundColor: "#00D1FF",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "800",
  },
  checkCircle: {
    backgroundColor: "#EFF6FF",
    borderColor: "#2563EB",
    borderWidth: 1,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  checkText: {
    color: "#2563EB",
    fontSize: 12,
    fontWeight: "700",
  },
  secureText: {
    fontSize: 12,
    textAlign: "center",
    color: "#2563EB",
    lineHeight: 18,
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  primaryButton: {
    backgroundColor: "#024196",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    width: "100%",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  amountContainer: {
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  amountSub: {
    fontSize: 13,
    color: "#64748B",
  },
  amountMain: {
    fontSize: 32,
    fontWeight: "700",
    color: "#024196",
    marginVertical: 4,
  },
  tabContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
  },
  tabButtonActive: {
    backgroundColor: "#3b82f6",
  },
  tabText: {
    fontSize: 14,
    color: "#475569",
    fontWeight: "500",
  },
  tabTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  qrCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 24,
    alignItems: "center",
  },
  scanToPay: {
    fontSize: 14,
    color: "#94A3B8",
    marginBottom: 16,
  },
  qrFrame: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    marginBottom: 16,
  },
  qrImage: {
    width: 160,
    height: 160,
  },
  providerId: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },
  timerText: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 6,
  },
  loaderContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginVertical: 24,
  },
  loaderText: {
    color: "#64748B",
    fontSize: 14,
  },
  footerActionContainer: {
    gap: 12,
    marginTop: "auto",
  },
  cancelButton: {
    paddingVertical: 12,
    alignItems: "center",
  },
  cancelButtonText: {
    color: "#64748B",
    fontSize: 15,
    fontWeight: "500",
  },
});
