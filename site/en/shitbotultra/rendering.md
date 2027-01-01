# Rendering and Templates

For `/online`, `/profile`, `/inventory`, and `/tps`, ShitBotUltra can render HTML/CSS templates as PNG / JPEG cards. Without a browser configured, commands fall back to plain text.

## Browser setup

Under Core Settings → Rendering, download `ChromeHeadlessShell` directly from `official` (Google Chrome for Testing), `npmmirror` (faster mirror in China), or a custom HTTPS ZIP URL. Once done, it unpacks into `data/browsers/chrome-headless-shell/`, probes launch, and activates without restarting.

If Chrome or Chromium is already installed on the machine, enter its binary path on the same page, click Probe, then save and apply.

- One-click downloads cover Windows (x64 / x86), Linux x64, and macOS (Intel / Apple Silicon). Linux ARM64 requires installing Chromium/Chrome via your package manager and entering the path.
- On minimal Linux or Docker, boxes instead of CJK text mean you need fonts such as Noto CJK plus `fontconfig`.
- Chromium's sandbox stays enabled, so the OS or container must permit sandboxed Chromium.

## Templates

Four templates are built in: `baizhou.online`, `baizhou.profile`, `baizhou.performance`, and `ultra.inventory`. The first three are adapted from BaiZhouziYou's [EasyBot Image Templates](https://github.com/BaizhouziYou/easybot-image-templates).

Under Commands & Extensions → Image Templates you can upload custom ZIPs (zip files directly at the root without an extra outer folder, containing `template.json` and an HTML entry; see [template contract v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/api/templates/v1/README.md)), edit drafts, preview themes, publish, or roll back. External network requests are blocked during rendering, so bundle all fonts, images, and scripts. Rendered images stay in memory for 10 minutes (up to 128 images / 256 MB).
