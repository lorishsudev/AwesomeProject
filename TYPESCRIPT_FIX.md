# TypeScript 類型定義修復

## 問題描述

在使用以下導入時遇到 TypeScript 錯誤：

```typescript
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import SQLite from 'react-native-sqlite-storage';
```

**錯誤信息：**
```
找不到模組 'react-native-vector-icons/MaterialCommunityIcons' 的宣告檔案。
'/Users/.../node_modules/react-native-vector-icons/MaterialCommunityIcons.js' 隱含具有 'any' 類型。
如有 `npm i --save-dev @types/react-native-vector-icons`，請嘗試使用...
```

## 原因分析

這些第三方庫是用 JavaScript 編寫的，沒有內建的 TypeScript 類型定義。TypeScript 需要額外的類型聲明文件（.d.ts）來理解這些庫的 API。

## 解決方案

### 1. 安裝 TypeScript 類型定義包

```bash
# 安裝 vector icons 類型
npm install --save-dev @types/react-native-vector-icons

# 安裝 SQLite 類型
npm install --save-dev @types/react-native-sqlite-storage
```

### 2. 驗證安裝

```bash
# 檢查 TypeScript 編譯
npx tsc --noEmit

# 運行 ESLint
npm run lint
```

## 已安裝的類型包

### @types/react-native-vector-icons

**版本：** ^6.4.18
**提供類型定義：**
- MaterialCommunityIcons
- MaterialIcons
- FontAwesome
- FontAwesome5
- Ionicons
- 等所有圖標集

**使用示例：**
```typescript
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// TypeScript 現在知道 Icon 的類型
<Icon
  name="gift"        // 有自動完成
  size={24}          // 類型安全
  color="#000000"    // 有類型提示
/>
```

### @types/react-native-sqlite-storage

**版本：** ^6.0.5
**提供類型定義：**
- SQLiteDatabase
- Transaction
- ResultSet
- openDatabase
- enablePromise

**使用示例：**
```typescript
import SQLite from 'react-native-sqlite-storage';

// TypeScript 理解 API
const db: SQLite.SQLiteDatabase = await SQLite.openDatabase({
  name: 'mydb.db',
  location: 'default',
});

// 方法有類型檢查
const [results] = await db.executeSql('SELECT * FROM users');
```

## TypeScript 配置

確保 `tsconfig.json` 配置正確：

```json
{
  "extends": "@react-native/typescript-config/tsconfig.json",
  "compilerOptions": {
    "types": [
      "react-native",
      "react",
      "jest"
    ]
  }
}
```

**注意：** 不需要在 `types` 數組中明確列出 `@types/react-native-vector-icons`，TypeScript 會自動發現它們。

## IDE 支持

安裝類型定義後，您的 IDE（VSCode、WebStorm 等）將提供：

### ✅ 自動完成
- 圖標名稱自動完成
- 方法和屬性建議
- 參數提示

### ✅ 類型檢查
- 編譯時類型錯誤檢測
- 參數類型驗證
- 返回值類型檢查

### ✅ 文檔提示
- 懸停查看類型信息
- 方法簽名顯示
- 參數描述

### ✅ 重構支持
- 安全的重命名
- 智能導入
- 類型感知搜索

## 常見問題

### 類型定義未生效

**症狀：** 安裝後仍然看到類型錯誤

**解決方案：**
1. **重啟 TypeScript Server（VSCode）：**
   - 打開命令面板（Cmd+Shift+P）
   - 輸入 "TypeScript: Restart TS Server"
   - 選擇並執行

2. **清除 node_modules 並重新安裝：**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **檢查 tsconfig.json：**
   確保沒有排除 `node_modules/@types`

### 類型不匹配

**症狀：** 類型定義與實際 API 不匹配

**解決方案：**
1. **檢查版本兼容性：**
   ```bash
   npm list react-native-vector-icons
   npm list @types/react-native-vector-icons
   ```

2. **更新類型定義：**
   ```bash
   npm update @types/react-native-vector-icons
   npm update @types/react-native-sqlite-storage
   ```

### 缺少特定方法的類型

**症狀：** 某些方法沒有類型定義

**解決方案：**

創建自定義類型擴展 `src/types/custom.d.ts`：

```typescript
import 'react-native-vector-icons';

declare module 'react-native-vector-icons/MaterialCommunityIcons' {
  import {Component} from 'react';

  interface IconProps {
    name: string;
    size?: number;
    color?: string;
    // 添加缺失的屬性
    customProp?: string;
  }

  export default class Icon extends Component<IconProps> {}
}
```

## 其他需要類型的庫

如果您添加了其他第三方庫並遇到類型錯誤，嘗試：

### 1. 搜索官方類型包
```bash
npm search @types/[package-name]
```

### 2. 安裝類型包
```bash
npm install --save-dev @types/[package-name]
```

### 3. 如果不存在類型包

創建自定義聲明文件 `src/types/[package-name].d.ts`：

```typescript
declare module '[package-name]' {
  export const someFunction: (param: string) => void;
  // 根據庫的 API 添加類型定義
}
```

## 已驗證

✅ TypeScript 編譯無錯誤
✅ ESLint 檢查通過（僅有 4 個非關鍵警告）
✅ IDE 自動完成正常工作
✅ 類型檢查正常工作

## 相關文件

- `package.json` - 已添加類型定義包到 devDependencies
- `tsconfig.json` - TypeScript 配置文件
- `src/navigation/BottomTabNavigator.tsx` - 使用 vector-icons 的示例
- `src/database/db.ts` - 使用 SQLite 的示例

## 參考資源

- [@types/react-native-vector-icons on npm](https://www.npmjs.com/package/@types/react-native-vector-icons)
- [@types/react-native-sqlite-storage on npm](https://www.npmjs.com/package/@types/react-native-sqlite-storage)
- [DefinitelyTyped GitHub](https://github.com/DefinitelyTyped/DefinitelyTyped)
- [TypeScript Handbook - Declaration Files](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html)
