# Brick Phase 4 — 方案：设置开关（Settings → General）

> dsh-brick-builder / dsh-theme-brick · 第四阶段
> 需求：静态 bundle 安装后也要有可开启/关闭的开关，在设置中添加主题切换开关。

---

## 0. 结论

在 Settings → General 注册一行 **Brick 主题**开关（`settings.general.item` 座位，order 15，
夹在产品自带的 Appearance(10) 与 Composer Enter(20) 之间）。开关控制 84-token 覆盖层的
在席/离席，持久化到 localStorage（bundle 插件的标准持久化通道，与生态一致）。关闭时图层移除、
界面还原默认外观；行仍在，可随时重新开启。**无需卸载插件**。

---

## 1. 设计决策

| 决策 | 内容 | 依据 |
| --- | --- | --- |
| **S1 行座位** | `settings.general.item`（list，replaceRisk none）—— 产品自己的 Appearance 行就在此座位；完全复刻其注册范式：`store + locale + inject` | 座位目录 + theme 包源码实证 |
| **S2 store 手工实现** | 契约级 `StoreHandle`（`spec` + `create()` → `{actions, getSnapshot, subscribe, clearPersisted}`）手工实现，**不 require** 运行时包 —— bundle 与动态验证副本共用同一份源码 | `dsh-client-ui-slots/store.d.ts` 契约实证 |
| **S3 持久化** | localStorage `dsh-theme-brick:enabled`（默认开）；Host settings 线仅放行白名单命名空间，localStorage 是生态既定的 bundle 设置通道 | Catppuccin 先例 |
| **S4 图层生命周期** | apply 时按开关状态决定是否覆盖；开关切换时**在原位**应用/移除覆盖层（持有 disposer）；fiber 停止时最终清理 —— 不重复、不泄漏 | ThemeRuntime disposer 语义 |
| **S5 零全局 CSS** | 行 UI 全部 inline style + 主题 CSS 变量（自动适配明暗）；无 hashed 选择器、无样式注入 | 黑金教训 |
| **S6 UI 形态** | `role="switch"` 按钮（轨道+旋钮），纯 token 着色；行结构（标题+说明+控件）对齐产品行样式（border-bottom、16px 纵向节奏） | AppearanceRow 实证 |

---

## 2. 行为矩阵

| 场景 | 行为 |
| --- | --- |
| 首次安装（无存储值） | 默认开启：图层应用 |
| 开关关 | 覆盖层移除（disposer 原位调用），界面还原；行保留 |
| 开关开 | 覆盖层重新应用（同 source 重覆盖 = 整体替换置顶） |
| 刷新/重载 | 读 localStorage 恢复状态；关闭状态不应用图层 |
| 插件卸载/停用 | fiber disposer 清理；行与图层一并移除 |

---

## 3. 验证计划

1. 构建产物语法 + 包完整性检查。
2. 逻辑测试（`scripts/verify-plugin.mjs`）：物化导出；84 token 门禁；**开关模拟** ——
   fake ctx 上验证：默认开 → 图层应用；`setEnabled(false)` → disposer 调用、图层离席；
   `setEnabled(true)` → 重新应用；fiber disposer → 最终清理；store 契约形状（create/getSnapshot/subscribe）。
3. 动态插件 pkg-4 实机验证：Settings → General 出现 Brick 行，开关切换即时生效。
4. 兼容性：行是 additive 座位（replaceRisk none），与已装插件无冲突面。

---

## 4. 参考

- 座位契约：`Slots.listSubTree(root: settings.general.item)`（本机查询）
- 范式：`dsh-client-ui-theme/lib/client.js` AppearanceRow 注册（本机源码）
- store 契约：`dsh-client-ui-slots/lib/types/store.d.ts`（本机源码）
- 持久化先例：Catppuccin-dsh-theme（localStorage）
