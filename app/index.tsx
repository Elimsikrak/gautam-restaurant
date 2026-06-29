import {
    FontAwesome5,
    Ionicons,
    MaterialCommunityIcons,
    MaterialIcons,
} from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function RoleSelectionScreen() {
  const router = useRouter();

  const handleRolePress = (role: string) => {
    console.log(`Navigating to ${role} flow...`);
    switch (role) {
      case "Admin":
        router.push("/Admin/login");
        break;
      case "Waiter":
        router.push("/Waiter/login");
        break;
      case "Kitchen":
        router.push("/Kitchen/login");
        break;
      case "Cashier":
        router.push("/Cashier/login");
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      bounces={false}
      accessibilityLabel="Role selection screen"
    >
      <View style={styles.container}>
        {/* Header Branding */}
        <View style={styles.headerContainer}>
          <Text style={styles.mainTitle} accessibilityRole="header">
            Restaurant POS
          </Text>
          <Text style={styles.subtitle}>Ready to serve great food 🍽️</Text>
        </View>

        {/* 2x2 Grid Layout */}
        <View style={styles.gridContainer}>
          {/* Admin Role Card */}
          <Pressable
            style={[styles.card, { backgroundColor: "#FF5722" }]}
            onPress={() => handleRolePress("Admin")}
          >
            <FontAwesome5 name="user-tie" size={48} color="#fff" />
            <Text style={styles.cardText}>Admin</Text>
          </Pressable>

          {/* Waiter Role Card */}
          <Pressable
            style={[styles.card, { backgroundColor: "#FFC107" }]}
            onPress={() => handleRolePress("Waiter")}
          >
            {/* FIX: Changed to match the exact person/waiter outline icon */}
            <Ionicons name="person-outline" size={48} color="#fff" />
            {/* FIX: Changed text color to white to match screenshot */}
            <Text style={styles.cardText}>Waiter</Text>
          </Pressable>

          {/* Kitchen Role Card */}
          <Pressable
            style={[styles.card, { backgroundColor: "#4CAF50" }]}
            onPress={() => handleRolePress("Kitchen")}
          >
            <MaterialCommunityIcons name="chef-hat" size={54} color="#fff" />
            <Text style={styles.cardText}>Kitchen</Text>
          </Pressable>

          {/* Cashier Role Card */}
          <Pressable
            style={[styles.card, { backgroundColor: "#2196F3" }]}
            onPress={() => handleRolePress("Cashier")}
          >
            {/* FIX: Wrapped in a styled container to match the black box badge in screenshot */}
            <View style={styles.cashierIconBadge}>
              <MaterialIcons name="point-of-sale" size={32} color="#2196F3" />
            </View>
            <Text style={styles.cardText}>Cashier</Text>
          </Pressable>
        </View>

        {/* Footer Tech Indicator */}
        <Text style={styles.footerText}>Powered by Modern POS Technology</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
    paddingHorizontal: 24,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 44,
  },
  mainTitle: {
    fontSize: 38,
    fontWeight: "900",
    color: "#000",
    textAlign: "center",
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#7e7e7e",
    textAlign: "center",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 18,
    maxWidth: 480,
    width: "100%",
  },
  card: {
    width: "47%",
    aspectRatio: 1.05,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    gap: 14,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        cursor: "pointer",
        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)",
      },
    }),
  },
  cardText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: -0.2,
  },
  cashierIconBadge: {
    backgroundColor: "#000",
    padding: 6,
    borderRadius: 8,
  },
  footerText: {
    marginTop: 50,
    fontSize: 12,
    fontWeight: "500",
    color: "#b0b0b0",
  },
});
