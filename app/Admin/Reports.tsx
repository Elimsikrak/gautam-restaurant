import { Ionicons } from "@expo/vector-icons";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function AdminReports({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Banner Control */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack()}
          style={styles.backTouchLink}
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerBarTextTitle}>Reports</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.metricsBodyContent}>
        <View style={styles.sectionHeaderMetaRow}>
          <Text style={styles.sectionSubTextTitle}>Today's Overview</Text>
          <Text style={styles.dateLabelText}>April 18, 2026</Text>
        </View>

        {/* Overview Metrics Visual Data Array Blocks */}
        <View style={styles.analyticsReportGrid}>
          <View style={styles.analyticalCardUnit}>
            <Text style={styles.cardIndicatorSymbol}>$</Text>
            <Text style={styles.cardValueMajorText}>Rs 17455</Text>
            <Text style={styles.cardLabelDescText}>Today's Revenue</Text>
            <Text style={styles.percentageGreenSubText}>▲ +12%</Text>
          </View>

          <View style={styles.analyticalCardUnit}>
            <Ionicons name="cube-outline" size={20} color="#1976D2" />
            <Text style={styles.cardValueMajorText}>48</Text>
            <Text style={styles.cardLabelDescText}>Total Orders</Text>
            <Text style={styles.percentageGreenSubText}>▲ +8%</Text>
          </View>

          <View style={styles.analyticalCardUnit}>
            <Ionicons name="trending-up-outline" size={20} color="#9C27B0" />
            <Text style={styles.cardValueMajorText}>Rs 355</Text>
            <Text style={styles.cardLabelDescText}>Average Order</Text>
            <Text style={styles.percentageGreenSubText}>▲ +5%</Text>
          </View>

          <View style={styles.analyticalCardUnit}>
            <Ionicons name="time-outline" size={20} color="#FF9800" />
            <Text style={styles.cardValueMajorText}>6-9 PM</Text>
            <Text style={styles.cardLabelDescText}>Peak Hour</Text>
            <Text style={styles.metricNoticeSubText}>Busy Shift</Text>
          </View>
        </View>

        {/* Top Product Inventory Item Metrics */}
        <Text style={styles.sectionSubTextTitle}>Top Selling Items</Text>
        <View style={styles.productSalesCardRow}>
          <View style={styles.rankNumBadge}>
            <Text style={styles.rankNumText}>1</Text>
          </View>
          <View style={styles.itemMetaBlock}>
            <Text style={styles.productRowTitleText}>Momo</Text>
            <Text style={styles.productSaleCountText}>24 orders</Text>
          </View>
          <Text style={styles.productRevenueValueText}>Rs 7540</Text>
        </View>

        <View style={styles.productSalesCardRow}>
          <View style={styles.rankNumBadge}>
            <Text style={styles.rankNumText}>2</Text>
          </View>
          <View style={styles.itemMetaBlock}>
            <Text style={styles.productRowTitleText}>Barahsinghe</Text>
            <Text style={styles.productSaleCountText}>18 orders</Text>
          </View>
          <Text style={styles.productRevenueValueText}>Rs 4025</Text>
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
  backTouchLink: { padding: 4 },
  headerBarTextTitle: { color: "#FFF", fontSize: 18, fontWeight: "700" },
  metricsBodyContent: { padding: 16 },
  sectionHeaderMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionSubTextTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 12,
    marginBottom: 12,
  },
  dateLabelText: { fontSize: 12, color: "#64748B", fontWeight: "500" },
  analyticsReportGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
    marginBottom: 16,
  },
  analyticalCardUnit: {
    width: "48%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    minHeight: 120,
  },
  cardIndicatorSymbol: { fontSize: 18, fontWeight: "700", color: "#2E7D32" },
  cardValueMajorText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 6,
  },
  cardLabelDescText: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 2,
    fontWeight: "500",
  },
  percentageGreenSubText: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "700",
    marginTop: 6,
  },
  metricNoticeSubText: {
    fontSize: 11,
    color: "#FF9800",
    fontWeight: "600",
    marginTop: 6,
  },
  productSalesCardRow: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  rankNumBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
  },
  rankNumText: { fontSize: 12, fontWeight: "700", color: "#1976D2" },
  itemMetaBlock: { marginLeft: 12, flex: 1 },
  productRowTitleText: { fontSize: 14, fontWeight: "700", color: "#1E293B" },
  productSaleCountText: { fontSize: 11, color: "#64748B", marginTop: 1 },
  productRevenueValueText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },
});
