import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

interface CategoryChipProps {
  title: string;
  selected: boolean;
  onPress: () => void;
}

export default function CategoryChip({
  title,
  selected,
  onPress,
}: CategoryChipProps) {
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected && styles.selectedChip,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  selectedChip: {
    backgroundColor: "#2563EB",
  },

  text: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 14,
  },

  selectedText: {
    color: "#FFFFFF",
  },
});