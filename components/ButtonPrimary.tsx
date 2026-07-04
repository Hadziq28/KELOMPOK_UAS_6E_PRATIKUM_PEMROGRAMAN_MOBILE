import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

interface ButtonPrimaryProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  color?: string;
  disabled?: boolean;
}

export default function ButtonPrimary({
  title,
  onPress,
  loading = false,
  color = "#2563EB",
  disabled = false,
}: ButtonPrimaryProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={loading || disabled}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: disabled ? "#9CA3AF" : color,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  text: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});