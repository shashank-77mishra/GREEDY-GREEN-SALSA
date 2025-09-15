import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { MockData } from "../data/Mockdata";
import ItemCard from "../components/ItemCard";
import { useSaved } from "../components/context/SaveContext";

export default function ItemsScreen() {
  const { saveItem } = useSaved();

  return (
    <ScrollView contentContainerStyle={styles.grid}>
      {MockData.items.map((item) => (
        <ItemCard key={item.id} item={item} onSave={saveItem} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 16,
  },
});
