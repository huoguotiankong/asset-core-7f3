# 91短视频维护记录

## 1.0.0 Stable / Build 10006 — 2026-12-07

- 用户确认 Test.5 双列目录和点击进入作品列表实机正常，并明确要求发布正式版。
- 从 `1.0.0-test.5` 原样晋级；仅业务核心 VERSION/BUILD 改为 1.0.0/10006，逆向替换后与已验证 Test.5 字节完全一致。其他业务逻辑不改。
- 正式版固定核心提交 `ec68022447026e38a8af1a2e1a02ae4c2a002d2d`；UTF-8 长度 41847；SHA-256 `e8db1758ac1612d78201b391e4bddb2ebf1a82d6b2cc69c13110b41701b7649b`。正式安装规则 `91short_local_v100.txt`，同名覆盖，保留原本地目录、用户数据及备份逻辑。
- 发布检查：Test.5 指纹匹配、正式核心语法及版本、业务代码一致性、安装规则语法/版本/页面边界、通道路径通过。用户验收的是 Test.5；正式版安装器覆盖更新尚待实机确认。
- 正式分发以现有 schema-4 channels.json 与 manifest.json 为准；保留 Test.5 和更早版本文件，不改其他程序；后续 Test 基于此 Stable。

## 1.0.0-test.5 / Build 10005 — 2026-12-07

- 基线：`1.0.0-test.4` / Build 10004，本地安装；正式仓库 `asset-core-7f3@main`。未发现独立 release.json、Stable/Candidate 或既有 CHANGELOG；本地版以 channels.json、安装规则与版本化 main.js 为事实源。
- 需求：按用户提供的网站目录截图调整女优页面，不变更其他功能。
- 变更：仅 `parseActorGroups`、`renderActors` 与版本号；同一容器的多个目录条目分别解析并去重，原生 `icon_2_round` 双列圆形头像，移除目录中的海报分组；保留原详情路由、公共图片处理、播放、搜索、收藏及其他页面。
- 安装：固定提交 `cc1642c600200bc681e8ed7190839e50f4f1cb82`；UTF-8 长度 41854；SHA-256 `4c52dfe57a48e2347f7e530095e174a032bed5d81ae3f1f01b5baed5e765500c`。安装规则版本 10005。
- 验证：JS 语法、模拟目录数据（三条不同记录与重复项）解析、安装规则版本及页面变更范围检查通过；未访问网站真实 HTML，未进行海阔实机测试。真实头像加载及布局仍待确认，不晋级 Stable。
- 回退：保留 `91short_local_test_v100_t4.txt` 与 `releases/1.0.0-test.4/main.js`，本地安装器保留原有备份机制。
