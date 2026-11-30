# UI SDK 与共享运行时

## 按职责找代码

| 位置                                       | 责任                                                           |
| ------------------------------------------ | -------------------------------------------------------------- |
| `src/sdk/contracts.ts`                     | 通用贡献、资源引用、命令、实例与显式服务 bindings 的公共类型   |
| `src/sdk/index.ts`                         | 插件声明与 runtime 需求检查；没有服务连接或应用启动副作用      |
| `src/sdk/react.tsx`                        | 宿主与插件共用的 `UiContextProvider` / `useUiContext`          |
| `src/sdk/icons.tsx`                        | 扩展与应用共用的装饰性 SVG 图标，不依赖宿主或业务服务          |
| `src/host/lifetime.ts`                     | 单个 UI 实例的 signal、清理和过期调用拒绝                      |
| `src/host/facet.ts`                        | 同一 WebUI publication 的实例集合、替换清理与失败保留          |
| `src/host/registry.ts`、`InstanceView.tsx` | 贡献注册、实例渲染、命令与资源视图；由应用显式注入服务         |
| `src/integrations/pakka/extensions.ts`     | 获准插件的固定资产装载与 Backend 服务绑定                      |
| `scripts/build-runtime.mjs`                | 从上游公开 exports 构建一张共享浏览器模块图及固定资产 manifest |

应用入口、开发服务器和实际功能切片见[应用开发](APPLICATION.md)。这些目录由实际消费者形成，各层保持直接入口，无需增加没有用途的转导出。

## API 2：入口、驻留与自定义浮层

新插件使用 `api: 2`，runtime 保持 `react19-astryx0.7.15`。`metadata` 必填 `description`、`publisher`、`source`、`interaction`、`capabilities`，各字段为非空有限文本。`views` 可为空；`entries` 和 `residents` 分别可选。API 1 继续加载既有声明，管理页标记待完善的元信息。

```tsx
export const plugin = defineUiPlugin({
  api: 2, runtime: "react19-astryx0.7.15",
  id: "reports", title: "Reports", version: "1.0.0",
  metadata: { description: "发现汇报", publisher: "Example", source: "@example/reports", interaction: "驻留图标打开汇报", capabilities: "读取已授权报告" },
  views: [{ id: "report", title: "汇报", placement: "custom", render: Report }],
  residents: [{ id: "indicator", title: "发现提示", render: Indicator }],
  entries: [{ id: "reports", title: "汇报", location: "workbench", run: async ({ ui }) => { await ui.open({ plugin: ui.pluginId, view: "report" }); } }],
});
```

`entries.location` 为 conversation/workbench/settings；settings 表示统一插件元信息页内的配置动作。动作与 view 独立，可以改变插件状态或打开自绘界面。API 2 的 view 不会自动出现在标准导航中。Pakka manifest 用 `interface` 引用 view，或用 `export` 指定接收 `UiViewProps<ExtensionServiceBinding>` 的函数，两者择一；app/conversation scope 同时约束入口与其资源。

`residents` 在 publication 装载时挂载。Pakka manifest 的 app 驻留跨页面保留，conversation 驻留绑定原对话界面作用域；单独打开插件页面使用独立资源作用域且不重复挂载 conversation residents。停用、换版、身份结束和资源释放会 abort、卸载并清理。驻留组件应在 React effect 或 `ui.onDispose` 注销监听、订阅与计时器，并用 `ui.signal` 取消可取消读取。

`custom` 在共享主题下的非模态浮层根呈现，宿主根无背景或 focus trap，采用统一 z-index 45；模态 Dialog 继续由 Astryx Layer 协调。插件设置自身位置、尺寸、指针接收、可访问名称、键盘/关闭与焦点恢复；应约束在可视区域内。直接子组件默认接收指针，透明全屏布局应自行设置 `pointer-events`。插件可直接复用公开 Astryx Layer/Dialog，无需采用宿主 panel/sheet 的固定外观。共享浏览器运行时仅面向受信任插件。

