import { CheckCircle2, Clock, Flame, XCircle } from "lucide-react-native";
import { FlatList, Text, View } from "react-native";
import { Order, OrderStatus } from "./Orders";

interface OrdersListProps {
  orders: Order[];
}

// Map configuration for individual status badge styling & icons
const STATUS_CONFIG: Record<
  Exclude<OrderStatus, "all">,
  { bg: string; color: string; label: string; icon: any }
> = {
  pending: { bg: "#FEF3C7", color: "#D97706", label: "Pending", icon: Clock },
  preparing: {
    bg: "#FFE6D4",
    color: "#FF7A1A",
    label: "Preparing",
    icon: Flame,
  },
  served: {
    bg: "#E0ECFF",
    color: "#2F80ED",
    label: "Served",
    icon: CheckCircle2,
  },
  ready: {
    bg: "#DEF7EC",
    color: "#03543F",
    label: "Ready",
    icon: CheckCircle2,
  },
  cancelled: {
    bg: "#FCE8E6",
    color: "#E53E3E",
    label: "Cancelled",
    icon: XCircle,
  },
};

export default function OrdersList({ orders }: OrdersListProps) {
  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ gap: 16, paddingBottom: 24 }}
      renderItem={({ item }) => {
        const statusStyle = STATUS_CONFIG[item.status] || STATUS_CONFIG.pending;
        const StatusIcon = statusStyle.icon;

        return (
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 18,
              padding: 18,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.04,
              shadowRadius: 6,
              elevation: 2,
            }}
          >
            {/* Top row: ID and Time metadata */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 4,
              }}
            >
              <Text
                style={{ fontSize: 16, fontWeight: "700", color: "#1A202C" }}
              >
                {item.id}
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  backgroundColor: "#F7FAFC",
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                  borderRadius: 20,
                }}
              >
                <Clock size={13} color="#718096" />
                <Text
                  style={{ fontSize: 11, color: "#718096", fontWeight: "500" }}
                >
                  {typeof item.timestamp === "string"
                    ? item.timestamp
                    : "Just now"}
                </Text>
              </View>
            </View>

            {/* Table layout line */}
            <Text
              style={{
                fontSize: 14,
                color: "#4A5568",
                marginBottom: 12,
                fontWeight: "500",
              }}
            >
              Table {item.tableNumber}
            </Text>

            {/* Food Items layout mapping */}
            <View style={{ marginBottom: 16, gap: 4 }}>
              {item.items.map((food, index) => (
                <Text
                  key={index}
                  style={{ fontSize: 14, color: "#4A5568", fontWeight: "500" }}
                >
                  {food.quantity}× {food.name}
                </Text>
              ))}
            </View>

            {/* Bottom Row: Dynamic Status tag and exact Currency font weighting */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  backgroundColor: statusStyle.bg,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 10,
                }}
              >
                <StatusIcon size={14} color={statusStyle.color} />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "700",
                    color: statusStyle.color,
                  }}
                >
                  {statusStyle.label}
                </Text>
              </View>

              <Text
                style={{ fontSize: 18, fontWeight: "800", color: "#1A202C" }}
              >
                RS {item.totalPrice}
              </Text>
            </View>
          </View>
        );
      }}
    />
  );
}
