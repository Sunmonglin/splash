# 水溅跃研究所（SPLASH INSTITUTE）

宝可梦 GBA 经典游戏分享站 —— 静态站点，托管于 GitHub + Cloudflare Pages。

> 本站为忌魔游戏网（jimo-game）的白红主题副本：站点更名为「水溅跃研究所（SPLASH INSTITUTE）」，全站改为白底红色像素风格，像素吉祥物替换为金色鲤鱼王，域名改为 `splash.cc.cd`，其余内容与原站一致。

## 主题与吉祥物

- 主题色：浅色白底（`#fff7f4` / `#ffffff`）+ 红色主色（`--purple: #d62828`、`--pink: #b91c1c`、`--gold: #c81e1e`），文字为深棕红（`--cream: #2b1414`），所有页面 `<style>` 与 `consent.css` 同步调整。
- 吉祥物：金色鲤鱼王像素形象，已应用到 `site/logo.png`、`site/img/logo.webp`、`site/favicon.png`、`site/favicon.svg`、`site/img/hero-art.webp`，首页背景 `site/img/hero-bg.webp` 同步重绘为白红像素城堡夜空。
- 游戏封面（`site/covers/`）保持原样。

## 目录结构

```
.
├── site/                       # 网站静态文件（Cloudflare Pages 发布目录）
│   ├── index.html              # 首页（游戏库、直链下载、搜索筛选）
│   ├── library.html            # 游戏库页面（全部游戏卡片、正作/改版筛选、搜索、直接下载）
│   ├── direct.html             # 直链下载页面（游戏资源 10 + 模拟器 4，分类筛选与搜索）
│   ├── community.html          # 玩家社区页面（攻略 / 评测 / 资讯三篇文章 + 投稿入口）
│   ├── article-guide.html      # 文章页：攻略《究极绿宝石》全道馆通关路线
│   ├── article-review.html     # 文章页：评测《剧情与系统的平衡：评〈漆黑的魅影〉》
│   ├── article-news.html       # 文章页：资讯《十二月资源更新：宝可梦 GBA 合集上线》
│   ├── covers/                 # 游戏封面图（首页游戏库卡片 + 游戏库页面共用，1280×800 / 2560×1600 PNG）
│   ├── 404.html                # 404 页面
│   ├── download-guide.html     # 下载说明
│   ├── report.html             # 失效举报
│   ├── submit.html             # 资源投稿
│   ├── contact.html            # 联系我们
│   ├── disclaimer.html         # 免责声明
│   ├── copyright.html          # 版权投诉
│   ├── terms.html              # 用户协议
│   ├── privacy.html            # 隐私政策
│   ├── leave.html              # 拒绝入站须知后的提示页
│   ├── consent.css / consent.js # 首次进入本站时的「免责声明与用户协议」弹窗
│   ├── analytics.js            # 百度统计（访问量 PV/UV + 下载点击事件），所有页面以 defer 引入
│   ├── menu.js                 # 手机端顶部导航折叠脚本（点击「菜单 ▼」展开 / 收起导航）
│   └── files/                  # 游戏 zip 压缩包（仅存在于仓库，单文件 ≤ 25 MB）
├── .github/workflows/
│   └── deploy.yml              # 推送到 main 后自动部署到 Cloudflare Pages
└── README.md
```

## 访问地址

- 主域名（自定义域名）：https://splash.cc.cd
- 备用自定义域名：https://www.splash.cc.cd（已在 Cloudflare Pages 绑定）
- Cloudflare Pages 默认域名：https://splash-5hf.pages.dev（仍可访问，canonical / sitemap 已指向主域名）
- DNS 解析（DNSHE 面板）：
  - 根域名 `@`：添加 CNAME 记录指向 `splash-5hf.pages.dev`（不要用 A 记录，否则 Cloudflare 无法签发证书）
  - `www`：添加 CNAME 记录指向 `splash-5hf.pages.dev`
- 直链文件：`https://splash.cc.cd/files/<文件名>.zip`

