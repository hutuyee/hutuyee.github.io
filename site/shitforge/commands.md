# 命令、权限与常见问题

## 命令

主命令为 `/forge`，别名：`/dz`、`/duanzao`、`/shitforge`。

| 命令 | 权限 | 用途 |
| --- | --- | --- |
| `/forge` | `shitforge.use` | 打开第一层锻造台第 1 页 |
| `/forge open [配方ID]` | `shitforge.use` | 打开主界面，或直接打开某个配方（需同时满足该配方自身权限） |
| `/forge1` .. `/forgeN` | `shitforge.use` + 可选分页权限 | 固定打开第 N 页，别名 `/dz1` .. `/dzN` |
| `/forge reload` | `shitforge.admin` | 重新读取配置、刷新插件适配并重建分页命令 |
| `/forge check` | `shitforge.admin` | 校验所有启用配方的 `gui-file`、槽位、物品 ID 和经济服务 |
| `/forge debug` | `shitforge.admin` | 识别主手物品匹配当前已加载配方里的哪个物品 ID |
| `/forge providers` | `shitforge.admin` | 查看服务端版本、Folia 状态以及各物品库/经济插件是否可用 |

Tab 补全只向普通玩家提示 `/forge open` 和他有权限看到的已启用配方。

## 权限

| 权限 | 默认 | 说明 |
| --- | --- | --- |
| `shitforge.use` | 所有玩家 | 打开锻造界面与使用分页命令 |
| `shitforge.admin` | OP | 重载、校验、调试和查看适配状态 |
| 配方 `permission` | 无 | 在单个配方 `.yml` 中自定义 |
| 分页 `permission-format` | 无 | 在 `config.yml` 中自定义，例如 `"shitforge.page.{page}"` |

## 锻造保护与日志

每次点击锻造时，插件会按以下顺序处理，尽量避免误扣或丢物品：

1. 锁定当前玩家防止连点。
2. 确认玩家在线、配方已启用、有权限且产物来源可用，先生成产物确认不为空。
3. 检查背包空间（`require-empty-slot: true` 时先看完全空槽；`false` 时按扣料后模拟结果看能否放得下）。
4. 在副本上模拟扣除材料（自定义物品优先于原版材料）并校验所有货币余额。
5. 正式扣除材料和货币，发放成品；任一步失败或出现异常，立即恢复背包快照并逐项退回已扣货币，同时记录到 `plugins/ShitForge/logs/forge-yyyy-MM-dd.log`。

如果后台日志里出现“严重：货币回滚失败”，请结合该玩家名、配方 ID 和时间点人工核查补发。

## 常见问题

### 界面里显示“不可用”红字屏障（1.7.10 显示红石块）

先执行 `/forge providers` 看对应物品库是不是绿色，再执行 `/forge check` 看具体是哪个 ID 失败：

- 物品库显示灰色：确认对应插件已安装并正常启动。
- MMOItems 报错：确认写成 `mmo:类型:ID`（例如 `mmo:SWORD:FIRE_BLADE`），不要漏掉类型。
- `/forge check` 提示“无玩家上下文生成为空”：有些带玩家变量的动态物品（如 NeigeItems / SX-Item）需要进服后由玩家实际打开确认。

### 明明包里有材料，却提示材料不足

把那件材料拿在主手，执行 `/forge debug`。如果显示“未匹配到当前已加载配方中的物品”，通常是物品来源不一致（比如用改名原版物品替代了 `ni:` / `mm:` 物品，或材质子 ID 不符）。

### 缩小了配方界面行数后，返回按钮不见了或报越界

公共默认模板 `gui/forge-default.yml` 的 `back-button.slot` 默认是 `36`。当某个配方改成 `rows: 4`（只有 `0-35`）时，必须在它的 `recipe-guis/<id>.yml` 里把 `back-button.slot` 改到 `0-35` 内（例如 `27`）。`/forge check` 会自动提醒这类越界。

### 1.13+ 上彩色玻璃变成白色，或 1.12.2 上材质不识别

确认材质写法拼写正确。`minecraft:GRAY_STAINED_GLASS_PANE`、`minecraft:STAINED_GLASS_PANE:7` 以及 `item: "minecraft:STAINED_GLASS_PANE"` 配 `data: 7` 都支持双向自动转换。

### `/forge1`..`/forgeN` 没出现，或者和其他插件命令撞了

1. 检查 `config.yml` 里 `page-commands.enabled` 是否为 `true`。
2. 超过 1 页时，`command-format` 必须包含 `{page}`。
3. 撞命令时可以改 `command-format` / `alias-formats`，或者用 `/shitforge:forge1` 访问。

### 配方没显示在预期页码或顺序不对

检查 `enabled: true`、玩家是否拥有配方 `permission`、`page`、`priority`（越小越靠前）以及 `gui/main.yml` 的 `recipe-slots` 数量够不够放。把 `config.yml` 的 `page-debug.enabled` 改成 `true` 后 `/forge reload`，控制台会打印每个配方实际读到的页码与优先级。

### 中文配置乱码或读不到

请使用 **UTF-8** 编码保存所有 `.yml` 文件（带或不带 BOM 都可以）。如果控制台报 YAML 解析错误，常见原因是冒号后面少了空格、缩进混用 Tab，或包含特殊字符的字符串没有加引号。

### 在 Folia 上如何使用

直接放入同一份 ShitForge JAR 即可，插件已声明支持 Folia。启动后执行 `/forge providers`，确认显示 `Folia=true`。部分第三方 RPG 物品库或经济插件自身需要也兼容 Folia，否则可能报错或不可用，请以各自插件说明为准。
