import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const places = [
  {
    id: "1",
    name: "Baalbek",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Baalbek-temple-ruins.jpg",
    description: "Famous Roman ruins and temples.",
  },
  {
    id: "2",
    name: "Jeita Grotto",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Jeita_Grotto.jpg",
    description: "Magnificent limestone caves.",
  },
];

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const favs = await AsyncStorage.getItem("favorites");
        if (favs) {
          setFavorites(JSON.parse(favs));
        }
      } catch {}
    };
    fetchFavorites();
  }, []);

  const favoritePlaces = places.filter((p) => favorites.includes(p.id));

  return (
    <View style={styles.container}>
      <Text style={styles.header}>⭐ Favorites</Text>
      {favoritePlaces.length === 0 ? (
        <Text>No favorites yet. Add some from the details screen!</Text>
      ) : (
        <FlatList
          data={favoritePlaces}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#FFD700",
    textAlign: "center",
  },
  card: {
    marginBottom: 16,
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 8,
  },
  desc: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
    textAlign: "center",
  },
});
