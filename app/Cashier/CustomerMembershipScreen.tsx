import { Award, CreditCard, Phone, UserPlus } from "lucide-react-native";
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

interface Customer {
  id: string;
  name: string;
  phone: string;
  points: number;
  visits: number;
  tier: string;
  isMember: boolean;
}

export default function CustomerMembershipScreen() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isMemberCard, setIsMemberCard] = useState(false);

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: "1",
      name: "Ramesh sharma",
      phone: "9856565656",
      points: 410,
      visits: 12,
      tier: "Silver",
      isMember: true,
    },
    {
      id: "2",
      name: "Nia Kumari shah",
      phone: "9852653252",
      points: 350,
      visits: 11,
      tier: "Bronze",
      isMember: true,
    },
  ]);

  const handleAddCustomer = () => {
    if (!name || !phone) return;
    const newCust: Customer = {
      id: Date.now().toString(),
      name,
      phone,
      points: 0,
      visits: 1,
      tier: "General",
      isMember: isMemberCard,
    };
    setCustomers([newCust, ...customers]);
    setName("");
    setPhone("");
    setIsMemberCard(false);
    setShowAddForm(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Action Row */}
        <View style={styles.headerRow}>
          <Text style={styles.titleText}>Customer & Membership</Text>
          <TouchableOpacity
            style={styles.addToggleBtn}
            onPress={() => setShowAddForm(!showAddForm)}
          >
            <UserPlus color="#fff" size={20} />
          </TouchableOpacity>
        </View>

        {/* Modular Aggregation Header Summary Grid */}
        <View style={styles.statusSummaryGrid}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{customers.length + 1}</Text>
            <Text style={styles.summaryLabel}>Total Customers</Text>
          </View>
          <View style={[styles.summaryCard, { backgroundColor: "#e0f2fe" }]}>
            <Text style={[styles.summaryNumber, { color: "#0369a1" }]}>
              {customers.filter((c) => c.isMember).length}
            </Text>
            <Text style={styles.summaryLabel}>Active Members</Text>
          </View>
        </View>

        {/* Collapsible 'Add New Customer' Inline Form Workspace Context */}
        {showAddForm && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Add New Customer</Text>

            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Customer Name"
                value={name}
                onChangeText={setName}
              />
            </View>

            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Mobile Number"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setIsMemberCard(!isMemberCard)}
            >
              <View style={[styles.checkbox, isMemberCard && styles.checked]} />
              <Text style={styles.checkboxLabel}>Issue Member Card Holder</Text>
            </TouchableOpacity>

            <View style={styles.formActions}>
              <TouchableOpacity
                style={[styles.btn, styles.submitBtn]}
                onPress={handleAddCustomer}
              >
                <Text style={styles.btnText}>Add Customer</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={() => setShowAddForm(false)}
              >
                <Text style={[styles.btnText, { color: "#64748b" }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Map Customer Directory Array Layout */}
        {customers.map((customer) => (
          <View key={customer.id} style={styles.customerCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.customerName}>{customer.name}</Text>
              {customer.isMember && (
                <View style={styles.memberBadge}>
                  <Text style={styles.memberBadgeText}>Member</Text>
                </View>
              )}
            </View>

            <View style={styles.phoneRow}>
              <Phone size={14} color="#64748b" />
              <Text style={styles.phoneText}>{customer.phone}</Text>
            </View>

            <View style={styles.metricsRow}>
              <View style={styles.metricCell}>
                <Text style={styles.metricVal}>{customer.points}</Text>
                <Text style={styles.metricLbl}>Points</Text>
              </View>
              <View style={styles.metricCell}>
                <Text style={styles.metricVal}>{customer.visits}</Text>
                <Text style={styles.metricLbl}>Visits</Text>
              </View>
              <View style={styles.metricCell}>
                <Award size={16} color="#0284c7" style={{ marginBottom: 2 }} />
                <Text style={styles.metricLbl}>{customer.tier}</Text>
              </View>
            </View>

            {customer.isMember && (
              <View style={styles.membershipStrip}>
                <CreditCard size={14} color="#1e40af" />
                <Text style={styles.stripText}>
                  Membership Card: Id- 0100AS
                </Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9", padding: 16 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0284c7",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  titleText: { color: "#fff", fontSize: 16, fontWeight: 400 },

  // Header
  addToggleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Stats
  statusSummaryGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    alignItems: "flex-start",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  summaryNumber: { fontSize: 18, fontWeight: "700", color: "#0f172a" },
  summaryLabel: { fontSize: 12, color: "#64748b", marginTop: 4 },

  // Form
  formCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  formTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 12,
  },

  inputWrapper: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  input: {
    padding: 0,
    color: "#0f172a",
  },

  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
    paddingVertical: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#cbd5e1",
    backgroundColor: "#fff",
  },
  checked: {
    backgroundColor: "#0284c7",
    borderColor: "#0284c7",
  },
  checkboxLabel: { color: "#0f172a", fontSize: 13 },

  formActions: {
    flexDirection: "row",
    gap: 12,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtn: {
    backgroundColor: "#0284c7",
  },
  cancelBtn: {
    backgroundColor: "#e2e8f0",
  },
  btnText: { color: "#fff", fontSize: 13, fontWeight: "700" },

  // Customer card
  customerCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  customerName: { color: "#0f172a", fontSize: 15, fontWeight: "700" },

  memberBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#dbeafe",
  },
  memberBadgeText: { color: "#1e40af", fontSize: 12, fontWeight: "700" },

  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  phoneText: { color: "#64748b", fontSize: 13 },

  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    gap: 10,
  },
  metricCell: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    alignItems: "center",
  },
  metricVal: {
    color: "#0f172a",
    fontWeight: "800",
    fontSize: 14,
    marginBottom: 4,
  },
  metricLbl: { color: "#64748b", fontSize: 12 },

  membershipStrip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#eff6ff",
  },
  stripText: { color: "#1e40af", fontSize: 12, fontWeight: "600" },
});