## 已上线文件（site/files/）

| 原名 | 链接文件名 | 大小 |
| --- | --- | --- |
| 叶绿(中文版).zip | leafgreen-cn.zip | 5.33 MB |
| 火红(中文版).zip | firered-cn.zip | 5.33 MB |
| 绿宝石(官译版).zip | emerald-cn.zip | 6.80 MB |
| 红宝石(J版).zip | ruby-jp.zip | 4.92 MB |
| 蓝宝石(J版).zip | sapphire-jp.zip | 4.91 MB |
| 究极绿宝石(小智版).zip | ultimate-emerald-satoshi.zip | 9.30 MB |
| 究极绿宝石5.5.zip | ultimate-emerald-5.5.zip | 10.99 MB |
| 漆黑的魅影5.0EX+BW-官译.zip | pitchblack-5.0ex-bw.zip | 7.79 MB |
| 漆黑的魅影5.0EX+DP-官译.zip | pitchblack-5.0ex-dp.zip | 7.79 MB |
| 圣灰(汉化版).zip | sacred-ash-cn.zip | 5.79 MB |
| 天空之火(汉化版).zip | sky-fire-cn.zip | 18.33 MB |
| 盖亚(汉化版).zip | gaia-cn.zip | 16.33 MB |
| 紫光(汉化版).zip | ziguang-cn.zip | 13.28 MB |
| 解放(汉化版).zip | jiefang-cn.zip | 18.58 MB |
| 釉色(汉化版).zip | youse-cn.zip | 7.96 MB |
| 水银(汉化版).zip | silver-cn.zip | 6.10 MB |

### 模拟器文件（site/files/）

| 原名 | 链接文件名 | 大小 | 说明 |
| --- | --- | --- | --- |
| mGBA模拟器(pc端).zip | mgba-0.11.0-win64.zip | 21.56 MB | mGBA 0.11.0 Windows 64 位，解压后运行 mGBA.exe |
| VBA-M模拟器(pc端).zip | vba-m-pc.zip | 15.64 MB | Visual Boy Advance-M（Windows），解压后运行 visualboyadvance-m.exe |
| My Boy!模拟器(安卓端).zip | myboy-android.zip | 1.16 MB | 安卓 APK 安装包 |
| GBA.emu模拟器(安卓端).zip | gba-emu-android.zip | 3.92 MB | 安卓 APK 安装包 |

- 首页「直链下载」专区、新增的「模拟器下载」专区（`#emulator`）和游戏弹窗中的「本站直链」均为静态 `site/files/` 直链（`DL_DIRECT` 位于 `site/index.html` 的 `<script>` 中）。
- 模拟器专区：mGBA 0.11.0（Windows 64 位）、VBA-M（Windows）、My Boy!（安卓）、GBA.emu（安卓），共 4 份，单文件均 ≤ 25 MB；顶部导航与页脚的「模拟器」入口可直达。
- 如需开放网盘通道，在 `DL_LINKS` 中按 `'游戏名': { quark: { url: '真实链接', code: '提取码' } }` 填写即可自动显示。

## 修改网站内容

1. 直接编辑 `site/` 下对应文件（或在本地替换为新版本）。
2. 提交并推送到 `main` 分支。
3. GitHub Actions 会自动运行 `wrangler pages deploy site` 发布到 Cloudflare Pages；也可以在 Cloudflare 控制台或手动执行 `npx wrangler pages deploy site --project-name=splash` 发布。

## GitHub Actions 所需的 Secrets

在仓库 `Settings → Secrets and variables → Actions` 中配置：

| Secret 名称 | 说明 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API 令牌，权限：Account → Cloudflare Pages: Edit |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |

## 备注

