
import React from "react";
import { ScrollView, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function FilterChips({ tabs, activeTab, setActiveTab }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {tabs.map((tab, idx) => (
        <TouchableOpacity
          key={idx}
          style={[
            styles.chip,
            activeTab === tab ? styles.chipActive : styles.chipInactive,
          ]}
          onPress={() => setActiveTab(tab)}
        >
          <Text
            style={[
              styles.chipText,
              activeTab === tab ? styles.chipTextActive : styles.chipTextInactive,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  chipActive: {
    backgroundColor: "#000",
  },
  chipInactive: {
    backgroundColor: "#f3f4f6",
  },
  chipText: {
    fontSize: 14,
    fontWeight: "500",
  },
  chipTextActive: {
    color: "#fff",
    fontWeight: "600",
  },
  chipTextInactive: {
    color: "#6b7280",
  },
});

