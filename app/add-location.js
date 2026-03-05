
import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import { collection, addDoc } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import { useRouter } from "expo-router";
import { Colors } from "../theme/theme";

export default function AddLocationScreen() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");
  const router = useRouter();

  const handleAdd = async () => {
    console.log("Button pressed");

    if (!name || !description || !rating) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    if (!auth.currentUser) {
      Alert.alert("Error", "User not logged in");
      return;
    }

    try {
      console.log("Adding to Firestore...");

      const docRef = await addDoc(collection(db, "locations"), {
        name: name,
        description: description,
        rating: parseInt(rating),
        user: auth.currentUser.uid,
        createdAt: new Date(),
      });

      console.log("Document written with ID:", docRef.id);

      Alert.alert("Success", "Location added!");

      setName("");
      setDescription("");
      setRating("");

      router.push("/");

    } catch (err) {
      console.log("FIRESTORE ERROR:", err);
      Alert.alert("Error", err.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Location Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <TextInput
        placeholder="Rating (1-5)"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
        style={styles.input}
      />

      <Button
        title="Add Location"
        onPress={handleAdd}
        color={Colors.primary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: Colors.background,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    backgroundColor: Colors.card,
  },
});