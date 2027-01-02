# GUIs, Language, and Config

Layouts, text, colors, and chat messages live in YAML files saved as UTF-8. Run `/forge reload` after editing. The menu has two layers: `gui/main.yml` for the recipe list, `gui/forge-default.yml` for the default single-recipe layout, and `recipe-guis/<id>.yml` for per-recipe overrides.

You can also lay slots out visually in the [online config editor](./editor.md).

## Slot numbers

Chest slots count left-to-right, top-to-bottom from `0`:

```text
Row 1:  0   1   2   3   4   5   6   7   8
Row 2:  9  10  11  12  13  14  15  16  17
Row 3: 18  19  20  21  22  23  24  25  26   (3-row end)
Row 4: 27  28  29  30  31  32  33  34  35   (4-row end)
Row 5: 36  37  38  39  40  41  42  43  44   (5-row end)
Row 6: 45  46  47  48  49  50  51  52  53   (6-row end)
```

`recipe-slots`, `custom-items.<name>.slots`, and `slots` under `materials` accept commas and ranges:

```yaml
# gui/main.yml
recipe-slots: "10-16,19-25,28-34,37-43"

# recipe-guis/<id>.yml
materials:
  slots: "11-15"
```

Supported button `action` values: `forge`, `back`, `previous`, `next`, `close`, and `none`.

## Per-recipe override

To give `flame_sword` a 4-row layout while leaving others on the 5-row default, write only the differences in `recipe-guis/flame_sword.yml`:

```yaml
rows: 4
title: "&8Forge - {recipe_name}"

output:
  slot: 4
  append-lore:
    - ""
    - "&6★ &7Shown only in the GUI"

materials:
  slots: "11-15"

forge-button:
  slot: 22
  item: "minecraft:ANVIL"
  name: "&aForge now"

# Default back-button is slot 36, which is out of range for 4 rows (0-35)
back-button:
  slot: 27

custom-items:
  border:
    slots: "0-3,5-10,16-21,23-26,28-35"
    item: "minecraft:BLUE_STAINED_GLASS_PANE"
    name: " "
    action: none
```

## Buttons and version differences

`lore:` replaces the item's original lore; `append-lore:` keeps it and adds lines underneath. Omitting `name:` keeps the original name.

On buttons or `custom-items` entries: `data:` (or `durability:`) sets 1.7.10 – 1.12.2 variants, and on 1.13+ `item: "minecraft:STAINED_GLASS_PANE"` with `data: 7` also resolves to gray stained glass; `custom-model-data:` applies on 1.14+ and is ignored on older versions.

Classic `&` color codes work everywhere, and `&#RRGGBB` hex colors work on 1.16+ (including 26.x). Titles on 1.7.10 – 1.13.2 are capped at 32 characters and clipped safely; 1.14+ has no cap.

## Placeholders

| Placeholder | Meaning |
| --- | --- |
| `{player}` | Player name |
| `{recipe}` | Recipe ID |
| `{recipe_name}` / `{output_name}` | Output display name |
| `{page}` / `{pages}` | Current page / total pages |
| `{priority}` | Priority within the page |
| `{money}` / `{balance}` / `{money-status}` | Vault cost / balance / status |
| `{points}` / `{points-balance}` / `{points-status}` | PlayerPoints cost / balance / status |
| `{materials}` | Put on its own line in `gui/main.yml` `recipe-icon.append-lore` to expand all materials |
| `{currencies}` | Put on its own line in `gui/main.yml` `recipe-icon.append-lore` to expand all currencies |

Line formats live under `recipe-icon:` in `gui/main.yml` (status labels for `{status}`, `{money-status}`, and `{points-status}` are set right next to them via `material-enough`, `material-missing`, `money-enough`, `money-missing`, etc.):

```yaml
recipe-icon:
  material-line: "&7- {status} &f{material_name} &8x&f{required} &7(have {owned})"
  currency-line: "&7- {status} &f{currency} &6{cost} &7(bal {balance})"
```

- `material-line`: `{status}`, `{material_name}`, `{required}`, `{owned}`, `{missing}`
- `currency-line`: `{status}`, `{currency}`, `{cost}`, `{balance}`
- Second-layer `materials.append-lore`: `{material_name}`, `{required}`, `{owned}`, `{missing}`, `{material-status}` (labels set via sibling `enough` / `missing`)

