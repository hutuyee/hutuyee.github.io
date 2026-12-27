# Commands, Permissions, and Troubleshooting

## Commands

Main command: `/forge` (aliases: `/dz`, `/duanzao`, `/shitforge`).

| Command | Permission | Description |
| --- | --- | --- |
| `/forge` | `shitforge.use` | Open page 1 of the main forging menu |
| `/forge open [id]` | `shitforge.use` | Open the main menu or jump directly to a recipe (also checks the recipe's own permission) |
| `/forge1` .. `/forgeN` | `shitforge.use` + optional page permission | Open fixed page N (aliases `/dz1` .. `/dzN`) |
| `/forge reload` | `shitforge.admin` | Reload configs, refresh plugin hooks, and rebuild dynamic page commands |
| `/forge check` | `shitforge.admin` | Check enabled recipes for missing `gui-file`s, slot bounds/overlaps, invalid item IDs, and economy availability |
| `/forge debug` | `shitforge.admin` | Identify which recipe item ID matches the item in your main hand |
| `/forge providers` | `shitforge.admin` | Show server version, Folia status, and active item/economy integrations |

Tab completion hides admin subcommands and any disabled or unauthorized recipes from regular players.

## Permissions

| Permission | Default | Description |
| --- | --- | --- |
| `shitforge.use` | Everyone | Open forging menus and fixed-page commands |
| `shitforge.admin` | OP | Reload, check, debug, and inspect integrations |
| Recipe `permission` | None | Optional per-recipe permission |
| Page `permission-format` | None | Optional per-page permission (e.g. `"shitforge.page.{page}"`) |

## Safety and rollback

When a player clicks **Forge**, ShitForge checks everything before taking items or money:

1. Locks the player so double-clicks cannot trigger two crafts.
2. Verifies the player is online, allowed, and the output item can be generated.
3. Checks inventory capacity (`require-empty-slot: true` checks empty slots up front; `false` simulates space after consuming materials).
4. Simulates material deduction (custom items matched before vanilla) and checks all currency balances.
5. Deducts materials and currencies, then gives the output. If anything fails, the inventory snapshot is restored and all withdrawn currencies are refunded, with an entry written to `plugins/ShitForge/logs/forge-yyyy-MM-dd.log`.

If the console ever logs a currency refund failure, check that log line for the player name, recipe ID, and amount to reimburse manually.

## Troubleshooting

### Menu shows a red "unavailable" barrier (redstone block on 1.7.10)

Run `/forge providers` to verify the plugin is green, then run `/forge check` to see the exact failing ID:

- Gray provider: make sure that plugin is installed and enabled.
- MMOItems failing: verify the ID uses `mmo:TYPE:ID` (e.g. `mmo:SWORD:FIRE_BLADE`).
- `/forge check` warns that an item returned empty without a player: dynamic items (such as NeigeItems or SX-Item using player placeholders) may need a quick in-game check.

### Material shows insufficient even though it's in the inventory

Hold the item in your main hand and run `/forge debug`. If it does not match, the item likely came from a different plugin or a renamed vanilla copy rather than the configured ID/data.

### Back button missing or out of bounds after lowering `rows`

`gui/forge-default.yml` places `back-button.slot` at `36`. If a recipe GUI overrides `rows: 4` (slots `0–35`), set `back-button.slot` to a valid slot such as `27`. `/forge check` flags this automatically.

### Colored glass turns white on 1.13+ or fails on 1.12.2

Check the material spelling. `minecraft:GRAY_STAINED_GLASS_PANE`, `minecraft:STAINED_GLASS_PANE:7`, and `item: "minecraft:STAINED_GLASS_PANE"` with `data: 7` are all translated automatically across versions.

### `/forge1`..`/forgeN` missing or colliding with another plugin

1. Confirm `page-commands.enabled: true` in `config.yml`.
2. With more than one page, `command-format` must contain `{page}`.
3. Change `command-format` / `alias-formats` to avoid conflicts, or use `/shitforge:forge1`.

### Recipe missing from expected page or out of order

Verify `enabled: true`, player permission, `page`, `priority` (smaller first), and that `gui/main.yml` has enough `recipe-slots`. Set `page-debug.enabled: true` and run `/forge reload` to print the parsed layout in the console.

### Garbled Chinese text or YAML load errors

Save all `.yml` files as **UTF-8** (with or without BOM). If the console prints a YAML error, look for a missing space after `:`, tabs mixed into indentation, or unquoted special characters.

### Running on Folia

Use the same JAR — Folia support is built in. Run `/forge providers` to confirm `Folia=true`. Any third-party item or economy plugins you hook must also support Folia.
