import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { height } = Dimensions.get("window");

// Mock Data for Initial Staff List matching UI
const INITIAL_USERS = [
  {
    id: "1",
    name: "Rajesh Kumar",
    role: "Waiter",
    phone: "9876543210",
    initial: "RK",
    icon: "coffee",
  },
  {
    id: "2",
    name: "Priya Sharma",
    role: "Admin",
    phone: "9876543211",
    initial: "AS",
    icon: "shield-alt",
  },
  {
    id: "3",
    name: "Amit Singh",
    role: "Cashier",
    phone: "9876543212",
    initial: "AS",
    icon: "credit-card",
  },
  {
    id: "4",
    name: "Neha Patel",
    role: "Kitchen",
    phone: "9876543213",
    initial: "NP",
    icon: "utensils",
  },
];

export default function ManageUsers({ navigation }: any) {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form State Elements
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("Waiter");

  // Permission Toggle States
  const [viewReports, setViewReports] = useState(false);
  const [manageMenu, setManageMenu] = useState(false);
  const [editPrices, setEditPrices] = useState(false);
  const [applyDiscounts, setApplyDiscounts] = useState(false);
  const [voidOrders, setVoidOrders] = useState(false);

  // Add Member Action Handler
  const handleCreateAccount = () => {
    if (!fullName || !phone) return;

    let roleIcon = "coffee";
    if (selectedRole === "Admin") roleIcon = "shield-alt";
    if (selectedRole === "Cashier") roleIcon = "credit-card";
    if (selectedRole === "Kitchen") roleIcon = "utensils";

    const newUser = {
      id: String(users.length + 1),
      name: fullName,
      role: selectedRole,
      phone: phone,
      initial: fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2),
      icon: roleIcon,
    };

    setUsers([...users, newUser]);
    resetForm();
  };

  const resetForm = () => {
    setFullName("");
    setPhone("");
    setUsername("");
    setPassword("");
    setSelectedRole("Waiter");
    setViewReports(false);
    setManageMenu(false);
    setEditPrices(false);
    setApplyDiscounts(false);
    setVoidOrders(false);
    setShowAddForm(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation Bar Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation?.goBack()}
          style={styles.backTouchLink}
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerBarTextTitle}>Manage Users</Text>
        <TouchableOpacity
          style={styles.addButtonHeader}
          onPress={() => setShowAddForm(true)}
        >
          <Text style={styles.addButtonText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Render Users Roster Cards List */}
        <View style={styles.userListWrapper}>
          {users.map((user) => (
            <TouchableOpacity key={user.id} style={styles.userListItemRow}>
              <View style={styles.avatarCircleBg}>
                <Text style={styles.avatarInitialText}>{user.initial}</Text>
              </View>
              <View style={styles.userInfoMetaBlock}>
                <Text style={styles.userNameText}>{user.name}</Text>
                <Text style={styles.userSubText}>
                  {user.role.toLowerCase()} · {user.phone}
                </Text>
              </View>
              <View style={styles.roleIconContainer}>
                <FontAwesome5 name={user.icon} size={16} color="#64748B" />
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color="#94A3B8"
                style={{ marginLeft: 8 }}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Dynamic Add Staff Member Multi-Input Panel Block */}
        {showAddForm && (
          <View style={styles.addStaffFormContainer}>
            <Text style={styles.formSectionHeadingText}>Add staff member</Text>

            {/* Input Groups */}
            <Text style={styles.formElementFieldLabel}>Full name</Text>
            <TextInput
              style={styles.formInputFieldStyle}
              placeholder="Enter full name"
              placeholderTextColor="#94A3B8"
              value={fullName}
              onChangeText={setFullName}
            />

            <Text style={styles.formElementFieldLabel}>Phone</Text>
            <TextInput
              style={styles.formInputFieldStyle}
              placeholder="Enter phone number"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <Text style={styles.formElementFieldLabel}>Username</Text>
            <TextInput
              style={styles.formInputFieldStyle}
              placeholder="Enter username"
              placeholderTextColor="#94A3B8"
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
            />

            <Text style={styles.formElementFieldLabel}>Temporary password</Text>
            <TextInput
              style={styles.formInputFieldStyle}
              placeholder="Create password"
              placeholderTextColor="#94A3B8"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {/* Segmented Grid Role Picker Component */}
            <Text style={styles.formElementFieldLabel}>Role</Text>
            <View style={styles.roleSelectionContainerRow}>
              {["Waiter", "Admin", "Cashier", "Kitchen"].map((role) => (
                <TouchableOpacity
                  key={role}
                  style={[
                    styles.roleSelectChip,
                    selectedRole === role && styles.activeRoleSelectChip,
                  ]}
                  onPress={() => setSelectedRole(role)}
                >
                  <Text
                    style={[
                      styles.roleChipText,
                      selectedRole === role && styles.activeRoleChipText,
                    ]}
                  >
                    {role}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* System Fine-Grained Permissions Toggle Suite */}
            <Text
              style={[
                styles.formElementFieldLabel,
                { marginTop: 16, marginBottom: 10 },
              ]}
            >
              Permissions
            </Text>

            <View style={styles.toggleItemLine}>
              <Text style={styles.toggleItemLabelText}>View reports</Text>
              <Switch
                value={viewReports}
                onValueChange={setViewReports}
                trackColor={{ true: "#2196F3", false: "#CBD5E1" }}
                thumbColor="#FFF"
              />
            </View>

            <View style={styles.toggleItemLine}>
              <Text style={styles.toggleItemLabelText}>Manage menu</Text>
              <Switch
                value={manageMenu}
                onValueChange={setManageMenu}
                trackColor={{ true: "#2196F3", false: "#CBD5E1" }}
                thumbColor="#FFF"
              />
            </View>

            <View style={styles.toggleItemLine}>
              <Text style={styles.toggleItemLabelText}>Edit prices</Text>
              <Switch
                value={editPrices}
                onValueChange={setEditPrices}
                trackColor={{ true: "#2196F3", false: "#CBD5E1" }}
                thumbColor="#FFF"
              />
            </View>

            <View style={styles.toggleItemLine}>
              <Text style={styles.toggleItemLabelText}>Apply discounts</Text>
              <Switch
                value={applyDiscounts}
                onValueChange={setApplyDiscounts}
                trackColor={{ true: "#2196F3", false: "#CBD5E1" }}
                thumbColor="#FFF"
              />
            </View>

            <View style={styles.toggleItemLine}>
              <Text style={styles.toggleItemLabelText}>Void orders</Text>
              <Switch
                value={voidOrders}
                onValueChange={setVoidOrders}
                trackColor={{ true: "#2196F3", false: "#CBD5E1" }}
                thumbColor="#FFF"
              />
            </View>

            {/* Action Buttons */}
            <TouchableOpacity
              style={styles.submitActionButton}
              onPress={handleCreateAccount}
            >
              <Text style={styles.submitActionText}>Create account</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelFormButton}
              onPress={resetForm}
            >
              <Text style={styles.cancelFormText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Main Base Absolute Footer Navigation View Tab Bar */}
      <View style={styles.bottomTabBarContainer}>
        <TouchableOpacity
          onPress={() => navigation?.navigate("Admin/dashboard")}
          style={styles.inactiveTabItem}
        >
          <Ionicons name="grid-outline" size={20} color="#B3E5FC" />
          <Text style={styles.inactiveTabBarLabelText}>Table</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation?.navigate("Admin/ManageMenu")}
          style={styles.inactiveTabItem}
        >
          <Ionicons name="book-outline" size={20} color="#B3E5FC" />
          <Text style={styles.inactiveTabBarLabelText}>Menus</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation?.navigate("Admin/Reports")}
          style={styles.inactiveTabItem}
        >
          <Ionicons name="stats-chart-outline" size={20} color="#B3E5FC" />
          <Text style={styles.inactiveTabBarLabelText}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.activeTabItem}>
          <Ionicons name="people" size={20} color="#FFF" />
          <Text style={styles.tabBarLabelText}>Profile</Text>
        </TouchableOpacity>
      </View>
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
  addButtonHeader: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addButtonText: { color: "#FFF", fontSize: 12, fontWeight: "700" },
  scrollContainer: { paddingBottom: 110 },
  userListWrapper: { padding: 16, gap: 10 },
  userListItemRow: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    elevation: 1,
  },
  avatarCircleBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarInitialText: { fontSize: 12, fontWeight: "700", color: "#475569" },
  userInfoMetaBlock: { marginLeft: 12, flex: 1 },
  userNameText: { fontSize: 14, fontWeight: "700", color: "#1E293B" },
  userSubText: { fontSize: 11, color: "#64748B", marginTop: 2 },
  roleIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },

  // Add Staff Form Layout & Elements
  addStaffFormContainer: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  formSectionHeadingText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 16,
  },
  formElementFieldLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 6,
    marginTop: 10,
  },
  formInputFieldStyle: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#D8E2EF",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 42,
    color: "#0F172A",
    fontSize: 14,
    marginBottom: 4,
  },

  // Segmented Control Chips
  roleSelectionContainerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
    gap: 6,
  },
  roleSelectChip: {
    flex: 1,
    height: 36,
    backgroundColor: "#F1F5F9",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  activeRoleSelectChip: { backgroundColor: "#2196F3", borderColor: "#1976D2" },
  roleChipText: { fontSize: 12, color: "#475569", fontWeight: "600" },
  activeRoleChipText: { color: "#FFF", fontWeight: "700" },

  // Permission Action Row Lists
  toggleItemLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  toggleItemLabelText: { fontSize: 13, fontWeight: "500", color: "#334155" },

  // Form Submission Footer Control Actions
  submitActionButton: {
    backgroundColor: "#2196F3",
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 10,
  },
  submitActionText: { color: "#FFF", fontSize: 14, fontWeight: "700" },
  cancelFormButton: {
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  cancelFormText: { color: "#64748B", fontSize: 14, fontWeight: "600" },

  // Global Tab Footer styles
  bottomTabBarContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: "#1976D2",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  activeTabItem: { alignItems: "center", justifyContent: "center" },
  inactiveTabItem: { alignItems: "center", justifyContent: "center" },
  tabBarLabelText: {
    color: "#FFF",
    fontSize: 10,
    marginTop: 4,
    fontWeight: "600",
  },
  inactiveTabBarLabelText: { color: "#B3E5FC", fontSize: 10, marginTop: 4 },
});
