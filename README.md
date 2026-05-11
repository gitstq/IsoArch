<p align="center">
  <img src="public/favicon.svg" width="80" height="80" alt="IsoArch Logo">
</p>

<h1 align="center">🎨 IsoArch</h1>

<p align="center">
  <strong>Lightweight Isometric Infrastructure Architecture Diagram Tool</strong><br>
  轻量级等距基础设施架构图绘制工具
</p>

<p align="center">
  <a href="#-项目介绍-project-introduction">简体中文</a> ·
  <a href="#-簡體中文-繁體中文">繁體中文</a> ·
  <a href="#-project-introduction">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
  <img src="https://img.shields.io/badge/Zero_Backend-✓-success?style=flat-square" alt="Zero Backend">
</p>

<p align="center">
  <img src="screenshot.png" width="800" alt="IsoArch Screenshot">
</p>

---

<a id="-项目介绍-project-introduction"></a>

## 🎉 项目介绍

**IsoArch** 是一款轻量级的等距（Isometric）基础设施架构图绘制工具，专为 DevOps 工程师、SRE 团队、云架构师和全栈开发者设计。

### 💡 灵感来源

在云原生时代，架构图是团队沟通的核心媒介。然而，传统的平面绘图工具（如 draw.io、Excalidraw）产出的架构图缺乏立体感和视觉冲击力。IsoArch 受等距游戏美术风格的启发，将基础设施组件以 3D 等距视角呈现，让架构图既专业又美观。

### 🌟 自研差异化亮点

| 特性 | IsoArch | 传统工具 |
|------|---------|----------|
| **渲染风格** | 等距 3D 视角，带光照阴影 | 平面 2D |
| **组件库** | 28 个内置组件，覆盖 6 大云平台 | 通用图标，需手动绘制 |
| **部署方式** | 纯前端，零后端依赖 | 需要服务器或桌面应用 |
| **离线使用** | PWA 支持，完全离线可用 | 通常需要网络 |
| **主题** | 暗/亮双主题 | 单一主题 |

---

<a id="-核心特性-core-features"></a>

## ✨ 核心特性

- 🎨 **等距渲染引擎** — 基于 HTML5 Canvas 的 30° 等距投影，每个 3D 组件具有顶面/左面/右面三面光照着色
- 🧩 **28 个内置组件** — 涵盖 Network、Kubernetes、AWS、GCP、Azure、Generic 六大分类
- 🖱️ **拖放放置** — 从侧边栏拖拽组件到画布，支持画布内自由移动
- 🔗 **连接系统** — 点击源→目标创建连接，贝塞尔曲线路由，箭头指示方向
- 📝 **属性编辑** — 右侧面板可编辑名称、颜色、尺寸、层级
- ↩️ **撤销/重做** — 最多 50 步历史记录，支持 Ctrl+Z / Ctrl+Shift+Z
- 📤 **多格式导出** — 支持 PNG（高清）、SVG、JSON 三种格式
- 📥 **JSON 导入** — 导入 JSON 文件恢复完整项目状态
- 💾 **自动保存** — 防抖 500ms 自动保存到 localStorage
- 🌙 **暗/亮主题** — 完整双主题支持，偏好持久化
- ⌨️ **键盘快捷键** — Delete、Ctrl+Z、Ctrl+Shift+Z、Ctrl+S、Ctrl+E、方向键
- 📱 **PWA 支持** — Service Worker 离线缓存，可安装到桌面
- 🔍 **平移缩放** — 鼠标滚轮缩放（跟随光标），拖拽平移画布
- 📐 **网格吸附** — 组件自动对齐到等距网格，布局整齐

---

<a id="-快速开始-quick-start"></a>

## 🚀 快速开始

### 环境要求

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0（或 yarn / pnpm）

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/gitstq/IsoArch.git
cd IsoArch

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:5173` 即可使用。

### 生产构建

```bash
# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

构建产物在 `dist/` 目录，可直接部署到任何静态文件服务器。

---

<a id="-详细使用指南-usage-guide"></a>

## 📖 详细使用指南

### 组件分类

| 分类 | 组件 |
|------|------|
| 🌐 **Network** | Server、Database、Load Balancer、Firewall、Router、Cloud |
| ☸️ **Kubernetes** | Pod、Service、Deployment、Ingress、ConfigMap、PVC |
| 🟧 **AWS** | EC2、S3、Lambda、RDS |
| 🔵 **GCP** | Compute Engine、Cloud Storage、Cloud Functions |
| 🔷 **Azure** | VM、Blob Storage、Functions |
| 🔧 **Generic** | User、API Gateway、Message Queue、Cache、Monitor |

