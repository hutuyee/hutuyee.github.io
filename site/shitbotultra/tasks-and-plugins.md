# 定时任务与本地插件

## 定时任务

定时任务用来定期发群公告、游戏内广播或执行控制台命令（最多 128 个）。在后台“命令与扩展 → 定时任务”填写保存，或写进 `config.yaml` 的 `tasks` 数组，保存后重启一次生效。

`route_id` 在后台“连接与路由 → 消息路由”查看，`node_id` 在“连接与路由 → 服务器管理”查看：

```yaml
tasks:
  - id: daily-notice
    name: 每日晚间提醒
    enabled: false          # 改好了改为 true
    schedule:
      kind: daily
      at: '20:00'
      timezone: Asia/Shanghai
    action:
      kind: bot.message
      route_id: main-group
      text: 欢迎来到服务器，请遵守群规。

  - id: game-notice
    name: 游戏内定时广播
    enabled: false
    schedule:
      kind: interval
      every_seconds: 3600
    action:
      kind: chat.send
      node_id: survival
      text: 输入 /help 查看服务器常用指令。

  - id: auto-save
    name: 定时存档
    enabled: false
    schedule:
      kind: interval
      every_seconds: 1800
    action:
      kind: command.execute
      node_id: survival
      text: save-all        # 开头不要写 /
```

`interval` 范围为 60 到 604800 秒（7 天），按固定时间网格对齐（比如 `3600` 固定在整点触发，重启不会偏移）。`daily` 需写清 IANA 时区（如 `Asia/Shanghai`），关机错过的时刻开机后不会补发。动作有 `bot.message`（发群公告）、`chat.send`（游戏广播）和 `command.execute`（控制台命令，写进 `text:`，开头不要带 `/`）。

每个预定时刻最多尝试一次，上一次没跑完或延迟超过 30 秒会记为 `skipped`；断网不确定是否收到会记为 `unknown`，可以在后台“定时任务”的执行记录里查看后再决定是否手动补发。历史记录最多保留 30 天或 10000 条，不存消息正文。

## 本地 JS 插件

可以把 JavaScript 小插件打成 ZIP 上传用来加自定义指令或联动事件。上传后不会自动运行，需要你查看权限、勾选授权范围并手动启用。插件跑在主程序内部（不是容器级隔离），只装信得过的来源，同时最多启用 32 个。

在后台“命令与扩展 → 本地插件”上传 ZIP（最大 64 MB），勾选授权的群组、路由或节点后点启用。改设置、权限或换版本前先停用，卸载时 `plugin-data/<插件ID>/` 里的数据默认保留。

自己编写插件时，直接选中文件压缩到根目录（不要多套一层外层文件夹），含 `plugin.json` 和单个打包好的 `.js` 文件（无 Node.js `require`、文件读写、联网或 `setTimeout`）。所有回调需同步返回，单次限 5 秒。规范和示例见[插件规范 v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/api/extensions/v1/README.md) 和 [examples/plugins/hello](https://github.com/ShitBot-Team/ShitBotUltra/tree/main/examples/plugins/hello)。
