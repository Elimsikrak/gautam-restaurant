import { Text, TextProps } from "react-native";

type ThemedTextType = "title" | "link" | "default";

export function ThemedText({
  type = "default",
  style,
  ...props
}: {
  type?: ThemedTextType;
} & TextProps) {
  const computedStyle = [
    { color: "#111827", fontSize: 16 },
    type === "title" && {
      fontSize: 20,
      fontWeight: "700" as any,
      color: "#111827",
    },
    type === "link" && {
      fontSize: 16,
      fontWeight: "600" as any,
      color: "#2563EB",
    },
    style,
  ] as any;

  return <Text {...props} style={computedStyle} />;
}
