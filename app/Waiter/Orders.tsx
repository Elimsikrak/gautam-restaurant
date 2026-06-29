import { ArrowLeft } from "lucide-react-native";
import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import OrdersList from "./OrdersList";

// Single unified status type definition used for both state tracking and logic
export type OrderStatus =
  | "all"
  | "pending"
  | "preparing"
  | "ready"
  | "served"
  | "cancelled";

export interface OrderItem {
  name: string;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableNumber: string | number;
  customerCount: number;
  items: OrderItem[];
  status: Exclude<OrderStatus, "all">;
  timestamp: string | Date;
  totalPrice: number;
}

const mockOrders: Order[] = [
  {
    id: "ORD001",
    tableNumber: 5,
    customerCount: 2,
    status: "preparing",
    timestamp: "10 min ago",
    totalPrice: 550,
    items: [
      { name: "Momo", quantity: 2 },
      { name: "Lemonade", quantity: 1, notes: "Less ice" },
    ],
  },
  {
    id: "ORD002",
    tableNumber: 2,
    customerCount: 4,
    status: "served",
    timestamp: "25 min ago",
    totalPrice: 849,
    items: [
      { name: "Buffalo wings", quantity: 1 },
      { name: "Tuborg", quantity: 2 },
    ],
  },
  {
    id: "ORD003",
    tableNumber: 7,
    customerCount: 3,
    status: "ready",
    timestamp: "1 hour ago",
    totalPrice: 940,
    items: [
      { name: "Biryani", quantity: 1 },
      { name: "Momo", quantity: 1 },
      { name: "Mango Shake", quantity: 1 },
    ],
  },
  {
    id: "ORD004",
    tableNumber: 3,
    customerCount: 1,
    status: "cancelled",
    timestamp: "2 hours ago",
    totalPrice: 8500,
    items: [{ name: "JD", quantity: 1, notes: "With coke" }],
  },
];

const TAB_META: Array<{ tab: OrderStatus; label: string }> = [
  { tab: "all", label: "All" },
  { tab: "preparing", label: "Preparing" },
  { tab: "served", label: "Served" },
  { tab: "ready", label: "Ready" },
  { tab: "cancelled", label: "Cancelled" },
];

interface OrdersScreenProps {
  navigation?: {
    goBack: () => void;
  };
}

export default function Orders({ navigation }: OrdersScreenProps) {
  const [activeTab, setActiveTab] = useState<OrderStatus>("all");

  const filtered = useMemo(() => {
    if (activeTab === "all") {
      return mockOrders.filter((o) => o.status !== "cancelled");
    }
    return mockOrders.filter((o) => o.status === activeTab);
  }, [activeTab]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#EBF3FC" }}>
      {/* Fixed Header Layout (single unified row) */}
      <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <ArrowLeft size={22} color="#0F52BA" />
          </TouchableOpacity>

          <View
            style={{
              backgroundColor: "#1D52B4",
              paddingHorizontal: 24,
              paddingVertical: 10,
              borderRadius: 16,
            }}
          >
            <Text
              style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "bold" }}
            >
              orders
            </Text>
          </View>
        </View>
      </View>

      {/* Navigation Filter Tabs Bar */}
      <View style={{ marginBottom: 16 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
        >
          {TAB_META.map((t) => {
            const isSelected = activeTab === t.tab;
            return (
              <TouchableOpacity
                key={t.tab}
                onPress={() => setActiveTab(t.tab)}
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderRadius: 12,
                  backgroundColor: isSelected ? "#1D52B4" : "#FFFFFF",
                  elevation: isSelected ? 0 : 1,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: isSelected ? "#FFFFFF" : "#4A5568",
                  }}
                >
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Main Container View List */}
      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        <OrdersList orders={filtered} />
      </View>
    </SafeAreaView>
  );
}
