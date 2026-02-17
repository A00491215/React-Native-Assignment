# Weather App - React Native Assignment

A premium weather application built with React Native and Expo. It allows users to view current weather at their location, search for any city globally, and save their favorite locations for quick access.

## Features

- **Current Location Weather**: Automatically fetches weather for your current coordinates using `expo-location`.
- **Global City Search**: Search for any city using Open-Meteo's geocoding API.
- **Persistent Storage**: Save up to 5 favorite cities using `expo-sqlite`. Saved data persists across app restarts.
- **Premium UI**: Clean, modern interface with dynamic weather icons and responsive layouts.
- **Refresh Support**: Fetch updated weather data at any time with pull-to-refresh on the Home screen.

## Requirements

- [Node.js](https://nodejs.org/)
- [Expo Go](https://expo.dev/expo-go) app on your physical device or an Android/iOS Emulator

## Setup Instructions

1. **Clone the repository**: (If applicable)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the project**:
   ```bash
   npx expo start or
   npx expo start --tunnel or
   npx expo start --tunnel -c 
   ```
4. **Run the app**:
   - Open Expo Go on your phone and scan the QR code.
   - Or press `a` for Android Emulator or `i` for iOS Simulator.

## Assumptions & External Resources

- **API**: Uses [Open-Meteo](https://open-meteo.com/), which is free and requires no API key.
- **Icons**: Icons are powered by `lucide-react-native`.
- **Navigation**: Implemented using React Navigation's Bottom Tab Navigator for seamless switching between features.

## Platforms Tested

- **Physical Device**: Testing performed on iPhone 15 using Expo Go.
- **Emulator**: Tested on Android Pixel 7 (API 34) Emulator.

## Project Structure

- `src/services`: Database and API logic.
- `src/screens`: Individual feature pages.
- `src/navigation`: Navigation configuration.
- `src/components`: Reusable UI components like `WeatherCard`.
