# 开发者文档入口

写插件、改网页后台界面或二次集成 Core 时，可以从下面各仓库找到对应文档。

| 仓库 | 用途 | 文档 |
| --- | --- | --- |
| [ShitBotUltra](https://github.com/ShitBot-Team/ShitBotUltra) | Core 主程序、WebUI、协议和规范 | [OneBot v11](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/onebot.md) · [Bridge v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/bridge-v1.md) · [runtime 嵌入](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/runtime.md) · [WebUI 开发](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/webui-development.md) · [本地插件](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/plugins.md) · [插件规范 v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/api/extensions/v1/README.md) · [模板规范 v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/api/templates/v1/README.md) · [AstrBot 对接方案](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/astrbot-integration.md) |
| [ShitBotUltra-MC-API](https://github.com/ShitBot-Team/ShitBotUltra-MC-API) | 自研 Java 插件连接 Core | [接入与打包](https://github.com/ShitBot-Team/ShitBotUltra-MC-API/blob/main/docs/integration.md) · [连接行为与上限](https://github.com/ShitBot-Team/ShitBotUltra-MC-API/blob/main/docs/client-semantics.md) · [Core 对齐审计](https://github.com/ShitBot-Team/ShitBotUltra-MC-API/blob/main/docs/core-compatibility.md) |
| [ShitBotUltra-Minecraft](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft) | 官方多平台适配插件源码 | [README](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft) · [本地 MC-API 依赖](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft/blob/main/libs/README.md) |
| [ShitBotUltra-CLI](https://github.com/ShitBot-Team/ShitBotUltra-CLI) | Go 命令行启动器（`sbu`） | [README](https://github.com/ShitBot-Team/ShitBotUltra-CLI) |
| [ShitBotUltra-Desktop](https://github.com/ShitBot-Team/ShitBotUltra-Desktop) | Windows 桌面客户端（.NET 8 + Avalonia） | [架构说明](https://github.com/ShitBot-Team/ShitBotUltra-Desktop/blob/main/docs/desktop-architecture.md) · [打包说明](https://github.com/ShitBot-Team/ShitBotUltra-Desktop/blob/main/docs/windows-package.md) · [界面语言](https://github.com/ShitBot-Team/ShitBotUltra-Desktop/blob/main/docs/localization.md) |
| [astrbot_plugin_shitbotultra](https://github.com/ShitBot-Team/astrbot_plugin_shitbotultra) | AstrBot Python 插件 | [README](https://github.com/ShitBot-Team/astrbot_plugin_shitbotultra) |

ShitBotUltra 系列仓库（Core、CLI、Desktop、Minecraft 插件、MC-API）统一采用 `AGPL-3.0-only`：自己开服或商用自用没问题，修改后对外分发或作为网络服务提供给他人时需保留版权声明、标明改动并提供修改后的完整源码。部分内置模板改编自 BaiZhouziYou 的 [EasyBot Image Templates](https://github.com/BaizhouziYou/easybot-image-templates)。详见[许可证与第三方署名](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/licensing.md)。
