# ⚠️ OBSOLETE - Android Build Fix - JCenter Issue

> **注意：** 此文件已過時。專案已於 2025-10-29 遷移至 `expo-sqlite`，不再使用 `react-native-sqlite-storage`，因此不再需要 JCenter 補丁。
>
> 請參考 `CHANGELOG.md` 中的 v1.2 版本更新說明。

---

# Android Build Fix - JCenter Issue (歷史參考)

## 問題描述

在執行 `npm run android` 時遇到以下錯誤：

```
Build file '.../react-native-sqlite-storage/platforms/android/build.gradle' line: 4
* What went wrong:
A problem occurred evaluating project ':react-native-sqlite-storage'.
> Could not find method jcenter() for arguments [] on repository container
```

## 原因分析

JCenter 倉庫已於 2021 年被正式棄用並關閉。`react-native-sqlite-storage` 庫在其 Android 構建配置中仍使用已廢棄的 `jcenter()` 倉庫，導致構建失敗。

## 已實施的修復方案

### 1. 修改主項目構建配置

**檔案：** `android/build.gradle`

添加了 `allprojects` 區塊，為所有子項目配置正確的倉庫：

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        // Remove jcenter() as it's deprecated and shut down
    }
}
```

### 2. 修復 react-native-sqlite-storage 庫

**檔案：** `node_modules/react-native-sqlite-storage/platforms/android/build.gradle`

將 `jcenter()` 替換為 `mavenCentral()`：

```gradle
buildscript {
    repositories {
        google()
        mavenCentral()  // 原本是 jcenter()
    }
    // ...
}
```

### 3. 使用 patch-package 持久化修復

為了確保每次 `npm install` 後修復仍然有效，使用了 `patch-package` 工具：

1. **安裝 patch-package：**
   ```bash
   npm install patch-package --save-dev
   ```

2. **創建補丁：**
   ```bash
   npx patch-package react-native-sqlite-storage
   ```

   這會在 `patches/` 目錄下生成補丁文件：
   - `patches/react-native-sqlite-storage+6.0.1.patch`

3. **自動應用補丁：**

   在 `package.json` 中添加 `postinstall` 腳本：
   ```json
   "scripts": {
     "postinstall": "patch-package"
   }
   ```

## 如何使用

### 首次克隆專案後

```bash
# 1. 安裝依賴（會自動應用補丁）
npm install

# 2. 清理 Android 構建緩存
cd android && ./gradlew clean && cd ..

# 3. 運行 Android 應用
npm run android
```

### 遇到構建問題時

```bash
# 清理並重建
cd android && ./gradlew clean && cd ..
npm run android

# 如果問題持續，完全清理
rm -rf android/build android/app/build
cd android && ./gradlew clean && cd ..
npm run android
```

## 補丁管理

### 查看已應用的補丁
```bash
ls patches/
```

### 更新補丁（修改 node_modules 後）
```bash
npx patch-package react-native-sqlite-storage
```

### 移除補丁
```bash
rm patches/react-native-sqlite-storage+6.0.1.patch
```

## 未來考慮

如果 `react-native-sqlite-storage` 庫官方更新並修復了這個問題，可以考慮：

1. 升級到新版本
2. 移除補丁文件
3. 從 `package.json` 中移除 `postinstall` 腳本（如果不需要其他補丁）

## 驗證修復

執行以下命令驗證構建成功：

```bash
cd android
./gradlew assembleDebug
```

如果成功，應該看到：
```
BUILD SUCCESSFUL in Xs
```

## 相關資源

- [JCenter 關閉公告](https://jfrog.com/blog/into-the-sunset-bintray-jcenter-gocenter-and-chartcenter/)
- [patch-package GitHub](https://github.com/ds300/patch-package)
- [react-native-sqlite-storage GitHub](https://github.com/andpor/react-native-sqlite-storage)
