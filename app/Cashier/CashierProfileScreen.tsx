import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const RECENT_LOGS = [
  {
    id: "1",
    type: "close",
    title: "T-102 Closed",
    meta: "14:05 · Visa ****1234",
    price: "$124.50",
    color: "#3182CE",
  },
  {
    id: "2",
    type: "void",
    title: "Order #892 Void",
    meta: "13:48 · Manager Approval",
    price: "-$12.00",
    color: "#E53E3E",
  },
  {
    id: "3",
    type: "drop",
    title: "Cash Drop",
    meta: "13:30 · Secure Deposit",
    price: "$500.00",
    color: "#3182CE",
  },
];

export default function CashierProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F8FA" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Card Header Component */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👩‍💼</Text>
            <View style={styles.activeDot} />
          </View>
          <View style={styles.profileInfoContainer}>
            <Text style={styles.profileName}>Ram Babu</Text>
            <View style={styles.badgeRow}>
              <View style={styles.cashierBadge}>
                <Text style={styles.cashierBadgeText}>CASHIER</Text>
              </View>
              <Text style={styles.userIdText}>• ID: #20491</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.actionIconBox}>
            <Text style={styles.actionIcon}>📇</Text>
          </TouchableOpacity>
        </View>

        {/* Shift status segment */}
        <View style={styles.shiftStatusCard}>
          <View style={styles.statusLeftRow}>
            <View style={styles.syncIconContainer}>
              <Text style={styles.syncIcon}>🔄</Text>
            </View>
            <View>
              <Text style={styles.shiftLabel}>Shift Status</Text>
              <Text style={styles.shiftValue}>In Progress</Text>
            </View>
          </View>
          <View style={styles.timeTracker}>
            <Text style={styles.elapsedLabel}>Elapsed</Text>
            <Text style={styles.elapsedTime}>06:24:13</Text>
          </View>
        </View>

        {/* Performance & Revenue Aggregation Dashboard Card */}
        <View style={styles.analyticsCard}>
          <View style={styles.analyticsHeaderRow}>
            <Text style={styles.analyticsLabel}>Daily Total Sales</Text>
            <Text style={styles.chartTrendIcon}>📈</Text>
          </View>
          <Text style={styles.salesValue}>$4,821.50</Text>

          {/* Segmented Percentage Progress Visualizer Bar */}
          <View style={styles.segmentedProgressTrack}>
            <View
              style={[
                styles.segmentFill,
                { backgroundColor: "#3182CE", width: "65%" },
              ]}
            />
            <View
              style={[
                styles.segmentFill,
                { backgroundColor: "#63B3ED", width: "25%" },
              ]}
            />
            <View
              style={[
                styles.segmentFill,
                { backgroundColor: "#CBD5E0", width: "10%" },
              ]}
            />
          </View>

          {/* Chart Breakdown Legends */}
          <View style={styles.legendsRow}>
            <Text style={styles.legendText}>🔵 Card (65%)</Text>
            <Text style={styles.legendText}>🔷 Cash (25%)</Text>
            <Text style={styles.legendText}>⚪ Other (10%)</Text>
          </View>
        </View>

        {/* Dual Split Drawer Balancing Information Grid */}
        <View style={styles.splitRow}>
          <View style={styles.splitCard}>
            <View style={styles.alertCircleIcon}>
              <Text style={styles.alertCross}>❌</Text>
            </View>
            <Text style={styles.splitLabel}>Cancelled</Text>
            <Text style={styles.splitMainValue}>03</Text>
            <Text style={styles.splitSubValue}>Value: $42.00</Text>
          </View>

          <View style={styles.splitCard}>
            <View style={styles.safeCircleIcon}>
              <Text style={styles.safeCheck}>💵</Text>
            </View>
            <Text style={styles.splitLabel}>Drawer</Text>
            <Text style={styles.splitMainValueGreen}>Balanced</Text>
            <Text style={styles.splitSubValue}>Last check: 1h ago</Text>
          </View>
        </View>

        {/* Recent Transaction Logs Node Container */}
        <View style={styles.logsContainer}>
          <View style={styles.logsHeaderRow}>
            <Text style={styles.logsTitle}>Recent Logs</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllAction}>View All</Text>
            </TouchableOpacity>
          </View>

          {RECENT_LOGS.map((log) => (
            <View key={log.id} style={styles.logLineItem}>
              <View style={styles.logItemLeft}>
                <View style={styles.logIconBox}>
                  <Text style={{ fontSize: 16 }}>📄</Text>
                </View>
                <View>
                  <Text style={styles.logMainTitle}>{log.title}</Text>
                  <Text style={styles.logMetaSubtitle}>{log.meta}</Text>
                </View>
              </View>
              <Text style={[styles.logPriceText, { color: log.color }]}>
                {log.price}
              </Text>
            </View>
          ))}
        </View>

        {/* Bottom Shift Action Actions Button Stack */}
        <View style={styles.bottomActionsRow}>
          <TouchableOpacity style={styles.handoverButton} activeOpacity={0.8}>
            <Text style={styles.handoverText}>🔀 Handover Shift</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.printButton}>
            <Text style={styles.printIconText}>🖨️</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F8FA" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24, paddingTop: 12 },
  profileHeaderCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2EAF0",
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#EDF2F7",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  avatarEmoji: { fontSize: 28 },
  activeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#2ECC71",
    position: "absolute",
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: "#FFF",
  },
  profileInfoContainer: { flex: 1, paddingLeft: 12 },
  profileName: { fontSize: 18, fontWeight: "800", color: "#1A202C" },
  badgeRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  cashierBadge: {
    backgroundColor: "#3182CE",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  cashierBadgeText: { color: "#FFF", fontSize: 10, fontWeight: "700" },
  userIdText: {
    fontSize: 12,
    color: "#718096",
    marginLeft: 6,
    fontWeight: "500",
  },
  actionIconBox: {
    width: 36,
    height: 36,
    backgroundColor: "#EBF8FF",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  actionIcon: { fontSize: 16 },
  shiftStatusCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2EAF0",
  },
  statusLeftRow: { flexDirection: "row", alignItems: "center" },
  syncIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#2B6CB0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  syncIcon: { color: "#FFF", fontSize: 16 },
  shiftLabel: { fontSize: 11, color: "#718096", fontWeight: "500" },
  shiftValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2B6CB0",
    marginTop: 1,
  },
  timeTracker: { alignItems: "flex-end" },
  elapsedLabel: { fontSize: 11, color: "#718096" },
  elapsedTime: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2D3748",
    marginTop: 2,
  },
  analyticsCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E2EAF0",
  },
  analyticsHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  analyticsLabel: { fontSize: 13, fontWeight: "600", color: "#718096" },
  chartTrendIcon: { fontSize: 16 },
  salesValue: {
    fontSize: 26,
    fontWeight: "800",
    color: "#2B6CB0",
    marginVertical: 8,
  },
  segmentedProgressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E2E8F0",
    flexDirection: "row",
    overflow: "hidden",
    marginVertical: 6,
  },
  segmentFill: { height: "100%" },
  legendsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  legendText: { fontSize: 11, color: "#718096", fontWeight: "500" },
  splitRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  splitCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 14,
    width: "48%",
    borderWidth: 1,
    borderColor: "#E2EAF0",
  },
  alertCircleIcon: { marginBottom: 6 },
  alertCross: { color: "#E53E3E", fontSize: 14 },
  safeCircleIcon: { marginBottom: 6 },
  safeCheck: { fontSize: 14 },
  splitLabel: { fontSize: 12, color: "#718096", fontWeight: "500" },
  splitMainValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#E53E3E",
    marginVertical: 2,
  },
  splitMainValueGreen: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2F855A",
    marginVertical: 4,
  },
  splitSubValue: { fontSize: 11, color: "#A0AEC0" },
  logsContainer: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2EAF0",
    marginBottom: 16,
  },
  logsHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  logsTitle: { fontSize: 15, fontWeight: "800", color: "#1A202C" },
  viewAllAction: { fontSize: 12, color: "#3182CE", fontWeight: "700" },
  logLineItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F7FAFC",
  },
  logItemLeft: { flexDirection: "row", alignItems: "center" },
  logIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#EDF2F7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  logMainTitle: { fontSize: 13, fontWeight: "700", color: "#2D3748" },
  logMetaSubtitle: { fontSize: 11, color: "#718096", marginTop: 1 },
  logPriceText: { fontSize: 13, fontWeight: "700" },
  bottomActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  handoverButton: {
    flex: 1,
    backgroundColor: "#0047BA",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  handoverText: { color: "#FFF", fontWeight: "700", fontSize: 15 },
  printButton: {
    width: 50,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#0047BA",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  printIconText: { fontSize: 18 },
});
