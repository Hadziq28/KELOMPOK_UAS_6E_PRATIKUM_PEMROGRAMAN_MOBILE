import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
  RefreshControl,
} from "react-native";
import { router } from "expo-router";

import api from "../../services/api";
import ProductCard, {
  Product,
} from "../../components/ProductCard";
import CategoryChip from "../../components/CategoryChip";
import Loading from "../../components/Loading";

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("Semua");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await api.get("/products?limit=100");

      setProducts(response.data.products);
    } catch (error) {
      Alert.alert(
        "Error",
        "Gagal mengambil data produk."
      );
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);

    await fetchProducts();

    setRefreshing(false);
  };

  const categories = useMemo(() => {
    return [
      "Semua",
      ...new Set(products.map((item) => item.category)),
    ];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const cocokNama = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const cocokKategori =
        selectedCategory === "Semua" ||
        item.category === selectedCategory;

      return cocokNama && cocokKategori;
    });
  }, [products, search, selectedCategory]);

  if (loading) return <Loading />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        KampusMarket
      </Text>

      <Text style={styles.subtitle}>
        Marketplace Barang Bekas Mahasiswa
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Cari produk..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        style={{ marginBottom: 15 }}
        renderItem={({ item }) => (
          <CategoryChip
            title={item}
            selected={selectedCategory === item}
            onPress={() =>
              setSelectedCategory(item)
            }
          />
        )}
      />

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              router.push(`/product/${item.id}`)
            }
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text>
              Produk tidak ditemukan.
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#F3F4F6",
  },

  header: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563EB",
  },

  subtitle: {
    marginBottom: 20,
    color: "#6B7280",
  },

  search: {
    backgroundColor: "#FFFFFF",
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  empty: {
    marginTop: 60,
    alignItems: "center",
  },
});