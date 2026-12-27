# Recipes and Items

Place one `.yml` file per recipe inside `plugins/ShitForge/recipes/`. After editing, run `/forge check` and then `/forge reload`.

If you prefer not to edit YAML by hand, use the [online config editor](./editor.md) to import existing files, make changes, and export them.

## Supported item syntax

| Source | Prefix | Example |
| --- | --- | --- |
| Vanilla | `minecraft:`, `mc:`, or bare name | `minecraft:IRON_SWORD`, `minecraft:STAINED_GLASS_PANE:7`, `minecraft:GRAY_STAINED_GLASS_PANE` |
| MythicMobs (4.x / 5.x) | `mm:` or `mm-` | `mm:ThunderBlade` |
| NeigeItems | `ni:` or `ni-` | `ni:AncientWood` |
| ItemsAdder | `ia:` or `itemsadder:` | `ia:myitems:ruby_sword` |
| Oraxen | `ox:` or `oraxen:` | `ox:mythril_sword` |
| Nexo | `nx:` or `nexo:` | `nx:ember_axe` |
| MMOItems | `mmo:` or `mmoitems:` | `mmo:SWORD:FIRE_BLADE` (**always include `TYPE:ID`**) |
| CraftEngine | `ce:` or `craftengine:` | `ce:my_pack:jade_gem` |
| SX-Item | `sxi:` or `sxitem:` | `sxi:frost_bow` |

- Vanilla names are mapped both ways: `STAINED_GLASS_PANE:7` and `GRAY_STAINED_GLASS_PANE` both work on 1.7.10 – 1.12.2 and 1.13 – 26.3.
- Material matching checks the item plugin's real ID rather than display name, so renaming or appending lore does not break deduction.
- Not sure what an item in your hand matches? Hold it and run `/forge debug`.
- Prefixes can be customized under `providers` in `config.yml`; defaults stay active if removed.

## Complete example

```yaml
id: flame_sword
enabled: true
page: 1
priority: 10
permission: ""

display:
  # Omit item to reuse the output as the list icon
  name: "&6Flame Blade"
  append-lore:
    - "&8Tier II weapon"

cost:
  money: 500
  # Optional: PlayerPoints
  # points: 20
  # Optional: other currencies such as CoinsEngine ("provider:currency_id")
  # currencies:
  #   coinsengine:gems: 5

materials:
  - item: "ni:AncientWood"
    amount: 4
    display-name: "&aAncient Wood"
  - item: "mm:RoughIron"
    amount: 8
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

## Field reference

| Field | Required | Notes |
| --- | --- | --- |
| `id` | No | Unique recipe ID. Defaults to the filename without `.yml`. If two files share an ID, the later filename wins. |
| `enabled` | No | Set to `false` to hide and disable the recipe. |
| `page` | No | Page number starting at `1`. The highest enabled `page` controls total pages and `/forge1`..`/forgeN`. |
| `priority` | No | Sort order within a page (smaller first; ties break by ID). Legacy `sort` still works. |
| `permission` | No | Leave blank for everyone. When a player lacks permission, that slot stays empty instead of shifting later recipes forward. |
| `display.item` | No | Custom icon shown in the first menu only; does not change the crafted item. |
| `display.name` | No | Overrides the icon name in the first menu; omit to keep the original item name. |
| `display.append-lore` | No | Appends lines to the list icon only; never modifies the item players receive. |
| `cost.money` | No | Vault currency cost (works with XConomy, EssentialsX, CMI, etc.). |
| `cost.points` | No | PlayerPoints cost (whole integers). |
| `cost.currencies` | No | Extra currencies such as `coinsengine:gems: 5`. Duplicate entries (for example `cost.money` plus `cost.currencies.vault`) are merged into a single charge. |
| `materials` | No | Duplicate material IDs are summed automatically. `display-name` affects display only, never matching. |
| `output.item` / `output.amount` | **Yes** | Crafted item and amount. Amounts above max stack size are split across stacks. |
| `sound.success` / `sound.fail` | No | Format `SOUND:volume:pitch`. Leave blank to disable. Unknown sound names on older/newer versions are ignored safely. |
| `gui-file` | No | Filename under `recipe-guis/`. Defaults to `<id>.yml`. You may omit `.yml`. |

## Practical tips

- **Split menus by class or tier**: put warrior recipes on `page: 1`, mage recipes on `page: 2`, and set `page-commands.permission-format: "shitforge.page.{page}"` so `/forge1` and `/forge2` have separate permissions.
- **Mix item plugins freely**: one recipe can consume `ni:`, `mm:`, `ia:`, `mmo:`, and vanilla items together.
- **Safe overlapping requirements**: if a recipe asks for both a custom sword and a plain iron sword, the custom item is matched and consumed first so it won't be eaten by the vanilla requirement.
- **Free crafting**: set `cost.money: 0` or omit `cost`.
