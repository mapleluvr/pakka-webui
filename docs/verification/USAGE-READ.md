# 对话用量分页复验

Windows x64、Node 24.15.0，候选为 `b3ac6a3` 加同批 ConversationUsage 修订，2026-12-29。真实 React 组件、独立无头 Chromium、内存历史服务。检查初次等待、首读失败、截断、同页刷新、翻页中断、重试合并、失权、缺少游标、游标未前进和读到起点。原版 2/10，修订后 10/10。重新排版后复验相同。未接生产服务或模型。

按仓库入口运行 `npm run check`、`npm run build` 和插件宿主、模型草稿、阅读信号测试（16/16）通过。最初在生成 SDK 前直接调用应用 tsc，因 SDK 声明缺失未通过。页面清单 SHA-256 为 `b8de3b4fe123d9a4d97ebc99fd1dc017c411fce117b93c11ac75dabe62e2ffd6`；本次未替换其他仓库的固定前端。

本机证据包 `webui-usage.zip`，350512 字节，SHA-256 `1dab0a15f215b4bb91e3b8c78df1d49c518a83de334e3b21b6e52d9e15dce7d2`。
