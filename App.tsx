import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, TextInput, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

const places = [
  {
    id: "1",
    name: "Baalbek",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Baalbek-temple-ruins.jpg",
    description: "Famous Roman ruins and temples.",
    category: "History",
  },
  {
    id: "2",
    name: "Jeita Grotto",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Jeita_Grotto.jpg",
    description: "Magnificent limestone caves.",
    category: "Nature",
  },
  {
    id: "3",
    name: "Byblos",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Byblos_harbour.jpg",
    description: "One of the oldest cities in the world.",
    category: "History",
  },
  {
    id: "4",
    name: "Manakish",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Manakish_Zaatar.jpg",
    description: "Traditional Lebanese food.",
    category: "Food",
  },
];

type Place = {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
};

export default function App() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const categories = [
    { label: "All", value: null },
    { label: "Nature 🌿", value: "Nature" },
    { label: "History 🏛️", value: "History" },
    { label: "Food 🍲", value: "Food" },
  ];

  const filteredPlaces = places.filter((place) => {
    const matchesSearch = place.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category ? place.category === category : true;
    return matchesSearch && matchesCategory;
  });

  const renderItem = ({ item }: { item: Place }) => {
    const isDetailsAvailable = item.id === "1" || item.id === "2";
    return (
      <TouchableOpacity
        style={{
          marginBottom: 16,
          backgroundColor: "#fff",
          borderRadius: 16,
          padding: 12,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 2,
        }}
        disabled={!isDetailsAvailable}
        onPress={() => {
          if (isDetailsAvailable) {
            router.push({ pathname: "/details", params: { id: item.id } });
          }
        }}
      >
        <Image
          source={{ uri: item.image }}
          style={{ width: "100%", height: 176, borderRadius: 16 }}
        />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 8,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold", color: "#1a202c" }}>
            {item.name}
          </Text>
          {isDetailsAvailable && (
            <FontAwesome name="info-circle" size={22} color="#007A33" />
          )}
        </View>
        <Text style={{ fontSize: 14, color: "#4B5563", marginTop: 4 }}>{item.description}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB", padding: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
        <FontAwesome name="globe" size={28} color="#007A33" />
        <Text style={{ fontSize: 24, fontWeight: "bold", marginLeft: 8, color: "#007A33" }}>Explore Lebanon</Text>
      </View>
      <TextInput
        placeholder="Search attractions..."
        value={search}
        onChangeText={setSearch}
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 10,
          marginBottom: 12,
          fontSize: 16,
          borderWidth: 1,
          borderColor: "#E5E7EB",
        }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.label}
            onPress={() => setCategory(cat.value)}
            style={{
              backgroundColor: category === cat.value ? "#007A33" : "#F3F4F6",
              paddingVertical: 8,
              paddingHorizontal: 16,
              borderRadius: 20,
              marginRight: 8,
            }}
          >
            <Text style={{ color: category === cat.value ? "#fff" : "#333", fontWeight: "bold" }}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={filteredPlaces}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}

// Styling is now handled by NativeWind (Tailwind CSS for React Native)
