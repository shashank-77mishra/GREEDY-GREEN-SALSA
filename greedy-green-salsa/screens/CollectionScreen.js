
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { MockData } from "../data/Mockdata";
import CollectionCard from "../components/CollectionCard";
import { useSaved } from "../components/context/SaveContext";

export default function CollectionsScreen() {
  const { saveCollection } = useSaved();

  return (
    <ScrollView contentContainerStyle={styles.list}>
      {MockData.collections.map((c) => (
        <CollectionCard key={c.id} collection={c} onSave={saveCollection} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
});
