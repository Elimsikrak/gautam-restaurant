import { ArrowDownRight, FileText, XCircle } from "lucide-react-native";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

interface LogItemProps {
  title: string;
  time: string;
  meta: string;
  amount: string | number;
  type: "close" | "void" | "drop";
  style?: ViewStyle;
}

export default function LogItem({
  title,
  time,
  meta,
  amount,
  type,
  style,
}: LogItemProps) {
  // Dynamically assign icons and color tokens based on action types from the design
  const getLogConfig = () => {
    switch (type) {
      case "void":
        return {
          icon: <XCircle size={18} color="#ef4444" />,
          bgColor: "#fef2f2",
          amountColor: "#ef4444",
          prefix: "-",
        };
      case "drop":
        return {
          icon: <ArrowDownRight size={18} color="#0284c7" />,
          bgColor: "#f0f9ff",
          amountColor: "#0284c7",
          prefix: "",
        };
      case "close":
      default:
        return {
          icon: <FileText size={18} color="#64748b" />,
          bgColor: "#f8fafc",
          amountColor: "#0f172a",
          prefix: "",
        };
    }
  };

  const config = getLogConfig();

  return (
    <View style={[styles.container, style]}>
      {/* Icon Wrapper Badge */}
      <View style={[styles.iconWrapper, { backgroundColor: config.bgColor }]}>
        {config.icon}
      </View>

      {/* Meta Text Stack Description Columns */}
      <View style={styles.textStack}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.subtext}>
          {time} • {meta}
        </Text>
      </View>

      {/* Value Container Segment */}
      <View style={styles.amountContainer}>
        <Text style={[styles.amountText, { color: config.amountColor }]}>
          {config.prefix}${amount}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  textStack: {
    flex: 1,
    justifyContent: "center",
  },
  titleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e293b",
  },
  subtext: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 2,
  },
  amountContainer: {
    justifyContent: "center",
    alignItems: "flex-end",
    marginLeft: 12,
  },
  amountText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
