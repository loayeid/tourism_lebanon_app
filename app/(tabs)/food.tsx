import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FoodScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🍲 Food & Drinks</Text>
      <Text>Discover Lebanese cuisine and drinks here!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#B22222",
  },
});
