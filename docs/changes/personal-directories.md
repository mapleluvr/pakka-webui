# 工作目录选择器

用户要求个人模式选择主机可访问目录，并重新打磨 cwd 选择界面。DirectoryField 改为独立 Astryx Dialog：桌面位置侧栏，手机横向位置栏；地址、面包屑、返回、上一级、子目录筛选与底部完整路径。常用位置和列表来自服务，输入未成功打开的路径时不能确认。

浏览及取消保持旧表单值；选择更新草稿，外层保存才生效。关闭中止读取；长面包屑优先露出当前目录；键盘焦点由圆角容器承接。服务形状及 services 7 不变，后端负责当前模式授权、cwd 持久化与原 Session 重开。

预期见 [state](../state/webui.md)。固定产物通过 [交付流程](../development/DELIVERY.md)配对到 Pakka；实现与所选验证由主会话完成，不委派。桌面、390px 与最终 320px 的本地检查材料保存在 docs/.temp/personal-directories。
