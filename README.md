# atpaw-wendy

这个 Node 源包在 Yingxia 官方版的猫源运行时中启动。iPhone 直接连接 Telegram。发布位置只提供静态源文件，登录、频道读取和视频数据均由设备内的源处理。

## 订阅

新安装可使用[仓库根目录的订阅地址](https://raw.githubusercontent.com/wendyfe/atpaw-wendy/main/index.js.md5)。如果已在原地址登录，继续使用[原订阅地址](https://raw.githubusercontent.com/wendyfe/tvbox-silicon/telegram-catpaw-source/Experiments/TelegramCatPaw/dist/index.js.md5)。映匣按订阅地址保存会话，换地址会使用独立的本地配置。

## 构建和导入

在本目录运行 `npm ci` 和 `npm run build`，生成 `./index.js` 和 `./index.js.md5`。把两个文件放在同一个可由 Yingxia 访问的 HTTPS 静态目录，订阅地址填该目录下的 `index.js.md5`。源包不携带 Telegram 凭据。

打开 Telegram 源，在订阅站点列表打开「配置中心」，再点「Telegram 源设置」卡片，再点详情页的「配置中心」。先保存自己的 API ID 和 API Hash，再选择手机号登录或扫码登录。扫码需要另一台已登录 Telegram 的设备。完成登录后，保存完整的公开频道链接，返回源首页。添加或移除频道会沿用现有会话。每个频道是独立站点。添加、移除频道或修改短名后，请刷新原订阅。

## 当前范围

- 频道搜索支持标签部分匹配。普通搜索结果不足一页时，最多补查最近 300 条消息中的视频标签。

- 最多 20 个公开频道或公开超级群组。频道列表每页显示至多 24 条视频，滚动到底时从上一页的 Telegram 消息位置继续向前读取。频道首屏缓存保存在本机。缓存超过一分钟时，重新打开频道会直接查询最新列表，查询失败或等待超过八秒时显示旧缓存。缩略图也会保存在本机。有 Telegram 原生缩略图时，列表按需显示。
- 支持手机号验证码、二维码和两步验证密码。页面提供查看登录状态、取消登录，以及退出并清除配置的入口。
- API 凭据与 Telegram 会话保存在 Yingxia 分配给源的本地目录，请勿复制或分享该目录。
- 视频从 Telegram 读取，设备内的源按 HTTP Range 给播放器提供对应片段。
- 已在桌面 Node 验证独立包启动、源目录、配置页面、表单校验和 Range 解析。首轮仍需官方版 iPhone 导入、登录、播放和拖进度验证。
- 第三方客户端登录可能触发 Telegram 账号限制。此原型固定使用已归档的 GramJS 版本验证兼容性。
