# ShitForge

ShitForge supports Minecraft 1.7.10 – 26.3 (Spigot, Paper, Purpur, and Folia). Downloads are on [Releases](https://github.com/ShitBot-Team/ShitForge/releases), source is on [ShitBot-Team/ShitForge](https://github.com/ShitBot-Team/ShitForge), and you can edit configs visually in the [online config editor](./editor.md).

## Setup

1. Put `ShitForge-*.jar` into `plugins/` and start the server once to generate default files and a sample recipe.
2. Run `/forge providers`. Green means the plugin is active; gray means it is missing or disabled (all item, economy, and placeholder hooks are optional).
3. Put your recipes and GUI files into `plugins/ShitForge/`, run `/forge check` to catch mistakes, run `/forge reload`, and test with `/forge`.

Remove the sample files `recipes/normal_upgrade_8.yml` and `recipe-guis/normal_upgrade_8.yml` before going live.

## Folder layout

```text
plugins/ShitForge/
├─ config.yml            # Global settings, prefixes, language, and page commands
├─ lang/
│  ├─ zh_CN.yml          # Simplified Chinese messages
│  └─ en_US.yml          # English messages (add your own language file here)
├─ gui/
│  ├─ main.yml           # First layer: recipe list
│  └─ forge-default.yml  # Second layer: shared layout for single-recipe menus
├─ recipes/              # One .yml file per recipe
├─ recipe-guis/          # Per-recipe GUI overrides (only write differences)
└─ logs/                 # Daily forge logs (successes, rollbacks, errors)
```

If you are upgrading from an older version, messages moved from `messages.yml` into `lang/`. An existing `messages.yml` is still read as a fallback for missing keys with a console warning; switch to `lang/en_US.yml` or `lang/zh_CN.yml` when convenient.

## Docs

- Recipes, item IDs, and costs: [Recipes and items](./recipes.md)
- Slots, languages, placeholders, and `config.yml`: [GUIs, language, and config](./gui.md)
- Commands, permissions, rollback, and fixes: [Commands and troubleshooting](./commands.md)
- Visual editor with ZIP export: [Online config editor](./editor.md)
