# ShitBotUltra

ShitBotUltra 把 QQ 群、QQ 官方机器人或 Discord 和 Minecraft 服务器连在一起，支持聊天互通、进服验证与账号绑定、查服指令（在线、资料、背包、TPS 图片卡片）、定时公告和 JavaScript 本地插件，并提供网页后台和 Windows 桌面端。

使用问题请发到 [GitHub Issues](https://github.com/ShitBot-Team/ShitBotUltra/issues)，不要去 SnowLuma、LLBot 等第三方 OneBot 协议端交流群提问。

## 下载选择

在 [ShitBotUltra Releases](https://github.com/ShitBot-Team/ShitBotUltra/releases) 可以一次下载管理端：

- Windows 桌面使用选 `ShitBotUltra-Desktop`（`Standalone` 版免装运行环境）。
- Linux 服务器或习惯终端使用选 `ShitBotUltra-CLI`（`sbu`，带 `sbu update` 更新命令）；自己写服务脚本托管核心程序时选 `ShitBotUltra-Core`。
- Minecraft 服务端还要在 [ShitBotUltra-Minecraft](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft) 下载对应插件放进 `plugins/`。

其他配套：[AstrBot 插件](./astrbot.md) · [开发者文档入口](./developers.md)

## 与旧版 ShitBot 的区别

[旧版 ShitBot](../shitbot/index.md) 是早期的单机插件（MIT 协议）。ShitBotUltra 是重写版本（AGPL-3.0-only），把管理后台、多平台机器人、跨服群组、图片模板和插件系统收进独立的 Core 程序里，支持从旧版 ShitBot 和 EasyBot 导入数据。

## 文档导航

- 第一次部署：[安装与启动](./installation.md)
- 网页后台和默认群指令：[网页后台](./webui.md)
- 接入 OneBot、QQ 官方或 Discord：[接入机器人](./bots.md)
- 游戏端插件：[Minecraft 服务端插件](./minecraft.md)
- 状态图片与模板：[图片渲染与模板](./rendering.md)
- 定时公告和 JS 插件：[定时任务与本地插件](./tasks-and-plugins.md)
- 更新、功能范围与限制：[更新与限制](./updates-and-limits.md)
