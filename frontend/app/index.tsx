import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Linking,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem("authtoken"); // make sure same key as login
        if (token) {
          // ✅ if logged in, go straight to home (no flicker)
          router.replace("/home");
        }
      } catch (err) {
        console.error("Error reading token:", err);
      } finally {
        setChecking(false);
      }
    };

    checkToken();
  }, []);

  // ✅ While checking, show smooth loading indicator
  if (checking) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  // ✅ Show normal Get Started screen only if no token
  return (
    <LinearGradient
      colors={["#0f172a", "#1e293b", "#334155"]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />

      {/* App Icon */}
      <View style={styles.imageContainer}>
        <View style={styles.iconWrapper}>
          <Ionicons name="shield-checkmark-outline" size={90} color="#fff" />
        </View>
      </View>

      {/* Welcome Text */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>Welcome to AuthX</Text>
        <Text style={styles.subtitle}>
          Experience seamless and secure authentication — fast, reliable, and
          modern.
        </Text>
      </View>

      {/* Get Started Button */}
      <TouchableOpacity
        style={styles.primaryButton}
        activeOpacity={0.8}
        onPress={() => router.replace("/(auth)/login")}
      >
        <Text style={styles.primaryButtonText}>Get Started</Text>
      </TouchableOpacity>

      {/* Footer */}
      <Text style={styles.footerText}>
        © 2025 AuthX Inc. •{" "}
        <Text
          style={styles.linkText}
          onPress={() => Linking.openURL("https://yourapp.com/privacy-policy")}
        >
          Privacy Policy
        </Text>
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 60,
  },
  imageContainer: {
    marginTop: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapper: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 30,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  textContainer: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 15,
    color: "#cbd5e1",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: "#2563eb",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 40,
  },
  primaryButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  footerText: {
    color: "#94a3b8",
    fontSize: 13,
    textAlign: "center",
  },
  linkText: {
    color: "#60a5fa",
    textDecorationLine: "underline",
  },
});
