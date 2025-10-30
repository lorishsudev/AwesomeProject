# 專案結構總覽

## 已建立的檔案結構

```
AwesomeProject/
├── src/
│   ├── database/              # SQLite 資料庫層
│   │   ├── db.ts             # 資料庫初始化與連線管理
│   │   └── schema.ts         # 資料表操作（CRUD）
│   │
│   ├── store/                 # Redux 狀態管理
│   │   ├── index.ts          # Store 配置
│   │   ├── types.ts          # TypeScript 型別定義
│   │   └── slices/
│   │       ├── prizesSlice.ts    # 獎品狀態管理
│   │       └── winnersSlice.ts   # 得獎人狀態管理
│   │
│   ├── screens/               # 主要頁面
│   │   ├── PrizeManagementScreen.tsx      # 獎品維護
│   │   ├── WinnerRegistrationScreen.tsx   # 登記得獎人員
│   │   └── WinnerListScreen.tsx           # 得獎人列表
│   │
│   └── navigation/            # 導航配置
│       └── BottomTabNavigator.tsx  # 底部標籤導航
│
├── App.tsx                    # 應用程式入口（已更新）
├── CLAUDE.md                  # Claude Code 開發指南
├── APP_GUIDE.md              # 應用程式使用說明
└── PROJECT_STRUCTURE.md      # 本檔案

```

## 檔案說明

### 資料庫層 (database/)

**db.ts**
- 功能：SQLite 資料庫連線管理
- 包含：getDatabase()、closeDatabase()、initializeTables()
- 特點：單例模式，Promise API

**schema.ts**
- 功能：資料表 CRUD 操作
- 獎品操作：getAllPrizes、createPrize、updatePrize、deletePrize
- 得獎人操作：getAllWinners、createWinner、deleteWinner、getWinnersWithPrizeNames
- 特點：型別安全、錯誤處理

### 狀態管理 (store/)

**types.ts**
- 定義所有 TypeScript 介面
- Prize、Winner、PrizeWithWinnerCount、WinnerWithPrize
- PrizesState、WinnersState

**prizesSlice.ts**
- Redux Toolkit slice for prizes
- Async thunks: fetchPrizes、addPrize、modifyPrize、removePrize
- 狀態：prizes[]、loading、error

**winnersSlice.ts**
- Redux Toolkit slice for winners
- Async thunks: fetchWinners、registerWinner、removeWinner
- 特點：包含數量驗證邏輯

**index.ts**
- Store 配置與匯出
- RootState 和 AppDispatch 型別定義

### 頁面 (screens/)

**PrizeManagementScreen.tsx**
- 獎品 CRUD 操作介面
- 功能：新增、修改、刪除、搜尋獎品
- 組件：Card、FAB、Dialog、TextInput、Searchbar

**WinnerRegistrationScreen.tsx**
- 得獎人員登記介面
- 功能：選擇獎品、批量新增、數量驗證
- 組件：Menu（下拉選單）、TextInput、Card

**WinnerListScreen.tsx**
- 得獎人列表顯示
- 功能：列表顯示、搜尋、統計
- 組件：FlatList、Card、Searchbar、Chip

### 導航 (navigation/)

**BottomTabNavigator.tsx**
- React Navigation 底部標籤配置
- 三個標籤：獎品維護、登記得獎人員、得獎人列表
- 使用 React Native Paper 的 BottomNavigation

### 根檔案

**App.tsx**
- 應用程式入口
- Provider 層級：Redux → Paper → SafeArea → Navigation
- 資料庫初始化

## 資料流程

### 獎品管理流程
```
用戶操作 → Screen 組件 → dispatch(action)
         ↓
    Redux Thunk → 資料庫操作 (schema.ts)
         ↓
    更新 Redux State → 所有訂閱組件重新渲染
```

### 得獎人登記流程
```
選擇獎品 → 輸入員工資訊 → 新增至待登記列表
         ↓
    確認登記 → dispatch(registerWinner)
         ↓
    驗證數量 → 寫入資料庫 → 更新狀態
         ↓
    同步更新所有頁面
```

## 技術特點

1. **型別安全**：完整的 TypeScript 型別定義
2. **狀態管理**：Redux Toolkit，簡化 Redux 開發
3. **非同步處理**：createAsyncThunk 處理所有非同步操作
4. **UI 組件**：React Native Paper，Material Design 風格
5. **資料持久化**：SQLite 本地資料庫
6. **導航系統**：React Navigation 底部標籤
7. **即時同步**：所有頁面透過 Redux 自動同步

## 依賴套件

### 核心依賴
- react-native-sqlite-storage：SQLite 資料庫
- @reduxjs/toolkit：Redux 狀態管理
- react-redux：React Redux 綁定
- react-native-paper：UI 組件庫
- @react-navigation/native：導航框架
- @react-navigation/bottom-tabs：底部標籤導航
- react-native-vector-icons：圖標庫

## 開發狀態

✅ 資料庫層完成
✅ Redux Store 完成
✅ 三個主要頁面完成
✅ 導航系統完成
✅ App.tsx 整合完成
✅ 程式碼檢查通過（0 errors, 4 warnings）
✅ 完整文檔建立

## 下一步建議

1. **測試**：編寫單元測試和整合測試
2. **優化**：性能優化和用戶體驗改善
3. **功能擴展**：
   - 匯出得獎名單功能
   - 獎品圖片上傳
   - 批量匯入員工資料
   - 統計圖表
   - 歷史記錄查詢
4. **部署**：打包發布到 App Store / Google Play
