import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CashierProfileScreen from "../../app/Cashier/CashierProfileScreen";
import CounterPaymentScreen from "../../app/Cashier/CounterPayment";
import CustomerMembershipScreen from "../../app/Cashier/CustomerMembershipScreen";
import BillingDashboardScreen from "../../app/Cashier/dashboard";
import PaymentHistoryScreen from "../../app/Cashier/PaymentHistory";
import QRPaymentScreen from "../../app/Cashier/QrPaymentScreen";

const Stack = createNativeStackNavigator();

export default function CashierNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="BillingDashboard"
        screenOptions={{
          headerStyle: { backgroundColor: "#1e73be" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="BillingDashboard"
          component={BillingDashboardScreen}
          options={{ title: "Billing Dashboard" }}
        />
        <Stack.Screen
          name="CounterPayment"
          component={CounterPaymentScreen}
          options={{ title: "Counter Payment" }}
        />
        <Stack.Screen
          name="PaymentHistory"
          component={PaymentHistoryScreen}
          options={{ title: "Payment History" }}
        />
        <Stack.Screen
          name="CustomerMembership"
          component={CustomerMembershipScreen}
          options={{ title: "Customer & Membership" }}
        />
        <Stack.Screen
          name="QRPayment"
          component={QRPaymentScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CashierProfile"
          component={CashierProfileScreen}
          options={{ title: "Cashier Workspace" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
