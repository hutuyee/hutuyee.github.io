# GUIs and Configuration

ShitForge uses two configurable layers:

- **First layer (`gui/main.yml`)**: recipe list showing required materials, owned counts, and costs right in each icon's lore.
- **Second layer (`gui/forge-default.yml` + `recipe-guis/<id>.yml`)**: per-recipe crafting screen. Put shared defaults in `forge-default.yml` and only override what differs in each recipe's GUI file.

Use the [online config editor](./editor.md) to click slots, preview colors, and export YAML files.

## Slot syntax

Chest slots count left-to-right, top-to-bottom starting from `0`:

- 3 rows: `0–26`
- 4 rows: `0–35`
- 5 rows: `0–44`
- 6 rows: `0–53`

`slots`, `recipe-slots`, and `materials.slots` accept comma-separated numbers and ranges:

```yaml
recipe-slots: "10-16,19-25,28-34,37-43"
materials.slots: "11-15"
```

Supported button `action` values: `forge`, `back`, `previous`, `next`, `close`, and `none`.

## Overriding a single recipe GUI

To give one recipe a 4-row layout while leaving others on the 5-row default, create `recipe-guis/flame_sword.yml` with only the differences:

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

# Default template places back-button at slot 36, which is outside a 4-row menu (0-35).
back-button:
  slot: 27

custom-items:
  border:
    slots: "0-3,5-10,16-21,23-26,28-35"
    item: "minecraft:BLUE_STAINED_GLASS_PANE"
    name: " "
    action: none
```

## Button items, versions, and colors

- **`lore` vs `append-lore`**: `lore` replaces the item's original lore; `append-lore` keeps it and adds lines below.
- **Omitting `name`**: keeps the item library's original display name.
- **`data:` / `durability:` vs `custom-model-data:`**:
  - `data:` (or `durability:`) sets legacy variants on 1.7.10 – 1.12.2. On 1.13+, `item: "minecraft:STAINED_GLASS_PANE"` with `data: 7` also resolves to gray stained glass automatically.
  - `custom-model-data:` applies on 1.14+ and is ignored safely on older versions.
- **Colors**: `&` codes work on all versions; `&#RRGGBB` hex colors work on 1.16+ (including 26.x).
- **Title length**: titles on 1.7.10 – 1.13.2 are limited to 32 characters and are clipped safely; 1.14+ has no 32-character cap.

## Placeholders

### Menu and recipe placeholders

| Placeholder | Meaning |
| --- | --- |
| `{player}` | Player name |
| `{recipe}` | Recipe ID |
| `{recipe_name}` / `{output_name}` | Output display name |
| `{page}` / `{pages}` | Current page / total pages |
| `{priority}` | Priority within the page |
| `{money}` / `{balance}` / `{money-status}` | Vault cost / balance / status |
| `{points}` / `{points-balance}` / `{points-status}` | PlayerPoints cost / balance / status |
| `{materials}` | Put on its own line in `gui/main.yml` `recipe-icon.append-lore` to expand every material |
| `{currencies}` | Put on its own line in `gui/main.yml` `recipe-icon.append-lore` to expand every currency |

### Material and currency line placeholders

- `material-line` (first layer): `{status}`, `{material_name}`, `{required}`, `{owned}`, `{missing}`
- `currency-line` (first layer): `{status}`, `{currency}`, `{cost}`, `{balance}`
- `materials.append-lore` (second layer): `{material_name}`, `{required}`, `{owned}`, `{missing}`, `{material-status}`

### PlaceholderAPI

When PlaceholderAPI is installed, `%...%` placeholders work in titles, item names, lore, and messages. ShitForge also exposes:

| Placeholder | Meaning |
| --- | --- |
| `%shitforge_recipe_count%` | Number of enabled recipes |
| `%shitforge_max_page%` | Highest enabled page number |
| `%shitforge_recipe_exists_<id>%` | Whether the recipe exists and is enabled (`true` / `false`) |

## Dynamic fixed-page commands

ShitForge automatically registers `/forge1`..`/forgeN` (aliases `/dz1`..`/dzN`) based on the highest enabled `page`. Opening a fixed page hides previous/next buttons and returns players to that same page when clicking **Back** inside a recipe menu.

## `config.yml` options

| Key | Default | Description |
| --- | --- | --- |
| `settings.require-empty-slot` | `true` | When `true`, requires enough completely empty main-inventory slots. When `false`, allows crafting if freed material slots or existing stack room fit the output. |
| `settings.transaction-lock` | `true` | Blocks double-click / rapid duplicate crafts per player. |
| `settings.show-owned-materials` | `true` | Count player materials when opening menus. |
| `settings.show-balance` | `true` | Show economy balances in menus. |
| `hooks.placeholderapi` | `true` | Toggle PlaceholderAPI expansion inside menus and messages. |
| `reload.async` | `true` | Read and parse YAML in the background during `/forge reload`. |
| `audit-log.enabled` | `true` | Write successes, rollbacks, and errors to `plugins/ShitForge/logs/forge-yyyy-MM-dd.log`. |
| `page-debug.enabled` | `false` | Print parsed `page` and `priority` summaries on reload for debugging. |
| `page-commands.enabled` | `true` | Auto-register `/forge1`..`/forgeN`. |
| `page-commands.command-format` | `"forge{page}"` | Must include `{page}` when there is more than 1 page. |
| `page-commands.alias-formats` | `["dz{page}"]` | Alias formats; set to `[]` to disable. |
| `page-commands.permission-format` | `""` | Leave blank to require only `shitforge.use`, or set e.g. `"shitforge.page.{page}"`. |

Edit all chat messages in `plugins/ShitForge/messages.yml`.
