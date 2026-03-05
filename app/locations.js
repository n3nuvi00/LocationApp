import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Button } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase";
import { useRouter } from "expo-router";
import { Colors } from "../theme/theme";

export default function LocationsScreen() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const snapshot = await getDocs(collection(db, "locations"));
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setLocations(data);
      } catch (err) {
        console.log("Error fetching locations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 10, color: Colors.text }}>Loading locations...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <Button title="Add Location" onPress={() => router.push("/add-location")} color={Colors.primary} />
      <FlatList
        data={locations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.container}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.rating}>Rating: {item.rating}</Text>
            <Text style={styles.user}>Added by: {item.user}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: Colors.card,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  name: { fontSize: 18, fontWeight: "bold", color: Colors.text },
  description: { fontSize: 14, color: Colors.text, marginVertical: 5 },
  rating: { fontSize: 14, color: Colors.primary },
  user: { fontSize: 12, color: Colors.secondary, marginTop: 5 },
});