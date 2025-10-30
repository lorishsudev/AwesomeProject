# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Award Registration App - A React Native mobile application for managing prize inventory and winner registration.

**Tech Stack:**
- React Native 0.82.1 with TypeScript
- SQLite for local data persistence
- Redux + Redux Toolkit for state management
- React Native Paper for UI components
- React Navigation (Bottom Tabs) for navigation

## Development Commands

### Environment Setup

**First-time setup (iOS):**
```bash
bundle install                    # Install Ruby dependencies (CocoaPods)
cd ios && bundle exec pod install # Install iOS native dependencies
```

**Start Development:**
```bash
npm start                         # Start Metro bundler
npm run android                   # Run on Android emulator/device
npm run ios                       # Run on iOS simulator/device
```

**Code Quality:**
```bash
npm run lint                      # Run ESLint
npm test                          # Run Jest tests
npm test -- --watch              # Run tests in watch mode
```

**iOS Native Dependencies:**
```bash
cd ios && bundle exec pod install # Run after adding native dependencies
```

## Application Architecture

### Feature Structure

```
src/
├── store/                        # Redux store configuration
│   ├── index.ts                 # Store setup with Redux Toolkit
│   ├── slices/
│   │   ├── prizesSlice.ts      # Prize CRUD operations
│   │   └── winnersSlice.ts     # Winner registration operations
│   └── types.ts                # Redux state types
├── database/                     # SQLite database layer
│   ├── db.ts                    # Database initialization
│   └── schema.ts                # Table schemas
├── screens/                      # Main app screens
│   ├── PrizeManagementScreen.tsx    # Prize CRUD interface
│   ├── WinnerRegistrationScreen.tsx # Winner registration
│   └── WinnerListScreen.tsx         # Display all winners
├── components/                   # Reusable components
│   ├── PrizeForm.tsx            # Prize add/edit form
│   ├── PrizeList.tsx            # Prize list with actions
│   └── WinnerItem.tsx           # Winner list item
└── navigation/
    └── BottomTabNavigator.tsx   # Bottom tab configuration

App.tsx                           # Root component with navigation
```

### Database Schema

**prizes table:**
- id (INTEGER PRIMARY KEY)
- name (TEXT) - Prize name
- total_quantity (INTEGER) - Total available prizes
- notes (TEXT) - Additional notes

**winners table:**
- id (INTEGER PRIMARY KEY)
- prize_id (INTEGER FOREIGN KEY) - References prizes.id
- employee_info (TEXT) - Format: "員工編號/員工姓名"
- registered_at (DATETIME) - Registration timestamp

### State Management Pattern

**Redux Slices:**
- `prizesSlice`: Manages prize data (CRUD operations)
- `winnersSlice`: Manages winner registrations with quantity validation

**Key State Synchronization:**
- All screens subscribe to Redux state changes
- Database operations trigger Redux state updates
- Real-time UI updates across all tabs

### Business Logic Constraints

1. **Winner Registration Validation:**
   - Check remaining prize quantity before registration
   - remaining = prize.total_quantity - registered_count
   - Block registration if no prizes remain

2. **Data Integrity:**
   - Cascading delete: Removing prize removes associated winners
   - Input validation: Employee info required, prize selection required

3. **UI Synchronization:**
   - Prize deletion updates winner list immediately
   - Winner registration updates prize availability
   - All tabs reflect changes in real-time

## Key Implementation Notes

### SQLite Integration
- Use `react-native-sqlite-storage` library for database access
- Initialize database on app launch
- Implement async/await pattern for all database operations
- Handle database migrations for schema changes

### Redux Toolkit Pattern
- Use `createSlice` for reducer logic
- Implement async thunks for database operations
- Use `createAsyncThunk` for loading states (pending/fulfilled/rejected)
- Export actions and selectors from slices

