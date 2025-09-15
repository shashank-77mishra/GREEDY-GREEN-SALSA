import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { MockData } from "../data/Mockdata";
import OutfitCard from "../components/OutFitCard";
import { useSaved } from "../components/context/SaveContext";

export default function OutfitsScreen() {
  const { saveOutfit } = useSaved();

  return (
    <ScrollView contentContainerStyle={styles.grid}>
      {MockData.outfits.map((outfit) => (
        <OutfitCard key={outfit.id} outfit={outfit} onSave={saveOutfit} />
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
