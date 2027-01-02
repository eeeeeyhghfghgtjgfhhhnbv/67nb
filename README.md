# 深渊游戏库 · 部署包

## 上线步骤
1. Supabase → SQL Editor 依次执行：
   - `abyss-all-in-one.sql`（扩展 + 加固 + 旧签名清理）
   - `abyss-password-hash.sql`（bcrypt 密码哈希）
2. 把本文件夹拖到 https://app.netlify.com/drop （或推到 GitHub 后 Import）。
3. 每次改前端后，把 `sw.js` 第一行的 `abyss-shell-v4` 版本号 +1。

## 文件说明
- `index.html` —— 单文件站点（含 Supabase 内联 SDK）
- `sw.js` —— Service Worker（页面壳缓存，network-first）
- `netlify.toml` —— 不缓存 sw.js/index.html，基础安全响应头
- `scaffolding-min.js` —— TurboWarp Scaffolding 运行时（MPL-2.0），用于把 .sb3 打进单文件 HTML

## .sb3 打包说明
「添加游戏」表单里选 .sb3 → 浏览器内自动打包成单文件 HTML → 上传到 Supabase Storage（game-html 桶）→ 自动填入「电脑版游戏 URL」。
`scaffolding-min.js` 必须和 index.html 放在同一目录。

## 离线便携版（portable/）
- 纯静态、不依赖 Supabase / 数据库，入口：`portable/index.html`（双击即可）。
- 内置游戏数据在 `portable/data/games.js`，游戏文件在 `portable/games/`。
- 支持本地上传 HTML 游戏、添加本地路径、编辑/删除/收藏、导出导入 JSON、绑定本地数据文件自动写入。
- `sync-portable.ps1` 会先把站点最新 `games/` 同步进 `portable/`，再自动查找并复制到 U 盘 `\深渊游戏库离线便携版`。每次更新站点后运行一次即可同步 U 盘。
