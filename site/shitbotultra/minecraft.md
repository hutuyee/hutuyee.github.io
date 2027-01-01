# Minecraft 服务端插件

管理端启动后，到 [ShitBotUltra-Minecraft Releases](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft/releases) 下载对应 JAR 放进服务器 `plugins/`。

| 服务端 | 文件名 | Java | 说明 |
| --- | --- | --- | --- |
| Bukkit / Spigot / Paper / Purpur / Folia | `ShitBotUltra-Bukkit-<版本>.jar` | Java 8+ | 支持 1.7.10 – 26.4 |
| Velocity 3.x | `ShitBotUltra-Velocity-<版本>.jar` | Java 21+ | 进服验证、在线名单、聊天、踢人、命令、权限与内存/CPU 状态（不支持背包读取和变量解析） |
| BungeeCord / Waterfall | `ShitBotUltra-Bungee-<版本>.jar` | Java 8+ | 功能与 Velocity 基本一致 |
| Nukkit-MOT | `ShitBotUltra-Nukkit-<版本>.jar` | Java 17+ | 进服验证、聊天、背包快照、TPS / 内存状态、命令、踢人与权限 |

## 配置

启动一次生成 `plugins/ShitBotUltra/config.yml`（Velocity 在 `plugins/shitbotultra/config.yml`）。先去 Core 网页后台“连接与路由 → 服务器管理”建好节点（所属群组在“服务器群组”里看），然后把下面各项填成和 Core 一样：

```yaml
core:
  endpoint: "ws://127.0.0.1:17880/bridge/v1" # 本机用 ws://；远程需 Core 配好 TLS 后用 wss://
  node-id: "survival"
  network-id: "main"
  server-id: "survival"
  identity-mode: "offline"   # online=正版 / forwarded=代理转发(Bungee或Velocity) / offline=离线
  token: "填写 Core 生成的节点令牌"           # 也可用环境变量 SBU_NODE_TOKEN

roles:
  session-authority: true    # 单服设 true；群组服只在代理端设 true，子服设 false
```

Core 配置里的 `session_authority` 和这里的 `session-authority` 是同一个开关。保存后执行 `/sbu status` 查看连接和版本兼容状态，或 `/sbu reload` 重读配置并重连（两个命令均需 `shitbotultra.admin` / OP）。

官方 Bukkit 插件目前尚未接通 AuthMe 密码重置（`actions.password-reset` / `password-change` 默认关闭），需要自行接通的开发者可查看 [ShitBotUltra-Minecraft README](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft)。