`ui.getLocation()` / `ui.subscribeLocation(listener)` 读取当前活动页面的 instanceId、plugin、view、title 和可选原资源；`useUiLocation()` 从 `@pakka/webui-sdk/react` 订阅相同状态。`ui.resource` 始终表示该实例原资源。切换阅读目标不会改写既有报告来源，也不会改变服务绑定或授予权限。旧 context 在释放后拒绝操作。

独立例子见 `examples/resident-ui`：不登记 Conversation 菜单，通过驻留图标显示示例发现，自行决定拖动、面板和已读规则。示例只生成浏览器内演示数据，未实现 Memo/Patchouli 服务。

## 一个纯 UI 插件

```tsx
import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { defineUiPlugin, type UiViewProps } from "@pakka/webui-sdk";
import { useUiContext } from "@pakka/webui-sdk/react";

function Counter(_props: UiViewProps) {
  const ui = useUiContext();
  const [count, setCount] = useState(0);
  return (
    <Button
      label={`Count ${count}`}
      onClick={() => {
        setCount((value) => value + 1);
        ui.notice({ tone: "info", message: "计数已更新" });
      }}
    />
  );
}

export const plugin = defineUiPlugin({
  api: 1,
  runtime: "react19-astryx0.7.15",
  id: "counter",
  version: "1.0.0",
  title: "Counter",
  views: [{ id: "main", title: "Counter", placement: "page", render: Counter }],
});
```

宿主在自己的 React 根下提供共享主题和 `UiContextProvider`，再以 `{ ui, bindings: undefined }` 挂载这个纯 UI view。插件不调用 `createRoot`，不重复加载 reset，也不自行复制 SDK context。`useUiContext()` 读取同一实例对象；没有 provider 时明确拒绝。

有业务服务时使用 `UiPlugin<MyBindings>` 和 `UiViewProps<MyBindings>`，由装配方显式传入 client / 受权操作。UI SDK 不导入 Pakka 协议、服务客户端、Node 产品包或执行 runtime。Pakka 服务类型和 decoder 的单一源在 Pakka 仓库；它们不是另一份 UI context。

## 可复用的 SVG 图标

Conversation 与扩展从同一公开入口消费 `UiIcon`，`UiIconName` 是可用名称的联合类型：

| 用途                                   | `name`                                                |
| -------------------------------------- | ----------------------------------------------------- |
| 命令、文件、编辑、代码、通用工具、思考 | `terminal`、`file`、`edit`、`code`、`tool`、`thought` |
| 展开方向、完成、错误、停止、进行中     | `chevron`、`check`、`error`、`stop`、`spinner`        |
| 复制、展开阅读、更多、搜索             | `copy`、`expand`、`more`、`search`                    |
| 置顶、来源链接                         | `pin`、`link`                                         |
| 文件夹、已打开页面、工作台、设置、对话 | `folder`、`panels`、`grid`、`settings`、`chat`        |
| 删除、下箭头、关闭、菜单、刷新         | `trash`、`chevronDown`、`close`、`menu`、`refresh`    |

```tsx
import { UiIcon } from "@pakka/webui-sdk/icons";

function SearchButton({ onSearch }: { onSearch(): void }) {
  return (
    <button
      type="button"
      className="search-button"
      aria-label="搜索文件"
      onClick={onSearch}
    >
      <UiIcon name="search" />
    </button>
  );
}
```

```css
.search-button {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
}
```

图标默认 24×24px，使用 `currentColor`，不自带主题、动画或点击行为。它是装饰性的（`aria-hidden`、不可聚焦）：与可见文字并排时由文字表达含义，独立图标按钮则由按钮提供可访问名称、键盘焦点和至少 44×44px 命中区域。也可将 `<UiIcon />` 传给 Astryx `IconButton` 的 `icon`，由 `label` 提供名称。

新增图标先检查此共享集合和 Astryx 已有图形，按实际尺寸核对线宽、视觉中心与留白。适合既有风格的图形集中复用；新增图形进入同一集合，页面只选择语义名称。设置齿轮沿用 Conversation 的既有图形并在 24×24 viewBox 中居中，侧栏与对话设置共享同一来源。

