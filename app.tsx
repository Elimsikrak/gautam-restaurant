import { NavigationContainer } from "@react-navigation/native";
import {
    createNativeStackNavigator,
    NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import AdminLogin from "./app/Admin/login";
import CashierLogin from "./app/Cashier/login";
import KitchenLogin from "./app/Kitchen/login";
import WaiterLogin from "./app/Waiter/login";

import AdminDashboard from "./app/Admin/dashboard";
import CashierDashboard from "./app/Cashier/dashboard";
import KitchenDashboard from "./app/Kitchen/dashboard";
import WaiterDashboard from "./app/Waiter/dashboard";

// Keep the existing UI and routing structure; just connect the screen components
// that actually exist in your repo.

type RootStackParamList = {
  Login: undefined;
  LoginAdmin: undefined;
  LoginWaiter: undefined;
  LoginKitchen: undefined;
  LoginCashier: undefined;

  Home: undefined;

  AdminDashboard: undefined;
  WaiterDashboard: undefined;
  KitchenDashboard: undefined;
  CashierDashboard: undefined;

  // These routes are not currently wired with components in app.tsx.
  // They are kept to avoid breaking the existing navigation type.
  NewOrder: undefined;
  ActiveOrders: undefined;
  Payment: undefined;
  ManageTables: undefined;
  CategorizedMenu: undefined;
};

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};

function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>Restaurant POS</Text>
        <Text style={styles.subTitle}>Ready to serve great food 🍽️</Text>
      </View>

      {/* Grid Menu Section */}
      <View style={styles.gridContainer}>
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#F15A24" }]}
            onPress={() => navigation.navigate("LoginAdmin")}
          >
            <Text style={styles.iconText}>👔</Text>
            <Text style={styles.cardText}>Admin</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#FFC107" }]}
            onPress={() => navigation.navigate("LoginWaiter")}
          >
            <Text style={styles.iconText}>🧑‍🍳</Text>
            <Text style={styles.cardText}>Waiter</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#4CAF50" }]}
            onPress={() => navigation.navigate("LoginKitchen")}
          >
            <Text style={styles.iconText}>👨‍🍳</Text>
            <Text style={styles.cardText}>Kitchen</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, { backgroundColor: "#2196F3" }]}
            onPress={() => navigation.navigate("LoginCashier")}
          >
            <Text style={styles.iconText}>💰</Text>
            <Text style={styles.cardText}>Cashier</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  const Stack = createNativeStackNavigator<RootStackParamList>();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="LoginAdmin"
          component={AdminLogin}
          options={{ title: "Admin Sign in" }}
        />
        <Stack.Screen
          name="LoginWaiter"
          component={WaiterLogin}
          options={{ title: "Waiter Sign in" }}
        />
        <Stack.Screen
          name="LoginKitchen"
          component={KitchenLogin}
          options={{ title: "Kitchen Sign in" }}
        />
        <Stack.Screen
          name="LoginCashier"
          component={CashierLogin}
          options={{ title: "Cashier Sign in" }}
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="AdminDashboard"
          component={AdminDashboard as any}
          options={{ title: "Admin" }}
        />
        <Stack.Screen
          name="WaiterDashboard"
          component={WaiterDashboard as any}
          options={{ title: "Waiter" }}
        />
        <Stack.Screen
          name="KitchenDashboard"
          component={KitchenDashboard as any}
          options={{ title: "Kitchen" }}
        />
        <Stack.Screen
          name="CashierDashboard"
          component={CashierDashboard as any}
          options={{ title: "Cashier" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerContainer: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 40,
  },
  mainTitle: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#000000",
    letterSpacing: 0.5,
  },
  subTitle: {
    fontSize: 18,
    color: "#8E8E93",
    marginTop: 8,
  },
  gridContainer: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  card: {
    width: "47%",
    aspectRatio: 1,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  iconText: {
    fontSize: 40,
    marginBottom: 12,
  },
  cardText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
});
