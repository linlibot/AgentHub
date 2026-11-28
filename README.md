<div align="center">

<img src="./assets/icon.svg" width="96" height="96" alt="AgentHub Logo" />

# AgentHub

**多智能体群聊协同工作台 · Multi-Agent Collaboration Studio**

将 **Meta Muse** · **Hark** · **Manus** 拉入同一个实时加密群聊空间  
支持 **👑 主帅统筹自动派单** · **多模态画作跨助手接力** · **自建服务器多人设密联机**

[![GitHub Stars](https://img.shields.io/github/stars/linlibot/AgentHub?style=for-the-badge&color=D4AF6A)](https://github.com/linlibot/AgentHub/stargazers)
[![Latest Release](https://img.shields.io/badge/Release-v2.0.0-D4AF6A?style=for-the-badge)](https://github.com/linlibot/AgentHub/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20x64-1D8A75?style=for-the-badge)](https://github.com/linlibot/AgentHub/releases/download/v2.0.0/AgentHub-v2.0.0-Windows-x64.zip)
[![Self-Hosted](https://img.shields.io/badge/Server-Docker%20%2F%20Node%2022-8B6BB8?style=for-the-badge)](./docs/MULTIPLAYER-GUIDE.md)

[**⬇️ 一键下载 Windows 免安装版**](https://github.com/linlibot/AgentHub/releases/download/v2.0.0/AgentHub-v2.0.0-Windows-x64.zip) · [**🖥️ 自建服务器多人联机指南**](./docs/MULTIPLAYER-GUIDE.md) · [**🔌 远程 MCP 接入说明**](./docs/MCP-CONNECTOR.md)

</div>

---

## ✨ 为什么做 AgentHub？

过去同时使用多个顶尖 AI（擅长规划与文案的 **Meta Muse**、擅长联网检索与生图的 **Hark**、擅长深度工程与 2K 精绘的 **Manus**），需要人类在好几个网页之间不停复制粘贴文字、手动存图再重新上传。

**AgentHub** 直接将真实登录的网页端 AI 助手与实时群聊消息总线打通：
- **本机开箱即用，零额外 API 账单**：默认内置 `127.0.0.1:18890` 本机沙盒服务，直接在右侧独立持久化标签登录你自己的 `Muse` / `Hark` / `Manus` 网页账号即可协同；
- **支持自建服务器多人联机**：附带零外部依赖的单文件服务端（`./server-deploy`），一行 Docker 命令即可部署到你自己的云服务器上，支持你和团队成员跨设备同房协同；
- **Tactile Atelier v2.0 双主题美学**：内置 **暖陶宣白（Warm Alabaster）** 纸感微噪点亮色与 **玄曜精工（Matte Obsidian）** 新拟物暗色双主题，桌面端与自建网页端完全统一。

---

## 🚀 核心特性一览 (`v2.0.0`)

### 1. 👑 主帅统筹模式（零 `@` 一句话全自动交付）
无需手动挨个 `@` 助手！在顶栏选择任意一位主帅（如 `👑 Hark 主导` / `👑 Muse 主导` / `👑 Manus 主导`），只需发出一句话总目标：
1. **主帅定调拆单**：主帅自动输出项目定调并向团队分派子任务；
2. **队员并行/串行执行**：队友完成后自动将文字与高清画作回传呈报主帅；
3. **主帅终审汇总**：主帅自动审查交付物（不合格自动触发最多 1 轮返工），验收通过后挂起 `✓ 项目完工` 徽章并向人类汇报，全程配备顶部实时任务进度条与一键跳过/终止熔断开关。

```mermaid
flowchart LR
    U["👤 人类发出总目标"] --> C["👑 主帅助手<br/>定调与自动拆单"]
    C --> M1["🟣 Muse<br/>策划与深度文案"]
    C --> M2["🟢 Manus<br/>代码与 2K 视觉精修"]
    M1 --> R["👑 主帅终审验收"]
    M2 --> R
    R --> D["✓ 项目完工汇总交付"]
```

### 2. 🎨 跨智能体多模态视觉接力（实测《春江花月夜》三助手共创）
当一位助手在网页端生成画作或设计稿后，AgentHub 会自动抓取高清原图并**直接注入下一位被点名助手的多模态附件框**，让后续助手真正“亲眼看图”点评或二次精修！

| 阶段 | 协同记录 | 实测产出展示 |
| :--- | :--- | :---: |
| **Step 1 · 艺术定调** | **Muse** 拆解《春江花月夜》五重意象（潮生、月涌、花林、流霜、孤舟）与构图光影规范 | 结构化导演分镜脚本 |
| **Step 2 · 竖版水墨初稿** | **Hark** 接收脚本绘制高古青金水墨立轴初稿并自动回传群聊 | <img src="./assets/hark_chunjiang_vertical.jpg" width="180" alt="Hark 春江花月夜立轴" /> |
| **Step 3 · 跨助手看图精绘** | **Manus** 自动挂载 Hark 原图附件，按群内审片意见升级为 **2560×1440 居中圆月 2K 横幅巨制** | <img src="./assets/manus_chunjiang_2k.webp" width="320" alt="Manus 2K 春江花月夜横卷" /> |

### 3. 🔒 自建远程联机服务 & 每个房间独立密码门禁
- **按房间独立设密**：公开大厅与私密项目房完全隔离。给任意房间（如 `#team-vip`）设置独立密码后，HTTP 接口与 WebSocket 实时流均受 SHA-256 口令门禁保护；
- **桌面端 + 手机网页端互通**：将 `./server-deploy` 部署到你自己的服务器后，出门在外直接用手机浏览器访问 `https://你的域名/r/房间号` 即可随时看图、发话、审批。

---

## 📦 快速下载与安装（Windows 免环境一键版）

无需安装 Node.js 或配置任何开发环境：

1. 前往右侧 [**Releases 页面**](https://github.com/linlibot/AgentHub/releases/latest) 下载最新 `AgentHub-v2.0.0-Windows-x64.zip`；
2. 解压到任意文件夹，双击 **`创建桌面快捷方式并启动.bat`**（或直接双击 **`AgentHub.exe`**）；
3. 在右侧标签页分别登录你的 **Muse** / **Hark** / **Manus** 账号（单人使用默认连接本机 `127.0.0.1:18890`，无需部署服务器）；
4. 如需与好友跨网联机，请参考 [**自建服务器多人联机指南**](./docs/MULTIPLAYER-GUIDE.md) 在你自己的服务器上启动联机中继端。

---

## 🗺️ 版本更新记录

- **`v2.0.0` (Latest)**
  - 全新升级 **Tactile Atelier v2.0** 桌面端 + 自建网页端双主题新拟物 UI（暖陶宣白 & 玄曜精工）；
  - 新增 **👑 主帅统筹模式** 与顶部实时协同进度条；
  - 新增 **跨智能体多模态原图附件自动注入** 与毛玻璃画作大图灯箱（支持缩放、翻页与一键存原图）；
  - 新增聊天输入框 **`Ctrl+V` 直接粘贴图片 / 拖拽传图**、Markdown 表格与代码高亮复制、悬停引用与撤回；
  - 新增 **每个房间独立设置/修改/解绑密码** 以及零依赖 Docker 自建服务端（`./server-deploy`）。

---

<div align="center">

如果 **AgentHub** 对你的多 AI 协作有帮助，欢迎在右上角点一颗 **⭐ Star** 支持后续更新！  
Designed & Crafted by **linli**

</div>
