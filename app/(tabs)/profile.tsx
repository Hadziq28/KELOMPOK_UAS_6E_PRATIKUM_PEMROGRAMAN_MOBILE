import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { router } from "expo-router";

import ButtonPrimary from "../../components/ButtonPrimary";
import { useAuth } from "../../context/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Logout",
      "Apakah Anda yakin ingin keluar?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri:
            user?.image ||
            "https://dummyjson.com/icon/emilys/128",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>
        {user
          ? `${user.firstName} ${user.lastName}`
          : "Guest"}
      </Text>

      <Text style={styles.email}>
        {user?.email || "-"}
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>
          Username
        </Text>

        <Text style={styles.value}>
          {user?.username || "-"}
        </Text>

        <Text style={styles.label}>
          Email
        </Text>

        <Text style={styles.value}>
          {user?.email || "-"}
        </Text>

        <Text style={styles.label}>
          Status
        </Text>

        <Text style={styles.value}>
          Login Berhasil
        </Text>
      </View>

      <ButtonPrimary
        title="Logout"
        color="#DC2626"
        onPress={handleLogout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    padding: 20,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 40,
    marginBottom: 20,
    backgroundColor: "#E5E7EB",
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
  },

  email: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 5,
    marginBottom: 25,
  },

  infoCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    elevation: 3,
  },

  label: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 10,
  },

  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginTop: 4,
  },
});