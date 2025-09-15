
import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function OutfitCard({ outfit, onSave }) {
  return (
    <View style={styles.container}>
      <View style={styles.gridRow}>
       
        <Image
          source={{ uri: outfit.items[0] }}
          style={styles.bigImage}
          resizeMode="cover"
        />

      
        <View style={styles.smallStack}>
          {outfit.items[1] && (
            <Image
              source={{ uri: outfit.items[1] }}
              style={styles.smallImage}
              resizeMode="cover"
            />
          )}
          {outfit.items[2] && (
            <Image
              source={{ uri: outfit.items[2] }}
              style={styles.smallImage}
              resizeMode="cover"
            />
          )}
        </View>
      </View>

    
      <TouchableOpacity style={styles.saveBtn} onPress={() => onSave?.(outfit)}>
        <Ionicons name="bookmark-outline" size={20} color="#000" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: (width - 48) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    position: 'relative',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 6,
  },
  bigImage: {
    flex: 2,
    height: 160,
    borderRadius: 8,
  },
  smallStack: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 6,
  },
  smallImage: {
    height: 77,
    borderRadius: 8,
    width: '100%',
  },
  saveBtn: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
});
