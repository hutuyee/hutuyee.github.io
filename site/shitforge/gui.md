# 界面与配置

ShitForge 把界面分成两层，改布局、图标、文字和颜色都只需要改 YAML，不用碰代码。

- **第一层 `gui/main.yml`**：配方列表。每个配方图标的 Lore 里直接展开所需材料、拥有数量、费用和余额。
- **第二层 `gui/forge-default.yml` + `recipe-guis/<配方>.yml`**：单配方锻造界面。公共样式写在 `forge-default.yml`，单配方文件里**只写不一样的地方**即可。

想点选格子自动生成 `slots` 并预览颜色，可以打开[在线配置编辑器](./editor.md)。

## 槽位写法

箱子界面按从左到右、从上到下从 `0` 开始编号：

- 3 行：0–26
- 4 行：0–35
- 5 行：0–44
- 6 行：0–53

`slots` / `recipe-slots` / `materials.slots` 支持逗号和范围组合：

```yaml
recipe-slots: "10-16,19-25,28-34,37-43"
materials.slots: "11-15"
```

按钮动作（`action`）可选：`forge`（锻造）、`back`（返回列表）、`previous`（上一页）、`next`（下一页）、`close`（关闭界面）、`none`（仅展示，无动作）。

## 单配方界面覆写

例如你想让某个高阶装备用 4 行界面，其他装备继续用默认的 5 行界面，只需要在 `recipe-guis/flame_sword.yml` 里写差异项：

```yaml
rows: 4
title: "&8锻造 - {recipe_name}"

output:
  slot: 4
  append-lore:
    - ""
    - "&6★ &7专属说明只显示在界面里"

materials:
  slots: "11-15"

forge-button:
  slot: 22
  item: "minecraft:ANVIL"
  name: "&a开始锻造"

# 注意：默认模板的返回按钮在 36，4 行界面只有 0-35，所以必须改小！
back-button:
  slot: 27

custom-items:
  border:
    slots: "0-3,5-10,16-21,23-26,28-35"
    item: "minecraft:BLUE_STAINED_GLASS_PANE"
    name: " "
    action: none
```

## 按钮物品与材质兼容

任意按钮、装饰或填充物品都可以来自原版或已接入的 RPG 物品库：

- **替换 vs 追加 Lore**：写 `lore:` 会替换物品库原有的 Lore；写 `append-lore:` 会保留原 Lore，把新内容接在下面。
- **不写 `name:`**：保留物品库原有名称。
- **旧版子 ID 与材质模型**：
  - `data:`（或 `durability:`）用于 1.7.10 – 1.12.2 的物品变种（如彩色玻璃）；在 1.13+ 写 `item: "minecraft:STAINED_GLASS_PANE"` 配 `data: 7` 也会自动显示成灰色玻璃。
  - `custom-model-data:` 仅在 1.14+ 服务端生效，旧版本会自动忽略。
- **颜色代码**：全版本支持 `&a`、`&6`、`&l` 等经典颜色码；1.16+（含 26.x）支持 `&#RRGGBB` 十六进制颜色。
- **标题长度**：1.7.10 – 1.13.2 服务端限制标题最多 32 个字符，插件会自动安全截断；1.14+ 不限。

## 可用变量

### 界面与配方变量

| 变量 | 说明 |
| --- | --- |
| `{player}` | 当前玩家名 |
| `{recipe}` | 配方 ID |
| `{recipe_name}` / `{output_name}` | 成品显示名称 |
| `{page}` / `{pages}` | 当前页码 / 总页数 |
| `{priority}` | 配方页内优先级 |
| `{money}` / `{balance}` / `{money-status}` | 金币费用 / 当前余额 / 是否足够 |
| `{points}` / `{points-balance}` / `{points-status}` | 点券费用 / 当前余额 / 是否足够 |
| `{materials}` | 在 `gui/main.yml` 的 `recipe-icon.append-lore` 中**单独占一行**，自动展开全部材料 |
| `{currencies}` | 在 `gui/main.yml` 的 `recipe-icon.append-lore` 中**单独占一行**，自动展开全部货币 |

### 材料与货币行变量

- `material-line`（第一层）：`{status}`、`{material_name}`、`{required}`、`{owned}`、`{missing}`
- `currency-line`（第一层）：`{status}`、`{currency}`、`{cost}`、`{balance}`
- `materials.append-lore`（第二层）：`{material_name}`、`{required}`、`{owned}`、`{missing}`、`{material-status}`

### PlaceholderAPI 变量

安装 PlaceholderAPI 后，标题、名称、Lore 和消息里都可以直接写其他插件的 `%...%` 变量。同时 ShitForge 对外提供：

| 变量 | 含义 |
| --- | --- |
| `%shitforge_recipe_count%` | 当前已启用配方总数 |
| `%shitforge_max_page%` | 当前最大页码 |
| `%shitforge_recipe_exists_<配方ID>%` | 该配方是否存在且已启用（`true` / `false`） |

## 动态独立分页命令

不用修改源码，插件会按所有启用配方里最大的 `page` 自动生成固定页命令（默认 `/forge1`..`/forgeN`，别名 `/dz1`..`/dzN`）。

从独立分页命令打开时：

- 不显示上一页和下一页按钮。
- 点击配方进入详情后，点“返回”仍回到刚才那一页。
- 适合挂在 NPC 菜单、职业锻造师或不同大厅里。

## `config.yml` 常用开关

| 配置项 | 默认 | 说明 |
| --- | --- | --- |
| `settings.require-empty-slot` | `true` | `true` 时背包主存储区必须有足够的完全空槽才能锻造；设为 `false` 时，如果材料扣完后腾出的空位或现有可堆叠空间放得下成品，也允许锻造。 |
| `settings.transaction-lock` | `true` | 防止同一玩家快速连点导致重复锻造。 |
| `settings.show-owned-materials` | `true` | 打开列表时是否统计玩家背包里的材料数量。 |
| `settings.show-balance` | `true` | 打开界面时是否查询并显示货币余额。 |
| `hooks.placeholderapi` | `true` | 是否解析 PlaceholderAPI 变量。 |
| `reload.async` | `true` | `/forge reload` 是否在后台读取配置，减少主线程卡顿。 |
| `audit-log.enabled` | `true` | 是否把锻造成功、回滚和异常记录到 `plugins/ShitForge/logs/forge-yyyy-MM-dd.log`。 |
| `page-debug.enabled` | `false` | 排查分页和优先级顺序时改为 `true`，重载会打印每个配方的读取结果。 |
| `page-commands.enabled` | `true` | 是否自动注册 `/forge1`..`/forgeN`。 |
| `page-commands.command-format` | `"forge{page}"` | 多页时必须包含 `{page}`。 |
| `page-commands.alias-formats` | `["dz{page}"]` | 动态命令别名格式，不需要可设为 `[]`。 |
| `page-commands.permission-format` | `""` | 留空只需 `shitforge.use`；可改为 `"shitforge.page.{page}"` 单独控制每页权限。 |

提示消息全部可以在 `plugins/ShitForge/messages.yml` 中修改。
