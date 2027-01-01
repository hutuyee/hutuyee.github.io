# 配合 AstrBot 使用

如果你已经在用 AstrBot（v4，`>=4.16,<5`），可以装上 [astrbot_plugin_shitbotultra](https://github.com/ShitBot-Team/astrbot_plugin_shitbotultra)。ShitBotUltra Core 继续负责游戏侧的登录验证、白名单、绑定、黑名单、背包/TPS 和图片渲染，AstrBot 负责 AI 对话和聊天入口。

不要把同一个机器人账号或 QQ 官方 AppID 同时登录在 AstrBot 和 ShitBotUltra 上，会掉线或重复回复。

## 安装与配置

1. 把 `astrbot_plugin_shitbotultra` 文件夹放进 AstrBot 的 `data/plugins/`。
2. 安装依赖（Docker 或虚拟环境记得进到运行 AstrBot 的环境或容器里执行）：
   ```bash
   pip install -r data/plugins/astrbot_plugin_shitbotultra/requirements.txt
   ```
3. 重启 AstrBot 或在插件管理加载，填好配置：`base_url` 填 Core 地址（如 `http://127.0.0.1:17880`，不要带 `/api` 或密码）；改掉了默认密码 `admin123` 或跨机访问时必须填管理密码（推荐留空 `admin_token`，通过环境变量 `SBU_ADMIN_TOKEN` 注入）。
4. 需要推送玩家上下线时，先在目标群发 `/sbu umo` 拿到该群标识（类似 `qq_main:GroupMessage:123456789`），填进 `notify_targets` 列表，再打开 `enable_event_push`。

## 指令

- 只读查询（全员可用）：`/sbu status`、`/sbu groups`、`/sbu online`、`/sbu players`、`/sbu bindings`、`/sbu inventory <玩家名> [服务器ID] [群组ID]`、`/sbu tps [节点ID]`、`/sbu render <online|profile|inventory|performance> [目标] [群组/服务器ID]`、`/sbu umo`、`/sbu help`
- AI 只读工具：仅开放状态、群组、在线玩家、绑定、背包和 TPS 查询。
- 管理指令（默认全关，仅管理员）：开启 `enable_write_actions` 可用 `/sbu bind <玩家名> [群组ID] [UUID]`、`/sbu unbind <玩家名> [群组ID]`、`/sbu blacklist list [群组ID] | add <玩家名> [原因] | remove <玩家名>`、`/sbu say <消息内容>`；开启 `enable_admin_commands` 可用 `/sbu kick <玩家名> [原因]`、`/sbu cmd <控制台命令>`（开头不要带 `/`）。超时不确定结果时不会自动重试。

Core 目前只有一个全权限管理员密码，跨公网连接建议套 HTTPS 并限制来源 IP，保持上面两个写入/管理开关关闭。开发者参考其他对接方案见 [AstrBot 对接方案](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/docs/astrbot-integration.md)。
