# Minecraft Server Plugins

Once your manager is running, download the matching JAR from [ShitBotUltra-Minecraft Releases](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft/releases) and put it in `plugins/`.

| Server | Filename | Java | Notes |
| --- | --- | --- | --- |
| Bukkit / Spigot / Paper / Purpur / Folia | `ShitBotUltra-Bukkit-<ver>.jar` | Java 8+ | 1.7.10 – 26.4 |
| Velocity 3.x | `ShitBotUltra-Velocity-<ver>.jar` | Java 21+ | Login gate, online list, chat, kick, commands, permissions, JVM/CPU stats (no inventory or placeholders) |
| BungeeCord / Waterfall | `ShitBotUltra-Bungee-<ver>.jar` | Java 8+ | Similar feature set to Velocity |
| Nukkit-MOT | `ShitBotUltra-Nukkit-<ver>.jar` | Java 17+ | Login gate, chat, inventory snapshots, TPS/memory, commands, kick, permissions |

## Configuration

Start once to generate `plugins/ShitBotUltra/config.yml` (Velocity uses `plugins/shitbotultra/config.yml`). Create a node under Connections & Routing → Servers in Core (groups live under Server Groups), then match those values in `config.yml`:

```yaml
core:
  endpoint: "ws://127.0.0.1:17880/bridge/v1" # ws:// locally; wss:// remotely after enabling TLS on Core
  node-id: "survival"
  network-id: "main"
  server-id: "survival"
  identity-mode: "offline"   # online (Mojang) / forwarded (Bungee or Velocity) / offline
  token: "paste-node-token-from-core"        # or leave blank and set env var SBU_NODE_TOKEN

roles:
  session-authority: true    # true on single server; on proxy networks, true only on proxy
```

Underscored `session_authority` in Core and `session-authority` here refer to the same switch. After saving, run `/sbu status` to check connection and compatibility, or `/sbu reload` to reconnect (both require `shitbotultra.admin` / OP).

The official Bukkit plugin has not wired AuthMe password resets yet (`actions.password-reset` and `password-change` default to `false`). Developers who want to wire it can see [ShitBotUltra-Minecraft README](https://github.com/ShitBot-Team/ShitBotUltra-Minecraft).
