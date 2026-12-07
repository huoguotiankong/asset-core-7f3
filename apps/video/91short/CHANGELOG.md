# 91短视频维护记录

## 1.0.0-test.5 / Build 10005 — 2026-12-07

- 基线：`1.0.0-test.4` / Build 10004，本地安装；正式仓库 `asset-core-7f3@main`。未发现独立 release.json、Stable/Candidate 或既有 CHANGELOG；本地版以 channels.json、安装规则与版本化 main.js 为事实源。
- 需求：按用户提供的网站目录截图调整女优页面，不变更其他功能。
- 变更：仅 `parseActorGroups`、`renderActors` 与版本号；同一容器的多个目录条目分别解析并去重，原生 `icon_2_round` 双列圆形头像，移除目录中的海报分组；保留原详情路由、公共图片处理、播放、搜索、收藏及其他页面。
- 安装：固定提交 `cc1642c600200bc681e8ed7190839e50f4f1cb82`；UTF-8 长度 41854；SHA-256 `4c52dfe57a48e2347f7e530095e174a032bed5d81ae3f1f01b5baed5e765500c`。安装规则版本 10005。
- 验证：JS 语法、模拟目录数据（三条不同记录与重复项）解析、安装规则版本及页面变更范围检查通过；未访问网站真实 HTML，未进行海阔实机测试。真实头像加载及布局仍待确认，不晋级 Stable。
- 回退：保留 `91short_local_test_v100_t4.txt` 与 `releases/1.0.0-test.4/main.js`，本地安装器保留原有备份机制。
