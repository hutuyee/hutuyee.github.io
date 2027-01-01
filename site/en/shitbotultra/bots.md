# Connecting Bots

Add a bot under Connections & Routing → Bot Adapters → New Connection. Do not log the same bot account or QQ Official AppID into both ShitBotUltra and AstrBot (or another framework) at the same time.

## OneBot v11

For clients such as NapCat, Lagrange, SnowLuma, or LLBot.

1. Enable the Forward WebSocket Server (not reverse client) in your OneBot client and note the URL (e.g. `ws://127.0.0.1:3001`) and token. ShitBotUltra connects outward and sends the token in a header; do not append `?access_token=...` to the URL.
2. Create an OneBot v11 connection with that URL, bot QQ number, and matching token (`wss://` for remote connections).
3. Save, restart once, then map your numeric QQ group ID under Routes.

## QQ Official Bot

No webhook server or public domain required.

QR setup: create a QQ Official connection (or use the first-run wizard), generate the QR code, and scan it with mobile QQ to fill AppID and AppSecret automatically. Because of Tencent's policy, finish one step in mobile QQ using the group owner account: Bot Profile → Add to Group → Group Settings → Bot Settings → set to "Receive all group messages" and turn on "Allow bot to send active messages in group". Save, restart, send a message in the group, and select it in Routes.

Manual setup: create an app on [QQ Open Platform](https://q.qq.com/), copy AppID and AppSecret (add test members or a sandbox group while testing), set Account ID to AppID and Token to AppSecret, and leave the API URL blank unless using sandbox. Save, restart, `@bot` once in the group or channel, then pick it from the dropdown in Routes (official APIs do not use numeric QQ group IDs).

Default `intents` is `33554432` (group and C2C only). Add values below for channels you have approved:

| Messages | Value | Shown in Routes (`platform` / `kind`) |
| --- | --- | --- |
| QQ group & C2C chat | `33554432` | `qq.official` / `group` or `private` |
| Public channel `@bot` | `1073741824` | `qq.channel` / `channel` |
| Private channel all messages | `512` | `qq.channel` / `channel` |
| Channel DMs | `4096` | `qq.channel` / `private` |

Keep `unbind_on_leave: false` since QQ Official does not reliably send leave events. Replies to commands are passive; game chat forwarding, join/leave notices, and scheduled tasks are active messages that require platform approval and enabling active messages in mobile QQ group settings. Passive reply windows are 60 minutes for groups/C2C (usually 4 replies per C2C / 5 per group) and 5 minutes for channels. Image uploads allow up to 5 MB (group/C2C) or 16 MB (channel).

## Discord Bot

1. Create an app in the [Discord Developer Portal](https://discord.com/developers/applications) and copy the Bot Token and numeric Application / Bot ID.
2. Under Bot, enable `Message Content Intent` and click Save Changes.
3. Under OAuth2 → URL Generator, check `bot` plus `View Channels`, `Send Messages`, `Send Messages in Threads`, `Attach Files`, and `Read Message History`, then open the generated link to invite the bot.
4. Create a Discord connection with the Bot ID and Token, save, and restart.
5. Send a message in the target channel and select it from the dropdown under Routes.

Keep `unbind_on_leave: false` because Discord leave events are guild-wide rather than per channel. Text messages allow up to 2,000 characters; images accept PNG, JPEG, GIF, or WEBP up to 10 MB. Bindings are isolated per Bot ID and never merge with QQ.
