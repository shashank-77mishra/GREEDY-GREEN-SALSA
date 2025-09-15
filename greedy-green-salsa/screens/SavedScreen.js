// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   StyleSheet,
//   SafeAreaView,
// } from 'react-native';

// // Import all components
// import FilterChips from  "../components/FilterChips";
// import FilterButtons from '../components/FilterButtons';
// import CollectionCard from '../components/CollectionCard';
// import OutfitCard from '../components/OutFitCard';
// import ItemCard from '../components/ItemCard';
// import BottomTabBar from '../components/BottomTabBar';
// import { mockData } from '../data/Mockdata';

// export default function SavedScreen() {
//   const [activeTab, setActiveTab] = useState("Collections");

//   const renderContent = () => {
//     switch (activeTab) {
//       case "Collections":
//         return (
//           <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
//             {mockData.collections.map((collection) => (
//               <CollectionCard key={collection.id} collection={collection} />
//             ))}
//           </ScrollView>
//         );
//       case "Outfits":
//         return (
//           <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
//             <View style={styles.outfitsGrid}>
//               {mockData.outfits.map((outfit) => (
//                 <OutfitCard key={outfit.id} outfit={outfit} />
//               ))}
//             </View>
//           </ScrollView>
//         );
//       case "Items":
//         return (
//           <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
//             <FilterButtons />
//             <View style={styles.itemsGrid}>
//               {mockData.items.map((item) => (
//                 <ItemCard key={item.id} item={item} />
//               ))}
//             </View>
//           </ScrollView>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.title}>Saved</Text>
//         <FilterChips 
//           tabs={["Collections", "Outfits", "Items"]} 
//           activeTab={activeTab} 
//           setActiveTab={setActiveTab} 
//         />
//       </View>

//       {/* Content */}
//       <View style={styles.content}>
//         {renderContent()}
//       </View>
      
//       {/* Bottom Tab Bar */}
      
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//   },
//   header: {
//     paddingHorizontal: 16,
//     paddingTop: 16,
//     paddingBottom: 8,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#111827',
//     marginBottom: 16,
//   },
//   content: {
//     flex: 1,
//     paddingHorizontal: 16,
//   },
//   contentContainer: {
//     flex: 1,
//     paddingBottom: 80,
//   },
//   outfitsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },
//   itemsGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },
// });
import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useSaved } from "../components/context/SaveContext";
import ItemCard from "../components/ItemCard";
import OutfitCard from "../components/OutFitCard";
import CollectionCard from "../components/CollectionCard";
import FilterChips from "../components/FilterChips";

export default function SavedScreen() {
  const { savedItems, savedOutfits, savedCollections } = useSaved();
  const [activeTab, setActiveTab] = useState("Collections");

  const renderContent = () => {
    if (activeTab === "Items") {
      return (
        <ScrollView contentContainerStyle={styles.grid}>
          {savedItems.map((i) => (
            <ItemCard key={i.id} item={i} />
          ))}
        </ScrollView>
      );
    }
    if (activeTab === "Outfits") {
      return (
        <ScrollView contentContainerStyle={styles.grid}>
          {savedOutfits.map((o) => (
            <OutfitCard key={o.id} outfit={o} />
          ))}
        </ScrollView>
      );
    }
    return (
      <ScrollView contentContainerStyle={styles.list}>
        {savedCollections.map((c) => (
          <CollectionCard key={c.id} collection={c} />
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <Text style={styles.title}>Saved</Text>
        <FilterChips
          tabs={["Collections", "Outfits", "Items"]}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </View>
      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", padding: 16 },
  list: { padding: 16 },
});
