# 小程序 Starter（由 vinext-starter 改造）

本项目由原 `vinext-starter`（Cloudflare 上的 Next.js 全栈模板）改造而来，使用**原生微信小程序**技术栈重新实现了原模板的三项核心能力。

> 注：vinext（Next.js + Cloudflare Workers）与微信小程序**运行时不兼容**，因此本改造是按"能力对等重写"，而非代码平移。原 vinext 源码未纳入本仓库（保留于本地归档），能力已按下文映射重写。

## 核心能力改造映射

| 原 vinext 能力 | 小程序实现 | 文件 |
| --- | --- | --- |
| 首页"建设中"占位骨架屏 (`app/_sites-preview/SkeletonPreview.tsx`) | 骨架屏组件 | `components/skeleton/` |
| ChatGPT 登录 SIWC (`app/chatgpt-auth.ts`) | 微信登录封装（默认匿名兜底，可切云开发） | `utils/auth.js` |
| 数据层 Drizzle + D1 (`db/`, `examples/d1`) | 本地 Storage 数据层 + 模型校验，可切云数据库 | `utils/db.js`, `models/note.js` |
| Cloudflare Worker 后端 (`worker/index.ts`) | 微信云函数（登录换 OpenID） | `cloudfunctions/login/` |
| `.openai/hosting.json` 绑定声明 | `project.config.json` 工程配置 | `project.config.json`（已存在，保留） |
| `examples/d1` D1 示例 | 云数据库 `notes` 示例 | `examples/cloud-db/` |

## 技术栈

- 原生微信小程序（WXML / WXSS / JS）
- AppID：`wx8eaf2c0cffdf8bac`（已在 `project.config.json` 配置）
- 数据层默认本地 Storage；开通云开发后可切换云数据库
- 登录默认本地匿名身份；开通云开发后走微信登录

## 目录结构

```
.
├── app.js / app.json / app.wxss      # 小程序入口与全局配置
├── sitemap.json
├── project.config.json               # 工程配置（保留原配置，含 appid）
├── components/skeleton/              # "建设中"占位骨架屏组件
├── utils/
│   ├── storage.js                    # 本地存储 key 规范
│   ├── auth.js                       # 登录能力（对应 chatgpt-auth.ts）
│   └── db.js                         # 数据层（对应 db/index.ts + examples/d1）
├── models/note.js                    # notes 模型与校验（对应 db/schema.ts）
├── pages/
│   ├── index/                        # 首页：骨架屏 + 登录入口
│   └── profile/                      # 用户页：登录态 + 笔记读写
├── cloudfunctions/login/             # 登录云函数（对应 worker 后端）
└── examples/cloud-db/                # 云数据库替代 D1 的说明
```

## 如何运行

1. 用**微信开发者工具**导入本目录（选择「导入项目」，目录指向本文件夹）。
2. 选择已注册的 AppID（`wx8eaf2c0cffdf8bac`）或测试号。
3. 编译即可预览：
   - 首页展示"建设中"骨架屏 + 微信登录入口；
   - 未开通云开发时登录降级为本地匿名身份，笔记存本地 Storage；
   - 登录后进入「我的」页面可增删查笔记。
4. 如需真实用户身份与云端数据，按 `examples/cloud-db/README.md` 开通云开发并切换实现。

## 与原模板的差异说明

- `project.config.json` 等小程序工程配置此前已存在（初始化过小程序项目），本次改造保留并补齐源码，未覆盖原有配置。
- 未开通云开发时，登录与数据层均走本地模式，保证端到端可运行；开通后切换为微信登录 + 云数据库。

## 开源说明

- **许可证**：本项目以 [MIT License](./LICENSE) 开源，可自由用于学习、二次开发与商用。
- **AppID**：`project.config.json` 中已配置示例 AppID `wx8eaf2c0cffdf8bac`。**导入微信开发者工具后请替换为你自己的 AppID 或测试号**，否则无法以该身份调试云开发相关功能。
- **本地私有配置**：`project.private.config.json` 含本机路径与本地设置，已在 `.gitignore` 中忽略，不会进入版本库。
- **如何二次开发**：参考上方「目录结构」与「如何运行」；如需云端能力与真实用户身份，参见 `examples/cloud-db/README.md` 开通云开发。

## 目录速览

| 目录 / 文件 | 作用 |
| --- | --- |
| `components/skeleton/` | "建设中"占位骨架屏组件 |
| `utils/` | 本地存储 / 登录 / 数据层 |
| `models/note.js` | notes 模型与校验 |
| `pages/` | 首页 / 发现 / 我的 三个 tab 页 |
| `cloudfunctions/login/` | 微信登录云函数（换 OpenID） |
| `examples/cloud-db/` | 云数据库替代 D1 的说明 |
