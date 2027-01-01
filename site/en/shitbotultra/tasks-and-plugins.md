# Tasks and Local Plugins

## Scheduled tasks

Send periodic group notices, in-game broadcasts, or console commands (up to 128 tasks) under Commands & Extensions → Tasks, or under `tasks` in `config.yaml`. Restart once after saving.

Find `route_id` under Connections & Routing → Routes and `node_id` under Connections & Routing → Servers:

```yaml
tasks:
  - id: daily-notice
    name: Daily reminder
    enabled: false          # Set to true when ready
    schedule:
      kind: daily
      at: '20:00'
      timezone: Asia/Shanghai
    action:
      kind: bot.message
      route_id: main-group
      text: Welcome to the server! Please follow the rules.

  - id: game-notice
    name: Hourly broadcast
    enabled: false
    schedule:
      kind: interval
      every_seconds: 3600
    action:
      kind: chat.send
      node_id: survival
      text: Type /help for server commands.

  - id: auto-save
    name: Periodic world save
    enabled: false
    schedule:
      kind: interval
      every_seconds: 1800
    action:
      kind: command.execute
      node_id: survival
      text: save-all        # No leading /
```

`interval` accepts 60 to 604800 seconds (7 days) aligned to a fixed grid (for example `3600` always fires on the hour without drifting after restarts). `daily` requires an IANA timezone; missed times during downtime are not replayed. Actions are `bot.message`, `chat.send`, and `command.execute` (console command in `text:`, no leading `/`).

Each slot runs at most once. Delays over 30 seconds or overlaps are recorded as `skipped`; uncertain network failures are recorded as `unknown` and can be checked in Tasks run history before manually rerunning. History keeps metadata only for 30 days (up to 10,000 entries).

## Local JS plugins

Upload a ZIP containing a JavaScript plugin to add custom commands or event handlers. Uploading never starts the plugin automatically; review its requested permissions, pick allowed groups/routes/nodes, and enable it manually. Plugins run inside the Core process (not an OS container), so install only plugins you trust. Up to 32 can run simultaneously.

Upload ZIPs (up to 64 MB) under Commands & Extensions → Local Plugins. Disable a plugin before changing settings, permissions, or versions. Uninstalling keeps `plugin-data/<id>/` by default.

When writing one, zip files directly at the root (no extra outer folder) with `plugin.json` and a single bundled `.js` file (no Node.js `require`, filesystem, network, or `setTimeout`). All hooks must return synchronously within 5 seconds. See [extension contract v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/api/extensions/v1/README.md) and [examples/plugins/hello](https://github.com/ShitBot-Team/ShitBotUltra/tree/main/examples/plugins/hello).
