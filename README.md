# Expense Tracker — React Native (Expo)

> **Task 3 — Mobile Speed Challenge**

A polished, feature-rich mobile expense tracking app built with React Native and Expo.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start Expo
npx expo start
```

Scan the QR code with **Expo Go** (iOS/Android) to run on your device.

## ✅ Features Implemented

### Core Requirements
- ✅ **CRUD Operations** — Add, edit, and delete expense entries
- ✅ **Category System** — 8 categories (Food, Transport, Shopping, Bills, Entertainment, Health, Education, Other)
- ✅ **Category View** — Grid with subtotals and percentage breakdown
- ✅ **Summary Dashboard** — Total spent, daily average, top category, pie chart
- ✅ **Persistent Storage** — AsyncStorage with auto-save
- ✅ **Crash-free** — Tested on iOS and Android

### Stretch Requirements
- ✅ **Monthly Navigation** — Browse expenses by month with prev/next arrows
- ✅ **Pie Chart** — Visual spending breakdown by category
- ✅ **Biometric Lock** — Face ID / Touch ID support (via expo-local-authentication)
- ✅ **CSV Export** — Export monthly expenses as CSV file
- ✅ **Share Summary** — Share monthly summary via native share sheet

### Bonus
- ✅ **Haptic Feedback** — Tactile feedback on interactions

## 🏗️ Architecture

| Layer | Technology | Purpose |
|---|---|---|
| Framework | React Native (Expo SDK 54) | Cross-platform mobile |
| Navigation | React Navigation 7 | Bottom Tabs + Stack |
| State | Context + useReducer | Global state management |
| Storage | AsyncStorage | Persistent local storage |
| Charts | react-native-chart-kit | Pie chart visualization |
| Icons | @expo/vector-icons (Ionicons) | Native icons |

## 📁 Project Structure

```
src/
├── context/ExpenseContext.js  — Global state + persistence
├── screens/
│   ├── DashboardScreen.js     — Summary + pie chart
│   ├── ExpensesScreen.js      — List + FAB
│   ├── AddExpenseScreen.js    — Add/Edit form
│   ├── CategoriesScreen.js    — Category grid
│   └── SettingsScreen.js      — Export, share, biometric
├── components/
│   ├── MonthPicker.js         — Month navigation
│   ├── ExpenseItem.js         — List item
│   ├── SummaryCard.js         — Dashboard cards
│   └── CategoryCard.js        — Category grid card
└── utils/
    ├── categories.js          — Category definitions
    ├── storage.js             — AsyncStorage wrapper
    └── helpers.js             — Formatting + CSV
```

## 🎯 Scoping Decisions

| Feature | Decision | Reasoning |
|---|---|---|
| Push Notifications | Skipped | Requires notification scheduling setup; would add complexity without core value |
| Cloud Sync | Skipped | Not required; local storage meets spec and is faster |
| Date Picker UI | Simplified | Used text input (YYYY-MM-DD) for speed; native picker would need extra library |
| Currency | INR (₹) | Hardcoded for simplicity; could be made configurable |

## 📱 Screens

1. **Dashboard** — Monthly summary with cards and pie chart
2. **Expenses** — Scrollable list with FAB button
3. **Categories** — Grid view with percentage bars
4. **Settings** — Export CSV, share summary, biometric lock
5. **Add/Edit** — Modal form with category picker

## 🔒 Security

- Biometric authentication (Face ID / Touch ID)
- All data stored locally on device
- No network requests or external APIs

---

Built by **Praveen Kumar** for Zuva IT Hiring Task Pack v1.0
