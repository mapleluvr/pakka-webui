# 工作入口

Pakka 的独立浏览器应用与通用 UI 插件宿主。当前契约见 [WebUI state](state/webui.md)与[模型配置参考](state/model-reference.md)；运行、插件和交付分别见[应用开发](development/APPLICATION.md)、[UI SDK](development/UI-SDK.md)及[固定配对](development/DELIVERY.md)。

阶段 0–5 的固定结果见[阶段 5](verification/PHASE-5.md)，当时的失败和局限保留在各 `verification/` 记录；形成依据按 `changes/` 的主题查阅。当前功能开发见 [PR #8](https://github.com/mapleluvr/pakka-webui/pull/8)，未合并能力与本分支分开核对。本机待复验问题由存在时的 `docs/.temp/active-plan.md` 接续。

保留条件：真实录音因无设备获准跳过；推送换版后正文仍送达旧实例的分支未覆盖；Windows 深目录私密 ACL 与完整 release 的平台限制见原验收。Provider 登录的延期依据见[初始化记录](changes/repository-bootstrap.md)，后续接入按功能 PR 核对。

## 本地策略

验证底座：`npm run check`、`npm run build`、`npm run pack:app` 与固定依赖/manifest；默认命令未覆盖的行为继续保留声明。
压缩键与活前提：按 UI 生命周期、原请求和交付边界整理；保留未覆盖前提、实测纠偏及历史失败。
临时区退场：用途结束的日志、预览与草稿直接清退；待决项迁入当前计划，固定证据包保持原字节。