- 搜索框支持实时筛选：输入关键词即时过滤游戏库卡片、直链下载表与模拟器表；回车滚动到结果并提示数量，Esc 清空。
- 首页顶部公告条（`.ticker-run`）内容与站点同步：本周主打 4 款轮播、加入我们「宝可梦：旷野绿宝石」招募、游戏库 16 份直链 / 15 款作品、4 款模拟器；文案写两份实现无缝循环滚动（56 秒一圈），不受系统「减少动态效果」与鼠标悬停影响，始终滚动。
- 首页「本周主打」为左右滑动轮播（4 款：究极绿宝石 5.5 / 漆黑的魅影 / 圣灰 / 旷野绿宝石），支持左右箭头按钮、圆点、触摸滑动与键盘 ← →，自动播放 7 秒并在悬停 / 聚焦时暂停；结构在 `site/index.html` 的 `#featured`（`.feat-track` / `.feat-slide`），脚本在同页底部。
- 首页「加入我们」区块（`#join`，位于本周主打下方）：展示基于《绿宝石》GBA 融合《旷野之息》开发的同人 GBA 新游戏「宝可梦：旷野绿宝石」标题画面（`site/img/wild-emerald-v2.webp`，由附件标题图 2000×1000 缩放为 1600×800，`width:100%` 满宽显示、无左右黑边）与招募信息，按钮可复制 QQ 群号 `644898966`。
- 页脚各链接对应 `site/` 下的静态内容页，可直接修改对应 HTML 调整文案；QQ 群号在首页及各页中统一为 `644898966`。
- 首页数据条已改为真实统计（16 份游戏直链 / 15 款作品 / 150 MB / 4 款模拟器）；「水银」已上线汉化版直链。
- 如遇资源失效，请到 `report.html` 或 QQ 群反馈。
- 入站须知弹窗：`consent.js` 在除 `leave.html` 外的所有页面加载；点击「同意并进入」后写入 `localStorage` 的 `splash_consent_v1 = "1"`，之后不再弹出（清除浏览器网站数据后会再次提示）；点击「不同意并离开」会跳转到 `leave.html`。所有页面 `<head>` 引入 `/consent.css`、`</body>` 前引入 `/consent.js`，新增页面时照此引入即可。
- 游戏库页面（`library.html`）：首页「游戏库」标题、「查看全部游戏 →」、顶部导航与页脚的「游戏库」都会进入 `/library`；页面列出全部 15 款作品（正作 5 + 改版/汉化 10，共 16 份直链），支持「全部 / 正作 / 改版·汉化」筛选与关键词搜索，封面图放在 `site/covers/`。

## 封面图更新方式

- 首页游戏库 8 张卡片、本周主打轮播封面以及游戏库页面（library.html）的 15 张封面，全部引用 `site/covers/*.png`（不再内嵌 base64）；「加入我们」区块与轮播第 4 款「旷野绿宝石」使用 `site/img/wild-emerald-v2.webp`。
- 游戏名与封面文件对应关系：

| 游戏 | 封面文件 |
| --- | --- |
| 宝可梦：红宝石 | covers/ruby.png |
| 宝可梦：蓝宝石 | covers/sapphire.png |
| 宝可梦：绿宝石 | covers/emerald.png |
| 宝可梦：火红 | covers/firered.png |
| 宝可梦：叶绿 | covers/leafgreen.png |
| 宝可梦：究极绿宝石 5.5（含本周主打） | covers/ultimate-emerald-5.5.png |
| 宝可梦：究极绿宝石（小智版） | covers/ultimate-emerald-satoshi.png |
| 宝可梦：漆黑的魅影 | covers/pitchblack.png |
| 宝可梦：圣灰（汉化版） | covers/sacred-ash.png |
| 宝可梦：水银 | covers/silver.png |
| 宝可梦：天空之火（汉化版） | covers/sky-fire.png |
| 宝可梦：盖亚（汉化版） | covers/gaia.png |
| 宝可梦：紫光（汉化版） | covers/ziguang.png |
| 宝可梦：解放（汉化版） | covers/jiefang.png |
| 宝可梦：釉色（汉化版） | covers/youse.png |

