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
import { useAuth } from "../context/AuthContext";

export default function LoginScreen() {
  const { login, loading } = useAuth();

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

  const handleLogin = async () => {
    if (!validate()) return;

    const success = await login(
      "emilys",
      password
    );

    if (success) {
      router.replace("/(tabs)/home");
    } else {
      Alert.alert(
        "Login Gagal",
        "Password salah.\nGunakan password demo."
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
      >
        <Text style={styles.logo}>
          KampusMarket
        </Text>

        <Text style={styles.subtitle}>
          Marketplace Barang Bekas Mahasiswa
        </Text>

        <InputField
          label="Nama"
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
          title="LOGIN"
          loading={loading}
          onPress={handleLogin}
        />

        <View style={styles.demo}>
          <Text style={{fontWeight:"bold"}}>
            Akun DummyJSON
          </Text>

          <Text>Username : emilys</Text>

          <Text>Password : emilyspass</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:{
    flexGrow:1,
    justifyContent:"center",
    padding:25,
    backgroundColor:"#EFF6FF"
  },

  logo:{
    fontSize:34,
    fontWeight:"bold",
    color:"#2563EB",
    textAlign:"center"
  },

  subtitle:{
    textAlign:"center",
    marginBottom:30,
    color:"#6B7280"
  },

  demo:{
    marginTop:25,
    padding:15,
    backgroundColor:"#DBEAFE",
    borderRadius:10
  }
});