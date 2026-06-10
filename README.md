# Expo React Native Assignment

A small React Native app built with Expo that uses React Navigation to switch between two screens, each powered by a different Expo library.

## Features

- Tab-based navigation via React Navigation (`@react-navigation/bottom-tabs`)
- **Location screen**: uses `expo-location` to request permission and show current GPS coordinates
- **Haptics screen**: uses `expo-haptics` to trigger built-in vibration feedback patterns

## Tech Stack

- Expo SDK 56
- React Native 0.85
- React Navigation
- Expo Libraries:
  - `expo-location`
  - `expo-haptics`

## Run locally

```bash
npm install
npm run start
```

Open the app in Expo Go or simulator/emulator.

## Notes

The app includes fallback handling for denied permissions and displays user-friendly status messages.
