# ShitForge

轻量级跨版本 RPG 锻造插件，适配 **Minecraft 1.7.10 – 26.3**（Spigot / Paper / Purpur / Folia）。

- **源码仓库**：[ShitBot-Team/ShitForge](https://github.com/ShitBot-Team/ShitForge)
- **在线工具**：[打开 ShitForge 配置编辑器](./editor.md)

## 快速能力概览

| 类别 | 支持内容 |
| --- | --- |
| 物品库 | `minecraft:` / `mc:`、`mm:`（MythicMobs 4/5）、`ni:`（NeigeItems）、`ia:`（ItemsAdder）、`ox:`（Oraxen）、`nx:`（Nexo）、`mmo:`（MMOItems）、`ce:`（CraftEngine）、`sxi:`（SX-Item） |
| 经济与变量 | Vault (`cost.money`)、PlayerPoints (`cost.points`)、CoinsEngine (`cost.currencies`)、PlaceholderAPI |
| 性能与安全 | 异步配置重载与快照切换、单遍材料统计、互斥扣除防双算、失败回滚背包与货币、异步审计日志 |
| 常用命令 | `/forge`、`/forge open [配方ID]`、`/forge reload`、`/forge check`、`/forge debug`、`/forge providers`、`/forge1..N` |

## 使用在线编辑器

编辑器完全在浏览器本地运行，不会上传你的服务器配置：

1. 在「配方编辑」中配置 ID、分页、优先级、货币、产物与材料（也支持直接导入已有 `.yml`）。
2. 在「单配方 GUI」中点击可视化槽位网格配置布局，实时查看重叠/越界校验提示与颜色预览。
3. 在「主界面 main.yml」中生成第一层列表模板。
4. 在「工作区」保存多套配方后，一键打包导出 `shitforge-config.zip`，解压到 `plugins/ShitForge/` 后执行 `/forge check` 与 `/forge reload`。
