# bili-toy-unlock

B 站 Toy 互动验证通杀油猴脚本（v1.3）——让「关注 / 点赞 / 投币 / 收藏 / 三连」类解锁在本地直接通过，方便单机体验与学习研究。

## 功能

- 接管 `window.toy.getVideoUserActions`，按请求里的 `videos` / `aids` 原样回填，统一返回 `liked: true`、`coinCount: 2`、`favorited: true`（同时附带 `coined / coin / coins / multiply` 别名，兼容读取别名的 Toy）
- 接管 `window.toy.getAuthorRelation`，返回 `isFollowing: true`
- 兼容旧式 `window.ToyHost.call` 包装器，其余方法原样透传
- `document-start` 执行；通过 `Object.defineProperty(window, 'toy', { get, set })` 在 SDK 赋值瞬间同步打补丁，另有 50ms 轮询兜底（页面加载 5 秒后自动停止）
- 同时匹配 `www.bilibilitoy.com/toy/*` 与 `www.bilibili.com/toy/*`

## 安装

1. 浏览器安装 Tampermonkey（篡改猴）扩展
2. 点击安装：[bili-toy-unlock.v1.3.user.js](https://raw.githubusercontent.com/uihs/bili-toy-unlock/main/bili-toy-unlock.v1.3.user.js)
3. 或打开 Tampermonkey 管理面板 → 新建脚本 → 粘贴仓库中 `bili-toy-unlock.v1.3.user.js` 的全部内容 → 保存

安装后新开或刷新任意 B 站 Toy 页面即可生效。

## 已验证的 Toy

| Toy | 核验接口 | 实测结果 |
| --- | --- | --- |
| 刮完这堆刮刮乐 | 旧式 `ToyHost.call` | 改存档标志端到端验证：全部粉丝福利永久生效 |
| 三角洲人机斗蛐蛐模拟器 | `window.toy` | 进入三连版（`atHome plus`） |
| 别眨眼，灭建国老师 | `window.toy` | 技能闸门与美术教室闸门均解锁 |
| 罚抄一亿遍 | `window.toy` | 7 条宣传视频奖励全部变为「已点赞 已投币 已收藏」 |
| 机长模拟器 | `window.toy` | 仅确认脚本注入成功 |

## 不覆盖的范围

充电类 `getChargeUnlock`、服务端判定或自定义接口的验证不在本脚本覆盖内，需要自行扩展。

## 说明

仅供学习交流与本地体验，请勿用于商业用途或破坏平台正常运营；喜欢作者的作品请到 B 站完成真实三连支持。
