import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Profile({ navigation }: any) {
  const router = useRouter();

  const handleLogout = () => {
    router.replace("/Waiter/login" as any);
  };

  const handleClockOut = () => {
    router.replace("/Waiter/login" as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Info */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.menuBtn}
            onPress={() => navigation?.openDrawer()}
          >
            <Ionicons name="menu" size={28} color="#0040A5" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Tabla Pos</Text>
        </View>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
          }}
          style={styles.avatarCircleSmall}
        />
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card Banner */}
        <View style={styles.userCard}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
              }}
              style={styles.userAvatarLarge}
            />
            <View style={styles.onlineBadge}>
              <Text style={styles.onlineText}>ONLINE</Text>
            </View>
          </View>
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={styles.userName}>Staff Member</Text>
            <Text style={styles.userRole}>
              <MaterialCommunityIcons
                name="silverware-fork-knife"
                size={14}
                color="#0040A5"
              />{" "}
              Waiter Role • Floor Staff
            </Text>
          </View>
        </View>

        {/* Shift Tracking Block */}
        <View style={styles.shiftCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.shiftMetaLabel}>Active Shift Info</Text>
            <Text style={styles.shiftTitle}>Floor Section: A</Text>
            <Text style={styles.shiftSubtitle}>Tables 12-18 • Bar Area</Text>
          </View>
          <View
            style={{
              alignItems: "flex-end",
              justifyContent: "space-between",
              height: "100%",
              minHeight: 60,
            }}
          >
            <Ionicons name="time-outline" size={20} color="#001A4E" />
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.shiftTimeLabel}>Shift Start</Text>
              <Text style={styles.shiftTimeValue}>05:00 PM</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionHeading}>Daily Performance</Text>

        {/* Performance Split Row */}
        <View style={styles.splitRow}>
          <View style={styles.metricCard}>
            <MaterialCommunityIcons
              name="file-document-outline"
              size={26}
              color="#0040A5"
            />
            <Text style={styles.metricLabel}>Orders Taken</Text>
            <Text style={styles.metricValue}>42</Text>
          </View>
          <View style={styles.metricCard}>
            <MaterialCommunityIcons
              name="heart-pulse"
              size={26}
              color="#0040A5"
            />
            <Text style={styles.metricLabel}>Avg. Turnover</Text>
            <Text style={styles.metricValue}>48m</Text>
          </View>
        </View>

        {/* Tips Metrics Alert Block */}
        <View style={styles.tipsBanner}>
          <View style={styles.flexRow}>
            <View style={styles.walletIconWrapper}>
              <MaterialCommunityIcons
                name="wallet-outline"
                size={22}
                color="#FFF"
              />
            </View>
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.tipsLabelText}>Daily Tips Earned</Text>
              <Text style={styles.tipsAmountValue}>$184.50</Text>
            </View>
          </View>
          <MaterialCommunityIcons name="trending-up" size={24} color="#FFF" />
        </View>

        {/* Target Progress Section */}
        <View style={styles.goalsCard}>
          <View style={styles.flexRowJustify}>
            <Text style={styles.goalsCardTitle}>Personal Goals</Text>
            <Text style={styles.percentageText}>85% Complete</Text>
          </View>

          {/* Progress Indicator 1 */}
          <View style={styles.progressGroup}>
            <View style={styles.flexRowJustify}>
              <Text style={styles.barLabel}>Wine Upsell (Target: 10)</Text>
              <Text style={styles.barProgressText}>8/10</Text>
            </View>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: "80%", backgroundColor: "#0040A5" },
                ]}
              />
            </View>
          </View>

          {/* Progress Indicator 2 */}
          <View style={styles.progressGroup}>
            <View style={styles.flexRowJustify}>
              <Text style={styles.barLabel}>Customer Rating (Target: 4.8)</Text>
              <Text style={styles.barProgressText}>4.9 ★</Text>
            </View>
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: "98%", backgroundColor: "#2E7D32" },
                ]}
              />
            </View>
          </View>
        </View>

        {/* Action Bottom Buttons */}
        <View style={[styles.splitRow, { marginTop: 24 }]}>
          <TouchableOpacity style={styles.logOutBtn} onPress={handleLogout}>
            <MaterialCommunityIcons
              name="logout"
              size={22}
              color="#0040A5"
              style={{ marginRight: 8, transform: [{ scaleX: -1 }] }}
            />
            <Text style={styles.logOutBtnText}>Log Out</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.clockOutBtn} onPress={handleClockOut}>
            <MaterialCommunityIcons
              name="logout"
              size={22}
              color="#FFF"
              style={{ marginRight: 8 }}
            />
            <Text style={styles.clockOutBtnText}>Clock Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EBF5FF" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  menuBtn: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#0040A5" },
  avatarCircleSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  userCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#0040A5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  avatarWrapper: {
    position: "relative",
    alignItems: "center",
  },
  userAvatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: "#0040A5",
  },
  onlineBadge: {
    backgroundColor: "#FFF",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#2E7D32",
    position: "absolute",
    bottom: -6,
    alignSelf: "center",
  },
  onlineText: { color: "#2E7D32", fontSize: 9, fontWeight: "800" },
  userName: { fontSize: 20, fontWeight: "700", color: "#001A4E" },
  userRole: { fontSize: 14, color: "#4A5568", marginTop: 4 },
  shiftCard: {
    backgroundColor: "#42A5F5",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  shiftMetaLabel: { color: "#002D74", fontSize: 13, fontWeight: "500" },
  shiftTitle: {
    color: "#001A4E",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 4,
  },
  shiftSubtitle: { color: "#002D74", fontSize: 14, marginTop: 2 },
  shiftTimeLabel: {
    color: "#002D74",
    fontSize: 12,
    fontWeight: "500",
  },
  shiftTimeValue: {
    color: "#001A4E",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 2,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: "700",
    color: "#001A4E",
    marginTop: 24,
    marginBottom: 12,
  },
  splitRow: { flexDirection: "row", gap: 14 },
  metricCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#0040A5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  metricLabel: {
    fontSize: 13,
    color: "#718096",
    marginTop: 24,
    fontWeight: "500",
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#001A4E",
    marginTop: 4,
  },
  tipsBanner: {
    backgroundColor: "#1E65C7",
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  flexRow: { flexDirection: "row", alignItems: "center" },
  flexRowJustify: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  walletIconWrapper: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    padding: 10,
    borderRadius: 12,
  },
  tipsLabelText: { color: "#93C5FD", fontSize: 13, fontWeight: "500" },
  tipsAmountValue: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "800",
    marginTop: 2,
  },
  goalsCard: {
    backgroundColor: "#F0F4FA",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "#D2E3F7",
    marginTop: 16,
  },
  goalsCardTitle: { fontSize: 18, fontWeight: "700", color: "#001A4E" },
  percentageText: { fontSize: 14, color: "#0040A5", fontWeight: "700" },
  progressGroup: { marginTop: 16 },
  barLabel: { fontSize: 13, color: "#4A5568", fontWeight: "600" },
  barProgressText: { fontSize: 13, color: "#001A4E", fontWeight: "700" },
  progressBarBackground: {
    height: 8,
    backgroundColor: "#D9E8F5",
    borderRadius: 4,
    marginTop: 8,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 4 },
  logOutBtn: {
    flex: 1,
    backgroundColor: "#EBF5FF",
    borderWidth: 1.5,
    borderColor: "#0040A5",
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  logOutBtnText: { color: "#0040A5", fontSize: 16, fontWeight: "700" },
  clockOutBtn: {
    flex: 1,
    backgroundColor: "#0040A5",
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  clockOutBtnText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
});
