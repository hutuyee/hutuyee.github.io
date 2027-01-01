# ShitBotUltra

ShitBotUltra connects QQ groups, QQ Official Bots, or Discord with Minecraft servers. It handles two-way chat, login checks and account binding, status commands (`/online`, `/profile`, `/inventory`, `/tps` with image cards), scheduled notices, and local JavaScript plugins, managed from a web dashboard or Windows desktop app.

Ask for help in [GitHub Issues](https://github.com/ShitBot-Team/ShitBotUltra/issues) rather than third-party OneBot client groups such as SnowLuma or LLBot.

## Downloads

Manager binaries are published together on [ShitBotUltra Releases](https://github.com/ShitBot-Team/ShitBotUltra/releases):

- Windows desktop: `ShitBotUltra-Desktop` (`Standalone` needs no extra runtimes).
- Linux or terminal: `ShitBotUltra-CLI` (`sbu`, includes `sbu update`); pick `ShitBotUltra-Core` only if running the binary directly in your own scripts.
- Minecraft server plugin: download the matching JAR from [ShitBotUltra-Minecraft](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft) and put it in `plugins/`.

Extras: [Using with AstrBot](./astrbot.md) · [Developer docs](./developers.md)

## Classic ShitBot vs. ShitBotUltra

[Classic ShitBot](../shitbot/index.md) is the earlier standalone plugin (MIT). ShitBotUltra is a rewrite (AGPL-3.0-only) that puts the dashboard, multi-platform bots, server groups, image templates, and plugin runtime inside a standalone Core process, with legacy import from classic ShitBot and EasyBot.

## Docs

- First deployment: [Installation](./installation.md)
- Dashboard and default chat commands: [WebUI](./webui.md)
- OneBot, QQ Official, or Discord: [Connecting bots](./bots.md)
- Server plugin: [Minecraft plugins](./minecraft.md)
- Image cards and templates: [Rendering and templates](./rendering.md)
- Timed notices and JS plugins: [Tasks and plugins](./tasks-and-plugins.md)
- Updates, features, and limits: [Updates and limits](./updates-and-limits.md)
