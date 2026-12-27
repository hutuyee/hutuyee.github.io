# 配方与物品写法

每个配方放在 `plugins/ShitForge/recipes/` 目录下，一个 `.yml` 文件代表一个配方。写完后执行 `/forge check` 检查，再 `/forge reload` 生效。

不想手写 YAML 的话，可以直接用[在线配置编辑器](./editor.md)导入旧文件、点选修改并导出。

## 支持的物品写法

| 来源 | 写法 | 示例 |
| --- | --- | --- |
| 原版物品 | `minecraft:`、`mc:` 或直接写材质名 | `minecraft:IRON_SWORD`、`minecraft:STAINED_GLASS_PANE:7`、`minecraft:GRAY_STAINED_GLASS_PANE` |
| MythicMobs（4.x / 5.x） | `mm:` 或 `mm-` | `mm:雷霆侍卫主手` |
| NeigeItems | `ni:` 或 `ni-` | `ni:古木心材` |
| ItemsAdder | `ia:` 或 `itemsadder:` | `ia:myitems:ruby_sword` |
| Oraxen | `ox:` 或 `oraxen:` | `ox:mythril_sword` |
| Nexo | `nx:` 或 `nexo:` | `nx:ember_axe` |
| MMOItems | `mmo:` 或 `mmoitems:` | `mmo:SWORD:FIRE_BLADE`（**必须写 `类型:ID`**） |
| CraftEngine | `ce:` 或 `craftengine:` | `ce:my_pack:jade_gem` |
| SX-Item | `sxi:` 或 `sxitem:` | `sxi:frost_bow` |

- 原版材质名**双向兼容**：同一份配置里写 `STAINED_GLASS_PANE:7` 或 `GRAY_STAINED_GLASS_PANE`，在 1.7.10 – 1.12.2 和 1.13 – 26.3 上都能正常显示。
- 扣材料时按物品库本身的身份识别，不会只看显示名称；给物品追加 Lore 或改显示名不影响识别。
- 拿不准玩家背包里的物品会被识别成什么时，把它拿在主手，执行 `/forge debug`。
- 前缀可以在 `config.yml` 的 `providers` 下自定义；删掉配置时仍会保留上表里的默认前缀。

## 完整配方示例

```yaml
id: flame_sword
enabled: true
page: 1
priority: 10
permission: ""

display:
  # 留空或不写 item 时，默认使用成品作为列表图标
  name: "&6烈焰长剑"
  append-lore:
    - "&8进阶武器"

cost:
  money: 500
  # 可选：PlayerPoints 点券
  # points: 20
  # 可选：CoinsEngine 等其他货币，格式 "提供方:币种ID"
  # currencies:
  #   coinsengine:gems: 5

materials:
  - item: "ni:古木心材"
    amount: 4
    display-name: "&a古木心材"
  - item: "mm:粗铁"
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

## 字段说明

| 字段 | 必填 | 作用与做法 |
| --- | --- | --- |
| `id` | 否 | 配方唯一 ID；不写时默认取文件名（不含 `.yml`）。不同文件写重复 ID 时，按文件名排序靠后的会覆盖前者。 |
| `enabled` | 否 | 设为 `false` 可临时下线配方，不会出现在列表里，也无法打开或锻造。 |
| `page` | 否 | 配方所在页码，从 `1` 开始。所有启用配方里最大的 `page` 决定总页数和 `/forge1`..`/forgeN` 的数量。 |
| `priority` | 否 | 页内排序，数字越小越靠前；相同值按配方 ID 排序。旧配置的 `sort` 字段仍可用。 |
| `permission` | 否 | 留空所有人可用。有权限限制时，没权限的玩家看不到该配方，且后面的配方**不会**往前挤位。 |
| `display.item` | 否 | 只改变第一层列表里的展示图标，不影响实际发放的成品。 |
| `display.name` | 否 | 覆盖第一层列表里的图标名称；不写就保留物品库原名。 |
| `display.append-lore` | 否 | 在物品库原 Lore 下追加内容（只影响界面展示，不会污染发给玩家的物品）。 |
| `cost.money` | 否 | Vault 金币消耗。装了 XConomy、EssentialsX 等经济插件并接好 Vault 即可直接用。 |
| `cost.points` | 否 | PlayerPoints 点券消耗，按整数扣除。 |
| `cost.currencies` | 否 | 其他货币，例如 `coinsengine:gems: 5`。如果同时写了 `cost.money` 和 `cost.currencies.vault`，会自动合并成一次扣款。 |
| `materials` | 否 | 所需材料列表。同一种物品写多行会自动合并数量；`display-name` 只用于显示，不参与匹配。 |
| `output.item` / `output.amount` | **是** | 成品物品与数量。超过最大堆叠数时会自动拆成多组发放。 |
| `sound.success` / `sound.fail` | 否 | 格式 `音效名:音量:音调`，留空不播放；跨版本时不存在的音效名会被自动忽略，不会报错。 |
| `gui-file` | 否 | 对应 `recipe-guis/` 下的文件名，默认 `<配方ID>.yml`，可以省略 `.yml` 后缀。 |

## 你可以这样用

- **按职业或等级分页**：战士配方全放 `page: 1`，法师全放 `page: 2`，再在 `config.yml` 里把 `page-commands.permission-format` 改成 `"shitforge.page.{page}"`，就能用 `/forge1`、`/forge2` 分开授权。
- **混用多个物品库**：同一个配方可以同时消耗 `ni:`、`mm:`、`ia:`、`mmo:` 和原版材料，不需要把东西全挪进同一个物品库。
- **原版与自定义装备同配方**：如果配方同时需要一把自定义剑和一把原版铁剑，插件会优先扣除自定义剑对应的材料，再扣原版材料，不会误吞你的 RPG 装备。
- **只展示不扣钱 / 免费合成**：把 `cost.money` 设为 `0`（或不写 `cost`）即可。
