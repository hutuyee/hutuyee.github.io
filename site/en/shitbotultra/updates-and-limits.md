# Updates and Limits

Download Core, CLI (`sbu`), Desktop, and `SHA256SUMS.txt` from [ShitBotUltra Releases](https://github.com/ShitBot-Team/ShitBotUltra/releases).

- Windows Desktop: confirm the update prompt to replace only app files (keep `bundle-manifest.json` and the EXE filename).
- CLI (`sbu`): `sbu update check` to check, `sbu update --yes` to upgrade (never auto-installs unless `--auto-update` is passed).
- Manual overwrite: stop the app, replace only the binary files, and keep `config.yaml`, `data/`, `secrets/`, `plugins/`, and `templates/`.

Core backs up your database and `config.yaml` into `backups/` before handing off an update.

## Current features and limits

| Area | Supported | Limits and notes |
| --- | --- | --- |
| Hosting | Standalone Core, `sbu` CLI, Windows Desktop | One instance per config folder; autostart via Desktop or OS service |
| Bots | OneBot v11 (forward WS), QQ Official (with QR setup), Discord | QQ Official and Discord forbid `unbind_on_leave` |
| Databases | SQLite (default), MySQL / MariaDB, PostgreSQL | Restart after switching external DB; legacy import covers SQLite / JSON |
| Server groups | Separate whitelists, blacklists, and binding rules per group | One `identity_mode` and one `session_authority` per group |
| Password reset / change | Core email binding and forwarding flow | Official Bukkit plugin has not wired AuthMe yet (off by default) |
| Legacy import | Conflict preview, skip bad rows, backup, and undo from classic ShitBot (DB format v7) or EasyBot SQLite | Does not overwrite newer stats or inventories |
| Image cards | 4 built-in templates (online, profile, performance, inventory), ZIP upload, drafts, rollback, browser download | Plain text fallback without a browser; requires sandboxed Chromium |
| JS plugins | ZIP upload, per-scope grants, commands/events/timers/rendering | Runs in-process (not an OS sandbox); install only trusted plugins |
| Tasks | `interval` and timezone-aware `daily` notices/commands | Missed times during downtime are not replayed |

## Quick checks

If the dashboard won't open, confirm the process is running (default `http://127.0.0.1:17880`). If saving a remote listen address is blocked, change `admin123` first and set up TLS or an HTTPS reverse proxy. If the MC plugin reports version mismatch, update `ShitBotUltra-Minecraft`. Boxes instead of CJK text in Linux renders mean missing Noto CJK fonts and `fontconfig`. Report bugs in the matching repo's GitHub Issues, not in third-party OneBot client groups.
