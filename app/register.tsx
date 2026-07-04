import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";

import InputField from "../components/InputField";
import ButtonPrimary from "../components/ButtonPrimary";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validate = () => {
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      Alert.alert("Validasi", "Nama wajib diisi");
      return false;
    }

    if (!email.trim()) {
      Alert.alert("Validasi", "Email wajib diisi");
      return false;
    }

    if (!emailRegex.test(email)) {
      Alert.alert("Validasi", "Format email tidak valid");
      return false;
    }

    if (!password.trim()) {
      Alert.alert("Validasi", "Password wajib diisi");
      return false;
    }

    if (password.length < 8) {
      Alert.alert(
        "Validasi",
        "Password minimal 8 karakter"
      );
      return false;
    }

    return true;
  };

  const handleRegister = () => {
    if (!validate()) return;

    Alert.alert(
      "Berhasil",
      "Registrasi berhasil (simulasi). Silakan login.",
      [
        {
          text: "OK",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={
        Platform.OS === "ios" ? "padding" : undefined
      }
    >
      <ScrollView
        contentContainerStyle={styles.container}
      >
        <Text style={styles.title}>
          Daftar Akun
        </Text>

        <InputField
          label="Nama Lengkap"
          placeholder="Masukkan Nama"
          value={name}
          onChangeText={setName}
        />

        <InputField
          label="Email"
          placeholder="Masukkan Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <InputField
          label="Password"
          placeholder="Masukkan Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <ButtonPrimary
          title="DAFTAR"
          onPress={handleRegister}
        />

        <Text
          style={styles.login}
          onPress={() => router.replace("/")}
        >
          Sudah punya akun? Login
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#EFF6FF",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#2563EB",
  },

  login: {
    textAlign: "center",
    marginTop: 25,
    color: "#2563EB",
    fontWeight: "bold",
  },
});