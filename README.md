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