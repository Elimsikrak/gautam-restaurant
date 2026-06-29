import { useRouter } from "expo-router";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Define explicit interfaces for type-safety
interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  isHighlight?: boolean;
  hotZone?: {
    title: string;
    description: string;
  };
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "1",
    title: "Shift Started",
    subtitle: "Clocked in at Main Station",
    time: "10:00 AM",
  },
  {
    id: "2",
    title: "Prep Complete",
    subtitle: "42 Items Prepared",
    time: "11:30 AM",
  },
  {
    id: "3",
    title: "Lunch Peak",
    subtitle: "High Volume · Grill Station",
    time: "01:45 PM",
    isHighlight: true,
    hotZone: {
      title: "HOT ZONE",
      description: "15 Tickets processed last hour",
    },
  },
];

export default function ChefProfileScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFCFF" />

      {/* Top Header Bar */}
      <View style={styles.headerBar}>
        <TouchableOpacity
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.appName}>RestroApp</Text>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>🧑‍🍳</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Chef Badge Profile Card */}
        <View style={styles.chefCard}>
          <View style={styles.chefAvatarContainer}>
            <View style={styles.chefEmojiCircle}>
              <Text style={styles.chefAvatarEmoji}>👨‍🍳</Text>
            </View>
            <View style={styles.kitchenBadge}>
              <Text style={styles.kitchenBadgeText}>KITCHEN</Text>
            </View>
          </View>
          <View style={styles.chefInfo}>
            <Text style={styles.chefName}>Chef Budhha Lama</Text>
            <Text style={styles.chefRole}>Senior Sous Chef</Text>
            <View style={styles.tagContainer}>
              <View style={styles.activeTag}>
                <Text style={styles.activeTagText}>ACTIVE</Text>
              </View>
              <View style={styles.shiftTag}>
                <Text style={styles.shiftTagText}>8H SHIFT</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Analytics Rows */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>🕒 AVG PREP TIME</Text>
            <View style={styles.statValueContainer}>
              <Text style={styles.statValueNumber}>12.4</Text>
              <Text style={styles.statUnit}> min</Text>
            </View>
            <Text style={styles.statTrendText}>~0.8m vs last week</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>📈 COMPLETION</Text>
            <View style={styles.statValueContainer}>
              <Text style={styles.statValueNumber}>98.2</Text>
              <Text style={styles.statUnit}>%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={styles.progressBarFill} />
            </View>
          </View>
        </View>

        {/* Active Station Banner */}
        <View style={styles.stationBanner}>
          <View style={styles.stationLeftContainer}>
            <View style={styles.stationIconBox}>
              <Text style={styles.stationIcon}>🎛️</Text>
            </View>
            <View style={styles.stationInfo}>
              <Text style={styles.stationLabel}>ACTIVE STATION</Text>
              <Text style={styles.stationName}>Grilled</Text>
            </View>
          </View>
          <View style={styles.stationBadgeContainer}>
            <View style={styles.leadBadge}>
              <Text style={styles.leadBadgeText}>STATION LEAD</Text>
            </View>
            <Text style={styles.activeOrdersText}>4 Active Orders</Text>
          </View>
        </View>

        {/* Shift Timeline Tracker */}
        <View style={styles.timelineSection}>
          <Text style={styles.timelineTitle}>Shift Timeline</Text>

          {TIMELINE_DATA.map((item, index) => {
            const isLast = index === TIMELINE_DATA.length - 1;
            return (
              <View key={item.id} style={styles.timelineNode}>
                <View style={styles.timelineLineContainer}>
                  <View
                    style={[
                      styles.timelineDot,
                      item.isHighlight ? styles.dotHighlight : styles.dotActive,
                    ]}
                  />
                  {!isLast && <View style={styles.timelineLine} />}
                </View>

                <View style={styles.timelineBody}>
                  <Text
                    style={
                      item.isHighlight
                        ? styles.nodeTitleHighlight
                        : styles.nodeTitle
                    }
                  >
                    {item.title} {item.isHighlight && "🔥"}
                  </Text>
                  <Text style={styles.nodeSubtitle}>{item.subtitle}</Text>

                  {item.hotZone && (
                    <View style={styles.hotZoneBox}>
                      <Text style={styles.hotZoneText}>
                        ⚡ {item.hotZone.title}
                      </Text>
                      <Text style={styles.hotZoneSub}>
                        {item.hotZone.description}
                      </Text>
                    </View>
                  )}
                </View>

                <Text
                  style={
                    item.isHighlight
                      ? styles.nodeTimeHighlight
                      : styles.nodeTime
                  }
                >
                  {item.time}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Footer Interactive Actions */}
      <View style={styles.footerContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push("/Kitchen/orders")}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryButtonText}>📊 Go To Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.7}>
          <Text style={styles.secondaryButtonText}>
            🔄 Request Station Swap
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, styles.logoutBorder]}
          onPress={() => router.replace("/Kitchen/login")}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutText}>🚪 Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFCFF",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EBF1FF",
  },
  menuIcon: {
    fontSize: 22,
    color: "#1A202C",
    fontWeight: "bold",
  },
  appName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0047BA",
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#EDF2F7",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 18,
  },
  chefCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    marginBottom: 14,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#EBF1FF",
  },
  chefAvatarContainer: {
    alignItems: "center",
    marginRight: 14,
  },
  chefEmojiCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#EDF2F7",
    justifyContent: "center",
    alignItems: "center",
  },
  chefAvatarEmoji: {
    fontSize: 32,
  },
  kitchenBadge: {
    backgroundColor: "#0047BA",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: -8,
  },
  kitchenBadgeText: {
    color: "#FFF",
    fontSize: 8,
    fontWeight: "bold",
  },
  chefInfo: {
    flex: 1,
    justifyContent: "center",
  },
  chefName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A202C",
  },
  chefRole: {
    fontSize: 13,
    color: "#718096",
    marginVertical: 2,
  },
  tagContainer: {
    flexDirection: "row",
    marginTop: 4,
  },
  activeTag: {
    backgroundColor: "#E6F9F0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 8,
  },
  activeTagText: {
    color: "#27AE60",
    fontSize: 11,
    fontWeight: "bold",
  },
  shiftTag: {
    backgroundColor: "#EDF2F7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  shiftTagText: {
    color: "#4A5568",
    fontSize: 11,
    fontWeight: "bold",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  statBox: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 14,
    width: "48%",
    borderWidth: 1,
    borderColor: "#EBF1FF",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#718096",
    marginBottom: 6,
  },
  statValueContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  statValueNumber: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1A202C",
  },
  statUnit: {
    fontSize: 13,
    fontWeight: "600",
    color: "#718096",
  },
  statTrendText: {
    fontSize: 11,
    color: "#27AE60",
    fontWeight: "600",
    marginTop: 6,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#EDF2F7",
    borderRadius: 3,
    marginTop: 12,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#0047BA",
    width: "98.2%",
  },
  stationBanner: {
    backgroundColor: "#0047BA",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  stationLeftContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  stationIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  stationIcon: {
    fontSize: 18,
    color: "#FFF",
  },
  stationInfo: {
    flex: 1,
  },
  stationLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 10,
    fontWeight: "700",
  },
  stationName: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 1,
  },
  stationBadgeContainer: {
    alignItems: "flex-end",
  },
  leadBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 4,
  },
  leadBadgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
  },
  activeOrdersText: {
    color: "#FFF",
    fontSize: 11,
    opacity: 0.9,
  },
  timelineSection: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#EBF1FF",
  },
  timelineTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#1A202C",
    marginBottom: 16,
  },
  timelineNode: {
    flexDirection: "row",
    marginBottom: 4,
  },
  timelineLineContainer: {
    alignItems: "center",
    marginRight: 12,
    width: 12,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    zIndex: 2,
    marginTop: 4,
  },
  dotActive: {
    backgroundColor: "#0047BA",
  },
  dotHighlight: {
    backgroundColor: "#FFF",
    borderWidth: 3,
    borderColor: "#0047BA",
  },
  timelineLine: {
    width: 2,
    minHeight: 45,
    flex: 1,
    backgroundColor: "#EDF2F7",
    marginVertical: 4,
  },
  timelineBody: {
    flex: 1,
    paddingBottom: 16,
  },
  nodeTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4A5568",
  },
  nodeTitleHighlight: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0047BA",
  },
  nodeSubtitle: {
    fontSize: 12,
    color: "#718096",
    marginTop: 2,
  },
  nodeTime: {
    fontSize: 11,
    color: "#A0AEC0",
    fontWeight: "600",
  },
  nodeTimeHighlight: {
    fontSize: 11,
    color: "#0047BA",
    fontWeight: "700",
  },
  hotZoneBox: {
    backgroundColor: "#FFF5F5",
    padding: 8,
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#FED7D7",
  },
  hotZoneText: {
    color: "#E53E3E",
    fontSize: 11,
    fontWeight: "700",
  },
  hotZoneSub: {
    color: "#9B2C2C",
    fontSize: 11,
    marginTop: 2,
  },
  footerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#EDF2F7",
    backgroundColor: "#FAFCFF",
  },
  primaryButton: {
    backgroundColor: "#0047BA",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  primaryButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#0047BA",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  secondaryButtonText: {
    color: "#0047BA",
    fontWeight: "600",
    fontSize: 14,
  },
  logoutBorder: {
    borderColor: "#FED7D7",
  },
  logoutText: {
    color: "#E53E3E",
    fontWeight: "600",
    fontSize: 14,
  },
});
