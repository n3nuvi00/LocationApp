import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { auth } from "../services/firebase";
import { signOut } from "firebase/auth";

export default function HomeScreen() {
  const router = useRouter();

  const user = auth.currentUser;

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>You are not logged in</Text>
        <Button
          title="Go to Login"
          onPress={() => router.replace("/login")}
        />
      </View>
    );
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Welcome {user.email}
      </Text>

      <View style={{ height: 20 }} />

      <Button
        title="Open Home Tabs"
        onPress={() => router.push("/hometabs")}
      />

      <View style={{ height: 10 }} />

      <Button
        title="Logout"
        onPress={handleLogout}
        color="red"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
});