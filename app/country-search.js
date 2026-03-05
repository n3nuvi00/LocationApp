import React, { useState } from "react";
import { View, TextInput, FlatList, Text, StyleSheet } from "react-native";
import { Colors } from "../theme/theme";

const countries = ["Finland", "Sweden", "Norway", "Denmark", "Iceland", "Estonia"];

export default function CountrySearchScreen() {
  const [query, setQuery] = useState("");

  const filtered = countries.filter(c =>
    c.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search country"
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item}
        renderItem={({ item }) => <Text style={styles.item}>{item}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background },
  input: { borderWidth: 1, borderColor: "#CCC", padding: 10, borderRadius: 5, marginBottom: 10, backgroundColor: Colors.card },
  item: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#EEE", color: Colors.text },
});