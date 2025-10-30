# React Native Vector Icons 配置修復

## 問題描述

在使用 `import Icon from 'react-native-vector-icons/MaterialCommunityIcons'` 時，圖標無法正確顯示。這是因為 `react-native-vector-icons` 需要在原生層面配置字型文件。

## 解決方案

### Android 配置

#### 1. 修改 `android/app/build.gradle`

在文件末尾添加以下代碼：

```gradle
// Configure react-native-vector-icons
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

**完整修改位置：**
```gradle
dependencies {
    // ... 其他依賴
}

// 在這裡添加 ↓
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

這個配置會自動將所有圖標字型文件複製到 Android 項目的 assets 目錄中。

#### 2. 清理並重新構建

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS 配置

#### 1. 修改 `ios/AwesomeProject/Info.plist`

在 `</dict>` 結束標籤之前添加字型聲明：

```xml
<key>UIAppFonts</key>
<array>
    <string>AntDesign.ttf</string>
    <string>Entypo.ttf</string>
    <string>EvilIcons.ttf</string>
    <string>Feather.ttf</string>
    <string>FontAwesome.ttf</string>
    <string>FontAwesome5_Brands.ttf</string>
    <string>FontAwesome5_Regular.ttf</string>
    <string>FontAwesome5_Solid.ttf</string>
    <string>FontAwesome6_Brands.ttf</string>
    <string>FontAwesome6_Regular.ttf</string>
    <string>FontAwesome6_Solid.ttf</string>
    <string>Foundation.ttf</string>
    <string>Ionicons.ttf</string>
    <string>MaterialIcons.ttf</string>
    <string>MaterialCommunityIcons.ttf</string>
    <string>SimpleLineIcons.ttf</string>
    <string>Octicons.ttf</string>
    <string>Zocial.ttf</string>
    <string>Fontisto.ttf</string>
</array>
```

#### 2. 重新安裝 Pods（需要完整的 Xcode）

```bash
cd ios
pod install
cd ..
npm run ios
```

**注意：** 如果您的系統只有 Command Line Tools 而沒有完整的 Xcode，iOS 配置可能會失敗。這種情況下，請先安裝完整的 Xcode。

## 可用的圖標集

`react-native-vector-icons` 包含多個圖標集，我們的應用主要使用：

### MaterialCommunityIcons（推薦）
```typescript
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

<Icon name="gift" size={24} color="#000" />
<Icon name="account-plus" size={24} color="#000" />
<Icon name="format-list-bulleted" size={24} color="#000" />
```

### 其他可用的圖標集
- **MaterialIcons**: Google Material Design icons
- **FontAwesome**: Font Awesome icons (v4)
- **FontAwesome5**: Font Awesome 5 icons
- **FontAwesome6**: Font Awesome 6 icons
- **Ionicons**: Ionic framework icons
- **Feather**: Feather icons
- **AntDesign**: Ant Design icons
- **Entypo**: Entypo icons

## 圖標瀏覽器

要查找可用的圖標名稱，可以訪問：
- [Material Community Icons](https://materialdesignicons.com/)
- [Font Awesome](https://fontawesome.com/icons)
- [Ionicons](https://ionic.io/ionicons)

## 在專案中的使用

### Navigation 中使用（已配置）

```typescript
// src/navigation/BottomTabNavigator.tsx
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

<Tab.Screen
  name="PrizeManagement"
  component={PrizeManagementScreen}
  options={{
    tabBarIcon: ({color, size}) => (
      <Icon name="gift" size={size} color={color} />
    ),
  }}
/>
```

### React Native Paper 中使用

```typescript
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

<IconButton
  icon="pencil"
  size={20}
  onPress={() => console.log('Pressed')}
/>

<FAB
  icon="plus"
  onPress={() => console.log('Pressed')}
/>
```

## 故障排除

### 圖標仍然不顯示（Android）

1. **確認 fonts.gradle 配置已添加**
   ```bash
   cat android/app/build.gradle | grep "fonts.gradle"
   ```
   應該看到：`apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")`

2. **清理並重新構建**
   ```bash
   cd android
   ./gradlew clean
   ./gradlew assembleDebug
   cd ..
   ```

3. **完全重新安裝應用**
   ```bash
   # 卸載應用
   adb uninstall com.awesomeproject

   # 重新安裝
   npm run android
   ```

### 圖標仍然不顯示（iOS）

1. **確認 Info.plist 包含字型聲明**
   ```bash
   cat ios/AwesomeProject/Info.plist | grep "UIAppFonts"
   ```

2. **重新安裝 Pods**
   ```bash
   cd ios
   rm -rf Pods Podfile.lock
   pod install
   cd ..
   ```

3. **清理 Xcode 構建**
   - 打開 Xcode
   - Product → Clean Build Folder (Cmd + Shift + K)
   - 重新運行應用

### 字型文件未找到

如果看到類似 "fontFamily 'MaterialCommunityIcons' is not a system font" 的錯誤：

1. **重啟 Metro bundler**
   ```bash
   # 停止 Metro (Ctrl+C)
   # 清除緩存
   npm start -- --reset-cache
   ```

2. **重新安裝 node_modules**
   ```bash
   rm -rf node_modules
   npm install
   ```

## 驗證配置

### Android 驗證

檢查字型文件是否被正確複製到 APK：

```bash
cd android
./gradlew assembleDebug
unzip -l app/build/outputs/apk/debug/app-debug.apk | grep ".ttf"
```

應該看到類似：
```
MaterialCommunityIcons.ttf
MaterialIcons.ttf
FontAwesome.ttf
...
```

### iOS 驗證

檢查 Info.plist 配置：

```bash
cat ios/AwesomeProject/Info.plist | grep -A 20 "UIAppFonts"
```

應該看到字型列表。

## 已完成的配置

✅ Android: 已添加 `fonts.gradle` 配置到 `android/app/build.gradle`
✅ iOS: 已添加 `UIAppFonts` 聲明到 `ios/AwesomeProject/Info.plist`
✅ Android 構建已清理

## 下一步

1. **重新運行應用**
   ```bash
   npm run android
   ```

2. **驗證圖標顯示**
   - 打開應用
   - 檢查底部導航欄是否顯示圖標
   - 檢查獎品維護頁面的按鈕圖標

3. **如果圖標正常顯示**
   - 配置成功！✨
   - 可以開始使用各種圖標集

4. **如果圖標仍未顯示**
   - 參考上方的故障排除部分
   - 確保完全重新構建了應用
