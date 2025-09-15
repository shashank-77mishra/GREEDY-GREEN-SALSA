# React Native Assignment (Expo Snack)

## Live Demo
- [Run on Snack](https://snack.expo.dev/@nktyrer/greedy-green-salsa)

# What I replicated
- Recreated the exact UI/interaction flow shown in the provided video.
- Implemented grid/list of items, outfits, and collections.
- Added filter chips with active/inactive states.
- Save button functionality (toggle state).
- Smooth animations on press and transitions.

## 🛠️ Component Structure & State Management
- **App.js** → Root navigator (Tabs: Items, Outfits, Collections, Saved).
- **components/**
  - `ItemCard.js` → Single clothing item card with save option.
  - `OutfitCard.js` → Outfit preview carousel with multiple images.
  - `CollectionCard.js` → Collection card with cover image & save.
  - `FilterChips.js` → Horizontal chip filter selector.
- **screens/**
  - `ItemsScreen.js` → List of items with filters.
  - `OutfitsScreen.js` → Outfit cards in scrollable list.
  - `CollectionsScreen.js` → Collection grid.
  - `SavedScreen.js` → All saved items/outfits/collections.
- **State Management** → Local state using `useState`, lifted up at screen level. No backend.

## 📋 Assumptions & Limitations
- Mocked data (no backend).
- No authentication flow.
- Limited dataset for demo (items, outfits, collections).
- Animations optimized for Snack web, might differ on mobile.

## 🎬 Animations & Interactions
- Pressable card scale animation.
- Smooth save button highlight toggle.
- Horizontal scrolling chips.
- Grid/list layout animations.