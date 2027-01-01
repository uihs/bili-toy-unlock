# bili-toy-unlock

[中文](#中文) | [English](#english)

## 中文

B 站 Toy 互动验证通杀油猴脚本（v1.3）——让「关注 / 点赞 / 投币 / 收藏 / 三连」类解锁在本地直接通过，方便单机体验与学习研究。

### 功能

- 接管 `window.toy.getVideoUserActions`，按请求里的 `videos` / `aids` 原样回填，统一返回 `liked: true`、`coinCount: 2`、`favorited: true`（同时附带 `coined / coin / coins / multiply` 别名，兼容读取别名的 Toy）
- 接管 `window.toy.getAuthorRelation`，返回 `isFollowing: true`
- 兼容旧式 `window.ToyHost.call` 包装器，其余方法原样透传
- `document-start` 执行；通过 `Object.defineProperty(window, 'toy', { get, set })` 在 SDK 赋值瞬间同步打补丁，另有 50ms 轮询兜底（页面加载 5 秒后自动停止）
- 同时匹配 `www.bilibilitoy.com/toy/*` 与 `www.bilibili.com/toy/*`

### 安装

1. 浏览器安装 Tampermonkey（篡改猴）扩展
2. 点击安装：[bili-toy-unlock.v1.3.user.js](https://raw.githubusercontent.com/uihs/bili-toy-unlock/main/bili-toy-unlock.v1.3.user.js)
3. 或打开 Tampermonkey 管理面板 → 新建脚本 → 粘贴仓库中 `bili-toy-unlock.v1.3.user.js` 的全部内容 → 保存

安装后新开或刷新任意 B 站 Toy 页面即可生效。

### 已验证的 Toy

| Toy | 核验接口 | 实测结果 |
| --- | --- | --- |
| 刮完这堆刮刮乐 | 旧式 `ToyHost.call` | 改存档标志端到端验证：全部粉丝福利永久生效 |
| 三角洲人机斗蛐蛐模拟器 | `window.toy` | 进入三连版（`atHome plus`） |
| 别眨眼，灭建国老师 | `window.toy` | 技能闸门与美术教室闸门均解锁 |
| 罚抄一亿遍 | `window.toy` | 7 条宣传视频奖励全部变为「已点赞 已投币 已收藏」 |
| 机长模拟器 | `window.toy` | 仅确认脚本注入成功 |

### 不覆盖的范围

充电类 `getChargeUnlock`、服务端判定或自定义接口的验证不在本脚本覆盖内，需要自行扩展。

### 说明

仅供学习交流与本地体验，请勿用于商业用途或破坏平台正常运营；喜欢作者的作品请到 B 站完成真实三连支持。

---

## English

Bilibili Toy interaction-verification bypass userscript (v1.3) — lets follow / like / coin / favorite / triple unlocks pass locally, for single-player convenience and learning.

### Features

- Takes over `window.toy.getVideoUserActions` and echoes back every requested `videos` / `aids` entry with `liked: true`, `coinCount: 2`, `favorited: true` (also adds `coined / coin / coins / multiply` aliases for Toys that read those names)
- Takes over `window.toy.getAuthorRelation`, returning `isFollowing: true`
- Compatible with the legacy `window.ToyHost.call` wrapper; all other methods pass through untouched
- Runs at `document-start`; patches `window.toy` synchronously on SDK assignment via `Object.defineProperty(window, 'toy', { get, set })`, with a 50 ms polling fallback that stops 5 seconds after page load
- Matches both `www.bilibilitoy.com/toy/*` and `www.bilibili.com/toy/*`

### Installation

1. Install the Tampermonkey browser extension
2. Click to install: [bili-toy-unlock.v1.3.user.js](https://raw.githubusercontent.com/uihs/bili-toy-unlock/main/bili-toy-unlock.v1.3.user.js)
3. Or open the Tampermonkey dashboard → Create a new script → paste the full contents of `bili-toy-unlock.v1.3.user.js` from this repository → save

Takes effect on any Bilibili Toy page opened or refreshed after installation.

### Verified Toys

| Toy | Verification API | Observed result |
| --- | --- | --- |
| Scratch cards (刮完这堆刮刮乐) | legacy `ToyHost.call` | save-flag patch verified end-to-end: all fan perks permanently active |
| Delta cricket simulator (三角洲人机斗蛐蛐模拟器) | `window.toy` | enters the triple-coin edition (`atHome plus`) |
| Don't blink, Teacher (别眨眼，灭建国老师) | `window.toy` | skill gate and art classroom gate both unlocked |
| Copy lines 100M times (罚抄一亿遍) | `window.toy` | all 7 promo-video rewards show liked / coined / favorited |
| Captain simulator (机长模拟器) | `window.toy` | injection confirmed only |

### Not Covered

Charge-based unlocks (`getChargeUnlock`), server-side checks, or custom verification APIs are outside this script's scope; extend it yourself if needed.

### Notes

For learning, exchange, and local use only. Do not use it commercially or to disrupt normal platform operations. If you enjoy a creator's work, please give it a real triple on Bilibili.
