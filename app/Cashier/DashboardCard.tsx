import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

interface DashboardCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  value?: string | number;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "metric";
  style?: ViewStyle;
}

export default function DashboardCard({
  title,
  subtitle,
  icon,
  value,
  onPress,
  variant = "secondary",
  style,
}: DashboardCardProps) {
  // Render KPI statistical style cards (e.g., Today's Revenue, Ready to Bill boxes)
  if (variant === "metric") {
    return (
      <View style={[styles.metricCard, style]}>
        {icon && <View style={styles.metricIcon}>{icon}</View>}
        <Text style={styles.metricValue}>{value}</Text>
        <Text style={styles.metricTitle}>{title}</Text>
      </View>
    );
  }

  // Render navigation buttons (e.g., Counter Payment, Payment History grid items)
  return (
    <TouchableOpacity
      style={[
        styles.card,
        variant === "primary" ? styles.primaryCard : styles.secondaryCard,
        style,
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <View style={styles.textContainer}>
        <Text
          style={[styles.title, variant === "primary" && styles.primaryText]}
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            style={[
              styles.subtitle,
              variant === "primary" && styles.primarySubtitleText,
            ]}
          >
            {subtitle}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // Basic Nav Card Styles
  card: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 110,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
  },
  primaryCard: {
    backgroundColor: "#1e73be",
    borderColor: "#1e73be",
  },
  secondaryCard: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
  },
  iconContainer: {
    marginBottom: 8,
  },
  textContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e293b",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 11,
    color: "#64748b",
    marginTop: 4,
    textAlign: "center",
  },
  primaryText: {
    color: "#ffffff",
  },
  primarySubtitleText: {
    color: "#e2e8f0",
  },

  // Statistical Metric Styles
  metricCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 12,
    padding: 12,
  },
  metricIcon: {
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },
  metricTitle: {
    fontSize: 12,
    color: "#e2e8f0",
    marginTop: 2,
  },
});
