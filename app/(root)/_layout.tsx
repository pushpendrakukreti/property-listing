import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";
import React from "react";
import { ActivityIndicator, View } from "react-native";

export default function RootLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  // Protect application routes.
  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  // Authenticated users can access tabs.
  return <Slot />;
}
