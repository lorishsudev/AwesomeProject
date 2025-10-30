# 快速開始指南

## 🚀 運行應用程式

### 方式一：標準啟動（推薦）

**終端 1 - 啟動 Metro Bundler：**
```bash
npm start
```

**終端 2 - 運行 Android：**
```bash
npm run android
```

### 方式二：一鍵啟動（會自動啟動 Metro）

```bash
npm run android
```

## ✅ 驗證修復

### 1. 檢查圖標是否顯示

運行應用後，檢查以下位置：

**底部導航欄：**
- 🎁 獎品維護 圖標
- 👤 登記得獎人員 圖標
- 📋 得獎人列表 圖標

**獎品維護頁面：**
- ➕ 新增獎品 按鈕（右下角）
- ✏️ 編輯圖標（每個獎品卡片）
- 🗑️ 刪除圖標（每個獎品卡片）
- 🔍 搜尋圖標（頂部搜尋欄）

### 2. 測試基本功能

#### 新增獎品
1. 點擊右下角的「新增獎品」按鈕
2. 輸入獎品名稱：iPhone 15 Pro
3. 輸入總數：10
4. 輸入備註：抽獎活動獎品
5. 點擊「儲存」

#### 登記得獎人員
1. 切換到「登記得獎人員」標籤
2. 點擊下拉選單，選擇剛新增的獎品
3. 輸入員工資訊：E001/王小明
4. 點擊「新增至列表」
5. 點擊「確認登記」

#### 查看得獎人列表
1. 切換到「得獎人列表」標籤
2. 應該看到剛剛登記的 E001/王小明
3. 顯示獲得的獎品標籤

## 🔧 如果圖標仍未顯示

### 快速修復

```bash
# 1. 停止 Metro (如果正在運行，按 Ctrl+C)

# 2. 清除緩存並重啟 Metro
npm start -- --reset-cache

# 3. 在另一個終端，完全卸載應用
adb uninstall com.awesomeproject

# 4. 清理 Android 構建
cd android && ./gradlew clean && cd ..

# 5. 重新運行
npm run android
```

### 深度清理（如果快速修復無效）

```bash
# 1. 清理所有構建文件
rm -rf android/build
rm -rf android/app/build
rm -rf node_modules
rm -rf package-lock.json

# 2. 重新安裝依賴
npm install

# 3. 清理 Android 構建
cd android && ./gradlew clean && cd ..

# 4. 運行應用
npm run android
```

## 📱 連接設備

### 使用 Android 模擬器

1. 確保 Android Studio 已安裝
2. 打開 AVD Manager 並啟動一個模擬器
3. 運行 `npm run android`

### 使用實體 Android 設備

1. 開啟開發者選項
2. 啟用 USB 調試
3. 用 USB 連接到電腦
4. 運行 `adb devices` 確認設備已連接
5. 運行 `npm run android`

### 使用 iOS 模擬器（需要 macOS + Xcode）

```bash
# 首次運行需要安裝 pods
cd ios && pod install && cd ..

# 運行應用
npm run ios
```

## 🐛 常見問題

### Metro Bundler 已經在運行

```
Error: Another instance of Metro is already running
```

**解決方案：**
```bash
# 結束所有 Metro 進程
npx react-native stop

# 或手動結束
killall node

# 重新啟動
npm start
```

### 端口被佔用

```
Error: Port 8081 is already in use
```

**解決方案：**
```bash
# 結束佔用端口的進程
lsof -ti:8081 | xargs kill -9

# 重新啟動
npm start
```

### 應用無法安裝

```
INSTALL_FAILED_UPDATE_INCOMPATIBLE
```

**解決方案：**
```bash
# 卸載現有應用
adb uninstall com.awesomeproject

# 重新安裝
npm run android
```

### Gradle 構建失敗

```
BUILD FAILED in Xs
```

**解決方案：**
```bash
# 清理構建緩存
cd android
./gradlew clean
./gradlew cleanBuildCache
cd ..

# 重新構建
npm run android
```

## 📊 開發模式功能

### 開啟開發者選單

**Android:**
- 模擬器：Cmd+M (macOS) 或 Ctrl+M (Windows/Linux)
- 實體設備：搖動設備

**iOS:**
- 模擬器：Cmd+D

### 重新載入應用

**Android:**
- 按 R 鍵兩次
- 或從開發者選單選擇 "Reload"

**iOS:**
- 在模擬器中按 R 鍵

### 啟用 Fast Refresh

Fast Refresh 默認已啟用，編輯代碼後會自動更新。

### 查看日誌

**Android:**
```bash
adb logcat | grep ReactNative
```

**iOS:**
```bash
# 在 Xcode 中查看控制台
# 或使用
npx react-native log-ios
```

## 🎯 下一步

應用運行成功後，您可以：

1. **探索功能**
   - 新增多個獎品
   - 登記多位得獎人員
   - 測試搜尋功能
   - 測試數量限制

2. **自定義修改**
   - 修改 UI 主題色
   - 添加新功能
   - 調整佈局

3. **開發新功能**
   - 匯出得獎名單
   - 添加獎品圖片
   - 統計圖表

## 📚 相關文檔

- `README.md` - 專案介紹
- `CLAUDE.md` - 開發指南
- `APP_GUIDE.md` - 應用使用說明
- `PROJECT_STRUCTURE.md` - 專案結構
- `CHANGELOG.md` - 更新日誌
- `VECTOR_ICONS_FIX.md` - 圖標顯示修復
- `DUPLICATE_CHECK_GUIDE.md` - 重複檢查功能說明

## 💡 開發提示

1. **修改代碼後**
   - 大多數修改會自動重新載入（Fast Refresh）
   - 如果需要強制重新載入，按 R 鍵兩次

2. **修改原生代碼後**
   - Android: 需要重新運行 `npm run android`
   - iOS: 需要重新運行 `npm run ios`

3. **添加新依賴後**
   - 如果是原生依賴，需要清理並重新構建
   - iOS: 需要運行 `cd ios && pod install && cd ..`

4. **使用 Redux DevTools**
   - 可以安裝 Redux DevTools 來調試狀態管理
   - 在開發者選單中啟用 Debug JS Remotely

## ✨ 成功運行的標誌

當應用成功運行時，您應該看到：

✅ Metro Bundler 顯示 "Loading..." 然後 "Running"
✅ 應用在模擬器/設備上啟動
✅ 底部導航欄顯示三個標籤頁和圖標
✅ 可以切換標籤頁
✅ 可以新增獎品
✅ 可以登記得獎人員
✅ 可以查看得獎人列表

如果遇到任何問題，請參考上方的故障排除部分或查閱相關文檔！
