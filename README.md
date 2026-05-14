# 新鲜事捕捉与归类器 · Fresh Radar

一个纯前端的小工具，帮你把日常看到的零散文化现象、游戏 / 文娱动态、平台观察、青年心态信号——
**判定 → 归档 → 聚类 → 合并洞察出趋势。**

A fully client-side tool that captures scattered cultural observations, gaming & entertainment moves, platform shifts, and youth-mindset signals — then **judges, archives, clusters, and synthesizes them into trends.**

> 在线试用 / Live demo: `https://你的用户名.github.io/fresh-radar/`
> （部���后把上面这一行替换成你自己的 GitHub Pages 网址）

---

## ✦ 中文说明

### 它能做什么
- **判定**：判断你输入的一条新鲜事，是否值得收录（达标 / 待观察 / 不达标）
- **深度报告**：自动产出 8 段趋势洞察（事件定义 / 群体 / 领域 / 核心变化 / 背景驱动 / 深层洞察 / 行动启发 / 一句话总结）
- **归档**：每条形成一张可点击的卡片，可编辑、改色、改分类、加标签
- **聚类**:支持自定义"一级分类"，每类一种颜色
- **合并洞察**：多选若干张已归档的卡片，让 AI 横向对比，找出共通点、趋势主线、差异张力、值得继续观察的方向
- **5 种内置主题**（深空 / 纸感 / 霓虹 / 牛皮纸 / 薄荷）+ 支持导入自定义主题（CSS 变量）
- **本地优先**：所有数据存浏览器 localStorage，可一键导出/导入 JSON 备份

### 第一次使用
1. 打开网址
2. 点右上角 **⚙ 设置**
3. 填入你的 Anthropic API Key（`sk-ant-...`）和模型名
4. 如果你用的是第三方中转，把"代理地址"填上（如 `https://your-proxy.com`，不需带 `/v1/messages`）
5. 关闭设置面板，开始捕捉

### 隐私
API Key 仅保存在你自己的浏览器中（localStorage），不会上传到任何服务器，也不会出现在仓库代码里。

### 浏览器要求
建议使用最新版 Chrome / Edge / Firefox / Safari（用到了 CSS `color-mix()`，旧浏览器可能掉色）。

---

## ✦ English

### What it does
- **Judge** whether an input event is worth archiving (Pass / Watch / Skip)
- **Deep report**: 8-section trend insight (definition / cohort / domain / core shift / drivers / deep insight / action takeaways / one-liner)
- **Archive**: each entry becomes a clickable card — editable text, color, category, tags
- **Cluster**: customize your top-level categories, each with its own color
- **Synthesize**: multi-select archived cards and let the AI surface commonalities, trend lines, tensions, and follow-up questions
- **5 built-in themes** (Cosmos / Paper / Neon / Kraft / Mint) + import your own via CSS variables
- **Local-first**: everything lives in your browser localStorage; one-click JSON export / import

### First-time setup
1. Open the site
2. Click **⚙ Settings** (top-right)
3. Paste your Anthropic API key and pick a model
4. If you use a third-party proxy, fill in the proxy base URL (e.g. `https://your-proxy.com`, without `/v1/messages`)
5. Close the panel and start capturing

### Privacy
Your API key stays in your own browser (localStorage). It is never uploaded anywhere and is not embedded in the repo.

### Browser support
Latest Chrome / Edge / Firefox / Safari recommended (uses CSS `color-mix()`).

---

## Files

| file | purpose |
|---|---|
| `index.html` | page skeleton |
| `styles.css` | all themes & layout |
| `app.js`    | logic: parsing, storage, API calls, rendering |
| `README.md` | this file |

No build step. No backend. Just open `index.html` (or deploy to any static host like GitHub Pages / Cloudflare Pages / Vercel).

## Deploy to GitHub Pages

1. Create a public repo, upload these 4 files
2. **Settings → Pages → Source**: `Deploy from a branch`, branch `main`, folder `/ (root)`
3. Wait 1-3 minutes; site goes live at `https://<user>.github.io/<repo>/`

## License

MIT — do whatever you want.
