import React, { createContext, useContext, useState } from "react";

const SavedContext = createContext();

export function SavedProvider({ children }) {
  const [savedItems, setSavedItems] = useState([]);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [savedCollections, setSavedCollections] = useState([]);

  const saveItem = (item) =>
    setSavedItems((prev) =>
      prev.find((i) => i.id === item.id) ? prev : [...prev, item]
    );

  const saveOutfit = (outfit) =>
    setSavedOutfits((prev) =>
      prev.find((i) => i.id === outfit.id) ? prev : [...prev, outfit]
    );

  const saveCollection = (collection) =>
    setSavedCollections((prev) =>
      prev.find((i) => i.id === collection.id) ? prev : [...prev, collection]
    );

  return (
    <SavedContext.Provider
      value={{ savedItems, savedOutfits, savedCollections, saveItem, saveOutfit, saveCollection }}
    >
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
