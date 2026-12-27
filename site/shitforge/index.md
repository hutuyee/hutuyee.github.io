# ShitForge

ShitForge 是一个轻量的双层锻造菜单插件，支持 **Minecraft 1.7.10 – 26.3**（Spigot / Paper / Purpur / Folia）。玩家先在第一层列表里直接看到每个成品所需的材料、数量和费用，点击后再进入该物品独立的锻造界面完成锻造。

- **下载与源码**：[ShitBot-Team/ShitForge](https://github.com/ShitBot-Team/ShitForge)
- **可视化配置**：[打开 ShitForge 在线配置编辑器](./editor.md)

## 安装前准备

- 服务端：Spigot、Paper、Purpur 或 Folia（1.7.10 – 26.3），以及对应服务端要求的 Java 版本。
- 物品库、经济和变量插件**全部都是可选的**——装了哪个就会自动接哪个：
  - **物品库**：MythicMobs（4.x / 5.x）、NeigeItems、ItemsAdder、Oraxen、Nexo、MMOItems、CraftEngine、SX-Item
  - **经济**：Vault（兼容 XConomy、EssentialsX、CMI 等）、PlayerPoints、CoinsEngine
  - **变量**：PlaceholderAPI

## 第一次使用

1. 把 `ShitForge-*.jar` 放进 `plugins/`，启动服务器生成默认目录和示例配置。
2. 进服或在控制台执行 `/forge providers`，绿色表示插件已正常识别，灰色表示未安装或未启用。
3. 编写配方与界面文件（推荐直接用[在线配置编辑器](./editor.md)生成并导出 ZIP），解压到 `plugins/ShitForge/`。
4. 执行 `/forge check`，提前排查缺失的 `gui-file`、无效物品 ID、槽位越界或重叠。
5. 执行 `/forge reload` 让配置生效，再输入 `/forge` 打开锻造台试一次。

## 目录结构

```text
plugins/ShitForge/
├─ config.yml         # 全局开关、物品前缀、分页命令
├─ messages.yml       # 提示消息
├─ gui/
│  ├─ main.yml        # 第一层配方列表界面
│  └─ forge-default.yml  # 第二层单配方默认模板
├─ recipes/           # 每个配方一个 .yml
├─ recipe-guis/       # 每个配方的界面覆写（只写差异）
└─ logs/              # 每日锻造日志（成功、回滚、异常）
```

建议删除自带的示例文件 `recipes/normal_upgrade_8.yml` 和 `recipe-guis/normal_upgrade_8.yml` 后再上正式服。

## 下一步看什么

- 要写配方、填物品库 ID 或多货币消耗：看[配方与物品写法](./recipes.md)
- 要改界面布局、图标 Lore、分页命令或全局选项：看[界面与配置](./gui.md)
- 要查命令权限、锻造扣料规则或排查报错：看[命令、权限与常见问题](./commands.md)
- 想直接点鼠标生成 YAML 并打包导出：打开[在线配置编辑器](./editor.md)
