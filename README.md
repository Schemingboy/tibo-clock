# Tibo 钟 · Tibo Clock

一个把 Codex 重置预告换算成你所在时区的静态小工具，也能查看 Claude、Antigravity、MiniMax 和 Grok Bot 的近期动态。页面内可切换中英文。

[打开 Tibo 钟](https://schemingboy.github.io/tibo-clock/) · [查看源码](https://github.com/Schemingboy/tibo-clock)

![Tibo 钟](./assets/promo.gif)

## 功能

- 主表盘显示 Codex 的预告或重置时间，并列出本地、洛杉矶和北京的时间。
- 点击记录查看原帖、翻译、发布时间和时区对照。
- 汇总五个产品的近期动态，支持自动轮询、离线缓存和后台暂停。
- 右下角香炉支持全网共享累加计数；昼夜主题、语言和时区偏好保存在本机。

## 数据与隐私

页面由浏览器直接请求 [AIHOT 的公开接口](https://github.com/KKKKhazix/AIHOT)，接口请求不带 cookie 和 Referer。网站使用无 cookie 的 GoatCounter 统计基础访问量，并通过 `worker/` 下的 Cloudflare Worker + D1 汇总全网烧香总数（仅同步增量数字，不记录个人身份）。时区、昼夜与语言仅保存在你的本地。

## 本地运行

仓库是单页静态 HTML，不需要构建。建议通过本地静态服务打开：

```bash
python -m http.server 4173 --bind 127.0.0.1
```

然后访问 <http://127.0.0.1:4173/>。

## 部署

在 GitHub 仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`。

## 许可证

代码采用 [MIT License](./LICENSE)。这是个人非商业开源项目，与 OpenAI、Anthropic、Google、MiniMax、xAI 或 AIHOT 没有隶属、合作或背书关系。
