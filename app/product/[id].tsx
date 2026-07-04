import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

import api from "../../services/api";
import Loading from "../../components/Loading";
import ButtonPrimary from "../../components/ButtonPrimary";
import { useWishlist } from "../../context/WishlistContext";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  discountPercentage: number;
}

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    addWishlist,
    removeWishlist,
    isWishlist,
  } = useWishlist();

  useEffect(() => {
    fetchDetail();
  }, []);

  const fetchDetail = async () => {
    try {
      setLoading(true);

      const response = await api.get(`/products/${id}`);

      setProduct(response.data);
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil detail produk.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  if (!product)
    return (
      <View style={styles.center}>
        <Text>Produk tidak ditemukan.</Text>
      </View>
    );

  const favorite = isWishlist(product.id);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: product.thumbnail }}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {product.title}
        </Text>

        <Text style={styles.price}>
          Rp {(product.price * 16000).toLocaleString("id-ID")}
        </Text>

        <View style={styles.row}>
          <Text style={styles.rating}>
            ⭐ {product.rating}
          </Text>

          <Text style={styles.discount}>
            Diskon {product.discountPercentage}%
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.info}>
            📦 Stok : {product.stock}
          </Text>

          <Text style={styles.info}>
            🏷 Brand : {product.brand}
          </Text>

          <Text style={styles.info}>
            📂 {product.category}
          </Text>
        </View>

        <Text style={styles.section}>
          Deskripsi
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        {favorite ? (
          <ButtonPrimary
            title="Hapus dari Wishlist"
            color="#DC2626"
            onPress={() =>
              removeWishlist(product.id)
            }
          />
        ) : (
          <ButtonPrimary
            title="Tambah ke Wishlist"
            onPress={() =>
              addWishlist(product)
            }
          />
        )}

        <ButtonPrimary
          title="Beli Sekarang"
          color="#16A34A"
          onPress={() =>
            Alert.alert(
              "Berhasil",
              "Simulasi pembelian berhasil."
            )
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: 300,
    backgroundColor: "#fff",
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#111827",
  },

  price: {
    color: "#16A34A",
    fontWeight: "bold",
    fontSize: 28,
    marginBottom: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  rating: {
    color: "#F59E0B",
    fontWeight: "bold",
    fontSize: 16,
  },

  discount: {
    color: "#DC2626",
    fontWeight: "bold",
    fontSize: 16,
  },

  infoBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },

  info: {
    fontSize: 15,
    marginBottom: 6,
    color: "#374151",
  },

  section: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 24,
    marginBottom: 25,
  },
});