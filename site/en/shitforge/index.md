# ShitForge

Lightweight cross-version RPG forging plugin for **Minecraft 1.7.10 – 26.3** (Spigot / Paper / Purpur / Folia).

- **Repository**: [ShitBot-Team/ShitForge](https://github.com/ShitBot-Team/ShitForge)
- **Online tool**: [Open ShitForge Config Editor](./editor.md)

## Overview

| Category | Supported integrations |
| --- | --- |
| Item providers | `minecraft:` / `mc:`, `mm:` (MythicMobs 4/5), `ni:` (NeigeItems), `ia:` (ItemsAdder), `ox:` (Oraxen), `nx:` (Nexo), `mmo:` (MMOItems), `ce:` (CraftEngine), `sxi:` (SX-Item) |
| Economy & placeholders | Vault (`cost.money`), PlayerPoints (`cost.points`), CoinsEngine (`cost.currencies`), PlaceholderAPI |
| Performance & safety | Async config reload with immutable snapshot swap, single-pass material counting, disjoint material consumption, inventory & currency rollback, async audit logging |
| Commands | `/forge`, `/forge open [id]`, `/forge reload`, `/forge check`, `/forge debug`, `/forge providers`, `/forge1..N` |

## Using the online editor

Everything runs locally in your browser without uploading files:

1. Edit IDs, pagination, priority, currencies, output, and materials under **Recipe** (or import an existing `.yml`).
2. Click the visual chest grid under **Recipe GUI** to assign slots with live overlap/bounds checks and color preview.
3. Generate the first-layer menu under **Main GUI**.
4. Save multiple recipes to the **Workspace** and export `shitforge-config.zip`. Extract into `plugins/ShitForge/`, then run `/forge check` and `/forge reload`.
