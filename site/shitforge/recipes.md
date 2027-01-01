# 配方与物品写法

每个配方放在 `plugins/ShitForge/recipes/` 下，一个 `.yml` 文件代表一个配方。改完后先执行 `/forge check` 排查错误，再执行 `/forge reload` 生效。不想手写 YAML 的话，可以用[在线配置编辑器](./editor.md)点选导出。

## 物品 ID 写法

| 来源 | 前缀 | 示例 |
| --- | --- | --- |
| 原版物品 | `minecraft:`、`mc:` 或直接写英文名 | `minecraft:IRON_SWORD`、`minecraft:GRAY_STAINED_GLASS_PANE`、`minecraft:STAINED_GLASS_PANE:7` |
| MythicMobs（4.x / 5.x） | `mm:` 或 `mm-` | `mm:雷霆侍卫主手` |
| NeigeItems | `ni:` 或 `ni-` | `ni:古木心材` |
| ItemsAdder | `ia:` 或 `itemsadder:` | `ia:myitems:ruby_sword` |
| Oraxen | `ox:` 或 `oraxen:` | `ox:mythril_sword` |
| Nexo | `nx:` 或 `nexo:` | `nx:ember_axe` |
| MMOItems | `mmo:` 或 `mmoitems:` | `mmo:SWORD:FIRE_BLADE`（要写 `类型:ID`） |
| CraftEngine | `ce:` 或 `craftengine:` | `ce:my_pack:jade_gem` |
| SX-Item | `sxi:` 或 `sxitem:` | `sxi:frost_bow` |

原版材质名支持新旧混用，写 `STAINED_GLASS_PANE:7` 或 `GRAY_STAINED_GLASS_PANE` 在老版本和新版本上都能显示为灰色玻璃。扣除材料时按物品库本身的身份判断，改名或加 Lore 不会影响匹配。拿不准某个物品应该写什么 ID 时，把它拿在主手执行 `/forge debug`。

前缀可以在 `config.yml` 的 `providers` 下修改；删掉配置项时会保留默认前缀。

## 示例配方

保存为 `plugins/ShitForge/recipes/flame_sword.yml`（UTF-8 编码）：

```yaml
id: flame_sword
enabled: true
page: 1
priority: 10
permission: ""

display:
  # 不写 item 时默认用成品作为列表图标
  name: "&6烈焰长剑"
  append-lore:
    - "&8进阶武器"

cost:
  money: 500
  # 可选：PlayerPoints 点券
  # points: 20
  # 可选：CoinsEngine 等多币种，格式 "插件名:币种ID"
  # currencies:
  #   coinsengine:gems: 5

materials:
  - item: "minecraft:IRON_INGOT"
    amount: 4
    display-name: "&f铁锭"
  - item: "ni:古木心材"
    amount: 2
    display-name: "&a古木心材"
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

## 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 否 | 配方唯一 ID，默认取文件名（不含 `.yml`）。两个文件 ID 相同时，文件名排在后面的会覆盖前面的。 |
| `enabled` | 否 | 设为 `false` 可临时停用配方。 |
| `page` | 否 | 所在页码，从 `1` 开始。所有启用配方里最大的页码决定总页数和 `/forge1`..`/forgeN` 范围。 |
| `priority` | 否 | 页内排序，数字越小越靠前；相同时按 ID 排序。旧的 `sort` 字段仍可用。 |
| `permission` | 否 | 留空所有人可用。设了权限后，无权限的玩家看不到该配方，原位置会留空，后面的配方不会往前挤。 |
| `display.item` | 否 | 只改变第一层列表图标，不影响发放的成品。 |
| `display.name` | 否 | 覆盖列表图标名称，不写则保留物品原名。 |
| `display.append-lore` | 否 | 在列表图标原 Lore 下追加文字，不影响成品。 |
| `cost.money` | 否 | Vault 金币消耗（XConomy、EssentialsX、CMI 等）。 |
| `cost.points` | 否 | PlayerPoints 点券消耗，按整数扣除。 |
| `cost.currencies` | 否 | 其他货币，格式 `"插件名:币种ID": 数量`，如 `coinsengine:gems: 5`。金币直接写 `cost.money` 即可，写 `vault: 数量` 也会合并扣除一次。 |
| `materials` | 否 | 所需材料列表。同一种材料写多行会自动合并数量；`display-name` 仅用于显示，不影响匹配。 |
| `output.item` / `output.amount` | 是 | 成品和数量。超过最大堆叠数会自动拆成多组发放。 |
| `sound.success` / `sound.fail` | 否 | 格式 `音效名:音量:音调`，按当前服务端版本的 Bukkit 音效名填写。留空不播放，老版本不存在的音效会跳过。 |
| `gui-file` | 否 | `recipe-guis/` 下的文件名，默认 `<配方ID>.yml`（可省 `.yml`）。不建这个文件也可以，会自动用 `gui/forge-default.yml`。 |

## 常见用法

想按职业或等级分页时，把不同配方的 `page` 分开填，再在 `config.yml` 里把 `page-commands.permission-format` 改成 `"shitforge.page.{page}"`，就能分别给 `/forge1`、`/forge2` 授权。

同一个配方可以同时消耗原版材料和多个物品库的材料。如果同时需要自定义装备和原版同类装备，插件会先匹配自定义材料再扣原版材料，避免误扣 RPG 装备。想做免费合成，把 `cost.money` 设为 `0` 或删掉 `cost:` 即可。
