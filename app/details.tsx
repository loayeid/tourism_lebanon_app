import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet, Button, ScrollView, Dimensions, Alert } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { WebView } from "react-native-webview";
import AsyncStorage from "@react-native-async-storage/async-storage";

const places = [
  {
    id: "1",
    name: "Baalbek",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/d/d2/Baalbek-temple-ruins.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/2/2e/Baalbek_Temple_of_Bacchus.jpg",
    ],
    description: "Famous Roman ruins and temples. Baalbek is one of the most spectacular archaeological sites in Lebanon, with a rich history dating back to Roman times.",
    history: "Baalbek was known as Heliopolis during the Roman Empire and is home to some of the largest and best-preserved Roman temples in the world.",
    video: "https://www.youtube.com/embed/VIDEO_ID_1", // Replace with actual video URL if available
  },
  {
    id: "2",
    name: "Jeita Grotto",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/4/48/Jeita_Grotto.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Jeita_Grotto_Upper_Gallery.jpg",
    ],
    description: "Magnificent limestone caves. Jeita Grotto is a system of two separate, but interconnected, karstic limestone caves.",
    history: "Jeita Grotto has been a finalist in the New7Wonders of Nature competition and is a major tourist attraction in Lebanon.",
    video: "https://www.youtube.com/embed/VIDEO_ID_2", // Replace with actual video URL if available
  },
];

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = places.find((p) => p.id === id);
  const [favorite, setFavorite] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    const checkFavorite = async () => {
      try {
        const favs = await AsyncStorage.getItem("favorites");
        if (favs) {
          const favArr = JSON.parse(favs);
          setFavorite(favArr.includes(id));
        }
      } catch {}
    };
    checkFavorite();
  }, [id]);

  if (!place) {
    return (
      <View style={styles.container}>
        <Text>Place not found.</Text>
      </View>
    );
  }

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 1) % place.images.length);
  };
  const handlePrev = () => {
    setCarouselIndex((prev) => (prev - 1 + place.images.length) % place.images.length);
  };

  const handleFavorite = async () => {
    try {
      const favs = await AsyncStorage.getItem("favorites");
      let favArr = favs ? JSON.parse(favs) : [];
      if (!favArr.includes(id)) {
        favArr.push(id);
        await AsyncStorage.setItem("favorites", JSON.stringify(favArr));
        setFavorite(true);
        Alert.alert("Added to Favorites");
      }
    } catch {
      Alert.alert("Error", "Could not save favorite.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>{place.name}</Text>
      <View style={styles.carouselContainer}>
        <Image source={{ uri: place.images[carouselIndex] }} style={styles.image} />
        <View style={styles.carouselButtons}>
          <Button title="Prev" onPress={handlePrev} />
          <Button title="Next" onPress={handleNext} />
        </View>
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 8 }}>
          {place.images.map((img, idx) => (
            <View
              key={img}
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: carouselIndex === idx ? "#007A33" : "#ccc",
                marginHorizontal: 4,
              }}
            />
          ))}
        </View>
      </View>
      <Text style={styles.desc}>{place.description}</Text>
      <Text style={styles.history}>{place.history}</Text>
      {place.video && (
        <View style={{ width: '100%', height: 200, marginVertical: 12, borderRadius: 12, overflow: 'hidden' }}>
          <WebView
            source={{ uri: place.video }}
            style={{ flex: 1 }}
            allowsFullscreenVideo
          />
        </View>
      )}
      <Button
        title={favorite ? "Added to Favorites" : "Add to Favorites"}
        onPress={handleFavorite}
        color={favorite ? "#FFD700" : undefined}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#007A33",
  },
  carouselContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  image: {
    width: Dimensions.get("window").width - 32,
    height: 220,
    borderRadius: 14,
    marginBottom: 8,
  },
  carouselButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 200,
    marginBottom: 8,
  },
  desc: {
    fontSize: 16,
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },
  history: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
    textAlign: "center",
  },
});
