# 工作入口

Pakka 的独立 WebUI 与通用 UI 插件宿主。采用的产品与架构见 [WebUI state](state/webui.md)，运行入口见 [README](../README.md)与[应用开发](development/APPLICATION.md)，插件能力见 [UI SDK](development/UI-SDK.md)。

界面设计先读 [A/B 试作方法](development/AB-PROTOTYPING.md)：独立交互原型、真实页面对照、视觉证据与实施交接。

## 当前交付

[插件自主交互与统一管理](changes/plugin-ui.md)：按需登记对话菜单与工作台入口，独立驻留 UI、自定义浮层及元信息管理；UI API 2 与旧声明可读兼容。

[紧凑对话目录](changes/conversation-directory.md)：逐项概要、按需身份详情与操作窗口，保留所属 Session、个人分类和原请求核对。

[提供商目录与账户](changes/provider-accounts.md)：内置与自定义提供商共享模型列表，详情分别承载原生认证、目录覆盖和本地模型定义。

[Conversation 用量](changes/conversation-usage.md)：主 Conversation 的原调用报告、输入/缓存曲线、联动范围与原回复定位。Dynamite 设置通过独立领域插件接入。

[模型配置参考](changes/model-reference.md)：模型编辑页搜索 pi.dev、比较来源、选择字段、应用与撤销草稿，沿用配置保存流程。

[工作目录选择器](changes/personal-directories.md)：位置、地址、面包屑与当前目录筛选；桌面并排、手机横向位置栏，选择草稿与最终保存分开。

[Conversation 笔记与置顶](changes/conversation-notebook.md)：顶部图标打开独立笔记和原文置顶；个人模式不装配人类聊天。当前固定应用要求 services 7 / workbench 3 / extensions 3。

[工具调用目录](changes/tool-call-directory.md)按正文间同来源活动跨 taskId 分段，用命令或路径区分每次调用；展开后在同一面板查看输入和输出，codemode 默认先读结果。扩展可通过 [UI SDK](development/UI-SDK.md#可复用的-svg-图标)复用相同的 SVG 图标。

[Thinking 级别选择](changes/thinking-picker.md)紧贴输入区按钮展开，列出当前模型支持的级别；`/thinking` 也打开此菜单。

[本页搜索与输入回执浮窗](changes/conversation-panels.md)让两种工具独立于正文打开；桌面可拖动，手机一次显示一个贴边面板，回执状态、消息预览和原请求详情分层呈现。

[悬浮输入与阅读宽度](changes/floating-composer.md)采用已确认试作：短句胶囊、多行展开、运行时原位停止、顶部操作与独立正文宽度。

[主题配色预设](changes/theme-presets.md)在外观页提供四组可选颜色，覆盖页面、按钮与浮层，保留各组的明暗规则和浏览器偏好。

[首页与品牌](changes/branded-home.md)采用原始明暗 Logo，提供工作台、原对话及获准设置入口，适配桌面和手机。

[个人模式与设备](changes/personal-mode.md)承接同一身份多端使用、独立设备撤销、可选预算备注和协作界面简化。

阶段 0–5 的所选范围已完成。默认 Pakka 产品消费独立前端的固定归档，当前组合为 services 7 / workbench 3 / extensions 3、资产 schema 2。Conversation 阅读/输入/原请求恢复、工作台、设置、协作与所选业务插件均有真实路径验证；主界面经 design-companion 和实际 PC/手机操作迭代。

[Session 预算](changes/session-budget.md)按项以 0 表示不限制，显示宿主的实际配置和用量。本轮交互与预算组合的候选身份、验证范围和本地证据包见[交付核对](verification/INTERFACE-REFINEMENT.md)。

[紧凑对话阅读与输入](changes/compact-conversation.md)按正文之间的活动段收起工具与 Thinking，桌面侧栏保留可调边界，输入面板由悬浮输入设计接续。工作台与插件共用[应用内操作反馈](changes/transient-notices.md)：短提示说明刚发生的变化，个人组织与消息投递的待确认状态仍在所属页面查询。本仓实现与默认产品的固定归档分别交付。

[提供商与模型编辑器](changes/model-connections-editor.md)分别处理新端点、目录模型覆盖和模型定义，提供常驻保存、可独立填写的连接信息与首个模型流程，以及协议、兼容项、Thinking 映射与分级采样表单。

最终 Node 24 空目录安装、headless 依赖隔离、公开 SDK 消费、默认登录/输入、390px、TLS 代理、原 Session 跨兼容前端 A → B → A、Files 插件及退出清理已核对。[阶段 5](verification/PHASE-5.md)记录固定候选与完整结果，[覆盖接续](https://github.com/mapleluvr/pakka/blob/pakka/independent-webui-seams/docs/verification/WEBUI-COVERAGE-TRANSITION.md)说明旧检查的逐项处理。前端应用和 SDK 由本仓维护，Node 装配与服务仍由 Pakka 维护。

交付使用两仓现有工作分支和 PR；分支集成、公共 registry 发布与 OpenSpec 归档分别处理。构建/替换方法见[应用交付](development/DELIVERY.md)，形成过程见[固定交付](changes/fixed-delivery.md)与[工作台界面](changes/conversation-workbench.md)。原阶段 4 失败仍保留在[原候选记录](verification/PHASE-4.md)，当前结果不倒写历史。

## 保留范围与后续

- Conversation 的 `/login` 命令延期；内置提供商通过设置中的「账户与连接」登录。
- 语音草稿的预览、插入与生命周期已验证；本机无录音设备，用户授权跳过真实录音，原生识别质量仍未验证。
- 原生推送、Windows 显示/点击与撤权清理已实测。worker 字节更新/回退覆盖旧读取取消；换版后正文仍送达旧实例的分支未覆盖。
- Windows 深目录的私密 ACL 校验限制仍存在；维护恢复在短隔离目录通过，完整 release 的平台跳过与分轮结果明确保留。

本机执行与交付记录在 `docs/.temp/phase-5/active-plan.md`；后端阶段由 [plan-independent-webui](https://github.com/mapleluvr/pakka/tree/pakka/independent-webui-seams/openspec/changes/plan-independent-webui)管理。
