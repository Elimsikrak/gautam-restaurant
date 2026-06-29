import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import PaymentModal from "./PaymentModal";

export type CartRoundMode = "round1" | "round2" | "combined" | "bill_detail";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  note?: string;
  tag?: string;
}

export default function OrderCart({ navigation }: any) {
  const [mode, setMode] = useState<CartRoundMode>("round1");
  const [successToast, setSuccessToast] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  // Round 1 items state (Reference: image_f5d664.png)
  const [round1Items, setRound1Items] = useState<CartItem[]>([
    {
      id: "r1-1",
      name: "Momo (Veg)",
      price: 400,
      quantity: 2,
      note: "Special Note",
    },
    { id: "r1-2", name: "Coke (Can)", price: 120, quantity: 1 },
    {
      id: "r1-3",
      name: "Chowmein (Egg)",
      price: 200,
      quantity: 1,
      tag: "SPICY",
    },
  ]);

  // Round 2 items state (Reference: image_f5d6bf.png)
  const [round2Items, setRound2Items] = useState<CartItem[]>([
    {
      id: "r2-1",
      name: "Chili Chicken",
      price: 14.5,
      quantity: 1,
      note: "Extra Spicy • Crispy Style",
    },
    {
      id: "r2-2",
      name: "Veg Momo",
      price: 12.0,
      quantity: 1,
      note: "Steam • Jhol Achar",
    },
    {
      id: "r2-3",
      name: "Fresh Lime",
      price: 4.5,
      quantity: 1,
      note: "Soda • Less Ice",
    },
  ]);

  // Navigation state controller back-routes
  const handleBackPress = () => {
    if (mode === "bill_detail") {
      setMode("combined");
    } else if (mode === "combined") {
      setMode("round2");
    } else if (mode === "round2") {
      setMode("round1");
    } else {
      navigation?.goBack();
    }
  };

  // Quantity controllers
  const updateQuantity = (round: 1 | 2, id: string, amount: number) => {
    if (round === 1) {
      setRound1Items((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + amount) }
            : item,
        ),
      );
    } else {
      setRound2Items((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + amount) }
            : item,
        ),
      );
    }
  };

  const deleteItem = (round: 1 | 2, id: string) => {
    if (round === 1) {
      setRound1Items((prev) => prev.filter((item) => item.id !== id));
    } else {
      setRound2Items((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // Calculations
  const r1Subtotal = useMemo(
    () =>
      round1Items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [round1Items],
  );
  const r2Subtotal = useMemo(
    () =>
      round2Items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [round2Items],
  );

  const r1Tax = Math.round(r1Subtotal * 0.1);
  const r1Total = r1Subtotal + r1Tax;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Panel */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBackPress} style={styles.headerBtn}>
          <Ionicons name="arrow-back" size={24} color="#0040A5" />
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>
            {mode === "bill_detail"
              ? "Table 1 • Bill Detail"
              : mode === "combined"
                ? "Table 1 • Combined Cart"
                : "Table 1 — Cart"}
          </Text>
          <Text style={styles.headerSubtitle}>
            {mode === "bill_detail"
              ? ""
              : mode === "combined"
                ? "Waiter: Sita"
                : mode === "round2"
                  ? "Round 2 Order"
                  : "Round 1 Order"}
          </Text>
        </View>

        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="ellipsis-vertical" size={20} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
      >
        {/* ==================== STATE 1: ROUND 1 MODE ==================== */}
        {mode === "round1" && (
          <View>
            {round1Items.map((item) => (
              <View key={item.id} style={styles.cartCard}>
                <View style={styles.cardHeaderRow}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    {item.tag && (
                      <View style={styles.tagBadge}>
                        <Text style={styles.tagText}>{item.tag}</Text>
                      </View>
                    )}
                  </View>
                  <TouchableOpacity onPress={() => deleteItem(1, item.id)}>
                    <Ionicons name="trash-outline" size={20} color="#D32F2F" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemPrice}>Rs. {item.price}</Text>

                <View style={styles.cardActionRow}>
                  <View style={styles.quantitySelector}>
                    <TouchableOpacity
                      onPress={() => updateQuantity(1, item.id, -1)}
                      style={styles.qtyBtn}
                    >
                      <Feather name="minus" size={16} color="#0040A5" />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => updateQuantity(1, item.id, 1)}
                      style={styles.qtyBtn}
                    >
                      <Feather name="plus" size={16} color="#0040A5" />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    style={[
                      styles.noteButton,
                      item.note ? styles.noteButtonActive : null,
                    ]}
                  >
                    <MaterialCommunityIcons
                      name="playlist-edit"
                      size={16}
                      color={item.note ? "#0040A5" : "#555"}
                    />
                    <Text style={styles.noteButtonText}>
                      {item.note ? "Special Note" : "Add Note"}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <TouchableOpacity
              style={styles.addMoreBtn}
              onPress={() => setMode("round2")}
            >
              <Ionicons name="add-circle-outline" size={20} color="#4A5568" />
              <Text style={styles.addMoreText}>Add More Items</Text>
            </TouchableOpacity>

            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Round 1 Subtotal</Text>
                <Text style={styles.summaryValue}>Rs. {r1Subtotal}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tax (10%)</Text>
                <Text style={styles.summaryValue}>Rs. {r1Tax}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>Rs. {r1Total}</Text>
              </View>
            </View>
          </View>
        )}

        {/* ==================== STATE 2: ROUND 2 MODE ==================== */}
        {mode === "round2" && (
          <View>
            <View style={styles.roundLabelContainer}>
              <View style={styles.roundBadge}>
                <Text style={styles.roundBadgeText}>ROUND 2</Text>
              </View>
              <Text style={styles.currentSelectionText}>Current Selection</Text>
              <TouchableOpacity onPress={() => setRound2Items([])}>
                <Text style={styles.clearAllText}>Clear All</Text>
              </TouchableOpacity>
            </View>

            {round2Items.map((item) => (
              <View key={item.id} style={styles.cartCard}>
                <View style={styles.cardHeaderRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    {item.note && (
                      <Text style={styles.itemNoteDetails}>{item.note}</Text>
                    )}
                  </View>
                  <Text style={styles.itemPriceRight}>
                    ${item.price.toFixed(2)}
                  </Text>
                </View>

                <View style={[styles.cardActionRow, { marginTop: 12 }]}>
                  <View style={styles.quantitySelectorCircle}>
                    <TouchableOpacity
                      onPress={() => updateQuantity(2, item.id, -1)}
                      style={styles.qtyBtnCircle}
                    >
                      <Feather name="minus" size={16} color="#0040A5" />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => updateQuantity(2, item.id, 1)}
                      style={styles.qtyBtnCircle}
                    >
                      <Feather name="plus" size={16} color="#0040A5" />
                    </TouchableOpacity>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <TouchableOpacity style={styles.inlineNoteBtn}>
                      <MaterialCommunityIcons
                        name="playlist-edit"
                        size={16}
                        color="#0040A5"
                      />
                      <Text style={styles.inlineNoteText}>Edit Note</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => deleteItem(2, item.id)}>
                      <Ionicons
                        name="trash-outline"
                        size={18}
                        color="#D32F2F"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}

            <View style={styles.summaryBox}>
              <Text style={styles.summaryBoxTitle}>ROUND 2 SUMMARY</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Items Subtotal</Text>
                <Text style={styles.summaryValue}>
                  ${r2Subtotal.toFixed(2)}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tax (8%)</Text>
                <Text style={styles.summaryValue}>
                  ${(r2Subtotal * 0.08).toFixed(2)}
                </Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Round 2 Total</Text>
                <Text style={styles.totalValue}>
                  ${(r2Subtotal * 1.08).toFixed(2)}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.addMoreBtn}
              onPress={() => setMode("combined")}
            >
              <Ionicons name="add-circle-outline" size={20} color="#4A5568" />
              <Text style={styles.addMoreText}>Add More Items</Text>
            </TouchableOpacity>

            <View style={styles.infoAlertBanner}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color="#0056D2"
              />
              <Text style={styles.infoAlertText}>
                Items from Round 1 are already being prepared in the kitchen.
              </Text>
            </View>
          </View>
        )}

        {/* ==================== STATE 3: COMBINED VIEW ==================== */}
        {mode === "combined" && (
          <View>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.combinedSectionTitle}>Round 2 (Pending)</Text>
              <View
                style={[styles.statusBadge, { backgroundColor: "#0056D2" }]}
              >
                <Text style={styles.statusBadgeText}>PENDING KITCHEN</Text>
              </View>
            </View>

            {round2Items.map((item) => (
              <View key={item.id} style={styles.combinedCard}>
                <View style={styles.cardHeaderRow}>
                  <View>
                    <Text style={styles.itemNameCombined}>{item.name}</Text>
                    <Text style={styles.itemPriceCombined}>
                      ${item.price.toFixed(2)}
                    </Text>
                  </View>
                  <View style={styles.quantitySelectorMini}>
                    <TouchableOpacity
                      onPress={() => updateQuantity(2, item.id, -1)}
                      style={styles.qtyMiniBtn}
                    >
                      <Feather name="minus" size={14} color="#555" />
                    </TouchableOpacity>
                    <Text style={styles.qtyMiniText}>{item.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => updateQuantity(2, item.id, 1)}
                      style={styles.qtyMiniBtn}
                    >
                      <Feather name="plus" size={14} color="#555" />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.combinedCardFooter}>
                  <TouchableOpacity style={styles.inlineNoteBtn}>
                    <MaterialCommunityIcons
                      name="playlist-edit"
                      size={16}
                      color="#0040A5"
                    />
                    <Text style={styles.inlineNoteText}>Edit Note</Text>
                  </TouchableOpacity>
                  <Text style={styles.combinedItemTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
              </View>
            ))}

            <View style={[styles.sectionHeaderRow, { marginTop: 20 }]}>
              <Text style={styles.combinedSectionTitle}>Round 1 (Served)</Text>
              <View
                style={[styles.statusBadge, { backgroundColor: "#CBD5E1" }]}
              >
                <Text style={[styles.statusBadgeText, { color: "#475569" }]}>
                  SERVED
                </Text>
              </View>
            </View>

            {/* Table layout matching image_f5d98b.png */}
            <View style={styles.tableContainer}>
              <View style={styles.tableHeader}>
                <Text style={[styles.tableHeaderCell, { flex: 2 }]}>Item</Text>
                <Text
                  style={[
                    styles.tableHeaderCell,
                    { flex: 1, textAlign: "center" },
                  ]}
                >
                  Qty
                </Text>
                <Text
                  style={[
                    styles.tableHeaderCell,
                    { flex: 1, textAlign: "right" },
                  ]}
                >
                  Price
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 2 }]}>
                  Momo Steamed
                </Text>
                <Text
                  style={[styles.tableCell, { flex: 1, textAlign: "center" }]}
                >
                  2
                </Text>
                <Text
                  style={[styles.tableCell, { flex: 1, textAlign: "right" }]}
                >
                  $18.50
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 2 }]}>Coke 500ml</Text>
                <Text
                  style={[styles.tableCell, { flex: 1, textAlign: "center" }]}
                >
                  3
                </Text>
                <Text
                  style={[styles.tableCell, { flex: 1, textAlign: "right" }]}
                >
                  $7.50
                </Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={[styles.tableCell, { flex: 2 }]}>
                  Chowmein Veg
                </Text>
                <Text
                  style={[styles.tableCell, { flex: 1, textAlign: "center" }]}
                >
                  1
                </Text>
                <Text
                  style={[styles.tableCell, { flex: 1, textAlign: "right" }]}
                >
                  $7.25
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* ==================== STATE 4: BILL DETAIL VIEW ==================== */}
        {mode === "bill_detail" && (
          <View>
            <View style={styles.unpaidAlertBox}>
              <MaterialCommunityIcons
                name="card-bulleted-outline"
                size={24}
                color="#B91C1C"
              />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={styles.unpaidTitle}>Payment Status:</Text>
                <Text style={styles.unpaidStatus}>UNPAID</Text>
              </View>
              <View style={styles.dueBadge}>
                <Text style={styles.dueText}>DUE NOW</Text>
              </View>
            </View>

            <Text style={styles.summaryBoxTitle}>Share Digital Bill</Text>
            <TouchableOpacity
              style={styles.secondaryActionButton}
              onPress={() => {
                // expo-router uses file-based routes, but this app is using native-stack.
                // Keep navigation name aligned with the native stack route.
                navigation?.navigate?.("ShareBill");
              }}
            >
              <Text style={styles.secondaryActionText}>Share Digital Bill</Text>
            </TouchableOpacity>

            {/* Bill Details round items boxes matching image_f5d9c9.png */}
            <View style={styles.billRoundSection}>
              <View style={styles.billRoundHeader}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color="#0040A5"
                />
                <Text style={styles.billRoundTitle}>Round 1 Summary</Text>
                <Text style={styles.billRoundStatus}>Served</Text>
              </View>
              <View style={styles.billItemRow}>
                <View>
                  <Text style={styles.billItemName}>Momo Steamed</Text>
                  <Text style={styles.billItemQty}>2 x $8.50</Text>
                </View>
                <Text style={styles.billItemPrice}>$17.00</Text>
              </View>
              <View style={styles.billItemRow}>
                <View>
                  <Text style={styles.billItemName}>Coke 500ml</Text>
                  <Text style={styles.billItemQty}>3 x $2.75</Text>
                </View>
                <Text style={styles.billItemPrice}>$8.25</Text>
              </View>
            </View>

            <View style={styles.grandTotalContainer}>
              <Text style={styles.grandTotalLabel}>GRAND TOTAL</Text>
              <Text style={styles.grandTotalAmount}>$70.68</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Modals / overlays */}
      {isPaymentModalOpen && (
        <PaymentModal
          isVisible={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          tableId="Table 1"
          amount={r1Total + r2Subtotal}
        />
      )}

      {isPrintModalOpen && (
        <View
          style={{
            flex: 1,
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "#FFF",
            zIndex: 999,
          }}
        >
          <PaymentModal
            isVisible={isPaymentModalOpen}
            onClose={() => setIsPaymentModalOpen(false)}
          />
          <TouchableOpacity
            style={{
              position: "absolute",
              top: 30,
              right: 20,
              zIndex: 1000,
              backgroundColor: "#E2E8F0",
              padding: 8,
              borderRadius: 20,
            }}
            onPress={() => setIsPrintModalOpen(false)}
          >
            <Text style={{ fontSize: 16, color: "#64748B", fontWeight: "600" }}>
              ✕
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Footer Actions */}
      <View style={styles.footerContainer}>
        {mode === "round1" && (
          <View>
            <TouchableOpacity
              style={styles.primaryActionButton}
              onPress={() => {
                setSuccessToast(true);
                setTimeout(() => setSuccessToast(false), 3000);
              }}
            >
              <Text style={styles.primaryActionText}>Sent to Kitchen</Text>
            </TouchableOpacity>
            {successToast && (
              <View style={styles.toastNotification}>
                <Text style={styles.toastText}>
                  Order Sent to Kitchen Successfully
                </Text>
              </View>
            )}
          </View>
        )}

        {mode === "round2" && (
          <TouchableOpacity
            style={styles.primaryActionButton}
            onPress={() => setMode("combined")}
          >
            <Text style={styles.primaryActionText}>Review Round 2 Order →</Text>
          </TouchableOpacity>
        )}

        {mode === "combined" && (
          <View style={{ gap: 10 }}>
            <TouchableOpacity
              style={styles.primaryActionButton}
              onPress={() => setMode("bill_detail")}
            >
              <Text style={styles.primaryActionText}>
                Send Round 2 to Kitchen
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryActionButton}
              onPress={() => setMode("bill_detail")}
            >
              <Text style={styles.secondaryActionText}>View Bill Detail</Text>
            </TouchableOpacity>
          </View>
        )}

        {mode === "bill_detail" && (
          <View style={{ gap: 10 }}>
            <TouchableOpacity
              style={styles.primaryActionButton}
              onPress={() => setIsPaymentModalOpen(true)}
            >
              <Text style={styles.primaryActionText}>Proceed to Payment</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryActionButton}
              onPress={() => setIsPrintModalOpen(true)}
            >
              <Text style={styles.secondaryActionText}>Print Bill</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7FC" },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  headerBtn: { padding: 4 },
  headerTitleContainer: { alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#0F172A" },
  headerSubtitle: { fontSize: 12, color: "#64748B", marginTop: 2 },
  scrollBody: { padding: 16, paddingBottom: 100 },
  cartCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemName: { fontSize: 16, fontWeight: "600", color: "#1E293B" },
  itemPrice: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0040A5",
    marginTop: 4,
  },
  itemPriceRight: { fontSize: 16, fontWeight: "600", color: "#0040A5" },
  tagBadge: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  tagText: { fontSize: 10, fontWeight: "700", color: "#3B82F6" },
  cardActionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    borderRadius: 8,
    padding: 4,
  },
  qtyBtn: { paddingHorizontal: 12, paddingVertical: 6 },
  qtyText: { fontSize: 14, fontWeight: "600", paddingHorizontal: 8 },
  noteButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  noteButtonActive: { backgroundColor: "#E0F2FE" },
  noteButtonText: {
    fontSize: 12,
    fontWeight: "500",
    marginLeft: 4,
    color: "#334155",
  },
  addMoreBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderStyle: "dashed",
    borderWidth: 1.5,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    padding: 14,
    marginVertical: 12,
  },
  addMoreText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
  },
  summaryBox: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  summaryBoxTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  summaryLabel: { fontSize: 14, color: "#64748B" },
  summaryValue: { fontSize: 14, fontWeight: "600", color: "#1E293B" },
  divider: { height: 1, backgroundColor: "#E2E8F0", marginVertical: 10 },
  totalLabel: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  totalValue: { fontSize: 16, fontWeight: "700", color: "#0040A5" },
  roundLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  roundBadge: {
    backgroundColor: "#0056D2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  roundBadgeText: { color: "#FFF", fontSize: 11, fontWeight: "700" },
  currentSelectionText: {
    fontSize: 13,
    color: "#64748B",
    flex: 1,
    marginLeft: 8,
  },
  clearAllText: { color: "#0056D2", fontSize: 13, fontWeight: "600" },
  itemNoteDetails: { fontSize: 12, color: "#64748B", marginTop: 2 },
  quantitySelectorCircle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  qtyBtnCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E0F2FE",
    alignItems: "center",
    justifyContent: "center",
  },
  inlineNoteBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  inlineNoteText: { fontSize: 13, color: "#0040A5", fontWeight: "500" },
  infoAlertBanner: {
    flexDirection: "row",
    backgroundColor: "#EFF6FF",
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    alignItems: "center",
  },
  infoAlertText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    color: "#1E40AF",
    lineHeight: 16,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  combinedSectionTitle: { fontSize: 15, fontWeight: "700", color: "#1E293B" },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  statusBadgeText: { color: "#FFF", fontSize: 10, fontWeight: "700" },
  combinedCard: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  itemNameCombined: { fontSize: 15, fontWeight: "600", color: "#1E293B" },
  itemPriceCombined: { fontSize: 13, color: "#64748B", marginTop: 2 },
  quantitySelectorMini: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 6,
  },
  qtyMiniBtn: { padding: 6 },
  qtyMiniText: { paddingHorizontal: 8, fontSize: 13, fontWeight: "600" },
  combinedCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 8,
  },
  combinedItemTotal: { fontSize: 15, fontWeight: "700", color: "#1E293B" },
  tableContainer: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    paddingBottom: 6,
    marginBottom: 6,
  },
  tableHeaderCell: { fontSize: 13, fontWeight: "600", color: "#64748B" },
  tableRow: { flexDirection: "row", paddingVertical: 4, marginVertical: 4 },
  tableCell: { fontSize: 14, color: "#1E293B" },
  unpaidAlertBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#FEE2E2",
    marginBottom: 16,
  },
  unpaidTitle: { fontSize: 12, color: "#991B1B" },
  unpaidStatus: { fontSize: 15, fontWeight: "700", color: "#991B1B" },
  dueBadge: {
    backgroundColor: "#B91C1C",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  dueText: { color: "#FFF", fontSize: 12, fontWeight: "700" },
  billRoundSection: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  billRoundHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
    paddingBottom: 8,
    marginBottom: 8,
  },
  billRoundTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0040A5",
    flex: 1,
  },
  billRoundStatus: { fontSize: 12, color: "#64748B" },
  billItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  billItemName: { fontSize: 14, fontWeight: "500", color: "#1E293B" },
  billItemQty: { fontSize: 12, color: "#64748B" },
  billItemPrice: { fontSize: 14, fontWeight: "600", color: "#1E293B" },
  grandTotalContainer: {
    backgroundColor: "#0040A5",
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  grandTotalLabel: { color: "#FFF", fontSize: 14, fontWeight: "600" },
  grandTotalAmount: { color: "#FFF", fontSize: 24, fontWeight: "700" },
  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  primaryActionButton: {
    backgroundColor: "#0056D2",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryActionText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  secondaryActionButton: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#0056D2",
  },
  secondaryActionText: { color: "#0056D2", fontSize: 16, fontWeight: "700" },
  toastNotification: {
    alignSelf: "center",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 8,
  },
  toastText: { color: "#2E7D32", fontSize: 12, fontWeight: "600" },
});
