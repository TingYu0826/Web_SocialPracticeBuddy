# Social Practice Buddy 🍌

一個幫助用戶練習社交技能的互動式應用程式，透過每日挑戰和社群功能來提升社交能力。

## 功能特色

- 📅 每日社交挑戰
- 🍌 香蕉獎勵系統
- 😊 情緒追蹤和分析
- 🏆 社群排行榜
- 💬 心得分享牆
- 👤 個人檔案管理

## 技術架構

- **前端**: Vue 3 + Vite
- **後端**: Node.js + Express
- **資料庫**: Prisma ORM
- **路由**: Vue Router
- **狀態管理**: Pinia

## 專案結構

```
social_practice_buddy/
├── web/          # Vue 3 前端應用
├── api/          # Node.js 後端 API
└── src/          # 共享組件和工具
```

## 安裝與運行

### 前端 (web 目錄)
```sh
cd web
npm install
npm run dev
```

### 後端 (api 目錄)
```sh
cd api
npm install
npm run dev
```

## 開發工具建議

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (請停用 Vetur)

## 部署

### 前端建置
```sh
cd web
npm run build
```

### 後端部署
```sh
cd api
npm start
```
