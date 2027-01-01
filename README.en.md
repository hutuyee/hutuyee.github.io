# H_aaa Plugin Docs

[简体中文](README.md) | **English**

[Open the documentation center](https://hutuyee.github.io/docs/en/) for plain-language guides covering ShitBotUltra, ShitForge, classic ShitBot, BiliMusicBridge, and the AllMusic QQMusic / Kugou sources.

## How to maintain this site

The site is built with VitePress 1.6.4. Source markdown lives in `site/` and generated HTML goes to `docs/`. GitHub Pages publishes from the root of `main` and redirects to `/docs/`.

Chinese pages live under `/docs/` and English pages under `/docs/en/` with matching filenames so the language switcher jumps to the same page.

```text
npm ci
npm run docs:sync -- ../ShitBot
npm run docs:build
```

- `npm run docs:sync` syncs classic ShitBot docs, pixel-template examples, and the Spark screenshot.
- ShitBotUltra, ShitForge, BiliMusicBridge, and music source docs are maintained under `site/<project>/` and `site/en/<project>/`. Keep filenames paired and update navigation in `site/.vitepress/config.mts`.
- `npm run docs:build` rebuilds `docs/`. Commit `site/` and `docs/` together; do not commit `node_modules/`.

## Contact

- QQ: 2139145308
- WeChat: hutuyee
