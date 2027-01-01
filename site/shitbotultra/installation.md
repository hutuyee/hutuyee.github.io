# 安装与启动

整套程序分两部分：运行在电脑或 VPS 上的管理端（Desktop、CLI 或 Core），以及放进 Minecraft 服务器 `plugins/` 的游戏插件。

## Windows 桌面版

从 [GitHub Releases](https://github.com/ShitBot-Team/ShitBotUltra/releases) 下载 `ShitBotUltra-Desktop` 的 `Standalone` 版（后台已打进主 EXE；包里的 `bundle-manifest.json` 不要删）。如果电脑已经装了 `.NET 8 Desktop Runtime`，也可以选更小的 `Compact` 版。两个版本都支持 Windows Server 2012 / 2012 R2+ 和 Windows 7 / 8 / 10 / 11，老系统或无显卡 VPS 会自动用 CPU 软件绘制界面。

解压到一个自己新建的普通文件夹（例如 `D:\ShitBotUltra`），不要放进 `C:\Program Files`，否则可能没权限保存配置和数据库。双击 `ShitBotUltra.Desktop.exe` 启动（不要改文件名，避免影响自更新）。等两秒会自动启动并连上后台；点右上角“打开 WebUI”可以切到浏览器，初始密码是 `admin123`。

关闭窗口缩到托盘后后台会继续运行，托盘右键退出才会正常停掉它启动的后台。改了需要重启的配置后，彻底退出再重新双击打开。

## 命令行版（`sbu` / Core）

日常部署一般选 `sbu`（CLI，带 `sbu update` 更新命令）；自己写服务脚本托管核心程序再选 `ShitBotUltra-Core`。下载对应系统的归档解压后运行：

```bash
# Linux / macOS
chmod +x sbu
./sbu
```

Core 同理（`chmod +x ShitBotUltra-Core`，再跑 `./ShitBotUltra-Core serve`）。Windows 在解压目录运行 `.\sbu.exe` 或 `.\ShitBotUltra-Core.exe serve`。启动后浏览器访问 `http://127.0.0.1:17880`，初始密码是 `admin123`。按 `Ctrl+C` 停止，重启就停掉后再运行一次。

常用参数：`--config-dir <目录>`、`--port <端口>`（`sbu` 临时覆盖端口）、`--webui` / `--no-webui`、`--debug`（详细日志，不打印密钥）。只检查 `config.yaml` 不启动服务可以执行：

```bash
./sbu config validate
# 或 Core：./ShitBotUltra-Core config validate
```

## 首次登录后

先改掉默认密码 `admin123`；如果要开放外网访问（在“核心设置 → 配置与凭据”修改 `http.listen`），改之前必须先换掉默认密码。再到“连接与路由”添加机器人和 Minecraft 服务器并配好路由，保存后重启一次。需要状态图片卡片的话，到“渲染配置”下载 `ChromeHeadlessShell`（国内选 `npmmirror`，海外选 `official`）。

## 配置目录

Windows 默认在程序旁边，Linux 一般在 `~/.config/ShitBotUltra`，macOS 在 `~/Library/Application Support/ShitBotUltra`。

| 路径 | 说明 |
| --- | --- |
| `config.yaml` | 主配置文件 |
| `secrets/` | 密码与 Token 文件，不要发给别人 |
| `data/core.sqlite` | 默认数据库（别拿旧版 ShitBot 的 `.db` 直接覆盖，请走后台数据导入） |
| `data/browsers/` | 后台下载的截图浏览器 |
| `backups/` | 改配置、导数据或升级前自动留下的备份 |
| `templates/`、`plugins/` | 上传的图片模板与 JS 插件 |
| `plugin-data/` | 每个插件的数据，卸载后默认保留 |
| `logs/`、`run/instance.json` | 运行日志与运行中的进程信息 |

管理端启动后，继续安装游戏端：[Minecraft 服务端插件](./minecraft.md)。
