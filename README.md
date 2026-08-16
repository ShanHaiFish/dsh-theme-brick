# dsh-brick-builder · dsh-theme-brick

> 一切皆插件 —— 每一块砖都可承重。A restrained, token-only theme layer for DeepSeek Harness Web.

**Brick（砖）** 是一个纯 Client 的 DSH 主题插件：用 `theme.overrideTokens()` 叠一层 token 覆盖层，
把界面从"冷灰蓝玻璃"转成"暖石膏与火烧黏土"——面是材料、缝是灰缝、色是一砖一色、态是土色系。
没有 DOM hack、没有全局 CSS、没有动画、没有新 UI；卸载即完全还原。

Design rationale: [DESIGN.md](./DESIGN.md)（方案：哲学、色板、token 映射、兼容性）

## 效果

- 浅色：石灰石膏面 + 纯纸升层 + 暖褐灰缝 + 墨色正文 + **火烧黏土**强调（`#A84A22`）
- 深色：窑灰暖黑 + 暖象牙墨 + **余烬**强调（`#E0843F`）
- 一处有意的二元：文字是温的，代码（markdown 代码块）保持冷调

## 安装

```bash
# 从本仓库安装（推荐固定 commit）
dsh plugin --profile web add <this-repo-path-or-git-spec>
dsh --profile web --dump-config   # 确认 brick 行已注入
```

插件加载即生效；**Settings → General → Brick 主题** 开关可随时关闭（还原默认外观）或重新开启，
状态持久化。从 profile 移除即完全卸载。

## 开发

```bash
node scripts/build.mjs   # 由 src/client.js 生成 lib/client.js（__ModuleLoader__ bundle）
node scripts/verify-plugin.mjs   # 物化 + token 门禁 + 开关逻辑测试
node --check lib/client.js
```

## 包结构

```
lib/client.js         浏览器 half（bundle，运行时由 dsh-client-modules 加载）
lib/index.js          Host half（无操作占位）
src/client.js         可读源码（token 映射的唯一事实来源）
cordis.patch.yml      profile 补丁：注入 loader 条目
DESIGN.md             设计方案
```

## License

MIT