- 更换封面只需替换同名 PNG 文件并推送；本地处理流程：把桌面「水溅跃研究所-网站文件夹/封面图片」里的游戏同名图片（PNG/JPG/WebP）用最近邻缩放为 1280×800 的 PNG，覆盖 `site/covers/` 中对应文件，再提交部署即可（首页与 /library 同步生效）。
- 直链下载页面（`direct.html`）：首页「直链下载」标题、「查看全部直链 →」及导航/页脚的「直链下载」都会进入 `/direct`；列出 20 个 zip（游戏 16 + 模拟器 4），支持「全部 / 游戏资源 / 模拟器」筛选与关键词搜索。
- 玩家社区页面（`community.html`）：首页「玩家社区」标题、「进入社区 →」、导航/页脚的「社区」进入 `/community`；展示攻略、评测、资讯三篇文章的预览卡片，整张卡片（封面 / 标题 / 阅读全文）都可点击进入对应文章页 `article-guide.html` / `article-review.html` / `article-news.html`（同时保留 `#guide` / `#review` / `#news` 锚点）；首页社区卡片直接链接到对应文章页；文章页包含完整正文、配图、上一篇 / 下一篇与返回社区按钮；社区页底部有复制 QQ 群号按钮与投稿入口。
- `site/covers/community-guide.png`、`community-review.png`、`community-news.png` 为社区文章配图（480×270）。

## 访问量与下载统计（百度统计）

- 所有页面在 `</body>` 前引入 `/analytics.js`（`defer`），百度统计 ID：`b74a1772548123b8c4382fb33b28e38b`，后台：https://tongji.baidu.com
- **访问量**：百度统计后台「数据视图 / 概览」查看 PV、UV、来源、热门页面、访客地区与设备。
- **下载点击量**：`analytics.js` 监听所有指向 `/files/*.zip` 的链接点击（首页游戏库弹窗、首页直链专区、游戏库页面、直链下载页面），上报事件 `_trackEvent("下载", 文件名, 页面位置)`。
  在百度统计后台 →「事件分析」中，按“事件操作（文件名）”即可查看每个游戏/模拟器压缩包被点击下载的次数；按“事件标签”可区分页面位置（首页下载弹窗 / 首页直链专区 / 游戏库页面 / 直链下载页面）。
- 统计口径为“下载链接点击次数”，不等于文件完整下载完成数（取消、拦截、多线程下载器重复请求、广告拦截插件等都会带来误差）。
- 修改统计 ID 或事件逻辑只需改 `site/analytics.js` 一处。

## 搜索引擎收录（SEO）

- `site/robots.txt`：允许抓取全站，屏蔽 `/leave`，并声明 sitemap 地址。
- `site/sitemap.xml`：列出全部 15 个公开页面（干净 URL），提交给搜索引擎即可。
- 首页已加入 SEO 标题（`水溅跃研究所 · 宝可梦 GBA 游戏库｜改版合集与模拟器直链下载`）、description、keywords、`applicable-device: pc,mobile`、canonical、OG 标签与 JSON-LD（WebSite 结构化数据）；其余页面均有独立 title / description 与 canonical。
- 提交入口：
  - 百度搜索资源平台 https://ziyuan.baidu.com → 站点管理 → 添加网站 `https://splash.cc.cd` → 推荐「HTML 标签验证」（把验证 meta 标签发我加到首页）或「文件验证」（把验证文件放到 `site/`）→ 普通收录 → 提交 sitemap `https://splash.cc.cd/sitemap.xml`。
  - Bing Webmaster Tools / Google Search Console 同样添加站点并提交 sitemap。
- 新站收录需要时间（几天到几周）；`pages.dev` 为公共子域名，百度权重较低，长期建议绑定自己的域名并完成 ICP 备案。
- 手机端导航：游戏库、直链下载、玩家社区、文章页与内容页的顶部导航在 ≤720px 时默认折叠，右上角显示「菜单 ▼」按钮（`#navToggle`，由 `menu.js` 控制 `#siteNav` 的展开 / 收起），展开后为两列链接，点击链接或按 Esc 自动收起；桌面端 (>720px) 导航照常横向显示。
