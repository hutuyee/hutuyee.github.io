# Using with AstrBot

If you already run AstrBot (v4, `>=4.16,<5`), install [astrbot_plugin_shitbotultra](https://github.com/ShitBot-Team/astrbot_plugin_shitbotultra). ShitBotUltra Core handles Minecraft login checks, whitelists, bindings, blacklists, inventories, TPS, and rendering, while AstrBot handles AI chat and messaging platforms.

Do not log the same bot account or QQ Official AppID into both AstrBot and ShitBotUltra at the same time.

## Install and configure

1. Place `astrbot_plugin_shitbotultra` inside AstrBot's `data/plugins/`.
2. Install dependencies (run inside AstrBot's container or virtualenv if using Docker/venv):
   ```bash
   pip install -r data/plugins/astrbot_plugin_shitbotultra/requirements.txt
   ```
3. Restart AstrBot or load the plugin in its dashboard. Set `base_url` to your Core address (e.g. `http://127.0.0.1:17880`, no `/api` or credentials). If you changed default `admin123` or connect remotely, you must supply the admin token (preferably leave `admin_token` blank and set `SBU_ADMIN_TOKEN`).
4. For join/leave alerts, run `/sbu umo` in the target group to get its ID (e.g. `qq_main:GroupMessage:123456789`), add it to `notify_targets`, and enable `enable_event_push`.

## Commands

- Read-only (everyone): `/sbu status`, `/sbu groups`, `/sbu online`, `/sbu players`, `/sbu bindings`, `/sbu inventory <player> [server] [group]`, `/sbu tps [node]`, `/sbu render <online|profile|inventory|performance> [target] [group/server]`, `/sbu umo`, `/sbu help`
- AI tools: read-only queries for status, groups, online players, bindings, inventories, and TPS.
- Admin commands (off by default): enable `enable_write_actions` for `/sbu bind <player> [group] [UUID]`, `/sbu unbind <player> [group]`, `/sbu blacklist list [group] | add <player> [reason] | remove <player>`, `/sbu say <message>`; enable `enable_admin_commands` for `/sbu kick <player> [reason]`, `/sbu cmd <console command>` (no leading `/`). Uncertain timeouts are never retried automatically.

Core currently has one full-admin token (no scoped read-only key yet). Over the public internet, put HTTPS and IP restrictions in front of Core and leave the write/admin toggles off. Other integration designs are in [AstrBot integration design](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/astrbot-integration.md).
