import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import MapView, { Marker } from "react-native-maps";

const places = [
  {
    id: "1",
    name: "Baalbek",
    latitude: 34.0060,
    longitude: 36.2110,
  },
  {
    id: "2",
    name: "Jeita Grotto",
    latitude: 33.9431,
    longitude: 35.6417,
  },
  {
    id: "3",
    name: "Byblos",
    latitude: 34.1231,
    longitude: 35.6519,
  },
];

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🗺️ Tourist Map</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 33.9,
          longitude: 35.7,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        {places.map((place) => (
          <Marker
            key={place.id}
            coordinate={{ latitude: place.latitude, longitude: place.longitude }}
            title={place.name}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 8,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#007A33",
    textAlign: "center",
  },
  map: {
    width: Dimensions.get("window").width - 16,
    height: Dimensions.get("window").height * 0.7,
    alignSelf: "center",
    borderRadius: 12,
  },
});
