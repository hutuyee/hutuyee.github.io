# 接入机器人

在网页后台“连接与路由 → 机器人适配器 → 新建连接”里选择要接的平台。不要把同一个机器人账号或 QQ 官方 AppID 同时登录在 ShitBotUltra 和 AstrBot 等其他机器人框架上，会掉线或重复回复。

## OneBot v11（普通 QQ 群）

适合使用 NapCat、Lagrange、SnowLuma、LLBot 等 OneBot v11 协议端的情况。

1. 在协议端开启正向 WebSocket 服务端（不是反向客户端），记下监听地址（如 `ws://127.0.0.1:3001`）和 Token。ShitBotUltra 会主动连过去并通过请求头发送 Token，不要在地址末尾拼 `?access_token=...`。
2. 在后台新建 OneBot v11 连接，填入连接地址、机器人 QQ 号和相同的 Token（远程默认用 `wss://`）。
3. 保存并重启一次，再到“消息路由”新建路由，填入数字 QQ 群号并勾选目标服务器节点。

## QQ 官方机器人

不用另架转发程序或公网域名。

扫码创建：在后台新建 QQ 官方机器人连接（或首次向导），点生成二维码用手机 QQ 扫码确认，AppID 和 AppSecret 会自动填好。受腾讯策略限制，扫码后还要用群主账号在手机 QQ 操作一次：机器人资料页 → 添加到群聊 → 群设置 → 机器人设置 → 设为「获取群内全部消息」并开启「允许机器人主动在群聊内发言」。保存并重启，在群里发一条消息后回到“消息路由”下拉框选这个群。

手动填写：到 [QQ 开放平台](https://q.qq.com/) 创建应用，拿到 AppID 和 AppSecret（测试期间记得加测试成员或沙盒群）。账号填 AppID，凭据填 AppSecret，接口地址留空即可（仅沙盒测试勾选沙盒开关）。保存并重启，在目标群或频道 `@机器人` 发一句话后到“消息路由”下拉框点选。

默认 `intents` 是 `33554432`（只听群聊和单聊）。开通了频道权限后，把对应值相加填入：

| 消息类型 | 数值 | 路由里显示的 `platform` / `kind` |
| --- | --- | --- |
| QQ 群聊与单聊 | `33554432` | `qq.official` / `group` 或 `private` |
| 频道公开 `@机器人` 消息 | `1073741824` | `qq.channel` / `channel` |
| 私域频道全部消息 | `512` | `qq.channel` / `channel` |
| 频道私信 | `4096` | `qq.channel` / `private` |

注意事项：官方不保证推送普通成员退群事件，`unbind_on_leave` 必须保持 `false`。回复指令走被动回复；游戏聊天转发、进退服通知和定时公告属于主动推送，需要应用有权限并且群主在手机 QQ 里打开了允许机器人主动发言。群/单聊被动回复窗口为 60 分钟（单聊通常 4 次、群通常 5 次），频道为 5 分钟；直传图片上限群/单聊 5 MB，频道 16 MB。

## Discord 机器人

1. 到 [Discord 开发者后台](https://discord.com/developers/applications) 创建应用，在 Bot 页面记下 Bot Token 和纯数字 Application / Bot ID。
2. 在 Bot 页面打开 `Message Content Intent` 并点底部 Save Changes 保存。
3. 到 OAuth2 → URL Generator 勾选 `bot`，权限勾选 `View Channels`、`Send Messages`、`Send Messages in Threads`、`Attach Files`、`Read Message History`，用生成的链接把机器人邀请进服务器。
4. 在后台新建 Discord 连接，填入 Bot ID 和 Token，保存并重启。
5. 在目标频道发一条消息，再到“消息路由”下拉框点选该频道或子区。

注意事项：Discord 离开事件只区分整个服务器，`unbind_on_leave` 必须保持 `false`。单条纯文字上限 2000 字符，支持 PNG / JPEG / GIF / WEBP 图片（单张上限 10 MB）。每个机器人的绑定按 Bot ID 隔离，不与 QQ 混用。