安装含此入口的 SDK 取得类型；使用前核对目标宿主的 `manifest.imports` 含 `@pakka/webui-sdk/icons`，并按下文规则将该子路径、React/JSX runtime 等设为 external。不要导入 Conversation 源码，也不要在扩展包内打包另一份共享运行时。

## 公共对象与操作

| 对象                    | 含义                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------ |
| `UiPlugin`              | 身份、版本、明确的 SDK/runtime 需求、views 与可选 commands                           |
| `UiView`                | 普通 React 内容及 page/panel/sheet/settings 的默认放置；可声明所属资源类型与导航贡献 |
| `UiCommand`             | `plugin + command` 命名空间中的操作，接收同一 ui/bindings 和参数文字；不是模型消息   |
| `ResourceReference`     | `source/type/id` 与可选 version；由来源解释，不携带服务 authority                    |
| `UiContext`             | 一个 open-instance 的界面能力，不是全局 app 或 Backend capability                    |
| `UiViewProps<Bindings>` | 实例 ui、装配方提供的 bindings 与可选界面 input                                      |

`UiContext` 提供 `notice`、`open`、`navigate`、`dispatch`、`close` 和 `onDispose`。资源解析结果区分 ready、unloaded、unavailable、forbidden、identity-mismatch、unsupported；宿主不从 opaque id 猜测数据库路径或 Pakka URL。Pakka 接入层将自己的 typed Session/Conversation 引用交给公开服务，再适配到 UI 来源。

`ui.notice({ tone, message, key? })` 用于一次用户动作的简短反馈，不替代持久回执、查询或系统推送。不要在提示中包含凭据、消息正文或技术请求号。原 API 1 调用仍可只传 `tone` 和 `message`；同一实例内相同语气和文案会折叠。如果文案相同但动作或目标不同，用不渲染的 `key` 区分。不要在渲染、订阅快照或回执历史读取时重发提示。

应用 registry 实现命名空间命令；Conversation 输入的模型/Thinking 与 extension slash 解析属于各功能及 Pakka 接入层。界面命令通过 registry 打开所属实例；Backend action 按公开 schema 校验 JSON 参数，使用其 generation、effect 与 App/Conversation 作用域。普通路径及未注册 slash 文本按原消息发送，发现失败保留疑似命令参数，未启用或歧义的已声明命令明确拒绝。

write/model 命令发送前保存完整原请求，App 待核对记录在同一来源/Person 的标签页内共享，Conversation 记录按原 Session/Conversation 隔离。丢响应只查询原 operation；unknown 保持待核对，新写草稿保留。effect read 不产生持久 operation，读取失败可由用户重新读取。命令返回值与后续业务工作状态分别呈现。

## 实例与服务的生命周期

`createUiInstance(identity, ports)` 是宿主内部实现，不是新的 SDK public export。装配方提供 UI ports；异步 port 在发布结果前检查 owner 与 signal。实例关闭时先 abort signal，再逆序执行同步清理；重复 dispose 不重复清理。旧 context 拒绝新调用，也拒绝在异步等待结束后向已关闭实例发布结果。

`onDispose` 用于订阅、监听、计时器和其他实例资源。正常 React effect 卸载可注销其清理注册；已经 dispose 的实例立即执行新注册的清理。错误被汇总报告，不跳过余下清理。

`createUiFacet({ pluginId, generation }, ports)` 是宿主内部的 publication 集合，不新增 SDK public export。create 为该 generation 建立实例；禁用/替换时 dispose 先封闭接纳，再逐个清理全部实例。清理失败仍执行其余清理并保留错误，重复调用不重做清理或改报成功。单个实例成功关闭后可重开同名实例，但旧 wrapper 的清理不能移除新实例，也不能继承新实例的错误。

Pakka 接入层核对服务提供的 WebUI publication 后驱动这项清理；Backend、Agent、Client 的独立变更不关闭它。宿主集合本身不解析服务 URL、不轮询后端，也不管理持久任务。晚到异步结果仍须核对旧 signal 与 owner，不能向替代实例发布。

