# Recipes and Items

Each recipe is a `.yml` file inside `plugins/ShitForge/recipes/`. After editing, run `/forge check` and then `/forge reload`. If you prefer not to edit YAML by hand, use the [online config editor](./editor.md).

## Item IDs

| Source | Prefix | Example |
| --- | --- | --- |
| Vanilla | `minecraft:`, `mc:`, or plain material name | `minecraft:IRON_SWORD`, `minecraft:GRAY_STAINED_GLASS_PANE`, `minecraft:STAINED_GLASS_PANE:7` |
| MythicMobs (4.x / 5.x) | `mm:` or `mm-` | `mm:StormGuardBlade` |
| NeigeItems | `ni:` or `ni-` | `ni:AncientWood` |
| ItemsAdder | `ia:` or `itemsadder:` | `ia:myitems:ruby_sword` |
| Oraxen | `ox:` or `oraxen:` | `ox:mythril_sword` |
| Nexo | `nx:` or `nexo:` | `nx:ember_axe` |
| MMOItems | `mmo:` or `mmoitems:` | `mmo:SWORD:FIRE_BLADE` (`TYPE:ID` required) |
| CraftEngine | `ce:` or `craftengine:` | `ce:my_pack:jade_gem` |
| SX-Item | `sxi:` or `sxitem:` | `sxi:frost_bow` |

Old and new vanilla material names both work across versions (`STAINED_GLASS_PANE:7` and `GRAY_STAINED_GLASS_PANE` both resolve to gray stained glass). Matching uses the item library's own identity rather than just display name, so renaming items or adding lore won't break checks. Hold an item in your main hand and run `/forge debug` if you aren't sure what ID it matches.

Prefixes can be changed under `providers` in `config.yml`; deleting them keeps the defaults above.

## Example recipe

Save as `plugins/ShitForge/recipes/flame_sword.yml` (UTF-8):

```yaml
id: flame_sword
enabled: true
page: 1
priority: 10
permission: ""

display:
  # Omit item to reuse the crafted output as the list icon
  name: "&6Flame Sword"
  append-lore:
    - "&8Upgraded weapon"

cost:
  money: 500
  # Optional: PlayerPoints
  # points: 20
  # Optional: CoinsEngine or other currencies ("provider:currency_id")
  # currencies:
  #   coinsengine:gems: 5

materials:
  - item: "minecraft:IRON_INGOT"
    amount: 4
    display-name: "&fIron Ingot"
  - item: "ni:AncientWood"
    amount: 2
    display-name: "&aAncient Wood"
  - item: "mmo:MATERIAL:FIRE_ESSENCE"
    amount: 2

output:
  item: "mmo:SWORD:FLAME_BLADE"
  amount: 1

sound:
  success: "ENTITY_PLAYER_LEVELUP:1:1"
  fail: "BLOCK_ANVIL_LAND:0.8:0.8"

gui-file: "flame_sword.yml"
```

## Fields

| Field | Required | Notes |
| --- | --- | --- |
| `id` | No | Unique recipe ID; defaults to filename without `.yml`. If duplicated, the later filename wins. |
| `enabled` | No | Set to `false` to temporarily disable the recipe. |
| `page` | No | Page number starting at `1`. The highest enabled `page` controls total pages and `/forge1`..`/forgeN`. |
| `priority` | No | Order on the page; smaller numbers come first, ties break by ID. Legacy `sort` still works. |
| `permission` | No | Blank allows everyone. Players without permission won't see it (the slot stays empty; later recipes don't shift forward). |
| `display.item` | No | Changes only the list icon, not the item given to the player. |
| `display.name` | No | Overrides the list icon name; omit to keep the original name. |
| `display.append-lore` | No | Adds lines under the list icon's original lore without changing the output. |
| `cost.money` | No | Vault balance cost (XConomy, EssentialsX, CMI, etc.). |
| `cost.points` | No | PlayerPoints cost (whole numbers). |
| `cost.currencies` | No | Extra currencies as `"provider:currency_id": amount` (e.g. `coinsengine:gems: 5`). Use `cost.money` for Vault; `vault: amount` also merges into one charge. |
| `materials` | No | Required items. Duplicate lines for the same item are summed; `display-name` is visual only. |
| `output.item` / `output.amount` | Yes | Output item and quantity. Amounts above max stack size split across stacks automatically. |
| `sound.success` / `sound.fail` | No | `SOUND:volume:pitch` using your server version's Bukkit sound names. Blank disables sound; missing sounds on older versions are skipped. |
| `gui-file` | No | File under `recipe-guis/`, defaulting to `<id>.yml` (`.yml` optional). You can omit the file entirely to use `gui/forge-default.yml`. |

To split pages by class or tier, assign different `page` values and set `page-commands.permission-format: "shitforge.page.{page}"` in `config.yml`. One recipe can mix vanilla and multiple custom item libraries; custom items are matched before vanilla ones so RPG gear isn't consumed as a plain item. Set `cost.money: 0` or remove `cost:` for free crafting.
