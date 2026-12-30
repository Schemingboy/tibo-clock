# Tibo 钟 · Tibo Clock

把 Codex 负责人 Tibo 的额度重置预告钉在 12 小时表盘上：几点发的帖、预告落在哪段时间、换成你的时区是几号几点。顺带查看 Antigravity、Claude、MiniMax 和 Grok Bot 的公开重置动态。

- **在线打开**：<https://schemingboy.github.io/tibo-clock/>（落地页） · <https://schemingboy.github.io/tibo-clock/app/>（表盘工具）
- **形态**：纯静态 HTML，无后端、无构建步骤、无登录、无追踪统计

## 它能帮你做什么

1. **时区对照不猜「明天」**：按太平洋时间发帖的 `tomorrow` 在本地可能跨两天，表格并排列出本地 / 洛杉矶 / 北京时间，只写了日期时不会臆造到账时刻。
2. **发帖时刻与原文一步核对**：表盘外圈小头像标出原帖发布时间，和时针共用 12 小时刻度；点开可看英文原文、中文翻译、适用范围和 X 原帖链接，支持翻页与一键复制。
3. **五家动态一屏汇总**：主舞台看 Codex，下面紧跟 Antigravity 和 Claude，页脚收纳 MiniMax 与 Grok Bot。
4. **轻量轮询与离线缓存**：每 10 分钟检查一次 `status`，版本变化才拉取 `recent`；页面隐藏时自动暂停，断网时展示本机缓存和上次检查时间。
5. **一点仪式感**：表盘两侧可切换左右挥鞭动画，右下角铜香炉可点按上香（带 Web Audio 合成音效与连击，可随时静音），香炉计数在落地页与工具页之间共用本机存储。

## 目录结构

```text
.
├── index.html          # 落地页（交互演示 + 说明 + 声明）
├── app/
│   └── index.html      # 独立表盘工具页（浏览器直连 AIHOT 公开接口）
├── assets/
│   ├── favicon-64.png
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── og.jpg          # 社交分享预览图
│   └── theme.html      # 昼夜显影主题片段参考
├── 404.html
├── .nojekyll
└── LICENSE
```

## 本地运行

直接双击 `app/index.html` 可能受浏览器对 `file://` 的限制影响，建议起一个本地静态服务：

```bash
python -m http.server 4173 --bind 127.0.0.1
```

然后打开 `http://127.0.0.1:4173/` 或 `http://127.0.0.1:4173/app/`。

## 部署到 GitHub Pages

1. Fork 本仓库（如自定义域名或仓库名不同，可按需修改 `index.html`、`app/index.html`、`404.html` 里的 `og:image` 地址）。
2. 在仓库 **Settings → Pages** 中选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存即可。

## 数据来源与声明

- **数据来源**：工具页在访客浏览器中直接请求 [AIHOT](https://aihot.news/) 的公开重置状态接口（`https://aihot.news/api/v1/<product>-resets/`），请求不带 cookie 和 Referer。本仓库不包含或镜像任何历史数据快照；如需用于商业、公开镜像或外部服务，请按 [AIHOT 公开使用规则](https://aihot.news/terms) 事先取得授权。
- **隐私说明**：没有自建后端和统计脚本。香炉计数、时区偏好、昼夜主题以及公开接口缓存仅保存在你的浏览器 `localStorage` 中（键名前缀 `tibo-clock.`）。
- **非官方与头像说明**：本项目为个人非商业开源小工具，与 OpenAI、Anthropic、Google、MiniMax、xAI 或 AIHOT 无隶属、合作或背书关系。表盘中央及示例中的 Tibo 头像取自其公开 X 主页，仅作识别与梗图表达；如权利人有异议，请联系作者移除或替换。
- **开源许可**：代码与文档采用 [MIT License](./LICENSE)。第三方产品图标仅用于标识对应产品，商标归各自权利人所有。