这些行为只属于 UI。业务调用、持久回执和 Backend/Agent 的停启由服务绑定处理；界面关闭不取消已接纳工作。`clickAction` 或 UI loading 结束也不证明持久写入完成。丢响应后使用所属服务的原请求查询，不能换 requestId 重提。

## 依赖、external 和浏览器解析

当前共享组合由锁文件固定：React/ReactDOM 19.3.1、Astryx Core 与 Neutral 0.7.15、StyleX runtime 0.19.2。SDK 接受既有 `api: 1` 与提供独立入口/驻留的 `api: 2`，runtime id 为 `react19-astryx0.7.15`；它们不是服务 API 或文件 hash。

当前共享运行时、应用开发和插件构建都使用 production React 与 `react/jsx-runtime`，开发服务器采用完整重载。不能把 development JSX emission 与这份 runtime 混用；上游 production `react/jsx-dev-runtime` 不提供可调用的 jsxDEV。需要 development 模式时，应整体构建匹配的共享组合。

三件事分别成立：

1. 插件开发依赖/peer 和类型对应宿主公布的组合；SDK 的 React peer 不代替插件对其他上游包的声明。
2. 插件构建 external 宿主 manifest 中共享的 specifiers，包括 React/JSX、SDK、Astryx 与公开子路径。
3. 浏览器 import map 将这些 specifiers 指向宿主 manifest 声明的同一模块图。

例如构建插件时可将已核对 manifest 的 `Object.keys(manifest.imports)` 交给 esbuild 的 `external`；这只是构建接缝，还需要宿主真正安装 import map。共享图不是按组件逐一重新 bundle；跨公开入口的内部依赖通过共同 chunk 保持单份对象。

上游公开组件、parts、hooks、props 和类型直接可用。只消费声明的 exports，不深导未公开实现。样式与数据入口按各自资产/类型用途处理，不能把类型文件映射成浏览器模块。

`assertUiRuntime()` 应先检查可信贡献描述，再 import 单独交付的 UI 模块；import 后核对实际插件声明。它只核对兼容需求，不认证任意代码的能力，也不建立安全沙箱。

## 静态资产与主题

共享 runtime 构建生成 `asset-manifest.json`：包括服务需求、runtime/SDK 组合、imports、styles、精确 `inlineStyleHashes`、workers 和每个文件的 URL/内容 hash。URL 带共同的内容身份，内部 chunk 使用相对引用。共享 runtime 的 `entry` 是 `null`；应用构建将 HTML entry、应用 JS/CSS 与这张共享图组合为 `dist/app`。共享 manifest 不含 worker；应用 manifest 另声明同源通知 worker。

当前开发制品要求的服务组合为 workbench 3、extensions 3、services 7；它与 UI SDK/renderer 兼容范围分别检查。具体服务协议由 Pakka 的公开 protocol/client 包维护。

默认 CSS 顺序为 Core reset、Core 组件样式、Neutral theme。使用上游 `@astryxdesign/theme-neutral/built`，其静态 CSS 不触发 Theme 的 inline 注入；字体采用上游支持的系统 fallback。可选远程 fonts.css 不自动交付或加载，字体资源按实际用途纳入获准的同源资产。

静态自定义主题沿上游 `astryx theme build` 生成 CSS 与 built object。CSP 仅许可同源静态 CSS 与固定制品声明的精确样式 hash；当前仅为固定 Astryx Layer 文本提供该许可，未构建 Theme 的任意 inline 注入仍被拒绝。运行时主题编辑需要另行形成 CSP 接缝。组件、自定义 React 内容、普通 HTML/CSS/SVG 和有实际用途的局部静态主题保持可组合性。

后端消费的是固定字节与 manifest digest，而不是组件树。完整应用制品须声明 HTML entry；宿主对兼容需求、文件、路径及内容身份的核对失败时，不启动替代前端。开发制品渠道、实际结果与剩余范围见[接缝记录](../changes/independent-seams.md)。
