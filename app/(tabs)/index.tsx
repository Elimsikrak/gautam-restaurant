import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";

// Safely import WebView so it doesn't crash the web bundle
let WebView: any = null;
if (Platform.OS !== "web") {
  WebView = require("react-native-webview").WebView;
}

export default function HomeScreen() {
  const targetUrl = "https://reactnative.dev";

  // 1. WHAT TO RENDER ON A DESKTOP WEB BROWSER
  if (Platform.OS === "web") {
    return (
      <View style={styles.container}>
        <iframe src={targetUrl} style={styles.webIframe} title="Web Content" />
      </View>
    );
  }

  // 2. WHAT TO RENDER ON MOBILE (iOS / Android)
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: targetUrl }}
        style={styles.webview}
        startInLoadingState={true}
        renderLoading={() => (
          <ActivityIndicator
            color="#0a7ea4"
            size="large"
            style={styles.loading}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  webview: {
    flex: 1,
  },
  webIframe: {
    width: "100%",
    height: "100%",
    borderWidth: 0,
  },
  loading: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});
