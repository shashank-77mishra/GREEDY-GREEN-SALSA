
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CollectionCard({ collection, onSave }) {
  return (
    <View style={styles.card}>
     
      <Image
        source={{ uri: collection.cover }}
        style={styles.coverImage}
        resizeMode="cover"
      />

      
     

   
      <TouchableOpacity
        style={styles.saveBtn}
        onPress={() => onSave(collection)}
      >
        <Ionicons name="bookmark-outline" size={20} color="#000" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    position: "relative",
  },
  coverImage: {
    width: "100%",
    height: 180,
    backgroundColor: "#eee",
  },
 
  saveBtn: {
    position: "absolute",
    bottom: 10,   
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 6,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});
