# 界面、语言与配置

所有界面布局、文字、颜色和提示语都在 YAML 文件里修改（保存为 UTF-8），改完执行 `/forge reload` 生效。界面分两层：`gui/main.yml` 是第一层配方列表，`gui/forge-default.yml` 是第二层单配方的默认模板，`recipe-guis/<配方>.yml` 用来覆写单个配方里不一样的部分。

不想手动数格子可以直接用[在线配置编辑器](./editor.md)。

## 槽位编号

箱子格子从左到右、从上到下，从 0 开始数：

```text
第 1 行：  0   1   2   3   4   5   6   7   8
第 2 行：  9  10  11  12  13  14  15  16  17
第 3 行： 18  19  20  21  22  23  24  25  26   (3 行结束)
第 4 行： 27  28  29  30  31  32  33  34  35   (4 行结束)
第 5 行： 36  37  38  39  40  41  42  43  44   (5 行结束)
第 6 行： 45  46  47  48  49  50  51  52  53   (6 行结束)
```

`recipe-slots`、`custom-items.<名称>.slots` 和 `materials` 下的 `slots` 支持逗号和范围组合：

```yaml
# gui/main.yml
recipe-slots: "10-16,19-25,28-34,37-43"

# recipe-guis/<配方>.yml
materials:
  slots: "11-15"
```

按钮 `action` 可选 `forge`（锻造）、`back`（返回）、`previous`（上一页）、`next`（下一页）、`close`（关闭）、`none`（纯装饰）。

## 单配方界面覆写

例如默认是 5 行界面，想把 `flame_sword` 改成 4 行，只需在 `recipe-guis/flame_sword.yml` 写入差异项：

```yaml
rows: 4
title: "&8锻造 - {recipe_name}"

output:
  slot: 4
  append-lore:
    - ""
    - "&6★ &7这段话只显示在界面里"

materials:
  slots: "11-15"

forge-button:
  slot: 22
  item: "minecraft:ANVIL"
  name: "&a开始锻造"

# 默认模板返回按钮在 36，4 行只有 0-35，这里必须改小
back-button:
  slot: 27

custom-items:
  border:
    slots: "0-3,5-10,16-21,23-26,28-35"
    item: "minecraft:BLUE_STAINED_GLASS_PANE"
    name: " "
    action: none
```

## 按钮属性与版本差异

写 `lore:` 会替换物品库原 Lore，写 `append-lore:` 会保留原 Lore 并在下面追加；不写 `name:` 会保留原名。

写在按钮或 `custom-items` 条目下的变种和模型参数：

- `data:`（或 `durability:`）用于 1.7.10 – 1.12.2 的物品变种；在 1.13+ 写 `item: "minecraft:STAINED_GLASS_PANE"` 配 `data: 7` 也会自动转为灰色玻璃。
- `custom-model-data:` 仅在 1.14+ 生效，旧版本会自动忽略。

颜色码全版本支持 `&a`、`&6`、`&l`，1.16+（含 26.x）支持 `&#RRGGBB`。标题在 1.7.10 – 1.13.2 上限 32 字符，超出会自动安全截断；1.14+ 不限。

## 变量

| 变量 | 含义 |
| --- | --- |
| `{player}` | 玩家名 |
| `{recipe}` | 配方 ID |
| `{recipe_name}` / `{output_name}` | 成品显示名称 |
| `{page}` / `{pages}` | 当前页码 / 总页数 |
| `{priority}` | 页内排序值 |
| `{money}` / `{balance}` / `{money-status}` | 金币费用 / 余额 / 是否足够 |
| `{points}` / `{points-balance}` / `{points-status}` | 点券费用 / 余额 / 是否足够 |
| `{materials}` | 放在 `gui/main.yml` 的 `recipe-icon.append-lore` 中单独一行，展开全部材料 |
| `{currencies}` | 放在 `gui/main.yml` 的 `recipe-icon.append-lore` 中单独一行，展开全部货币 |

材料和货币每一行的格式写在 `gui/main.yml` 的 `recipe-icon:` 下（`{status}`、`{money-status}`、`{points-status}` 的显示文字也在这里的 `material-enough`、`material-missing`、`money-enough`、`money-missing` 等字段修改）：

```yaml
recipe-icon:
  material-line: "&7- {status} &f{material_name} &8x&f{required} &7(拥有 {owned})"
  currency-line: "&7- {status} &f{currency} &6{cost} &7(余额 {balance})"
```

- `material-line` 可用：`{status}`、`{material_name}`、`{required}`、`{owned}`、`{missing}`
- `currency-line` 可用：`{status}`、`{currency}`、`{cost}`、`{balance}`
- 第二层 `materials.append-lore` 可用：`{material_name}`、`{required}`、`{owned}`、`{missing}`、`{material-status}`（文字在同级 `enough` / `missing` 里改）

装了 PlaceholderAPI 后，标题、名称、Lore 和消息里都可以直接写 `%...%`。ShitForge 对外提供三个变量：`%shitforge_recipe_count%`（已启用配方数）、`%shitforge_max_page%`（最大页码）、`%shitforge_recipe_exists_<配方ID>%`（配方是否存在且启用）。

## 语言与提示语

提示语、校验报告和界面兜底文字放在 `plugins/ShitForge/lang/` 下，内置 `zh_CN.yml` 和 `en_US.yml`。在 `config.yml` 里把 `settings.lang` 改成 `"en_US"` 后 `/forge reload` 即可切换英文；要加其他语言，复制一份改名并翻译即可，漏掉的键会自动补默认语言。

旧版 `messages.yml` 仍会作为缺失键兜底被读取，后台会提示迁移到 `lang/zh_CN.yml`。

## 自动分页命令

插件按所有启用配方里最大的 `page` 自动注册 `/forge1`..`/forgeN`（别名 `/dz1`..`/dzN`）。从固定页命令打开时不显示上一页和下一页按钮，进入配方详情后点返回仍回到那一页，适合挂在 NPC 或职业菜单里。

## `config.yml` 常用选项

| 配置项 | 默认 | 说明 |
| --- | --- | --- |
| `settings.lang` | `"zh_CN"` | 选择语言文件（对应 `lang/<名称>.yml`） |
| `settings.require-empty-slot` | `true` | `true` 要求背包先有足够完全空槽；`false` 允许算上扣料后腾出的空位或现有可堆叠空间 |
| `settings.transaction-lock` | `true` | 防止同一玩家快速连点重复锻造 |
| `settings.show-owned-materials` | `true` | 打开列表时是否统计背包材料数量 |
| `settings.show-balance` | `true` | 打开界面时是否查询并显示货币余额 |
| `hooks.placeholderapi` | `true` | 是否解析 PlaceholderAPI 变量 |
| `reload.async` | `true` | `/forge reload` 时在后台读取配置，减少主线程卡顿 |
| `audit-log.enabled` | `true` | 是否记录锻造成功、回滚和异常到 `plugins/ShitForge/logs/forge-yyyy-MM-dd.log` |
| `page-debug.enabled` | `false` | 排查分页顺序时设为 `true`，重载会打印每个配方读到的页码和排序 |
| `page-commands.enabled` | `true` | 是否自动注册 `/forge1`..`/forgeN` |
| `page-commands.command-format` | `"forge{page}"` | 超过 1 页时必须包含 `{page}`；只有 1 页时也别改成 `"forge"`，会撞主命令 |
| `page-commands.alias-formats` | `["dz{page}"]` | 动态命令别名，不需要可设为 `[]` |
| `page-commands.permission-format` | `""` | 留空仅需 `shitforge.use`，可设为 `"shitforge.page.{page}"` |
