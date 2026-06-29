import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Lucide icons loaded safely for app metrics and tab selections

import {
  CreditCard,
  History,
  Info,
  LayoutDashboard,
  Settings,
  TrendingUp,
  Users,
} from "lucide-react-native";

export default function BillingDashboardScreen() {
  const router = useRouter();

  const handleNavigation = (routeName: string) => {
    try {
      // expo-router routes map to the actual file/route segments under app/
      // app/Cashier/dashboard.tsx -> /Cashier/dashboard
      // app/Cashier/CounterPayment.tsx -> /Cashier/CounterPayment
      // app/Cashier/PaymentHistory.tsx -> /Cashier/PaymentHistory
      // app/Cashier/CustomerMembershipScreen.tsx -> /Cashier/CustomerMembershipScreen
      // app/Cashier/CashierProfileScreen.tsx -> /Cashier/CashierProfileScreen

      const map: Record<string, string> = {
        BillingDashboard: "/Cashier/dashboard",
        CounterPayment: "/Cashier/CounterPayment",
        PaymentHistory: "/Cashier/PaymentHistory",
        CustomerMembership: "/Cashier/CustomerMembershipScreen",
        CashierProfile: "/Cashier/CashierProfileScreen",
      };

      const normalized = map[routeName] ?? routeName;
      router.push(normalized as any);
    } catch (error) {
      console.error(`Navigation failed for route: ${routeName}`, error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Stat Card */}
        <View style={styles.mainCard}>
          <Text style={styles.cardTitle}>Billing Dashboard</Text>
          <Text style={styles.cardSubtitle}>
            Supporting smooth billing operations and customer satisfaction.
          </Text>

          <View style={styles.statsRow}>
            <View style={[styles.statBox, { marginRight: 16 }]}>
              <Text style={styles.statSymbol}>$</Text>
              <Text style={styles.statNumber}>1</Text>
              <Text style={styles.statLabel}>Ready to Bill</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statSymbol}>✓</Text>
              <Text style={styles.statNumber}>Npr 2480</Text>
              <Text style={styles.statLabel}>Today Revenue</Text>
            </View>
          </View>
        </View>

        {/* Navigation Menu Grid */}
        <View style={styles.menuGrid}>
          {/* Counter Payment (Connected to CounterPayment.tsx) */}
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => handleNavigation("CounterPayment")}
          >
            <CreditCard size={28} color="#0066cc" />
            <Text style={styles.menuText}>Counter Payment</Text>
          </TouchableOpacity>

          {/* Payment History (Connected to PaymentHistory.tsx) */}
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => handleNavigation("PaymentHistory")}
          >
            <History size={28} color="#0066cc" />
            <Text style={styles.menuText}>Payment History</Text>
          </TouchableOpacity>

          {/* Customer List (Connected to CustomerMembershipScreen.tsx) */}
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => handleNavigation("CustomerMembership")}
          >
            <Users size={28} color="#0066cc" />
            <Text style={styles.menuText}>Customer List</Text>
          </TouchableOpacity>

          {/* Invisible placeholder element to keep grid aligned symmetrically */}
          <View
            style={[styles.menuItem, styles.invisiblePlaceholder]}
            pointerEvents="none"
          />
        </View>

        {/* Role Permissions Box */}
        <View style={styles.permissionBox}>
          <View style={styles.permissionHeader}>
            <Info size={18} color="#0066cc" />
            <Text style={styles.permissionTitle}>ROLE PERMISSIONS</Text>
          </View>
          <Text style={styles.bulletPoint}>
            • Take orders and manage tables
          </Text>
          <Text style={styles.bulletPoint}>• View customer information</Text>
          <Text style={styles.bulletPoint}>• Monitor order status</Text>
        </View>
      </ScrollView>

      {/* Fixed Bottom Navigation Bar */}
      <View style={styles.bottomTabBar}>
        {/* Dashboard Link */}
        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
          onPress={() => handleNavigation("BillingDashboard")}
        >
          <LayoutDashboard size={24} color="#ffffff" />
          <Text style={styles.tabText}>Dashboard</Text>
        </TouchableOpacity>

        {/* Royalty Customer Link (Connected to CustomerMembershipScreen.tsx) */}
        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
          onPress={() => handleNavigation("CustomerMembership")}
        >
          <TrendingUp size={24} color="#ffffff" />
          <Text style={styles.tabText} numberOfLines={2}>
            Royalty Customer
          </Text>
        </TouchableOpacity>

        {/* Profile Link (Connected to CashierProfileScreen.tsx) */}
        <TouchableOpacity
          style={styles.tabItem}
          activeOpacity={0.7}
          onPress={() => handleNavigation("CashierProfile")}
        >
          <Settings size={24} color="#ffffff" />
          <Text style={styles.tabText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContainer: {
    padding: 24,
    paddingBottom: 110, // Gives spacing clear of the absolute bottom tab bar layout
  },
  mainCard: {
    backgroundColor: "#1e73be",
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  cardTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  cardSubtitle: {
    color: "#e0e0e0",
    fontSize: 13,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statBox: {
    flex: 1,
    backgroundColor: "#2c82cd",
    padding: 20,
    borderRadius: 8,
  },
  statSymbol: {
    color: "#fff",
    fontSize: 18,
    opacity: 0.9,
  },
  statNumber: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 6,
  },
  statLabel: {
    color: "#e0e0e0",
    fontSize: 12,
    opacity: 0.8,
  },
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  menuItem: {
    width: "49%",
    backgroundColor: "#fff",
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  invisiblePlaceholder: {
    backgroundColor: "transparent",
    borderWidth: 0,
    shadowOpacity: 0,
    elevation: 0,
  },
  menuText: {
    marginTop: 10,
    fontWeight: "600",
    color: "#333",
    fontSize: 14,
  },
  permissionBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#0066cc",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  permissionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  permissionTitle: {
    marginLeft: 8,
    fontWeight: "bold",
    color: "#444",
    fontSize: 12,
    letterSpacing: 0.5,
  },
  bulletPoint: {
    color: "#555",
    fontSize: 13,
    marginVertical: 3,
    paddingLeft: 4,
  },
  bottomTabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#1162cd",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 12,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  tabText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "500",
    marginTop: 4,
    textAlign: "center",
  },
});
