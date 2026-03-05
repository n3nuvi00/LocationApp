import React, { useState } from "react";
import { View, Button, StyleSheet } from "react-native";
import LocationsScreen from "./locations";
import CountrySearchScreen from "./country-search";
import MapScreen from "./map";

export default function HomeTabs() {
  const [activeTab, setActiveTab] = useState("locations");

  const renderTab = () => {
    switch (activeTab) {
      case "locations":
        return <LocationsScreen />;
      case "country-search":
        return <CountrySearchScreen />;
      case "map":
        return <MapScreen />;
      default:
        return <LocationsScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>{renderTab()}</View>
      <View style={styles.tabBar}>
        <Button title="Locations" onPress={() => setActiveTab("locations")} />
        <Button title="Country Search" onPress={() => setActiveTab("country-search")} />
        <Button title="Map" onPress={() => setActiveTab("map")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
});