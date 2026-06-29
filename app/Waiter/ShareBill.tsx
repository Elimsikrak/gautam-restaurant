import { NativeStackScreenProps } from "@react-navigation/native-stack";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type RootStackParamList = {
  PrintReceipt: undefined;
  ShareBill: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "ShareBill">;

export default function ShareBill({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Share Digital Bill</Text>
        <Text style={styles.menuDots}>⋮</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Bill Preview */}
        <Text style={styles.fieldHeading}>BILL PREVIEW</Text>
        <View style={styles.previewCard}>
          <View style={styles.previewRow}>
            <View>
              <Text style={styles.previewName}>2x Ribeye Steak (Med-Rare)</Text>
              <Text style={styles.previewSub}>+ Extra Peppercorn Sauce</Text>
            </View>
            <Text style={styles.previewPrice}>$72.00</Text>
          </View>
          <View style={styles.previewRow}>
            <Text style={styles.previewName}>1x Caesar Salad</Text>
            <Text style={styles.previewPrice}>$14.50</Text>
          </View>
          <View style={styles.previewRow}>
            <Text style={styles.previewName}>3x Craft IPA</Text>
            <Text style={styles.previewPrice}>$24.00</Text>
          </View>
        </View>

        {/* Send Via channels */}
        <Text style={styles.fieldHeading}>SEND VIA</Text>
        <View style={styles.shareChannelsGrid}>
          <TouchableOpacity style={[styles.channelBox, styles.activeChannel]}>
            <Text style={styles.channelIcon}>💬</Text>
            <Text style={styles.channelText}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.channelBox}>
            <Text style={styles.channelIcon}>📱</Text>
            <Text style={styles.channelText}>SMS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.channelBox}>
            <Text style={styles.channelIcon}>✉️</Text>
            <Text style={styles.channelText}>Email</Text>
          </TouchableOpacity>
        </View>

        {/* Form Inputs */}
        <Text style={styles.inputLabel}>Phone Number</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.inputField}
            value="+1 (555) 000-0000"
            keyboardType="phone-pad"
          />
          <Text style={styles.inputIcon}>📞</Text>
        </View>

        <Text style={styles.inputLabel}>Email Address</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.inputField}
            placeholder="customer@example.com"
            keyboardType="email-address"
          />
          <Text style={styles.inputIcon}>@</Text>
        </View>

        {/* Copied pill status */}
        <View style={styles.copiedBadgeRow}>
          <View style={styles.copiedBadge}>
            <Text style={styles.copiedText}>📋 Copied</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Action */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendButtonText}>➔ Send Receipt</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EDF4FC" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#FFF",
  },
  headerArrow: { fontSize: 22, color: "#0052A3", fontWeight: "bold" },
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#0052A3" },
  menuDots: { fontSize: 20, color: "#0052A3" },
  scrollContent: { padding: 16 },
  fieldHeading: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748B",
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  previewCard: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
  },
  previewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  previewName: { fontSize: 14, fontWeight: "600", color: "#1E293B" },
  previewSub: { fontSize: 11, color: "#64748B" },
  previewPrice: { fontSize: 14, fontWeight: "600", color: "#334155" },
  shareChannelsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  channelBox: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  activeChannel: { borderColor: "#0052A3", backgroundColor: "#F0F7FF" },
  channelIcon: { fontSize: 24, marginBottom: 4 },
  channelText: { fontSize: 12, fontWeight: "600", color: "#334155" },
  inputLabel: { fontSize: 13, color: "#475569", marginBottom: 6 },
  inputWrapper: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    alignItems: "center",
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  inputField: { flex: 1, height: 44, color: "#1E293B" },
  inputIcon: { fontSize: 16, color: "#64748B" },
  copiedBadgeRow: { alignItems: "center", marginVertical: 10 },
  copiedBadge: {
    flexDirection: "row",
    backgroundColor: "#E0EBFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  copiedText: { color: "#0052A3", fontWeight: "600", fontSize: 13 },
  footer: { padding: 12, backgroundColor: "#FFF" },
  sendButton: {
    backgroundColor: "#0052A3",
    padding: 14,
    borderRadius: 6,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonText: { color: "#FFF", fontWeight: "600", fontSize: 15 },
});
