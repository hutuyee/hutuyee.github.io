# 图片渲染与模板

发 `/online`、`/profile`、`/inventory` 或 `/tps` 时，ShitBotUltra 可以把网页模板渲染成 PNG / JPEG 图片卡片。没配浏览器时会自动回纯文字，不影响查服。

## 配置浏览器

在网页后台“核心设置 → 渲染配置”直接下载 `ChromeHeadlessShell`：国内选 `npmmirror`，海外选 `official`，也可以填自定义 HTTPS 压缩包链接。下载完成后自动解压到 `data/browsers/chrome-headless-shell/`，测试通过后直接生效，不用重启。

如果机器上已经有 Chrome 或 Chromium，也可以填可执行文件路径，点探测通过后保存启用。

- 一键下载支持 Windows（x64 / x86）、Linux x64 和 macOS（Intel / Apple 芯片）；Linux ARM64 需自己装系统 Chromium / Chrome 再填路径。
- 精简 Linux 或 Docker 出图变方块字时，安装中文字体（如 Noto CJK / 思源黑体）和 `fontconfig`。
- 为了安全，程序不会关闭 Chromium 沙盒，运行环境需要允许带沙盒启动。

## 模板

内置 4 套模板：`baizhou.online`（在线列表）、`baizhou.profile`（玩家资料）、`baizhou.performance`（性能监控）和 `ultra.inventory`（背包）。前 3 套改编自 BaiZhouziYou 的 [EasyBot Image Templates](https://github.com/BaizhouziYou/easybot-image-templates)。

在“命令与扩展 → 图片模板”可以上传自定义 ZIP（直接选中文件压缩，不要多套一层外层文件夹；根目录要有 `template.json` 和 HTML 入口，见[模板规范 v1](https://github.com/ShitBot-Team/ShitBotUltra/blob/main/api/templates/v1/README.md)），也可以在线改草稿、预览深浅色、发布新版本或回滚。渲染时禁止访问外网，字体、图片和脚本都要打包进模板里。生成好的图片在内存保留 10 分钟（上限 128 张 / 256 MB）。
