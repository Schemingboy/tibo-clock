# Tibo 钟 · Tibo Clock

[![Tibo 钟宣传动画](./assets/promo.gif)](https://schemingboy.github.io/tibo-clock/)

看 Codex 什么时候重置，自动换算本地时间；也能顺手看 Claude、Antigravity、MiniMax、Grok Bot 的重置动态。按浏览器语言自动切中英文，右上角可手动切换。

- **英文分享链接**（默认英文预览卡片）：<https://schemingboy.github.io/tibo-clock/>
- **中文分享链接**（中文预览卡片，自动跳回主表盘）：<https://schemingboy.github.io/tibo-clock/zh/>
- **形态**：单页纯静态 HTML，无后端、无构建步骤、无登录、无追踪统计

## 功能

- **时区对照**：按太平洋时间发帖的 `tomorrow` 在本地可能跨两天，并排列出本地 / 洛杉矶 / 北京时间；只写了日期时不会臆造到账时刻。
- **发帖时刻与原文核对**：表盘外圈小头像标出原帖发布时间，与时针共用 12 小时刻度；点开看英文原文、中文翻译（英文模式下隐藏冗余中文，范围优先用接口自带的英文 `scopeLabel`）和 X 原帖链接，支持翻页与一键复制。
- **五家动态一屏汇总**：主表盘看 Codex，下方紧跟 Antigravity 和 Claude，页脚收纳 MiniMax 与 Grok Bot。
- **轻量轮询与离线缓存**：每 10 分钟检查一次 `status`，版本变化才拉取 `recent`；切到后台自动暂停，断网时展示本机缓存和上次检查时间。
- **一点仪式感**：表盘两侧可切换左右挥鞭动画，右下角铜香炉可点按上香（带 Web Audio 合成音效与连击，可随时静音），计数仅存本机。

## 分享卡片与预览图

X、Telegram、Discord、Slack、飞书会自动读取页面顶部的 `og:image` / `twitter:image`（默认指向 `assets/og.jpg`，1200×630）；平台若仍显示旧卡片，可在网址后加 `?v=2` 绕开缓存。

- **英文卡片**：分享 `https://schemingboy.github.io/tibo-clock/`
- **中文卡片**：分享 `https://schemingboy.github.io/tibo-clock/zh/`（自动跳回主表盘；访客未手动选过语言时默认显示中文）
- **微信说明**：微信聊天直接粘贴普通网址不会抓 `og:image` 生成带图小卡片（需认证公众号 + 备案域名接 JS-SDK）。发微信群建议直接配 `assets/promo.gif` 或 `assets/og.jpg` 加短链接。
- 要换链接分享静态卡片：直接覆盖 `assets/og.jpg`（无字，1200×630）。
- 要换无字宣传动图：直接覆盖 `assets/promo.gif`（960×504，20fps 循环）。
- 要换界面实拍预览图：直接覆盖 `assets/preview.jpg`。
- 如果 Fork 后域名或仓库名不同，修改 `index.html`、`zh/index.html` 顶部的 `canonical` / `og:*` / `twitter:*` 和 `404.html` 里的链接即可。

## 目录结构

```text
.
├── index.html          # 单页主程序（浏览器直连 AIHOT 公开接口，默认英文分享卡片）
├── zh/
│   └── index.html      # 中文分享卡片入口（跳回主表盘）
├── assets/
│   ├── promo.gif       # 无字宣传循环动图（960×504）
│   ├── og.jpg          # 无字链接分享预览图（1200×630）
│   ├── preview.jpg     # 界面实拍预览图
│   ├── favicon-64.png
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   └── theme.html      # 昼夜显影主题片段参考
├── 404.html
├── .nojekyll
└── LICENSE
```

## 本地运行

直接双击 `index.html` 可能受浏览器对 `file://` 的限制影响，建议起一个本地静态服务：

```bash
python -m http.server 4173 --bind 127.0.0.1
```

然后打开 `http://127.0.0.1:4173/`。

## 部署到 GitHub Pages

在仓库 **Settings → Pages** 中选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存即可。

## 数据来源与声明

- **数据来源**：页面在访客浏览器中直接请求 [AIHOT](https://aihot.news/) 的公开重置状态接口（`https://aihot.news/api/v1/<product>-resets/`），请求不带 cookie 和 Referer。本仓库不包含或镜像任何历史数据快照；如需用于商业、公开镜像或外部服务，请按 [AIHOT 公开使用规则](https://aihot.news/terms) 事先取得授权。
- **隐私说明**：没有自建后端和统计脚本。香炉计数、时区偏好、语言、昼夜主题及公开接口缓存仅保存在浏览器 `localStorage` 中（键名前缀 `tibo-clock.`）。
- **非官方与头像说明**：个人非商业开源小工具，与 OpenAI、Anthropic、Google、MiniMax、xAI 或 AIHOT 无隶属、合作或背书关系。Tibo 头像取自其公开 X 主页，仅作识别与梗图表达；如权利人提出异议，请联系作者移除或替换。
- **开源许可**：代码与文档采用 [MIT License](./LICENSE)。第三方产品图标仅用于标识对应产品，商标归各自权利人所有。
