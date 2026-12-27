# 工作入口

Pakka 的独立浏览器应用与通用 UI 插件宿主。应用、SDK 与宿主消费的固定归档各自发版；核对用户实际运行的界面时，从[交付与固定配对](development/DELIVERY.md)查起。

## 按任务阅读

| 任务                           | 入口                                                                                                                              |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| 开发和试作页面                 | [WebUI 产品与架构](state/webui.md) · [应用开发](development/APPLICATION.md) · [A/B 试作](development/AB-PROTOTYPING.md)           |
| 接入插件、菜单、常驻 UI 或浮层 | [UI SDK](development/UI-SDK.md) · [自主交互的设计依据](changes/plugin-ui.md)                                                      |
| 从侧栏进入对话，核对一次调用   | [导航](changes/sidebar-navigation.md) · [紧凑目录](changes/conversation-directory.md) · [用量与调用](state/conversation-usage.md) |
| 配置提供商、账户与模型         | [模型配置参考](state/model-reference.md) · [目录与账户的职责](changes/provider-accounts.md)                                       |

## 追溯与接续

当前契约按 `state/` 维护，设计取舍按 `changes/` 主题查阅。固定候选、范围与当时未覆盖的条件见[阶段 5](verification/PHASE-5.md)、[插件安装验证](verification/PLUGIN-UI.md)及[累计交付核对](verification/DEV-PR.md)。真实录音、推送换版后正文仍送达旧实例的分支、Windows 深目录私密 ACL 与完整发行的平台限制，按各次记录判断。Provider 登录延期的背景见[初始化记录](changes/repository-bootstrap.md)。

本地按 UI 生命周期、原请求和交付边界复验。按需选用 `npm run check`、`npm run build`、`npm run pack:app` 和独立消费验证，分别核对依赖、manifest 和实际资产。接续工作先读存在时的 `docs/.temp/active-plan.md`；待决问题和覆盖限制随任务移交，固定证据保留原字节。
