# 插件自主交互与统一管理

2026-11-30 采用用户批准的插件自主交互设计。Conversation 三点菜单与工作台由插件按需注册；设置由宿主读取必填元信息统一生成。插件拥有领域交互，宿主提供公共承载和生命周期。

UI API 2 区分 views、entries、residents，支持 custom 非模态根与当前阅读上下文。管理页采用搜索列表、概览/能力与状态/技术信息，控制保留原请求。Dynamite 在其包内登记上下文与压缩；独立 resident-ui 示例验证通用能力，不交付 Memo 等领域功能。

预期见 [state](../state/webui.md#插件与共享-ui)，开发接口见 [UI SDK](../development/UI-SDK.md#api-2入口驻留与自定义浮层)。Pakka 同名 change 及 `openspec/changes/plugin-ui-autonomy/` 管理服务协议与默认装配；本地执行和原始证据在 `docs/.temp/plugin-ui`。

验证选择：协议兼容/拒绝条件、驻留与过期动作生命周期为持久公共契约回归；布局、拖动、菜单和原控制核对通过安装态浏览器检查。避免固定私有 DOM/CSS 形状。最终安装、8854 与本地证据包见 [验证记录](../verification/PLUGIN-UI.md)。
