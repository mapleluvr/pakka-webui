# 紧凑对话目录

原子页逐项常驻完整身份、管理按钮与文件夹表单，寻找对话需要越过多块设置区域。采用已确认的 A/B 稿，将默认列表、原位身份详情和按需编辑窗口分开。名称、所属 Session、文件夹构成连续目录行；展开与进入各自有明确入口。

搜索、筛选、分组和文件夹管理沿既有公开 workbench 服务接入。分组只改变本页面显示，个人文件夹与已打开页面的工作分组各自保存。归档确认解释原历史保留，已归档筛选提供找回入口。保存响应丢失后保留原请求，关闭窗口后仍可从目录查询，读取和查询不自动重放修改。

Conversation 从属于 Session 的措辞和同名辨识一并采用。内置路径选择器已有同名 CSS，安装验收暴露新列表被其样式覆盖；新子页统一使用 workspace-directory 前缀。短窗口复核将 Dialog 内边距交给 Layout，使底部操作与滚动正文各自受可见高度约束。

当前预期见 [WebUI state](../state/webui.md#布局与界面元素)，源码由 WorkspaceView、WorkspaceDirectoryList、WorkspaceEditor 和 WorkspaceDialog 共同承接。类型、归档和隔离安装态浏览器验证覆盖真实保存与原请求核对；没有增加固定私有 DOM 结构的持久测试。固定验证范围与结果见[验证记录](../verification/CONVERSATION-DIRECTORY.md)。
