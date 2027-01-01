# H_aaa 插件文档

**简体中文** | [English](README.en.md)

[打开插件文档中心](https://hutuyee.github.io/)，查阅 ShitBotUltra、ShitForge、旧版 ShitBot、BiliMusicBridge，以及 AllMusic QQMusic 和 Kugou 的使用说明。

## 怎么维护这个网站

网站用 VitePress 1.6.4 生成：源文件放在 `site/`，生成出来的网页放在 `docs/`（GitHub Pages 直接发布 `main` 分支根目录，打开首页会自动跳到 `/docs/`）。

中文页面在 `/docs/`，英文页面在 `/docs/en/`，两边的文件夹和文件名保持一一对应，右上角就能切换语言。

```text
npm ci
npm run docs:sync -- ../ShitBot
npm run docs:build
```

- `npm run docs:sync` 只负责同步旧版 ShitBot 的中英文文档、像素模板示例和 Spark 截图。
- ShitBotUltra、ShitForge、BiliMusicBridge 和音乐源的中文文档直接维护在 `site/<项目>/`，英文维护在 `site/en/<项目>/`；新增页面时两边文件名保持一致，并在 `site/.vitepress/config.mts` 加导航。
- `npm run docs:build` 会重新生成 `docs/` 静态网页。提交时把源文件 `site/` 和生成后的 `docs/` 一起提交，别提交 `node_modules/`。

## 联系方式

- QQ: 2139145308
- 微信: hutuyee
