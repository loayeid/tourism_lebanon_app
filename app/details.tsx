import React, { useState, useEffect } from "react";
import { View, Text, Image, StyleSheet, Button, ScrollView, Dimensions, Alert, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { WebView } from "react-native-webview";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as i18n from "i18n-js";

i18n.translations = {
  en: {
    places: {
      "1": {
        name: "Baalbek",
        description: "Famous Roman ruins and temples. Baalbek is one of the most spectacular archaeological sites in Lebanon, with a rich history dating back to Roman times.",
        history: "Baalbek was known as Heliopolis during the Roman Empire and is home to some of the largest and best-preserved Roman temples in the world.",
      },
      "2": {
        name: "Jeita Grotto",
        description: "Magnificent limestone caves. Jeita Grotto is a system of two separate, but interconnected, karstic limestone caves.",
        history: "Jeita Grotto has been a finalist in the New7Wonders of Nature competition and is a major tourist attraction in Lebanon.",
      },
    },
    addToFavorites: "Add to Favorites",
    addedToFavorites: "Added to Favorites",
    prev: "Prev",
    next: "Next",
    notFound: "Place not found.",
    language: "العربية",
  },
  ar: {
    places: {
      "1": {
        name: "بعلبك",
        description: "أطلال رومانية مشهورة ومعابد. بعلبك من أكثر المواقع الأثرية روعة في لبنان وتاريخها غني يعود للعصر الروماني.",
        history: "كانت بعلبك تعرف باسم هيليوبوليس في العصر الروماني وتضم بعض أكبر وأفضل المعابد الرومانية المحفوظة في العالم.",
      },
      "2": {
        name: "مغارة جعيتا",
        description: "كهوف من الحجر الجيري رائعة. مغارة جعيتا عبارة عن نظام من كهفين منفصلين لكن متصلين من الحجر الجيري الكارستي.",
        history: "كانت مغارة جعيتا من المتأهلين النهائيين في مسابقة عجائب الدنيا السبع الطبيعية وهي من أهم المعالم السياحية في لبنان.",
      },
    },
    addToFavorites: "أضف إلى المفضلة",
    addedToFavorites: "تمت الإضافة إلى المفضلة",
    prev: "السابق",
    next: "التالي",
    notFound: "المعلم غير موجود.",
    language: "English",
  },
};
i18n.locale = "en";
i18n.fallbacks = true;

const places = [
  {
    id: "1",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/d/d2/Baalbek-temple-ruins.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/2/2e/Baalbek_Temple_of_Bacchus.jpg",
    ],
    video: "https://www.youtube.com/embed/VIDEO_ID_1",
  },
  {
    id: "2",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/4/48/Jeita_Grotto.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Jeita_Grotto_Upper_Gallery.jpg",
    ],
    video: "https://www.youtube.com/embed/VIDEO_ID_2",
  },
];

export default function DetailsScreen() {
  const [locale, setLocale] = useState("en");
  i18n.locale = locale;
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
        <Text>{i18n.default.t("notFound")}</Text>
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
      <TouchableOpacity onPress={() => setLocale(locale === "en" ? "ar" : "en")}
        style={{ alignSelf: "flex-end", marginBottom: 8, padding: 6, borderRadius: 8, backgroundColor: "#eee" }}>
        <Text style={{ fontWeight: "bold" }}>{i18n.default.t("language")}</Text>
      </TouchableOpacity>
      <Text style={styles.header}>{i18n.default.t(`places.${place.id}.name`)}</Text>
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
  <Text style={styles.desc}>{i18n.default.t(`places.${place.id}.description`)}</Text>
  <Text style={styles.history}>{i18n.default.t(`places.${place.id}.history`)}</Text>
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
        title={favorite ? i18n.default.t("addedToFavorites") : i18n.default.t("addToFavorites")}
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
