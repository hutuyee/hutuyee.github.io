# ShitForge

ShitForge is a lightweight two-layer forging menu plugin for **Minecraft 1.7.10 – 26.3** (Spigot / Paper / Purpur / Folia). Players see every required material, owned count, and cost directly in the first menu's lore, then click to open that recipe's own crafting screen.

- **Downloads & source**: [ShitBot-Team/ShitForge](https://github.com/ShitBot-Team/ShitForge)
- **Visual tool**: [Open the ShitForge Online Config Editor](./editor.md)

## Requirements

- Server: Spigot, Paper, Purpur, or Folia (1.7.10 – 26.3) with a Java version supported by your server.
- All item, economy, and placeholder plugins are **optional** — ShitForge enables each one automatically when present:
  - **Item libraries**: MythicMobs (4.x / 5.x), NeigeItems, ItemsAdder, Oraxen, Nexo, MMOItems, CraftEngine, SX-Item
  - **Economy**: Vault (works with XConomy, EssentialsX, CMI, etc.), PlayerPoints, CoinsEngine
  - **Placeholders**: PlaceholderAPI

## First run

1. Drop `ShitForge-*.jar` into `plugins/` and start the server to generate the default files.
2. Run `/forge providers` in game or console. Green names are active; gray names are not installed or disabled.
3. Add your recipes and GUIs (the [online config editor](./editor.md) can generate and export a ready-to-use ZIP) into `plugins/ShitForge/`.
4. Run `/forge check` to catch missing GUI files, invalid item IDs, or slot overlaps before players open the menu.
5. Run `/forge reload`, then open `/forge` to test.

## Folder layout

```text
plugins/ShitForge/
├─ config.yml         # Global settings, prefixes, and page commands
├─ messages.yml       # Chat messages
├─ gui/
│  ├─ main.yml        # First-layer recipe list
│  └─ forge-default.yml  # Default template for second-layer recipe menus
├─ recipes/           # One .yml file per recipe
├─ recipe-guis/       # Per-recipe GUI overrides (only write differences)
└─ logs/              # Daily forge logs (successes, rollbacks, errors)
```

Remove the sample files `recipes/normal_upgrade_8.yml` and `recipe-guis/normal_upgrade_8.yml` before going live.

## Next steps

- Writing recipes, item IDs, and costs: [Recipes and items](./recipes.md)
- Customizing menus, lore, placeholders, and page commands: [GUIs and configuration](./gui.md)
- Commands, permissions, rollback behavior, and fixes: [Commands, permissions, and troubleshooting](./commands.md)
- Build configs visually and export a ZIP: [Online config editor](./editor.md)
