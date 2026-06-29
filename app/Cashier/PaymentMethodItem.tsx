import { ChevronRight } from "lucide-react-native";
import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";

interface PaymentMethodItemProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  variant?: "grid" | "row";
  isSelected?: boolean;
  style?: ViewStyle;
}

export default function PaymentMethodItem({
  title,
  subtitle,
  icon,
  onPress,
  variant = "row",
  isSelected = false,
  style,
}: PaymentMethodItemProps) {
  // Grid Variant Render layout configuration (Used for Digital Wallets Grid)
  if (variant === "grid") {
    return (
      <TouchableOpacity
        style={[styles.gridCard, isSelected && styles.selectedCard, style]}
        onPress={onPress}
      >
        <View style={styles.gridIconContainer}>
          {icon ? icon : <View style={styles.fallbackIconDot} />}
        </View>
        <Text style={styles.gridTitle} numberOfLines={1}>
          {title}
        </Text>
      </TouchableOpacity>
    );
  }

  // Row Variant Render layout configuration (Used for Other Payment Methods list)
  return (
    <TouchableOpacity
      style={[styles.rowItem, isSelected && styles.selectedRow, style]}
      onPress={onPress}
    >
      <View style={styles.rowLeftSection}>
        {icon && <View style={styles.rowIconContainer}>{icon}</View>}
        <View style={styles.rowTextStack}>
          <Text style={styles.rowTitle}>{title}</Text>
          {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <ChevronRight size={18} color="#94a3b8" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // Shared States
  selectedCard: {
    borderColor: "#3b82f6",
    backgroundColor: "#eff6ff",
  },
  selectedRow: {
    borderColor: "#3b82f6",
    backgroundColor: "#f0f9ff",
  },

  // Grid Styles
  gridCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  gridIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f8fafc",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  fallbackIconDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#cbd5e1",
  },
  gridTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334155",
    textAlign: "center",
  },

  // Row Styles
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#edf2f7",
  },
  rowLeftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  rowIconContainer: {
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  rowTextStack: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e293b",
  },
  rowSubtitle: {
    fontSize: 11,
    color: "#64748b",
    marginTop: 2,
  },
});
