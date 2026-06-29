import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function CafeSettings({ navigation }: any) {
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [autoPrint, setAutoPrint] = useState(true);
  const [splitBills, setSplitBills] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cafe Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.bodyScroll}>
        {/* Business Information Configuration Form Panel */}
        <Text style={styles.formGroupHeadingLabel}>Business Info</Text>
        <View style={styles.inputContainerCard}>
          <Text style={styles.formElementFieldLabel}>Cafe Name</Text>
          <TextInput
            style={styles.formInputFieldStyle}
            value="Tabla Pos"
            editable={false}
          />

          <Text style={styles.formElementFieldLabel}>Owner</Text>
          <TextInput
            style={styles.formInputFieldStyle}
            value="Bipul Rai"
            editable={false}
          />

          <View style={styles.formInlineRowLayout}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.formElementFieldLabel}>Phone</Text>
              <TextInput
                style={styles.formInputFieldStyle}
                value="+977xxxxxxxxx"
                editable={false}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.formElementFieldLabel}>Email</Text>
              <TextInput
                style={styles.formInputFieldStyle}
                value="hello@Beeps.cafe"
                editable={false}
              />
            </View>
          </View>
        </View>

        {/* Operational Flow Parameter Toggles */}
        <Text style={styles.formGroupHeadingLabel}>Behavior Rules</Text>
        <View style={styles.toggleCardPanel}>
          <View style={styles.toggleItemLine}>
            <Text style={styles.toggleItemLabelText}>Sound alerts</Text>
            <Switch
              value={soundAlerts}
              onValueChange={setSoundAlerts}
              trackColor={{ true: "#1976D2" }}
            />
          </View>

          <View style={styles.toggleItemLine}>
            <Text style={styles.toggleItemLabelText}>Auto-print tickets</Text>
            <Switch
              value={autoPrint}
              onValueChange={setAutoPrint}
              trackColor={{ true: "#1976D2" }}
            />
          </View>

          <View style={styles.toggleItemLine}>
            <Text style={styles.toggleItemLabelText}>
              Split bills authorization
            </Text>
            <Switch
              value={splitBills}
              onValueChange={setSplitBills}
              trackColor={{ true: "#1976D2" }}
            />
          </View>
        </View>

        {/* Tax Rules Form Fields */}
        <Text style={styles.formGroupHeadingLabel}>
          Tax & Charges Configuration
        </Text>
        <View style={styles.inputContainerCard}>
          <View style={styles.formInlineRowLayout}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.formElementFieldLabel}>VAT %</Text>
              <TextInput
                style={styles.formInputFieldStyle}
                value="13 %"
                editable={false}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.formElementFieldLabel}>Service Charge %</Text>
              <TextInput
                style={styles.formInputFieldStyle}
                value="10 %"
                editable={false}
              />
            </View>
          </View>
        </View>

        {/* Security Reset Actions Module */}
        <Text style={[styles.formGroupHeadingLabel, { color: "#D32F2F" }]}>
          Danger Zone
        </Text>
        <View style={styles.dangerZoneCard}>
          <TouchableOpacity style={styles.dangerButtonTouchRow}>
            <Ionicons name="refresh-outline" size={18} color="#D32F2F" />
            <Text style={styles.dangerButtonTextLabel}>
              Reset all operational tables
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EDF4FC" },
  header: {
    backgroundColor: "#1976D2",
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  headerTitle: { color: "#FFF", fontSize: 18, fontWeight: "700" },
  bodyScroll: { padding: 16, paddingBottom: 40 },
  formGroupHeadingLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#64748B",
    textTransform: "uppercase",
    marginBottom: 8,
    marginTop: 12,
    marginLeft: 4,
  },
  inputContainerCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    borderHorizontalWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },
  formElementFieldLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 6,
  },
  formInputFieldStyle: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
    color: "#0F172A",
    fontSize: 14,
    marginBottom: 12,
  },
  formInlineRowLayout: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: -12,
  },
  toggleCardPanel: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 14,
  },
  toggleItemLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  toggleItemLabelText: { fontSize: 14, fontWeight: "500", color: "#1E293B" },
  dangerZoneCard: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: "#FFCDD2",
  },
  dangerButtonTouchRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 8,
  },
  dangerButtonTextLabel: { color: "#D32F2F", fontSize: 14, fontWeight: "600" },
});