### React Native Paper Components
- Use `Provider` wrapper with theme configuration
- Bottom Navigation: `BottomNavigation` component
- Forms: `TextInput`, `Button`, `Card`, `Menu`
- Lists: `List.Item`, `List.Section` with FlatList
- Dialogs: `Dialog`, `Portal` for confirmations

### Navigation Structure
```tsx
<BottomTabNavigator>
  <Tab name="PrizeManagement" /> // 獎品維護
  <Tab name="WinnerRegistration" /> // 登記得獎人員
  <Tab name="WinnerList" /> // 目前得獎人列表
</BottomTabNavigator>
```

## Testing Strategy

- Unit tests for Redux slices and business logic
- Integration tests for database operations
- Component tests for UI interactions
- Test prize quantity validation edge cases

## Development Workflow

1. Database operations are wrapped in Redux async thunks
2. UI components dispatch actions to modify state
3. Redux state changes trigger component re-renders
4. All screens stay synchronized through Redux subscriptions

## Critical Dependencies

```json
{
  "react-native-sqlite-storage": "SQLite database",
  "@reduxjs/toolkit": "State management",
  "react-redux": "React-Redux bindings",
  "react-native-paper": "Material Design UI",
  "@react-navigation/native": "Navigation framework",
  "@react-navigation/bottom-tabs": "Bottom tab navigator"
}
```

## Platform-Specific Notes

**iOS:**
- Run `pod install` after any native dependency changes
- Use Ruby bundler (`bundle exec`) for CocoaPods commands

**Android:**
- Ensure Android Studio and SDK are properly configured
- Check `android/local.properties` for SDK path

## Fast Refresh Behavior

- Code changes auto-reload during development
- State is preserved across most edits
- Force reload: Android (R twice), iOS (R in simulator)
- Dev Menu: Android (Ctrl+M), iOS (Cmd+M)

## Troubleshooting

### Android Build - JCenter Issue

**Problem:** Build fails with "Could not find method jcenter()" error.

**Solution:** This issue has been fixed with patch-package. The fix includes:
1. Modified `android/build.gradle` to add `allprojects` with correct repositories
2. Patched `react-native-sqlite-storage` to replace `jcenter()` with `mavenCentral()`
3. Added `postinstall` script in `package.json` to auto-apply patches

**If issue persists:**
```bash
# Reapply patches
npm install

# Clean Android build
cd android && ./gradlew clean && cd ..

# Rebuild
npm run android
```

See `ANDROID_BUILD_FIX.md` for detailed information.

### Database Issues

If database operations fail, ensure the database is properly initialized in App.tsx on app start. Database file is stored in the app's default directory.

### Vector Icons Not Displaying

**Problem:** Icons from `react-native-vector-icons` not showing in the app.

**Solution:** This has been fixed by configuring native font files:

**Android:**
- Added `apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")` to `android/app/build.gradle`
- Run `cd android && ./gradlew clean && cd ..` then rebuild

**iOS:**
- Added `UIAppFonts` array to `ios/AwesomeProject/Info.plist` with all font files
- Run `cd ios && pod install && cd ..` (requires full Xcode installation)

**If icons still don't show:**
```bash
# Restart Metro with cache clear
npm start -- --reset-cache

# Completely uninstall and reinstall the app
adb uninstall com.awesomeproject  # Android
npm run android
```

See `VECTOR_ICONS_FIX.md` for detailed troubleshooting.

### TypeScript Type Errors

**Problem:** TypeScript cannot find declaration files for third-party libraries.

**Solution:** Install TypeScript type definition packages:

```bash
npm install --save-dev @types/react-native-vector-icons
npm install --save-dev @types/react-native-sqlite-storage
```

**If IDE still shows errors:**
- Restart TypeScript Server in VSCode: Cmd+Shift+P → "TypeScript: Restart TS Server"
- Reload the window: Cmd+Shift+P → "Developer: Reload Window"

See `TYPESCRIPT_FIX.md` for detailed information.
