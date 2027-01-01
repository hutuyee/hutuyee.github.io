# Web Dashboard (WebUI)

Open `http://127.0.0.1:17880` after startup. Your admin password stays only in the current browser tab's memory, so refreshing or closing asks for it again. Browser storage only keeps theme preference and hidden overview cards. If you forget a changed password, stop the app, delete `secrets/admin.token` in your config directory, and restart to regenerate default `admin123`.

## Pages

| Group | Pages | Purpose |
| --- | --- | --- |
| Workspace | Overview, Events | CPU, memory, TPS, bindings, connection status, hidden-card toggles, and event history |
| Connections & Routing | Server Groups, Servers, Bot Adapters, Routes | Group servers with separate whitelists/blacklists, add MC nodes, connect OneBot / QQ Official / Discord, map chats to servers |
| Players & Data | Players & Inventories, Bindings & Whitelist, Binding Rules, Data Import | Playtime, inventory snapshots, binding/whitelist management, code rules, legacy ShitBot and EasyBot SQLite import |
| Commands & Extensions | Quick Commands, Tasks, Local Plugins, Image Templates | Chat commands, scheduled notices, JS plugins, and image templates |
| Core Settings | Rendering, Config & Secrets, Updates, About | Browser download, SQLite / MySQL / PostgreSQL switching with connection test, `config.yaml` and secrets, updates |

## Default chat commands

Once connected, players can use these commands in chat (or `/help`):

| Command | Purpose |
| --- | --- |
| `/bind "PlayerName" code` | Bind account using the code shown on join (quote names with spaces) |
| `/unbind "PlayerName"` | Unbind your character |
| `/bindings` | List bound characters |
| `/online` | Show online players |
| `/profile ["PlayerName"]` | Show player profile and playtime |
| `/inventory ["PlayerName"]` | Show latest inventory snapshot |
| `/tps` | Show server TPS and performance |
| `/setemail email` | Set password-recovery email |
| `/resetpassword ["PlayerName"]` / `/changepassword ["PlayerName"] newpass` | Reset or change game login password (requires a game-side auth hook) |

## Notes

To expose the dashboard publicly or accept remote `wss://` MC plugin connections, update `http.listen` (for example `0.0.0.0:17880`) under Core Settings → Config & Secrets after changing `admin123`, and configure `http.tls_cert` / `http.tls_key` (or place an HTTPS reverse proxy in front). Changing `ws://` to `wss://` on the plugin side alone will not work.

For long QQ Official group IDs (`openid`) or Discord channel IDs, connect and restart first, send one message in the target chat or channel, then pick it from the dropdown under Routes.

Most rules apply immediately; port, database, bot connection, and node changes need one restart. Concurrent edits from two tabs show a conflict warning instead of overwriting.