### 绘制流程

1. **选择组件** — 在左侧组件库中浏览或搜索组件
2. **放置组件** — 从侧边栏拖拽组件到画布上
3. **调整位置** — 在画布上拖拽组件移动，自动吸附网格
4. **编辑属性** — 点击组件，在右侧面板编辑名称、颜色、尺寸
5. **创建连接** — 选择 Connect 工具，依次点击源组件和目标组件
6. **导出成果** — 点击工具栏的 PNG / SVG / JSON 按钮导出

### 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| `Delete` / `Backspace` | 删除选中元素 |
| `Ctrl + Z` | 撤销 |
| `Ctrl + Shift + Z` | 重做 |
| `Ctrl + S` | 保存到 JSON |
| `Ctrl + E` | 导出 PNG |
| `Escape` | 取消选择 |
| `↑ ↓ ← →` | 移动选中组件（吸附网格） |

---

<a id="-设计思路与迭代规划-design-and-roadmap"></a>

## 💡 设计思路与迭代规划

### 设计理念

- **零后端** — 纯前端实现，数据存储在浏览器本地，隐私安全
- **等距美学** — 30° 等距投影 + 三面光照着色，让架构图具有 3D 立体感
- **开箱即用** — 丰富的内置组件库，无需手动绘制基础图标
- **渐进增强** — 核心功能零依赖，PWA 支持离线使用

### 技术选型

| 技术 | 选型原因 |
|------|----------|
| React 18 | 组件化开发，生态成熟，社区活跃 |
| TypeScript | 类型安全，提升代码质量和可维护性 |
| Vite | 极速 HMR，构建速度快，配置简单 |
| Tailwind CSS | 原子化 CSS，快速构建 UI，无需写自定义样式 |
| HTML5 Canvas | 高性能 2D 渲染，适合等距图形绘制 |

### 后续迭代计划

- [ ] 🔲 更多组件模板（Terraform、Docker、CI/CD）
- [ ] 🤖 AI 辅助布局（基于 LLM 的智能排列建议）
- [ ] 👥 团队实时协作（WebSocket + CRDT）
- [ ] 📊 从 IaC 文件自动生成架构图（Terraform/CloudFormation）
- [ ] 🎨 自定义组件编辑器
- [ ] 📋 模板市场（社区共享架构图模板）
- [ ] 🌐 多语言界面（日语、韩语、西班牙语）

---

<a id="-打包与部署指南-build-and-deploy"></a>

## 📦 打包与部署指南

### 静态部署

构建产物在 `dist/` 目录，支持部署到：

- **GitHub Pages** — 推送到 `gh-pages` 分支
- **Vercel** — 连接 GitHub 仓库自动部署
- **Netlify** — 拖拽 `dist/` 目录即可
- **Nginx / Apache** — 将 `dist/` 目录配置为静态文件根目录
- **Docker** — 使用 `nginx:alpine` 镜像托管

### Docker 部署示例

```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
```

```bash
docker build -t isoarch .
docker run -p 8080:80 isoarch
```

---

<a id="-贡献指南-contributing"></a>

## 🤝 贡献指南

欢迎社区贡献！请遵循以下流程：

1. **Fork** 本仓库
2. 创建特性分支：`git checkout -b feature/your-feature`
3. 提交更改：`git commit -m 'feat: add your feature'`
4. 推送分支：`git push origin feature/your-feature`
5. 提交 **Pull Request**

### 提交规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新增功能
- `fix:` 修复问题
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `perf:` 性能优化
- `test:` 测试相关
- `chore:` 构建/工具链更新

### Issue 反馈

