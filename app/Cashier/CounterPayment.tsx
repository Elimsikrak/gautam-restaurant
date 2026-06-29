import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const QUICK_AMOUNTS = [50, 100, 200, 500, 1000];
const WALLETS = ["eSewa", "Khalti", "IME Pay", "ConnectIPS"];

export default function CounterPaymentScreen({ navigation }: any) {
  const [tableNum, setTableNum] = useState("");
  const [amount, setAmount] = useState("0.00");

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Input Fields */}
        <View style={styles.sectionCard}>
          <Text style={styles.label}>Table Number (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Table 5"
            value={tableNum}
            onChangeText={setTableNum}
          />

          <Text style={styles.label}>Payment Amount</Text>
          <View style={styles.amountInputContainer}>
            <Text style={styles.currencyPrefix}>Rs </Text>
            <TextInput
              style={styles.amountInput}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </View>

          {/* Quick Action Buttons */}
          <Text style={styles.subLabel}>Quick Amount</Text>
          <View style={styles.quickRow}>
            {QUICK_AMOUNTS.map((amt) => (
              <TouchableOpacity
                key={amt}
                style={styles.quickBtn}
                onPress={() => setAmount(amt.toFixed(2))}
              >
                <Text style={styles.quickBtnText}>{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Digital Wallets Grid */}
        <Text style={styles.sectionHeader}>Digital Wallets</Text>
        <View style={styles.walletGrid}>
          {WALLETS.map((wallet) => (
            <TouchableOpacity
              key={wallet}
              style={styles.walletCard}
              onPress={() =>
                navigation.navigate("QRPayment", { amount, wallet })
              }
            >
              <View style={styles.mockLogo} />
              <Text style={styles.walletName}>{wallet}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Other Payment Methods */}
        <Text style={styles.sectionHeader}>Other Payment Methods</Text>
        <View style={styles.listContainer}>
          {["Bank Transfer", "Card Payment", "Cash"].map((method) => (
            <TouchableOpacity
              key={method}
              style={styles.listItem}
              onPress={() => console.log(`Selected method: ${method}`)}
            >
              <Text style={styles.listItemText}>{method}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.submitBtn}>
        <Text style={styles.submitBtnText}>Complete Payment</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ebf3fa", padding: 16 },
  sectionCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  label: { fontSize: 14, color: "#4a5568", fontWeight: "500", marginBottom: 6 },
  subLabel: { fontSize: 12, color: "#718096", marginTop: 12, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 14,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: "#fafafa",
  },
  currencyPrefix: { fontSize: 18, fontWeight: "bold", color: "#4a5568" },
  amountInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    paddingVertical: 12,
  },
  quickRow: { flexDirection: "row", justifyContent: "space-between" },
  quickBtn: {
    backgroundColor: "#edf2f7",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  quickBtnText: { fontWeight: "600", color: "#4a5568" },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2d3748",
    marginVertical: 12,
  },
  walletGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  walletCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 12,
  },
  mockLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e2e8f0",
    marginBottom: 8,
  },
  walletName: { fontSize: 13, fontWeight: "500" },
  listContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
  },
  listItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#edf2f7" },
  listItemText: { fontSize: 14, fontWeight: "500" },
  submitBtn: {
    backgroundColor: "#3b82f6",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 12,
  },
  submitBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
