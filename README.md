# BlockChainNodeJS

一個使用 TypeScript 與 Node.js 撰寫的區塊鏈練習專案，目的是以最小可理解的實作，建立 `Block`、`BlockChain` 與雜湊驗證的核心觀念。

目前專案已實作：

- 區塊資料模型 `Block`
- 創世區塊 `genesis block`
- 新區塊挖掘流程 `mineBlock()`
- 區塊鏈容器 `BlockChain`
- 鏈有效性驗證 `isValidChain()`
- 使用 Jest 撰寫的單元測試

## 專案目標

這個專案偏向學習用途，重點不在完整的區塊鏈網路功能，而是在以下基礎能力：

- 理解區塊如何保存時間戳、前一個區塊雜湊、當前雜湊與資料
- 理解鏈結構如何透過 `lastHash` 串接
- 理解雜湊值如何用來偵測資料是否被竄改
- 以測試驗證區塊與區塊鏈的核心行為

## 技術棧

- TypeScript 6
- Node.js
- CommonJS 模組系統
- Jest 30
- ts-jest
- ts-node
- Node 內建 `crypto` 模組
- Prettier
- Husky

## 目前架構

專案採用簡單、模組化的分層方式：

### 1. 入口層

- `src/index.ts`

負責啟動程式，建立一個 `Block` 實例並輸出到 console。這一層主要用來示範目前核心模組的使用方式。

### 2. 設定層

- `src/config.ts`

集中定義創世區塊 `GENESIS_DATA`。所有新的區塊鏈實例都會從這份固定資料開始，確保鏈的起點一致。

### 3. 核心領域模組

- `src/modules/Block/`
- `src/modules/BlockChain/`

#### Block 模組

`Block` 類別負責描述單一區塊，包含：

- `timestamp`: 區塊建立時間
- `lastHash`: 前一個區塊的雜湊
- `hash`: 目前區塊的雜湊
- `data`: 區塊承載資料

核心方法：

- `genesis()`: 產生創世區塊
- `mineBlock()`: 根據前一個區塊與新資料產生新區塊

#### BlockChain 模組

`BlockChain` 類別負責管理整條鏈。

核心責任：

- 初始化時建立只含創世區塊的鏈
- 透過 `addBlock()` 把新區塊加入鏈尾
- 透過 `isValidChain()` 驗證整條鏈是否有效

驗證內容包含：

- 第一個區塊是否為合法創世區塊
- 每個區塊的 `lastHash` 是否正確指向前一個區塊
- 每個區塊的 `hash` 是否能由內容重新計算得到

### 4. 工具層

- `src/utils/cryptoHash.ts`

提供 `cryptoHash()` 函式，使用 SHA-256 計算雜湊。輸入值會先經過 JSON 序列化、排序與組合，確保相同內容在不同參數順序下仍能產生一致結果。

### 5. 測試層

- `src/modules/Block/index.test.ts`
- `src/modules/BlockChain/index.test.ts`
- `src/utils/cryptoHash.test.ts`

測試覆蓋目前最重要的行為：

- 區塊建立是否正確
- 創世區塊是否固定
- 新區塊是否正確承接前一區塊
- 區塊鏈驗證是否能抓出被破壞的鏈
- 雜湊函式是否穩定且具一致性

## 專案目錄

```text
.
├── jest.config.cjs
├── package.json
├── tsconfig.json
├── src
│   ├── config.ts
│   ├── index.ts
│   ├── modules
│   │   ├── Block
│   │   │   ├── index.test.ts
│   │   │   ├── index.ts
│   │   │   └── types.ts
│   │   └── BlockChain
│   │       ├── index.test.ts
│   │       └── index.ts
│   └── utils
│       ├── cryptoHash.test.ts
│       └── cryptoHash.ts
└── dist
```

## 安裝與執行

### 需求

- Node.js
- npm 或 yarn

### 安裝依賴

```bash
npm install
```

或：

```bash
yarn install
```

### 開發模式執行

```bash
npm run dev
```

### 建置

```bash
npm run build
```

編譯後輸出會位於 `dist/`。

### 執行編譯後程式

```bash
npm start
```

## 可用指令

```bash
npm run dev         # 以 ts-node 執行 src/index.ts
npm run build       # 使用 TypeScript 編譯到 dist/
npm start           # 執行 dist/index.js
npm run lint        # 型別檢查，不輸出檔案
npm test            # 執行 Jest 測試
npm run test:watch  # 監看模式執行測試
npm run format      # 格式化 TypeScript 與 JSON
```

## 測試策略

本專案目前以單元測試為主，使用 `Jest + ts-jest` 直接測試 TypeScript 原始碼。

執行測試：

```bash
npm test
```

## 目前限制

這個版本仍是核心模型練習專案，目前尚未包含：

- Proof of Work
- 挖礦難度調整
- P2P 節點同步
- 交易池
- 錢包與簽章
- API 伺服器
- 持久化儲存

## 後續擴充方向

- 加入 nonce 與 difficulty，實作 Proof of Work
- 新增動態難度調整
- 設計 Transaction 與 Wallet 模組
- 加入 Express API 對外操作區塊鏈
- 加入 P2P 廣播與節點同步機制
- 補上整合測試與更多異常情境測試
