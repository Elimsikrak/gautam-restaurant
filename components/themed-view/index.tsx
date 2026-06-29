import { View, ViewProps } from "react-native";

export type ThemedViewProps = ViewProps;

// Minimal implementation to satisfy app imports and unblock TS.
export function ThemedView(props: ThemedViewProps) {
  return <View {...props} />;
}
