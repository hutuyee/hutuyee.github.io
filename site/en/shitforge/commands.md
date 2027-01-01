# Commands, Permissions, and Troubleshooting

## Commands and permissions

Main command is `/forge`, with aliases `/dz`, `/duanzao`, and `/shitforge`.

| Command | Permission | Purpose |
| --- | --- | --- |
| `/forge` | `shitforge.use` | Open page 1 of the recipe list |
| `/forge open [id]` | `shitforge.use` | Open the list or jump straight to a recipe (also checks recipe permission) |
| `/forge1` .. `/forgeN` | `shitforge.use` + optional page perm | Open fixed page N (aliases `/dz1` .. `/dzN`) |
| `/forge reload` | `shitforge.admin` | Reload configs and rebuild fixed-page commands |
| `/forge check` | `shitforge.admin` | Check `gui-file` references, slot bounds/overlaps, item IDs, and economy hooks |
| `/forge debug` | `shitforge.admin` | Show which recipe item ID matches the item in your main hand |
| `/forge providers` | `shitforge.admin` | Show server version, Folia status, and hook status |

`shitforge.use` defaults to everyone and `shitforge.admin` to OP. Per-recipe `permission` is set in each recipe file, and per-page `permission-format` in `config.yml`. Regular players don't see admin subcommands or unauthorized recipes in tab completion.

## Safety and logs

Each click on Forge locks the player briefly against double-clicks, verifies online status, permission, and output generation, checks inventory space, simulates material deduction (custom items before vanilla) and balances, and only then charges items/money and gives the output. If anything fails halfway, the inventory snapshot is restored, withdrawn currencies are refunded, and details are logged to `plugins/ShitForge/logs/forge-yyyy-MM-dd.log`. If the console ever logs a currency refund failure, use the player name, recipe ID, and timestamp there to reimburse manually.

## Troubleshooting

If the menu shows a red "unavailable" barrier (redstone block on 1.7.10), run `/forge providers` to see whether the plugin is green, then `/forge check` for the exact failing ID. Gray means the plugin isn't installed or enabled; MMOItems requires `mmo:TYPE:ID`; if `/forge check` says an item generated empty without a player, it depends on player placeholders and needs an in-game check.

If a material shows insufficient even though it's in your inventory, hold it and run `/forge debug`. No match usually means it came from another plugin or a renamed vanilla copy, or has a different data value.

If the back button vanishes or goes out of bounds after lowering `rows`, remember `gui/forge-default.yml` defaults `back-button.slot` to `36`. For `rows: 4` (`0–35`), move `back-button.slot` inside `0–35` (for example `27`) in that recipe's `recipe-guis/<id>.yml`.

If colored glass turns white on 1.13+ or fails on 1.12.2, check the material spelling. `minecraft:GRAY_STAINED_GLASS_PANE`, `minecraft:STAINED_GLASS_PANE:7`, and `item: "minecraft:STAINED_GLASS_PANE"` with `data: 7` are converted automatically.

If `/forge1`..`/forgeN` are missing or clash with another plugin, confirm `page-commands.enabled: true` and that `command-format` includes `{page}` when there are multiple pages; change the format or use `/shitforge:forge1` to avoid collisions.

If a recipe isn't on the expected page or order, check `enabled`, permissions, `page`, `priority` (smaller first), and `recipe-slots` capacity in `gui/main.yml`. Set `page-debug.enabled: true` and run `/forge reload` to print parsed values in console.

If edited messages don't update, check you edited `plugins/ShitForge/lang/en_US.yml` (or `zh_CN.yml`), matched `settings.lang` in `config.yml`, and ran `/forge reload`. Save all `.yml` files as UTF-8; common YAML errors are missing spaces after `:`, tabs mixed into indentation, or unquoted special characters.

On Folia, use the same JAR and confirm `Folia=true` in `/forge providers`. Third-party item and economy plugins must also support Folia.
