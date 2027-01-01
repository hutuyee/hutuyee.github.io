# ShitForge

ShitForge 支持 Minecraft 1.7.10 – 26.3（Spigot、Paper、Purpur、Folia）。安装包见 [Releases](https://github.com/ShitBot-Team/ShitForge/releases)，源码见 [ShitBot-Team/ShitForge](https://github.com/ShitBot-Team/ShitForge)，可视化编辑配置见[在线配置编辑器](./editor.md)。

## 安装

1. 把 `ShitForge-*.jar` 放进 `plugins/`，启动服务器生成默认目录和示例配方。
2. 执行 `/forge providers`，绿色表示已识别到对应插件，灰色表示未安装或未启用（物品库、经济和变量插件均可选）。
3. 把配方和界面文件放进 `plugins/ShitForge/`，依次执行 `/forge check` 和 `/forge reload`，再输入 `/forge` 测试。

正式开服前删掉示例文件 `recipes/normal_upgrade_8.yml` 和 `recipe-guis/normal_upgrade_8.yml`。

## 目录结构

```text
plugins/ShitForge/
├─ config.yml            # 全局设置、物品前缀、语言和分页命令
├─ lang/
│  ├─ zh_CN.yml          # 简体中文提示语
│  └─ en_US.yml          # 英文提示语（也可自行添加其他语言文件）
├─ gui/
│  ├─ main.yml           # 第一层：配方列表界面
│  └─ forge-default.yml  # 第二层：单配方的默认布局
├─ recipes/              # 每个配方一个 .yml
├─ recipe-guis/          # 单配方界面的覆写文件，只写差异部分
└─ logs/                 # 每日锻造日志（成功、回滚、异常）
```

从旧版本升级时，提示语已经从 `messages.yml` 移到 `lang/` 文件夹。旧的 `messages.yml` 仍会被读取用来补齐缺失项，后台会打印一条提示，建议之后统一改 `lang/zh_CN.yml`。

## 相关文档

- 编写配方、物品 ID 和货币消耗：[配方与物品写法](./recipes.md)
- 修改界面布局、变量、语言和 `config.yml`：[界面、语言与配置](./gui.md)
- 查看命令、权限、回滚逻辑和报错排查：[命令、权限与常见问题](./commands.md)
- 可视化编辑并导出 ZIP：[在线配置编辑器](./editor.md)
