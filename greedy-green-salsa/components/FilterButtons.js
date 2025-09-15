import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

export default function FilterButtons() {
  const filterButtons = ["Type", "Style", "Mood", "Color"];
  
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {filterButtons.map((filter, idx) => (
        <TouchableOpacity
          key={idx}
          style={styles.button}
        >
          <Text style={styles.buttonText}>{filter}</Text>
          <Text style={styles.chevronDown}>▼</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    marginRight: 12,
  },
  buttonText: {
    fontSize: 14,
    color: '#6b7280',
    marginRight: 4,
  },
  chevronDown: {
    fontSize: 12,
    color: '#6b7280',
  },
});