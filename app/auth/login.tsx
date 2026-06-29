import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function SRMSLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  const handleSignIn = () => {
    if (!email || !password) return;

    if (isSuperAdmin || email === "admin@srms.com") {
      router.replace("/Admin");
    } else if (email === "manager@demo.com" || email === "owner@demo.com") {
      router.replace("/(management)");
    } else {
      router.replace("/Kitchen");
    }
  };

  const injectPresetCredentials = (
    presetEmail: string,
    superAdminToggle: boolean,
  ) => {
    setEmail(presetEmail);
    setPassword("Admin@123");
    setIsSuperAdmin(superAdminToggle);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Header Strings */}
        <View style={styles.headerBlock}>
          <Text style={styles.title}>SRMS Login</Text>
          <Text style={styles.subtitle}>
            Sign in to your restaurant management account
          </Text>
        </View>

        {/* Input Form Fields */}
        <View style={styles.formContainer}>
          <View>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="admin@restaurant.com"
              placeholderTextColor="#CBD5E1"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.textInput}
            />
          </View>

          <View>
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor="#CBD5E1"
              secureTextEntry={true}
              autoCapitalize="none"
              style={styles.textInput}
            />
          </View>

          {/* Super Admin Checkbox Toggle */}
          <Pressable
            onPress={() => setIsSuperAdmin(!isSuperAdmin)}
            style={styles.checkboxContainer}
          >
            <View
              style={[
                styles.checkboxBox,
                isSuperAdmin && styles.checkboxActive,
              ]}
            >
              {isSuperAdmin && <Text style={styles.checkboxCheckmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxLabel}>Super Admin Login</Text>
          </Pressable>

          {/* Action Button */}
          <Pressable onPress={handleSignIn} style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Sign In</Text>
          </Pressable>
        </View>

        {/* Demo Helper Box */}
        <View style={styles.demoBox}>
          <Text style={styles.demoTitle}>
            Test Accounts (All Password: Admin@123):
          </Text>

          <ScrollView style={styles.demoScroll}>
            <View style={{ marginBottom: 8 }}>
              <Text style={styles.demoSectionHeader}>Super Admin:</Text>
              <Pressable
                onPress={() => injectPresetCredentials("admin@srms.com", true)}
              >
                <Text style={styles.demoLink}>
                  📊 admin@srms.com (Check Super Admin)
                </Text>
              </Pressable>
            </View>

            <View style={{ marginTop: 4 }}>
              <Text style={styles.demoSectionHeader}>Demo Users:</Text>
              <View style={{ gap: 4 }}>
                <Pressable
                  onPress={() =>
                    injectPresetCredentials("manager@demo.com", false)
                  }
                >
                  <Text style={styles.demoLink}>👔 manager@demo.com</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    injectPresetCredentials("waiter@demo.com", false)
                  }
                >
                  <Text style={styles.demoLink}>🍳 waiter@demo.com</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    injectPresetCredentials("owner@demo.com", false)
                  }
                >
                  <Text style={styles.demoLink}>🧑‍💼 owner@demo.com</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    injectPresetCredentials("cashier@demo.com", false)
                  }
                >
                  <Text style={styles.demoLink}>💰 cashier@demo.com</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>

          <Text style={styles.demoFooter}>All: Admin@123</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 440,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    padding: 32,
  },
  headerBlock: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0F172A",
  },
  subtitle: {
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 6,
    fontWeight: "500",
  },
  formContainer: {
    gap: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 6,
  },
  textInput: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 12,
    fontWeight: "500",
    color: "#334155",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 4,
  },
  checkboxBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: "#000000",
    borderColor: "#000000",
  },
  checkboxCheckmark: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  checkboxLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1E293B",
  },
  submitButton: {
    width: "100%",
    backgroundColor: "#1A1A1A",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  demoBox: {
    marginTop: 24,
    backgroundColor: "#EDF5FF",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D2E4FF",
  },
  demoTitle: {
    fontWeight: "700",
    fontSize: 12,
    color: "#003BB3",
    marginBottom: 8,
  },
  demoScroll: {
    maxHeight: 160,
  },
  demoSectionHeader: {
    fontWeight: "700",
    fontSize: 11,
    color: "#003BB3",
    marginBottom: 4,
  },
  demoLink: {
    fontSize: 12,
    color: "#003BB3",
    textDecorationLine: "underline",
    marginBottom: 2,
  },
  demoFooter: {
    fontWeight: "700",
    fontSize: 10,
    color: "#003BB3",
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(210, 228, 255, 0.6)",
  },
});
