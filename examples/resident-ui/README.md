# 驻留 UI 示例

以 `@pakka/webui-sdk` 与 `/react`、React 19 公开入口编译 `index.tsx`，将 React/JSX 与全部 SDK imports external，产物放到 `public/index.js`，再通过宿主的获准 ExtensionSource 装载本目录。示例 manifest 填写 API 2 元信息，登记一个工作台动作、一个 app resident 与一个 custom view，没有 Conversation 菜单入口。

点击「接收示例发现」保存当时阅读页面的原引用；切页不改写来源。图标可拖动或用方向键移动，点击/Enter 打开自绘面板。显式标记已读清除提示；收起面板保留发现。停用/重载/身份结束时释放 UI，并清除本例内存状态。所有数据仅是浏览器演示，不请求模型、读取对话内容或实现 Memo/Patchouli。

组件自行管理可视边界与键盘操作。真实插件应按自身服务契约管理订阅、未读持久化与原来源授权，并消费 ui.signal/onDispose 处理读取和资源释放。
