import React from "react";
import {
  View,
  Text,
 Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
}

interface Props {
  product: Product;
  onPress: () => void;
}

export default function ProductCard({
  product,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <View style={styles.body}>
        <Text
          style={styles.title}
          numberOfLines={2}
        >
          {product.title}
        </Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {product.category}
          </Text>
        </View>

        <Text style={styles.price}>
          Rp {(product.price * 16000).toLocaleString("id-ID")}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.rating}>
            ⭐ {product.rating}
          </Text>

          <Text style={styles.detail}>
            Detail →
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginBottom: 18,
    overflow: "hidden",
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 200,
  },

  body: {
    padding: 15,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },

  badgeText: {
    color: "#2563EB",
    fontWeight: "600",
    fontSize: 12,
    textTransform: "capitalize",
  },

  price: {
    color: "#16A34A",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rating: {
    color: "#F59E0B",
    fontWeight: "700",
  },

  detail: {
    color: "#2563EB",
    fontWeight: "bold",
  },
});