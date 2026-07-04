import React from "react";
import {
  View,
 Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

interface LoadingProps {
  message?: string;
}

export default function Loading({
  message = "Sedang memuat data...",
}: LoadingProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color="#2563EB"
      />

      <Text style={styles.text}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
  },

  text: {
    marginTop: 12,
    fontSize: 16,
    color: "#4B5563",
    fontWeight: "500",
  },
});