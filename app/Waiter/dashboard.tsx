import { useRouter } from "expo-router";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  ClipboardList,
  CreditCard,
  LayoutGrid,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react-native";
import { useEffect, useState } from "react";
import { waiterApi } from "../../src/navigation/api/api";
import PaymentModal from "./PaymentModal";

import {
  Dimensions,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;
const SIDEBAR_WIDTH = width * 0.75;

export default function WaiterDashboard({ navigation }: { navigation?: any }) {
  const router = useRouter();
  const [view, setView] = useState<"dashboard" | "payment" | "print">(
    "dashboard",
  );

  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Explicitly typing this state as a string to avoid strict type casting errors
  const [restaurantName, setRestaurantName] = useState<string>("Loading...");

  useEffect(() => {
    waiterApi
      .getCurrentTenant()
      .then((tenantData: any) => {
        console.log("Database connection successful!", tenantData);
        if (tenantData && tenantData.name) {
          setRestaurantName(String(tenantData.name));
        } else {
          setRestaurantName("Ready to serve great food");
        }
      })
      .catch((error: any) => {
        console.error("Vercel backend connection error:", error);
        setRestaurantName("Offline Mode");
      });
  }, []);

  const categories = [
    { name: "Menu and Category", path: "/Waiter/MenuCatalog" },
    { name: "Manage Tables", path: "/Waiter/ManageTables" },
    { name: "Order Management", path: "/Waiter/OrdersList" },
    { name: "Recipe Management", path: "/Waiter/RecipeManagement" },
    { name: "Stock Management", path: "/Waiter/StockManagement" },
    { name: "Discount & Offers", path: "/Waiter/Offers" },
    { name: "Cafe Reports", path: "/Waiter/Reports" },
    { name: "Cafe Settings", path: "/Waiter/Settings" },
  ];

  const handleCategoryPress = (path: string) => {
    setIsMenuOpen(false);
    // Explicit type conversion to any prevents dynamic router compilation bugs
    router.push(path as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1976D2" />

      {/* --- SIDEBAR DRAWER OVERLAY --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={isMenuOpen}
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.backdropTouch}
            activeOpacity={1}
            onPress={() => setIsMenuOpen(false)}
          />

          <View style={styles.sidebarContainer}>
            <SafeAreaView style={styles.sidebarContent}>
              {/* Sidebar Header */}
              <View style={styles.sidebarHeader}>
                <View style={styles.logoContainer}>
                  <Text style={styles.logoTextMain}>S</Text>
                  <View>
                    <Text style={styles.logoTextTitle}>SHEEPALU</Text>
                    <Text style={styles.logoTextSub}>SOLUTIONS</Text>
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => setIsMenuOpen(false)}
                  style={styles.closeButton}
                >
                  <X color="#555" size={24} />
                </TouchableOpacity>
              </View>

              {/* Search Bar */}
              <View style={styles.searchSection}>
                <Search color="#42A5F5" size={20} style={styles.searchIcon} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search"
                  placeholderTextColor="#90CAF9"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              <Text style={styles.sidebarSectionTitle}>Categories</Text>

              {/* Menu Items Scroll List */}
              <ScrollView
                style={styles.menuItemsList}
                showsVerticalScrollIndicator={false}
              >
                {categories.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.menuItemRow}
                    onPress={() => handleCategoryPress(item.path)}
                  >
                    <Text style={styles.menuItemText}>{item.name}</Text>
                    <ChevronRight color="#757575" size={18} />
                  </TouchableOpacity>
                ))}
                {/* Log Out */}
                <TouchableOpacity
                  style={styles.logoutButton}
                  onPress={() => {
                    setIsMenuOpen(false);
                    router.replace("/Waiter/login" as any);
                  }}
                >
                  <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                {/* Contact Footer */}
                <View style={styles.sidebarFooter}>
                  <View style={styles.footerRow}>
                    <Phone
                      color="#1976D2"
                      size={18}
                      style={styles.footerIcon}
                    />
                    <Text style={styles.footerText}>
                      01-111111 / 9800000000
                    </Text>
                  </View>
                  <View style={styles.footerRow}>
                    <Mail color="#1976D2" size={18} style={styles.footerIcon} />
                    <Text style={styles.footerText}>sheepalusolutions</Text>
                  </View>
                </View>
              </ScrollView>
            </SafeAreaView>
          </View>
        </View>
      </Modal>

      {/* --- DASHBOARD HEADER --- */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setIsMenuOpen(true)}
        >
          <Menu color="#FFFFFF" size={28} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Waiter Dashboard</Text>
          <Text style={styles.headerSubtitle}>{restaurantName} 🍽️</Text>
        </View>
      </View>

      {/* --- PAYMENT MODAL --- */}
      <PaymentModal
        isVisible={isPaymentModalVisible}
        onClose={() => setIsPaymentModalVisible(false)}
      />

      {/* --- MAIN CONTENT --- */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.grid}>
          <TouchableOpacity
            style={[styles.card, styles.purpleCard]}
            onPress={() => router.push("/Waiter/OrderCart" as any)}
          >
            <ShoppingCart color="#FFFFFF" size={32} style={styles.cardIcon} />
            <Text style={styles.cardText}>New Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, styles.blueCard]}
            onPress={() => router.push("/Waiter/Orders" as any)}
          >
            <ClipboardList color="#FFFFFF" size={32} style={styles.cardIcon} />
            <Text style={styles.cardText}>Active Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, styles.blueCard]}
            onPress={() => setIsPaymentModalVisible(true)}
          >
            <CreditCard color="#FFFFFF" size={32} style={styles.cardIcon} />
            <Text style={styles.cardText}>Payment</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, styles.purpleCard]}
            onPress={() => router.push("/Waiter/ManageTables" as any)}
          >
            <Calendar color="#FFFFFF" size={32} style={styles.cardIcon} />
            <Text style={styles.cardText}>Manage Tables</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.centerCardContainer}>
          <TouchableOpacity
            style={[styles.card, styles.blueCard, styles.centerCard]}
            onPress={() => router.push("/Waiter/MenuCatalog" as any)}
          >
            <BookOpen color="#FFFFFF" size={32} style={styles.cardIcon} />
            <Text style={styles.cardText}>Categorized menu</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* --- BOTTOM NAVIGATION BAR --- */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/Waiter/ManageTables" as any)}
        >
          <LayoutGrid color="#FFFFFF" size={24} />
          <Text style={styles.navText}>Tables</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/Waiter/MenuCatalog" as any)}
        >
          <BookOpen color="#FFFFFF" size={24} />
          <Text style={styles.navText}>Menus</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/Waiter/Orders" as any)}
        >
          <ClipboardList color="#FFFFFF" size={24} />
          <Text style={styles.navText}>Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/Waiter/Profile" as any)}
        >
          <User color="#FFFFFF" size={24} />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EBF3FE",
  },
  header: {
    backgroundColor: "#1976D2",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  menuButton: {
    marginRight: 16,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
    marginRight: 40,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    color: "#E0E0E0",
    fontSize: 14,
    marginTop: 4,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: CARD_WIDTH,
    height: 120,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  purpleCard: {
    backgroundColor: "#5E43FF",
  },
  blueCard: {
    backgroundColor: "#42A5F5",
  },
  cardIcon: {
    marginBottom: 8,
  },
  cardText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  centerCardContainer: {
    alignItems: "center",
    marginTop: 4,
  },
  centerCard: {
    width: CARD_WIDTH + 20,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#1976D2",
    paddingVertical: 10,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  navText: {
    color: "#FFFFFF",
    fontSize: 11,
    marginTop: 4,
  },

  /* --- SIDEBAR STYLES --- */
  modalOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  backdropTouch: {
    flex: 1,
  },
  sidebarContainer: {
    width: SIDEBAR_WIDTH,
    height: height,
    backgroundColor: "#EEF6FF",
    elevation: 16,
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  sidebarContent: {
    flex: 1,
    paddingTop: 10,
  },
  sidebarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E8F5",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  logoTextMain: {
    fontSize: 28,
    fontWeight: "900",
    color: "#0D47A1",
    marginRight: 6,
  },
  logoTextTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#0D47A1",
    letterSpacing: 0.5,
  },
  logoTextSub: {
    fontSize: 9,
    fontWeight: "600",
    color: "#42A5F5",
    letterSpacing: 0.5,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDD",
    justifyContent: "center",
    alignItems: "center",
  },
  searchSection: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#90CAF9",
    borderRadius: 8,
    marginHorizontal: 16,
    marginTop: 18,
    paddingHorizontal: 10,
    height: 42,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: "#000000",
    fontSize: 15,
  },
  sidebarSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginHorizontal: 16,
    marginTop: 22,
    marginBottom: 8,
  },
  menuItemsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  menuItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 0.5,
    borderBottomColor: "#D1E2F7",
  },
  menuItemText: {
    fontSize: 15,
    color: "#424242",
    fontWeight: "500",
  },
  logoutButton: {
    backgroundColor: "#007FFF",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 20,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  sidebarFooter: {
    marginTop: 10,
    paddingBottom: 40,
    borderTopWidth: 0.5,
    borderTopColor: "#D1E2F7",
    paddingTop: 16,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  footerIcon: {
    marginRight: 10,
  },
  footerText: {
    fontSize: 14,
    color: "#455A64",
    fontWeight: "500",
  },
});
