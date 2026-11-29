# 提供商与模型编辑流程验收

2026-11-29，候选基于 `pakka/model-card-config` 的现有未提交组合，应用归档 `pakka-webui-app-0.1.0-3af6492061ae273b.tgz`，SHA-256 `3af6492061ae273b164df1e69a83c539aeb4acc7ac0cf494531a1b7f1dbf81b2`；manifest `d025b670bf2bc48219cd31e1f0920e6d5e99beb4614caf3079e7506e5b1dd298`。

Node 24、Windows、Ego Lite，仓外安装服务消费固定前端，合成模型配置和独立 localhost Cookie。两仓类型检查、完整构建、diff whitespace 检查通过。浏览器覆盖先选协议后填 ID、新建并进入首个模型、Provider 与 Model 各自保存、刷新读回、撤销、缺少 ID 时保留编辑、目录 Provider 端点保存与重载。1440、390、320px 的长表单底部仍可见保存操作，无横向溢出。笔记宽屏渐隐按 B 稿 8%／90% 位置核对。

原生升级 activated；8854 原 Session 和 Owner 登录沿用，716 项线上资源与候选一致。原 Proj 页面和配置页直接检查通过。隔离服务统计模型请求为 0；本机未修改用户提供商配置。旧进程正常关闭并释放 writer。

范围为前端交互及固定产物更新，未新增固定 DOM/私有组件测试，未重跑后端全仓行为回归。主动 LSP 没有新增 TypeScript error；风格规则与 push-only 无法确认状态保留，类型结论以完成的 tsc 为准。自由目录搜索返回有限模型匹配建议，完整 Provider ID 查询按准确身份定位。

完整本地证据：`provider-editor/evidence.tgz`，SHA-256 `503d695326d8abe8a3a4bdb0d122fc9d1424bec0d6f8bb28d30f97ba0f168591`。本地保存于工作区 `.backups/2026-11-29-provider-editor/`，原始截图、脚本、构建日志、探针修正和资产核对不进入 Git，不上传。
