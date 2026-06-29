import { useRouter } from "expo-router";
import { Lock, UserRound } from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export type RoleLoginScreenRole = "Admin" | "Waiter" | "Kitchen" | "Cashier";

type RoleLoginScreenProps = {
  role: RoleLoginScreenRole;
  /** Optional: customize destination after successful login */
  dashboardPath?: string;
  onLoginSuccess?: (username: string) => void;
  onRoleSelectionPress?: () => void;
};

export default function RoleLoginScreen({
  role,
  dashboardPath,
  onLoginSuccess,
  onRoleSelectionPress,
}: RoleLoginScreenProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // expo-router routes are based on file paths:
  // - app/Waiter/dashboard.tsx  -> /Waiter/dashboard
  // - app/Cashier/dashboard.tsx -> /Cashier/dashboard
  // - app/Kitchen/dashboard.tsx -> /Kitchen/dashboard
  // - app/Admin/dashboard.tsx   -> /Admin/dashboard
  const resolvedDashboardPath = dashboardPath ?? `/${role}/dashboard`;

  const handleSignIn = () => {
    if (username.trim() && password.trim()) {
      if (typeof onLoginSuccess === "function") onLoginSuccess(username);
      router.replace(resolvedDashboardPath as any);
    } else {
      if (Platform.OS === "web") {
        alert("Please enter both your username and password.");
      } else {
        Alert.alert(
          "Missing Fields",
          "Please enter both your username and password.",
        );
      }
    }
  };

  const handleGoToRoleSelection = () => {
    if (typeof onRoleSelectionPress === "function") {
      onRoleSelectionPress();
      return;
    }
    router.replace("/" as any);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.card}>
        {/* Branding */}
        <View style={styles.logoContainer}>
          {/* Bowl + chopsticks logo (vector-like) */}
          <View style={styles.chopstickContainer}>
            <View
              style={[styles.chopstick, { transform: [{ rotate: "-12deg" }] }]}
            />
            <View
              style={[
                styles.chopstick,
                { transform: [{ rotate: "-3deg" }], marginTop: 5 },
              ]}
            />
          </View>
          <View style={styles.bowl} />
        </View>

        <Text style={styles.titleText}>Restaurant POS</Text>
        <Text style={styles.subtitleText}>Modern Restaurant Management</Text>

        <Text style={styles.welcomeText}>Welcome Back</Text>
        <Text style={styles.instructionText}>Sign in to start your shift</Text>

        {/* Username */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Username</Text>
          <View style={styles.inputWrapper}>
            <UserRound color="#94a3b8" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your username"
              placeholderTextColor="#a0aec0"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputWrapper}>
            <Lock color="#94a3b8" size={18} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#a0aec0"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
        </View>

        {/* Primary action */}
        <TouchableOpacity
          style={styles.signInButton}
          onPress={handleSignIn}
          activeOpacity={0.85}
        >
          <Text style={styles.signInButtonText}>Sign in →</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>Powered by modern technology</Text>

        {/* Footer role selection */}
        <TouchableOpacity
          style={styles.roleButton}
          onPress={handleGoToRoleSelection}
          activeOpacity={0.7}
        >
          <Text style={styles.roleButtonText}>Go to Role Selection</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#edf4fe",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    padding: 24,
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  chopstickContainer: {
    width: 65,
    height: 18,
    justifyContent: "center",
  },
  chopstick: {
    width: 60,
    height: 4,
    backgroundColor: "#df833b",
    borderRadius: 2,
  },
  bowl: {
    width: 64,
    height: 32,
    backgroundColor: "#72c184",
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginTop: -2,
  },
  titleText: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0f172a",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitleText: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
    textAlign: "center",
    fontWeight: "500",
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 28,
    textAlign: "center",
  },
  instructionText: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
    marginBottom: 28,
    textAlign: "center",
  },
  inputGroup: {
    width: "100%",
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginBottom: 6,
    textAlign: "left",
    alignSelf: "flex-start",
    paddingLeft: 2,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    width: "100%",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#0f172a",
    fontSize: 15,
    paddingVertical: 0,
  },
  signInButton: {
    width: "100%",
    backgroundColor: "#3b82f6",
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#3b82f6",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  signInButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  footerText: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 28,
    marginBottom: 14,
    textAlign: "center",
  },
  roleButton: {
    backgroundColor: "#edf5ff",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d2e3fc",
    width: "100%",
    maxWidth: 260,
    alignItems: "center",
  },
  roleButtonText: {
    color: "#1d4ed8",
    fontSize: 15,
    fontWeight: "600",
  },
});