发现 Bug 或有功能建议？请 [提交 Issue](https://github.com/gitstq/IsoArch/issues)，包含：
- 问题描述
- 复现步骤
- 期望行为
- 实际行为
- 截图（如有）

---

<a id="-开源协议-license"></a>

## 📄 开源协议

本项目基于 [MIT License](LICENSE) 开源，可自由使用、修改和分发。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>

---
---

<a id="-簡體中文-繁體中文"></a>

<h1 align="center">🎨 IsoArch</h1>

<p align="center">
  <strong>輕量級等距基礎設施架構圖繪製工具</strong><br>
  Lightweight Isometric Infrastructure Architecture Diagram Tool
</p>

<p align="center">
  <a href="#-项目介绍-project-introduction">简体中文</a> ·
  <a href="#-簡體中文-繁體中文">繁體中文</a> ·
  <a href="#-project-introduction">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
</p>

<p align="center">
  <img src="screenshot.png" width="800" alt="IsoArch 截圖">
</p>

---

## 🎉 專案介紹

**IsoArch** 是一款輕量級的等距（Isometric）基礎設施架構圖繪製工具，專為 DevOps 工程師、SRE 團隊、雲端架構師和全端開發者設計。

### 💡 靈感來源

在雲原生時代，架構圖是團隊溝通的核心媒介。然而，傳統的平面繪圖工具產出的架構圖缺乏立體感和視覺衝擊力。IsoArch 受等距遊戲美術風格的啟發，將基礎設施組件以 3D 等距視角呈現，讓架構圖既專業又美觀。

### 🌟 自研差異化亮點

| 特性 | IsoArch | 傳統工具 |
|------|---------|----------|
| **渲染風格** | 等距 3D 視角，帶光照陰影 | 平面 2D |
| **組件庫** | 28 個內建組件，覆蓋 6 大雲平台 | 通用圖標，需手動繪製 |
| **部署方式** | 純前端，零後端依賴 | 需要伺服器或桌面應用 |
| **離線使用** | PWA 支援，完全離線可用 | 通常需要網路 |
| **主題** | 暗/亮雙主題 | 單一主題 |

---

## ✨ 核心特性

- 🎨 **等距渲染引擎** — 基於 HTML5 Canvas 的 30° 等距投影，每個 3D 組件具有頂面/左面/右面三面光照著色
- 🧩 **28 個內建組件** — 涵蓋 Network、Kubernetes、AWS、GCP、Azure、Generic 六大分類
- 🖱️ **拖放放置** — 從側邊欄拖曳組件到畫布，支援畫布內自由移動
- 🔗 **連接系統** — 點擊源→目標建立連接，貝塞爾曲線路由，箭頭指示方向
- 📝 **屬性編輯** — 右側面板可編輯名稱、顏色、尺寸、層級
- ↩️ **撤銷/重做** — 最多 50 步歷史記錄，支援 Ctrl+Z / Ctrl+Shift+Z
- 📤 **多格式匯出** — 支援 PNG（高畫質）、SVG、JSON 三種格式
- 📥 **JSON 匯入** — 匯入 JSON 檔案恢復完整專案狀態
- 💾 **自動儲存** — 防抖 500ms 自動儲存到 localStorage
- 🌙 **暗/亮主題** — 完整雙主題支援，偏好持久化
- ⌨️ **鍵盤快捷鍵** — Delete、Ctrl+Z、Ctrl+Shift+Z、Ctrl+S、Ctrl+E、方向鍵
- 📱 **PWA 支援** — Service Worker 離線快取，可安裝到桌面
- 🔍 **平移縮放** — 滑鼠滾輪縮放（跟隨游標），拖曳平移畫布
- 📐 **網格吸附** — 組件自動對齊到等距網格，佈局整齊

---

## 🚀 快速開始

### 環境要求

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0（或 yarn / pnpm）

### 安裝與執行

```bash
# 克隆倉庫
git clone https://github.com/gitstq/IsoArch.git
cd IsoArch

# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev
```

開啟瀏覽器存取 `http://localhost:5173` 即可使用。

### 生產建構

```bash
# 建構生產版本
npm run build

# 預覽生產建構
npm run preview
```

建構產物在 `dist/` 目錄，可直接部署到任何靜態檔案伺服器。

---

## 📖 詳細使用指南

### 組件分類

| 分類 | 組件 |
|------|------|
| 🌐 **Network** | Server、Database、Load Balancer、Firewall、Router、Cloud |
| ☸️ **Kubernetes** | Pod、Service、Deployment、Ingress、ConfigMap、PVC |
| 🟧 **AWS** | EC2、S3、Lambda、RDS |
| 🔵 **GCP** | Compute Engine、Cloud Storage、Cloud Functions |
| 🔷 **Azure** | VM、Blob Storage、Functions |
| 🔧 **Generic** | User、API Gateway、Message Queue、Cache、Monitor |

### 繪製流程

1. **選擇組件** — 在左側組件庫中瀏覽或搜尋組件
2. **放置組件** — 從側邊欄拖曳組件到畫布上
3. **調整位置** — 在畫布上拖曳組件移動，自動吸附網格
4. **編輯屬性** — 點擊組件，在右側面板編輯名稱、顏色、尺寸
5. **建立連接** — 選擇 Connect 工具，依序點擊源組件和目標組件
6. **匯出成果** — 點擊工具列的 PNG / SVG / JSON 按鈕匯出

### 鍵盤快捷鍵

| 快捷鍵 | 功能 |
|--------|------|
| `Delete` / `Backspace` | 刪除選取元素 |
| `Ctrl + Z` | 撤銷 |
| `Ctrl + Shift + Z` | 重做 |
| `Ctrl + S` | 儲存到 JSON |
| `Ctrl + E` | 匯出 PNG |
| `Escape` | 取消選取 |
| `↑ ↓ ← →` | 移動選取組件（吸附網格） |

---

## 💡 設計思路與迭代規劃

### 設計理念

- **零後端** — 純前端實作，資料儲存在瀏覽器本地，隱私安全
- **等距美學** — 30° 等距投影 + 三面光照著色，讓架構圖具有 3D 立體感
- **開箱即用** — 豐富的內建組件庫，無需手動繪製基礎圖標
- **漸進增強** — 核心功能零依賴，PWA 支援離線使用

### 後續迭代計畫

- [ ] 🔲 更多組件模板（Terraform、Docker、CI/CD）
- [ ] 🤖 AI 輔助佈局（基於 LLM 的智慧排列建議）
- [ ] 👥 團隊即時協作（WebSocket + CRDT）
- [ ] 📊 從 IaC 檔案自動生成架構圖（Terraform/CloudFormation）
- [ ] 🎨 自訂組件編輯器
- [ ] 📋 模板市場（社群共享架構圖模板）

---

## 📦 打包與部署指南

### 靜態部署

建構產物在 `dist/` 目錄，支援部署到 Vercel、Netlify、GitHub Pages、Nginx 等任何靜態檔案伺服器。

### Docker 部署範例

```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
```

---

## 🤝 貢獻指南

歡迎社群貢獻！請遵循 [Conventional Commits](https://www.conventionalcommits.org/) 規範提交程式碼。

---

## 📄 開源協議

本專案基於 [MIT License](LICENSE) 開源。

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>

---
---

<a id="-project-introduction"></a>

<h1 align="center">🎨 IsoArch</h1>

<p align="center">
  <strong>Lightweight Isometric Infrastructure Architecture Diagram Tool</strong><br>
  轻量级等距基础设施架构图绘制工具
</p>

<p align="center">
  <a href="#-项目介绍-project-introduction">简体中文</a> ·
  <a href="#-簡體中文-繁體中文">繁體中文</a> ·
  <a href="#-project-introduction">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License">
  <img src="https://img.shields.io/badge/Zero_Backend-✓-success?style=flat-square" alt="Zero Backend">
</p>

<p align="center">
  <img src="screenshot.png" width="800" alt="IsoArch Screenshot">
</p>

---

## 🎉 Project Introduction

**IsoArch** is a lightweight isometric infrastructure architecture diagram tool designed for DevOps engineers, SRE teams, cloud architects, and full-stack developers.

### 💡 Inspiration

In the cloud-native era, architecture diagrams are the core medium for team communication. However, traditional flat diagramming tools produce diagrams that lack depth and visual impact. Inspired by isometric game art styles, IsoArch renders infrastructure components in a 3D isometric perspective, making architecture diagrams both professional and visually stunning.

### 🌟 Differentiation Highlights

| Feature | IsoArch | Traditional Tools |
|---------|---------|-------------------|
| **Rendering** | Isometric 3D with lighting & shadows | Flat 2D |
| **Components** | 28 built-in components across 6 cloud platforms | Generic icons, manual drawing |
| **Deployment** | Pure frontend, zero backend | Requires server or desktop app |
| **Offline** | PWA support, fully offline | Usually requires network |
| **Themes** | Dark/Light dual themes | Single theme |

---

## ✨ Core Features

- 🎨 **Isometric Rendering Engine** — HTML5 Canvas-based 30° isometric projection with 3-face lighting (top/left/right)
- 🧩 **28 Built-in Components** — Network, Kubernetes, AWS, GCP, Azure, Generic categories
- 🖱️ **Drag & Drop** — Drag components from sidebar to canvas, free movement within canvas
- 🔗 **Connection System** — Click source → target to create connections with bezier curves and arrows
- 📝 **Properties Panel** — Edit name, color, size, and layer order in the right panel
- ↩️ **Undo/Redo** — Up to 50 history steps with Ctrl+Z / Ctrl+Shift+Z
- 📤 **Multi-format Export** — PNG (high-res), SVG, JSON
- 📥 **JSON Import** — Restore full project state from JSON files
- 💾 **Auto-save** — Debounced 500ms auto-save to localStorage
- 🌙 **Dark/Light Themes** — Full dual theme support with preference persistence
- ⌨️ **Keyboard Shortcuts** — Delete, Ctrl+Z, Ctrl+Shift+Z, Ctrl+S, Ctrl+E, Arrow keys
- 📱 **PWA Support** — Service Worker offline caching, installable to desktop
- 🔍 **Pan & Zoom** — Mouse wheel zoom (follows cursor), drag to pan
- 📐 **Grid Snapping** — Components auto-align to isometric grid

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 16.0.0
- **npm** >= 7.0.0 (or yarn / pnpm)

### Installation

```bash
# Clone the repository
git clone https://github.com/gitstq/IsoArch.git
cd IsoArch

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser to start using IsoArch.

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The build output is in the `dist/` directory, ready for deployment to any static file server.

---

## 📖 Usage Guide

### Component Categories

| Category | Components |
|----------|-----------|
| 🌐 **Network** | Server, Database, Load Balancer, Firewall, Router, Cloud |
| ☸️ **Kubernetes** | Pod, Service, Deployment, Ingress, ConfigMap, PVC |
| 🟧 **AWS** | EC2, S3, Lambda, RDS |
| 🔵 **GCP** | Compute Engine, Cloud Storage, Cloud Functions |
| 🔷 **Azure** | VM, Blob Storage, Functions |
| 🔧 **Generic** | User, API Gateway, Message Queue, Cache, Monitor |

### Drawing Workflow

1. **Select Component** — Browse or search in the left sidebar
2. **Place Component** — Drag from sidebar onto the canvas
3. **Adjust Position** — Drag to move on canvas, auto-snaps to grid
4. **Edit Properties** — Click component, edit name/color/size in right panel
5. **Create Connection** — Select Connect tool, click source then target
6. **Export** — Click PNG / SVG / JSON buttons in toolbar

### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Delete` / `Backspace` | Delete selected element |
| `Ctrl + Z` | Undo |
| `Ctrl + Shift + Z` | Redo |
| `Ctrl + S` | Save to JSON |
| `Ctrl + E` | Export PNG |
| `Escape` | Deselect |
| `↑ ↓ ← →` | Move selected (snap to grid) |

---

## 💡 Design Philosophy & Roadmap

### Design Principles

- **Zero Backend** — Pure frontend, data stored locally in browser, privacy-first
- **Isometric Aesthetics** — 30° projection + 3-face shading for 3D depth
- **Ready to Use** — Rich built-in component library, no manual icon drawing needed
- **Progressive Enhancement** — Core features with zero dependencies, PWA for offline

### Tech Stack

| Technology | Why |
|------------|-----|
| React 18 | Component-based, mature ecosystem |
| TypeScript | Type safety, better maintainability |
| Vite | Fast HMR, quick builds |
| Tailwind CSS | Utility-first CSS, rapid UI development |
| HTML5 Canvas | High-performance 2D rendering for isometric graphics |

### Roadmap

- [ ] 🔲 More component templates (Terraform, Docker, CI/CD)
- [ ] 🤖 AI-assisted layout (LLM-based smart arrangement suggestions)
- [ ] 👥 Real-time team collaboration (WebSocket + CRDT)
- [ ] 📊 Auto-generate diagrams from IaC files (Terraform/CloudFormation)
- [ ] 🎨 Custom component editor
- [ ] 📋 Template marketplace (community-shared architecture templates)
- [ ] 🌐 Multi-language UI (Japanese, Korean, Spanish)

---

## 📦 Build & Deploy

### Static Deployment

The `dist/` directory can be deployed to any static hosting:

- **GitHub Pages** — Push to `gh-pages` branch
- **Vercel** — Connect GitHub repo for auto-deploy
- **Netlify** — Drag and drop the `dist/` directory
- **Nginx / Apache** — Configure as static file root

### Docker Deployment

```dockerfile
FROM nginx:alpine
COPY dist/ /usr/share/nginx/html/
EXPOSE 80
```

```bash
docker build -t isoarch .
docker run -p 8080:80 isoarch
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** this repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'feat: add your feature'`
4. Push branch: `git push origin feature/your-feature`
5. Submit a **Pull Request**

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation update
- `style:` Code formatting
- `refactor:` Code refactoring
- `perf:` Performance optimization
- `test:` Testing
- `chore:` Build/tooling updates

### Issue Reporting

Found a bug or have a feature request? [Open an Issue](https://github.com/gitstq/IsoArch/issues) with:
- Problem description
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/gitstq">gitstq</a>
</p>
