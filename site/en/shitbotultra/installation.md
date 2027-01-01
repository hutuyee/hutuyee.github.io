# Installation

The setup has two parts: the manager running on your PC or VPS (Desktop, CLI, or Core), and the game plugin placed in your Minecraft server's `plugins/` directory.

## Windows Desktop

From [GitHub Releases](https://github.com/ShitBot-Team/ShitBotUltra/releases), download `ShitBotUltra-Desktop` (`Standalone` bundles the backend inside the EXE; keep `bundle-manifest.json`). If `.NET 8 Desktop Runtime` is already installed, the smaller `Compact` build works too. Both support Windows Server 2012 / 2012 R2+ and Windows 7 / 8 / 10 / 11; older systems or GPU-less VPSes fall back to CPU software rendering.

Extract to a normal folder you create (for example `D:\ShitBotUltra`) rather than `C:\Program Files`, where write permissions can block configs and databases. Double-click `ShitBotUltra.Desktop.exe` and keep its filename unchanged so updates work. It starts and connects automatically after a couple of seconds; click Open WebUI in the top right to use a browser (default password `admin123`).

Closing to the tray leaves the backend running; quitting from the tray icon stops the managed backend cleanly. Quit and reopen when a setting asks for a restart.

## Command-line (`sbu` / Core)

For normal setups pick `sbu` (CLI, includes `sbu update`). Pick `ShitBotUltra-Core` only if managing the core binary in your own service script. Extract the archive for your OS and run:

```bash
# Linux / macOS
chmod +x sbu
./sbu
```

Same idea for Core (`chmod +x ShitBotUltra-Core`, then `./ShitBotUltra-Core serve`). On Windows run `.\sbu.exe` or `.\ShitBotUltra-Core.exe serve`. Open `http://127.0.0.1:17880` with default password `admin123`. Press `Ctrl+C` to stop; run it again to restart.

Common flags are `--config-dir <path>`, `--port <port>` (`sbu` override), `--webui` / `--no-webui`, and `--debug` (extra logs, no secrets). To validate `config.yaml` without starting:

```bash
./sbu config validate
# or Core: ./ShitBotUltra-Core config validate
```

## After first login

Change default password `admin123`; this is required before changing `http.listen` away from localhost under Core Settings → Config & Secrets. Add your bot and Minecraft server under Connections & Routing, save, and restart once. If you want image cards, download `ChromeHeadlessShell` under Rendering (`official` outside China, `npmmirror` in China).

## Config directory

Defaults: next to the EXE on Windows, typically `~/.config/ShitBotUltra` on Linux, and `~/Library/Application Support/ShitBotUltra` on macOS.

| Path | Contents |
| --- | --- |
| `config.yaml` | Main configuration |
| `secrets/` | Passwords and token files; do not share |
| `data/core.sqlite` | Default database (do not overwrite with a classic ShitBot `.db`; use Data Import) |
| `data/browsers/` | Downloaded headless browser |
| `backups/` | Automatic backups before config edits, imports, or upgrades |
| `templates/`, `plugins/` | Uploaded image templates and JS plugins |
| `plugin-data/` | Per-plugin data (kept on uninstall by default) |
| `logs/`, `run/instance.json` | Logs and running instance info |

Next: [Minecraft server plugins](./minecraft.md).
