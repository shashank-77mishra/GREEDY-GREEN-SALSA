import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import ItemsScreen from "./screens/ItemsScreen";
import OutfitsScreen from "./screens/OutfitsScreen";
import CollectionsScreen from "./screens/CollectionScreen";
import SavedScreen from "./screens/SavedScreen";
import { SavedProvider } from "./components/context/SaveContext";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SavedProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarShowLabel: false,
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === "Items") iconName = "shirt";
              else if (route.name === "Outfits") iconName = "albums";
              else if (route.name === "Collections") iconName = "grid";
              else iconName = "bookmark";
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Items" component={ItemsScreen} />
          <Tab.Screen name="Outfits" component={OutfitsScreen} />
          <Tab.Screen name="Collections" component={CollectionsScreen} />
          <Tab.Screen name="Saved" component={SavedScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SavedProvider>
  );
}