## PlaceholderAPI Placeholders

When PlaceholderAPI is installed and enabled, ShitForge automatically registers the `shitforge` expansion (`persist = true`, so `/papi reload` won't unregister it). **All placeholders are global and do not require a player** (they work in consoles, holograms, and scoreboards).

| Placeholder | Return type | Description | Case sensitivity | Example |
| --- | --- | --- | --- | --- |
| `%shitforge_recipe_count%` | Integer string | Number of currently **enabled** recipes (`enabled: false` excluded) | Case-insensitive | `1` |
| `%shitforge_max_page%` | Integer string | Highest `page` among enabled recipes (minimum `1` when none enabled) | Case-insensitive | `1` |
| `%shitforge_recipe_exists_<id>%` | `true` / `false` | Whether the recipe ID exists and is enabled (`false` if missing or disabled) | Prefix and `<id>` are case-sensitive | `%shitforge_recipe_exists_normal_upgrade_8%` → `true` |

Notes:
- Values reflect `/forge reload` immediately without restarting.
- Unknown `%shitforge_...%` parameters return `null` (leaving the placeholder text intact).
- Before configuration finishes loading, an empty string is returned.
- `hooks.placeholderapi` in `config.yml` only controls whether ShitForge parses `%...%` placeholders inside its own titles, names, lore, and messages; the `%shitforge_*%` expansion registers whenever PlaceholderAPI is installed.
- Third-party PlaceholderAPI placeholders (such as `%player_name%` and `%vault_eco_balance%`) can be used directly in titles, names, lore, and `lang/*.yml` messages.

## Languages and messages

All chat messages, command help, check reports, GUI fallback labels, and console logs live in `plugins/ShitForge/lang/` with no hardcoded text (`zh_CN.yml` and `en_US.yml` built in). Set `settings.lang: "en_US"` in `config.yml` and run `/forge reload` to switch to English. Any message can be written as a YAML list for multi-line output (such as the startup banner and `/forge` help). To add another language, copy a file, rename and translate it; missing keys fall back to the default language. Legacy `messages.yml` is still read for missing keys with a reminder to migrate.

## Fixed-page commands

ShitForge registers `/forge1`..`/forgeN` (aliases `/dz1`..`/dzN`) based on the highest enabled `page`. Fixed pages hide previous/next arrows and return players to the same page after clicking Back.

## Common `config.yml` keys

| Key | Default | Description |
| --- | --- | --- |
| `settings.lang` | `"zh_CN"` | Language file under `lang/<name>.yml` |
| `settings.require-empty-slot` | `true` | `true` requires empty main-inventory slots; `false` also counts space freed by consumed materials or partial stacks |
| `settings.transaction-lock` | `true` | Blocks double-click duplicate crafts for the same player |
| `settings.show-owned-materials` | `true` | Count owned materials when opening menus |
| `settings.show-balance` | `true` | Display economy balances inside menus |
| `hooks.placeholderapi` | `true` | Parse PlaceholderAPI placeholders in ShitForge menus and messages |
| `bstats.enabled` | `true` | Enable bStats anonymous metrics (ID: `36417`); restart required after changing |
| `update-check.enabled` | `true` | Check GitHub Releases once asynchronously on startup (notify-only, no auto-download; admins see cached result on join) |
| `reload.async` | `true` | Read YAML in the background during `/forge reload` |
| `audit-log.enabled` | `true` | Write forge logs to `plugins/ShitForge/logs/forge-yyyy-MM-dd.log` |
| `page-debug.enabled` | `false` | Log parsed `page` and `priority` values on reload |
| `page-commands.enabled` | `true` | Auto-register `/forge1`..`/forgeN` |
| `page-commands.command-format` | `"forge{page}"` | Must include `{page}` with more than 1 page; don't set it to `"forge"` even with 1 page |
| `page-commands.alias-formats` | `["dz{page}"]` | Alias formats; set to `[]` to disable |
| `page-commands.permission-format` | `""` | Blank requires only `shitforge.use`; e.g. `"shitforge.page.{page}"` |
