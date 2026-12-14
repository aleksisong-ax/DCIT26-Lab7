# Input Lab — Laboratory 7: React Native (Expo) Input and Interaction Components

A React Native (Expo) app demonstrating `TextInput`, `Button`, `Pressable`, `Switch`, `Alert`, and `FlatList`.

## Features

- **TextInput** for name (controlled with `useState`) + `Hello, <name>!` greeting
- **TextInput** for age with `placeholder` and `keyboardType="numeric"`
- **Counter** using the built-in `Button` (`-` / `+`)
- **Pressable** custom button that changes color while pressed and resets the counter
- **Switch** that toggles Dark Mode (background + text colors)
- **Alert** native dialog with title, message, and OK button
- **FlatList** rendering five favorite foods with `renderItem` and `keyExtractor`

## Setup

Use Node.js 22.13 or newer (an LTS release is recommended) and an Expo Go version compatible with the installed Expo SDK.

**Option A — use this project as-is:**

```bash
cd input-lab
npm install
npx expo start
```

**Option B — recreate it with the lab's exact commands** (guarantees matching versions):

```bash
npx create-expo-app@latest input-lab --template blank
cd input-lab
npx expo install react-native-safe-area-context
# then replace App.js with the App.js from this project
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone (same Wi-Fi as your computer). If Expo Go reports an SDK version mismatch, update the Expo Go app.

## Test checklist

1. Type your name → greeting updates immediately.
2. Tap `+` / `-` → counter changes.
3. Hold the "Reset counter (Pressable)" button → color changes; tap → counter resets to 0.
4. Turn on Dark Mode → screen turns dark.
5. Tap SHOW ALERT → dialog appears; OK closes it.
6. Scroll → the five favorite foods are listed.

## Deliverables

- `App.js` — the complete app
- `Ong-answers.md` — written answers to Q1–Q3
- Screenshots: take them on your phone (default screen, dark mode on, alert dialog)
- Push this folder to your GitHub repository
