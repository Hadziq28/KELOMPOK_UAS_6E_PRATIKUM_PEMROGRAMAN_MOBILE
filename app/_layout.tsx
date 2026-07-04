import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { WishlistProvider } from "../context/WishlistContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <WishlistProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </WishlistProvider>
    </AuthProvider>
  );
}