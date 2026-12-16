# JUNIPER · 朱依萍 个人画册网站（Cream Apricot Lookbook）

采用「奶油杏仁 × 暖日桃 × 冰雾蓝」轻剪贴杂志手账画册风格打造，保留苹果圆润无衬线排版、右上角明暗模式切换、4 套单人高精 3D 个人形象分章节入住（职场 / 日常 / 高尔夫 / 旅行）、3 个曼谷主题小彩蛋（曼谷手账印章 / 高尔夫挥杆抛物线 / 纸飞机航线），以及礼貌版 CV 下载弹窗。

默认打开为 **英文（EN）**，支持 **EN / ไทย / 中** 三语一键切换（`?lang=th` / `?lang=zh`），全端适配 **电脑 / iPad / 手机**。

## 维护更新后门：`content.js`

所有文字、代表项目、5 段经历、能力标签、预留手账便签、小彩蛋文案和简历文件名全部抽离在 **`content.js`** 中：
- 改文字 / 新增项目 / 补充个人介绍素材 → 直接编辑 `content.js` 即可，无需改动 `index.html`；
- 更新新版简历 → 直接覆盖同名 `Juniper_Zhu_Resume_CN.pdf` / `Juniper_Zhu_Resume_EN.pdf`。

## 扁平化部署清单（全选即可拖入 GitHub Pages 上线）

- `index.html` — 画册排版、配色与动效引擎
- `content.js` — 独立三语内容与素材配置文件（更新后门）
- `model-viewer.min.js` — 本地内置 3D 渲染组件（零外部 CDN 依赖）
- `ip_office.glb` / `ip_casual.glb` / `ip_golf.glb` / `ip_travel.glb` — 4 套去底座、柔雾哑光、10 万面单人 3D 形象
- `ip-office-clean.png` / `ip-casual-clean.png` / `ip-golf-clean.png` / `ip-travel-clean.png` — 头像与封面图
- `video-pipeline-cn.html` / `video-pipeline-en.html` & `influencer-ops-cn.html` / `influencer-ops-en.html` — 脱敏项目交互 Demo
- `demo-workspace-accounts.png` / `demo-video-library.png` — 项目截图
- `proof-account-1.jpg` / `proof-account-2.jpg` / `proof-account-3.jpg` — 脱敏 TikTok 账号孵化与起号数据凭证
- `proof-bd-expo.jpg` / `proof-bd-team.jpg` — 脱敏曼谷展会与中泰团队协作现场照
- `Juniper_Zhu_Resume_CN.pdf` / `Juniper_Zhu_Resume_EN.pdf` — 中英文简历 PDF
