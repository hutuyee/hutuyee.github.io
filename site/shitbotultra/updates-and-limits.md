# 更新与限制

在 [ShitBotUltra Releases](https://github.com/ShitBot-Team/ShitBotUltra/releases) 可以一次下载 Core、CLI（`sbu`）和 Desktop 的最新版本及 `SHA256SUMS.txt`。

- Windows 桌面版：确认更新提醒后自动替换程序本身（别改 EXE 名，也别删 `bundle-manifest.json`）。
- 命令行版 `sbu`：`sbu update check` 查版本，`sbu update --yes` 升级（默认不自动装，需显式加 `--auto-update` 才无人值守升级）。
- 手动覆盖：停掉旧程序，只替换程序文件，保留 `config.yaml`、`data/`、`secrets/`、`plugins/` 和 `templates/`。

更新前 Core 会自动备份数据库和 `config.yaml` 到 `backups/`。

## 当前功能与限制

| 模块 | 当前支持 | 限制与注意 |
| --- | --- | --- |
| 运行方式 | 独立 Core、CLI（`sbu`）、Windows Desktop | 单实例管理一个配置目录；开机自启由桌面端或系统服务负责 |
| 机器人 | OneBot v11（正向 WS）、QQ 官方（含扫码创建）、Discord | QQ 官方和 Discord 禁止开启 `unbind_on_leave` |
| 数据库 | SQLite（默认免安装）、MySQL / MariaDB、PostgreSQL | 换外部库后要重启；旧库导入和快照备份主要支持 SQLite / JSON |
| 服务器群组 | 多组隔离白名单、黑名单与绑定规则 | 同组须统一身份模式，且只能有一台负责统计全服在线名单 |
| 密码重置与改密 | Core 已实现邮箱绑定和转发流程 | 官方 Bukkit 插件暂未接通 AuthMe（默认关闭） |
| 旧版数据导入 | 旧版 ShitBot（数据库格式 v7）和 EasyBot SQLite 冲突预览、排除坏行、自动备份与撤销 | 不覆盖已有玩家统计或更新的背包 |
| 图片渲染 | 内置 4 套模板（在线、资料、性能、背包），ZIP 上传、草稿编辑、回滚与浏览器下载 | 没配浏览器自动回纯文字；需允许带沙盒启动 Chromium |
| 本地 JS 插件 | ZIP 上传、逐项授权、群指令/事件/定时/出图 | 跑在主程序内部（无容器级隔离），只装信得过的来源 |
| 定时任务 | `interval` 与带时区 `daily` 公告、广播、命令 | 停机错过的时刻不会在开机后补发 |

## 常见排查

连不上网页后台时确认程序还在运行（默认 `http://127.0.0.1:17880`）。保存远程监听地址被拦截，先改掉默认密码 `admin123` 并配好 TLS 或 HTTPS 反向代理。MC 插件提示版本不适配时，换最新 `ShitBotUltra-Minecraft` JAR。Linux 出图是方块字，装中文字体（Noto CJK / 思源黑体）和 `fontconfig`。反馈 Bug 请去对应仓库 GitHub Issues，不要去第三方 OneBot 协议端交流群提问。
