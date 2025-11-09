import React from "react";
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Hides the default header for a clean auth UI
        animation: "fade",  // Smooth transition between auth screens
      }}
    >
      {/* Auth screens (expo-router auto-detects files inside /auth) */}
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}
