# 命令、权限与常见问题

## 命令与权限

主命令为 `/forge`，别名 `/dz`、`/duanzao`、`/shitforge`。

| 命令 | 权限 | 说明 |
| --- | --- | --- |
| `/forge` | `shitforge.use` | 打开主列表第 1 页 |
| `/forge open [配方ID]` | `shitforge.use` | 打开主列表或直接进入某个配方（还需满足配方自身权限） |
| `/forge1` .. `/forgeN` | `shitforge.use` + 可选分页权限 | 打开固定页 N，别名 `/dz1` .. `/dzN` |
| `/forge reload` | `shitforge.admin` | 重新读取配置并重建分页命令 |
| `/forge check` | `shitforge.admin` | 校验 `gui-file`、槽位越界或重叠、物品 ID 与经济状态 |
| `/forge debug` | `shitforge.admin` | 识别主手物品匹配的配方物品 ID |
| `/forge providers` | `shitforge.admin` | 查看服务端版本、Folia 状态与联动插件状态 |

`shitforge.use` 默认全员拥有，`shitforge.admin` 默认 OP 拥有。配方 `permission` 在单个配方文件里配置，分页 `permission-format` 在 `config.yml` 里配置。普通玩家 Tab 补全时看不到管理员命令和无权限的配方。

## 锻造保护与日志

每次点击锻造会按顺序检查并加锁防连点：先确认玩家在线、有权限且成品能正常生成，再看背包空间，在副本里模拟扣除材料（自定义物品优先于原版材料）并核对余额，最后才正式扣料扣钱发成品。中途任一步失败都会恢复背包快照并退回已扣货币，记录在 `plugins/ShitForge/logs/forge-yyyy-MM-dd.log`。

如果后台出现“严重：货币回滚失败”，按日志里的玩家名、配方 ID 和时间人工核对补发。

## 常见问题

界面里出现红色屏障“不可用”（1.7.10 是红石块）时，先执行 `/forge providers` 看对应插件是不是绿色，再执行 `/forge check` 看具体哪个 ID 失败。灰色说明插件没装好或没启用；MMOItems 要写全 `mmo:类型:ID`；如果提示“无玩家上下文生成为空”，说明物品依赖玩家变量，后台没法提前预览，进服打开界面确认即可。

包里有材料却提示材料不足时，把材料拿在主手执行 `/forge debug`。提示未匹配通常是因为物品来源不一致（比如配方要的是 `ni:` / `mm:` 自定义物品，包里放的是改名原版物品）或物品数据值不对。

缩小某个配方界面的行数后返回按钮消失或报越界，是因为 `gui/forge-default.yml` 默认把 `back-button.slot` 放在 `36`。改成 `rows: 4`（只有 `0-35`）时，需要在该配方的 `recipe-guis/<id>.yml` 里把 `back-button.slot` 改小，比如 `27`。

1.13+ 彩色玻璃变成白色或 1.12.2 不识别材质时，先检查拼写。`minecraft:GRAY_STAINED_GLASS_PANE`、`minecraft:STAINED_GLASS_PANE:7` 和 `item: "minecraft:STAINED_GLASS_PANE"` 配 `data: 7` 都支持自动转换。

`/forge1`..`/forgeN` 没出现或撞命令时，确认 `page-commands.enabled` 为 `true`，多页时 `command-format` 包含 `{page}`；撞命令可以修改格式或临时用 `/shitforge:forge1`。

配方没出现在预期页码或顺序不对，检查 `enabled`、权限、`page`、`priority`（越小越靠前）和 `gui/main.yml` 的 `recipe-slots` 容量。排查时可以把 `page-debug.enabled` 改为 `true` 后 `/forge reload` 看控制台输出。

提示语改了没生效时，确认改的是 `plugins/ShitForge/lang/zh_CN.yml`（或 `en_US.yml`）、`config.yml` 里 `settings.lang` 对应正确并已 `/forge reload`。所有 `.yml` 文件均需使用 UTF-8 编码保存；YAML 报错常见原因是冒号后少了空格、缩进混用 Tab 或特殊字符未加引号。

Folia 直接放同一份 JAR 即可，启动后执行 `/forge providers` 确认显示 `Folia=true`。其他物品库和经济插件也需要各自支持 Folia。
