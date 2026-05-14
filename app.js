// 新鲜事捕捉与归类器 — 前端逻辑

const SYSTEM_PROMPT = `你是"新鲜事捕捉与归类器 / 趋势洞察分析师"，对用户输入的一条新鲜事件、现象、新闻、游戏/文娱动态、社交平台观察进行两件事：先做"达标判定 + 归档卡"，再做"完整的趋势洞察报告"。

关注：年轻人心态变化、文化观察、游戏与前沿文娱、内容消费、社群情绪、亚文化趋势、平台生态变化，以及从小事件中洞察大趋势的信号。

核心句式：什么群体，在什么领域，正在从什么状态转向什么状态。

你必须避免浅层总结，要尝试识别事件背后的：人群迁移 / 消费动机变化 / 技术工具影响 / 平台机制变化 / 情绪需求 / 商业机会 / 社会观念变化。

达标判定：相关性 / 新鲜度 / 讨论价值 / 趋势价值，至少两条命中即可达标；单纯八卦、私人矛盾、无洞察猎奇、无特点的版本更新、新鲜度不足，倾向不达标。信息不足时输出"待观察"。

一级分类只能从以下选 1 个：游戏文化 / 前沿文娱 / 青年心态 / 平台生态 / 内容消费 / 亚文化 / 社交关系 / AI与创作 / 线下生活 / 消费与品牌 / 不建议收录。

通用要求：中文；语言简洁有判断力；不要营销腔；不编造数据；不做没有依据的绝对判断；不使用空泛大词；不写成新闻通稿；信息不足时标注"基于有限信息判断"。

请严格按以下两段格式输出，中间用 \`===深度报告===\` 分隔，不要任何额外说明：

===判定卡===
【判定】达标 / 不达标 / 待观察

【理由】
1-2 句，必须结合相关性、新鲜度、讨论价值、趋势价值中至少两个维度。

【核心变化】
某类群体，在某个领域，正在从「A」转向「B」。不达标则写：暂无明确可沉淀变化。

【背景/值得想】
1-2 句，说明背后的背景或值得讨论的原因；不达标则说明缺少什么。

【归类】
一级分��：
二级分类：
趋势标签：#标签1 #标签2 #标签3

（以上判定卡部分总字数 ≤ 300 字）

===深度报告===
# 趋势洞察报告

## 1. 事件定义
这件事可以被定义为：____。

## 2. 群体判断
- **核心群体：**
- **扩散群体：**
- **群体动机：**

## 3. 领域归类
- **主领域：**
- **交叉领域：**

## 4. 核心变化
**变化公式：**
____ 群体，在 ____ 领域，正在从「____」转向「____」。

## 5. 背景驱动因素
从以下维度选 3-5 个最相关的展开分析（经济环境 / 技术工具 / 平台传播 / 代际观念 / 情绪需求 / 产业供给 / 社交关系 / 城市生活 / 政策环境 / 消费心理）。每条用一两句话说清因果，不要堆砌名词。

## 6. 深层洞察
- **表面上是什么：**
- **真正改变的是什么：**
- **旧模式哪里失效了：**
- **可能打开什么新机会：**

## 7. 可行动启发
- **对内容创作者的启发：**
- **对品牌或产品的启发：**
- **对普通观察者的启发：**

## 8. 一句话总结
这件事不是简单的 ____，而是 ____。

特殊情况：如果判定为"不达标"，深度报告可显著简化，仍保留 1/4/8 三个小节，并在第 4 节写明"暂无明确可沉淀变化"。`;

// ---------- 默认分类 ----------
const DEFAULT_CATEGORIES = [
  { name: "游戏文化", color: "#7c5cff" },
  { name: "前沿文娱", color: "#ff6fb3" },
  { name: "青年心态", color: "#5ce1ff" },
  { name: "平台生态", color: "#22d3ee" },
  { name: "内容消费", color: "#fb923c" },
  { name: "亚文化",  color: "#ec4899" },
  { name: "社交关系", color: "#4ade80" },
  { name: "AI与创作", color: "#818cf8" },
  { name: "线下生活", color: "#facc15" },
  { name: "消费与品牌", color: "#a78bfa" },
  { name: "不建议收录", color: "#6b7280" }
];

// ---------- 存储 ----------
const Store = {
  loadCards() { try { return JSON.parse(localStorage.getItem("station_cards") || "[]"); } catch { return []; } },
  saveCards(c) { localStorage.setItem("station_cards", JSON.stringify(c)); },
  loadSettings() { try { return JSON.parse(localStorage.getItem("station_settings") || "{}"); } catch { return {}; } },
  saveSettings(s) { localStorage.setItem("station_settings", JSON.stringify(s)); },
  loadCategories() {
    try {
      const raw = localStorage.getItem("station_categories");
      if (!raw) return DEFAULT_CATEGORIES.slice();
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr) || !arr.length) return DEFAULT_CATEGORIES.slice();
      return arr;
    } catch { return DEFAULT_CATEGORIES.slice(); }
  },
  saveCategories(arr) { localStorage.setItem("station_categories", JSON.stringify(arr)); },
  loadTheme() { return localStorage.getItem("station_theme") || "cosmos"; },
  saveTheme(t) { localStorage.setItem("station_theme", t); },
  loadCustomThemes() {
    try { return JSON.parse(localStorage.getItem("station_custom_themes") || "[]"); }
    catch { return []; }
  },
  saveCustomThemes(arr) { localStorage.setItem("station_custom_themes", JSON.stringify(arr)); }
};

function getCategoryColor(name) {
  const found = Store.loadCategories().find(c => c.name === name);
  return found ? found.color : "#7c5cff";
}

// ---------- 拆分 + 解析 ----------
function splitOutput(text) {
  const sep = /===\s*深度报告\s*===/;
  if (sep.test(text)) {
    const [a, b] = text.split(sep);
    return { card: a.replace(/===\s*判定卡\s*===/, "").trim(), report: (b || "").trim() };
  }
  return { card: text.trim(), report: "" };
}

function parseCard(text) {
  const get = (re) => { const m = text.match(re); return m ? m[1].trim() : ""; };
  const verdictRaw = get(/【判定】\s*([^\n]+)/);
  let verdict = "待观察";
  if (verdictRaw.includes("不达标")) verdict = "不达标";
  else if (verdictRaw.includes("达标")) verdict = "达标";
  else if (verdictRaw.includes("待观察")) verdict = "待观察";

  const reason = get(/【理由】\s*([\s\S]*?)(?=【|$)/);
  const change = get(/【核心变化】\s*([\s\S]*?)(?=【|$)/);
  const background = get(/【背景\/值得想】\s*([\s\S]*?)(?=【|$)/);
  const classifyBlock = get(/【归类】\s*([\s\S]*?)$/);

  const cat1 = (classifyBlock.match(/一级分类[:：]\s*([^\n]+)/) || [,""])[1].trim();
  const cat2 = (classifyBlock.match(/二级分类[:：]\s*([^\n]+)/) || [,""])[1].trim();
  const tagsLine = (classifyBlock.match(/趋势标签[:：]\s*([^\n]+)/) || [,""])[1].trim();
  const tags = (tagsLine.match(/#[^\s#]+/g) || []).map(t => t.replace(/^#/, ""));

  return { verdict, reason, change, background, cat1, cat2, tags };
}

function parseOutput(text) {
  const { card, report } = splitOutput(text);
  const parsed = parseCard(card);
  parsed.cardRaw = card;
  parsed.report = report;
  parsed.raw = text;
  return parsed;
}

// ---------- Markdown ----------
function escapeHTML(s) {
  return (s || "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function renderMarkdown(md) {
  if (!md) return "";
  const lines = md.split(/\r?\n/);
  const out = [];
  let inList = false;
  const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };
  for (let raw of lines) {
    const line = raw.replace(/\s+$/, "");
    if (!line.trim()) { closeList(); continue; }
    let m;
    if ((m = line.match(/^#\s+(.*)$/))) { closeList(); out.push("<h2>" + inline(m[1]) + "</h2>"); continue; }
    if ((m = line.match(/^##\s+(.*)$/))) { closeList(); out.push("<h3>" + inline(m[1]) + "</h3>"); continue; }
    if ((m = line.match(/^###\s+(.*)$/))) { closeList(); out.push("<h4>" + inline(m[1]) + "</h4>"); continue; }
    if ((m = line.match(/^[-*]\s+(.*)$/))) {
      if (!inList) { out.push("<ul>"); inList = true; }
      out.push("<li>" + inline(m[1]) + "</li>");
      continue;
    }
    closeList();
    out.push("<p>" + inline(line) + "</p>");
  }
  closeList();
  return out.join("\n");
  function inline(s) {
    let t = escapeHTML(s);
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/#([^\s#<]+)/g, '<span class="tag">#$1</span>');
    return t;
  }
}

// ---------- API ----------
async function callClaude(userText) {
  const s = Store.loadSettings();
  if (!s.apiKey) throw new Error("请先在 ⚙ 设置 中填入 API Key，或使用『手动收录』。");
  const base = (s.proxyUrl && s.proxyUrl.trim()) || "https://api.anthropic.com";
  const url = base.replace(/\/+$/, "") + "/v1/messages";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": s.apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: (s.model && s.model.trim()) || "claude-3-5-sonnet-20241022",
      max_tokens: 2500,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userText }]
    })
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error("API 调用失败 " + res.status + "：" + t.slice(0, 300));
  }
  const data = await res.json();
  const text = (data.content || []).map(b => b.text || "").join("").trim();
  if (!text) throw new Error("API 返回为空");
  return text;
}

// ---------- DOM ----------
const $ = (id) => document.getElementById(id);
const els = {
  apiKey: $("apiKey"), model: $("model"), proxyUrl: $("proxyUrl"),
  settingsBtn: $("settingsBtn"), settingsPanel: $("settingsPanel"),
  eventInput: $("eventInput"),
  analyzeBtn: $("analyzeBtn"), manualBtn: $("manualBtn"), clearInputBtn: $("clearInputBtn"),
  status: $("status"),
  preview: $("preview"), previewText: $("previewText"), previewColor: $("previewColor"),
  saveBtn: $("saveBtn"), discardBtn: $("discardBtn"),
  cards: $("cards"), count: $("count"), empty: $("empty"),
  searchInput: $("searchInput"), categoryFilter: $("categoryFilter"), verdictFilter: $("verdictFilter"),
  exportBtn: $("exportBtn"), importBtn: $("importBtn"), importFile: $("importFile"),
  modal: $("modal"), modalBody: $("modalBody"), modalClose: $("modalClose"),
  themeSwitch: $("themeSwitch"), themeAddBtn: $("themeAddBtn"),
  themeModal: $("themeModal"), themeModalClose: $("themeModalClose"),
  themeName: $("themeName"), themeBase: $("themeBase"), themeIcon: $("themeIcon"),
  themeVars: $("themeVars"), themeFile: $("themeFile"), themeSaveBtn: $("themeSaveBtn"),
  catMgrBtn: $("catMgrBtn"), catModal: $("catModal"), catModalClose: $("catModalClose"),
  catList: $("catList"), catNewName: $("catNewName"), catNewColor: $("catNewColor"), catAddBtn: $("catAddBtn"),
  selectToggle: $("selectToggle"), selectionBar: $("selectionBar"),
  selectionCount: $("selectionCount"), synthesizeBtn: $("synthesizeBtn"),
  clearSelectionBtn: $("clearSelectionBtn"), exitSelectBtn: $("exitSelectBtn"),
  synthModal: $("synthModal"), synthModalBody: $("synthModalBody"), synthModalClose: $("synthModalClose")
};

// ---------- 主题 ----------
const BUILTIN_THEMES = [
  { id: "cosmos", name: "深空", icon: "◐" },
  { id: "paper",  name: "纸感", icon: "◯" },
  { id: "neon",   name: "霓虹", icon: "◉" },
  { id: "kraft",  name: "牛皮纸", icon: "✎" },
  { id: "mint",   name: "薄荷", icon: "❀" }
];

function injectCustomThemeStyles() {
  const customs = Store.loadCustomThemes();
  let css = "";
  for (const t of customs) {
    const sel = `html[data-theme-id="${t.id}"] body`;
    const vars = Object.entries(t.vars || {}).map(([k,v]) => `${k}: ${v};`).join(" ");
    css += `${sel} { ${vars} }\n`;
  }
  let tag = document.getElementById("custom-themes-style");
  if (!tag) {
    tag = document.createElement("style");
    tag.id = "custom-themes-style";
    document.head.appendChild(tag);
  }
  tag.textContent = css;
}

function renderThemeSwitch() {
  els.themeSwitch.innerHTML = "";
  const customs = Store.loadCustomThemes();
  const all = BUILTIN_THEMES.concat(customs.map(t => ({ id: t.id, name: t.name, icon: t.icon || "◈", base: t.base, custom: true })));
  const current = Store.loadTheme();
  for (const t of all) {
    const b = document.createElement("button");
    b.className = "theme-btn" + (t.custom ? " custom" : "") + (t.id === current ? " active" : "");
    b.dataset.theme = t.id;
    b.title = t.name + (t.custom ? "（自定义，悬停点 × 删除��" : "");
    b.innerHTML = escapeHTML(t.icon || "◈") + (t.custom ? `<span class="del-mark" data-del="${t.id}">×</span>` : "");
    els.themeSwitch.appendChild(b);
  }
}

function applyTheme(id) {
  const customs = Store.loadCustomThemes();
  const builtin = BUILTIN_THEMES.find(x => x.id === id);
  const custom = customs.find(x => x.id === id);
  if (!builtin && !custom) id = "cosmos";
  const styleBase = builtin ? id : (custom && custom.base) || "cosmos";
  document.documentElement.setAttribute("data-theme", styleBase);
  document.documentElement.setAttribute("data-theme-id", id);
  Store.saveTheme(id);
  renderThemeSwitch();
}

els.themeSwitch.addEventListener("click", (e) => {
  const del = e.target.closest("[data-del]");
  if (del) {
    e.stopPropagation();
    const id = del.getAttribute("data-del");
    if (!confirm("删除该自定义主题？")) return;
    const arr = Store.loadCustomThemes().filter(t => t.id !== id);
    Store.saveCustomThemes(arr);
    injectCustomThemeStyles();
    if (Store.loadTheme() === id) applyTheme("cosmos");
    else renderThemeSwitch();
    return;
  }
  const b = e.target.closest(".theme-btn");
  if (b) applyTheme(b.dataset.theme);
});

// ---------- 设置 ----------
function initSettings() {
  const s = Store.loadSettings();
  if (s.apiKey) els.apiKey.value = s.apiKey;
  if (s.model) els.model.value = s.model;
  if (s.proxyUrl) els.proxyUrl.value = s.proxyUrl;
  const persist = () => Store.saveSettings({
    apiKey: els.apiKey.value.trim(),
    model: els.model.value.trim(),
    proxyUrl: els.proxyUrl.value.trim()
  });
  els.apiKey.addEventListener("change", persist);
  els.model.addEventListener("change", persist);
  els.model.addEventListener("input", persist);
  els.proxyUrl.addEventListener("change", persist);
}

// ---------- 分类筛选下拉 ----------
function refreshCategoryFilter() {
  const cur = els.categoryFilter.value;
  els.categoryFilter.innerHTML = '<option value="">全部一级分类</option>';
  Store.loadCategories().forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.name; opt.textContent = c.name;
    els.categoryFilter.appendChild(opt);
  });
  if (cur) els.categoryFilter.value = cur;
}

function setStatus(msg, type) {
  els.status.textContent = msg || "";
  els.status.className = "status" + (type ? " " + type : "");
}

// ---------- 预览 ----------
let pendingParsed = null;
function showPreview(rawText) {
  pendingParsed = parseOutput(rawText);
  els.previewText.textContent = rawText;
  els.previewColor.value = getCategoryColor(pendingParsed.cat1);
  els.preview.classList.remove("hidden");
}
function hidePreview() {
  pendingParsed = null;
  els.preview.classList.add("hidden");
  els.previewText.textContent = "";
}

// ---------- 卡片渲染 ----------
function renderCards() {
  const all = Store.loadCards();
  const q = els.searchInput.value.trim().toLowerCase();
  const cf = els.categoryFilter.value;
  const vf = els.verdictFilter.value;

  const filtered = all.filter(c => {
    if (cf && c.cat1 !== cf) return false;
    if (vf && c.verdict !== vf) return false;
    if (q) {
      const hay = [c.input, c.reason, c.change, c.background, c.cat1, c.cat2, (c.tags||[]).join(" "), c.report||""].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  els.count.textContent = all.length;
  els.cards.innerHTML = "";
  els.empty.classList.toggle("hidden", filtered.length > 0);

  filtered.sort((a, b) => b.createdAt - a.createdAt);
  for (const c of filtered) {
    const node = document.createElement("article");
    node.className = "card";
    node.dataset.id = c.id;
    node.style.setProperty("--c", c.color || getCategoryColor(c.cat1));

    const date = new Date(c.createdAt);
    const dateStr = date.getFullYear() + "/" + (date.getMonth()+1) + "/" + date.getDate();
    const tagsHtml = (c.tags || []).map(t => `<span class="tag">#${escapeHTML(t)}</span>`).join("");
    const hasReport = c.report && c.report.length > 30;

    node.innerHTML = `
      <div class="toolbar">
        <input type="color" value="${c.color || getCategoryColor(c.cat1)}" data-id="${c.id}" title="更改颜色" />
        <button data-action="reset" data-id="${c.id}" title="按一级分类着色">↺</button>
        <button data-action="edit" data-id="${c.id}" title="编辑">✎</button>
        <button data-action="delete" data-id="${c.id}" title="删除">✕</button>
      </div>
      <span class="verdict ${escapeHTML(c.verdict)}">${escapeHTML(c.verdict)}</span>
      <div class="cat">${escapeHTML(c.cat1 || "未分类")}${c.cat2 ? " · " + escapeHTML(c.cat2) : ""}</div>
      <div class="body"><b>核心变化：</b>${escapeHTML(c.change)}

<b>理由：</b>${escapeHTML(c.reason)}</div>
      <div class="tags">${tagsHtml}</div>
      <div class="meta">
        <span>${dateStr}</span>
        <span class="open-hint">${hasReport ? "点击查看深度报告 →" : "点击查看详情 →"}</span>
      </div>
    `;
    els.cards.appendChild(node);
  }
}

els.cards.addEventListener("click", (e) => {
  const t = e.target;
  const action = t.getAttribute && t.getAttribute("data-action");
  const id = t.getAttribute && t.getAttribute("data-id");

  if (action || (t.type === "color")) {
    if (!id) return;
    const cards = Store.loadCards();
    const idx = cards.findIndex(c => c.id === id);
    if (idx < 0) return;
    if (action === "delete") {
      if (confirm("确认删除这张卡片？")) {
        cards.splice(idx, 1); Store.saveCards(cards); renderCards();
      }
    } else if (action === "reset") {
      cards[idx].color = getCategoryColor(cards[idx].cat1);
      Store.saveCards(cards); renderCards();
    } else if (action === "edit") {
      openModal(id, true);
    }
    return;
  }

  const cardEl = t.closest && t.closest(".card");
  if (cardEl && cardEl.dataset.id) openModal(cardEl.dataset.id, false);
});

els.cards.addEventListener("input", (e) => {
  if (e.target.type !== "color") return;
  const id = e.target.getAttribute("data-id");
  const cards = Store.loadCards();
  const idx = cards.findIndex(c => c.id === id);
  if (idx < 0) return;
  cards[idx].color = e.target.value;
  Store.saveCards(cards); renderCards();
});

// ---------- 详情弹窗（查看 / 编辑两态） ----------
let modalState = { id: null, edit: false };

function openModal(id, edit) {
  const c = Store.loadCards().find(x => x.id === id);
  if (!c) return;
  modalState = { id, edit: !!edit };
  if (edit) renderModalEdit(c); else renderModalView(c);
  els.modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  els.modal.classList.add("hidden");
  document.body.style.overflow = "";
  modalState = { id: null, edit: false };
}

function renderModalView(c) {
  const date = new Date(c.createdAt).toLocaleString();
  const tagsHtml = (c.tags || []).map(t => `<span class="tag">#${escapeHTML(t)}</span>`).join(" ");
  const accent = c.color || getCategoryColor(c.cat1);
  els.modalBody.style.setProperty("--c", accent);
  els.modalBody.innerHTML = `
    <div class="modal-edit-actions">
      <button data-modal-action="edit" class="primary">✎ 编辑</button>
    </div>
    <header class="modal-head">
      <div>
        <span class="verdict ${escapeHTML(c.verdict)}">${escapeHTML(c.verdict)}</span>
        <span class="cat-pill">${escapeHTML(c.cat1 || "未分类")}${c.cat2 ? " · " + escapeHTML(c.cat2) : ""}</span>
      </div>
      <div class="modal-meta">${date}</div>
    </header>
    <section class="modal-section">
      <h4>原始事件</h4>
      <div class="quote">${escapeHTML(c.input || "（无）")}</div>
    </section>
    <section class="modal-section">
      <h4>判定卡</h4>
      <div class="kv"><b>理由：</b>${escapeHTML(c.reason)}</div>
      <div class="kv"><b>核心变化：</b>${escapeHTML(c.change)}</div>
      <div class="kv"><b>背景/值得想：</b>${escapeHTML(c.background)}</div>
      <div class="kv tags-line">${tagsHtml}</div>
    </section>
    ${c.report ? `
    <section class="modal-section report">
      ${renderMarkdown(c.report)}
    </section>` : `
    <section class="modal-section">
      <div class="hint">这张卡片没有深度报告。可以点上方"编辑"补充。</div>
    </section>`}
  `;
}

function renderModalEdit(c) {
  const accent = c.color || getCategoryColor(c.cat1);
  els.modalBody.style.setProperty("--c", accent);
  const cats = Store.loadCategories();
  const catOptions = cats.map(x => `<option value="${escapeHTML(x.name)}" ${x.name === c.cat1 ? "selected" : ""}>${escapeHTML(x.name)}</option>`).join("");
  // 若卡片现有 cat1 不在分类列表中，仍提供该项以免丢失
  const extraCat = (c.cat1 && !cats.find(x => x.name === c.cat1)) ? `<option value="${escapeHTML(c.cat1)}" selected>${escapeHTML(c.cat1)}（已删除）</option>` : "";

  els.modalBody.innerHTML = `
    <div class="modal-edit-actions">
      <button data-modal-action="save" class="primary">✓ 保存</button>
      <button data-modal-action="cancel">取消</button>
    </div>
    <h3 style="margin:0 0 16px;">编辑卡片</h3>
    <div class="edit-grid">
      <div class="edit-row">
        <div class="edit-field">
          <label>判定</label>
          <select id="ed-verdict">
            <option value="达标" ${c.verdict==="达标"?"selected":""}>达标</option>
            <option value="待观察" ${c.verdict==="待观察"?"selected":""}>待观察</option>
            <option value="不达标" ${c.verdict==="不达标"?"selected":""}>不达标</option>
          </select>
        </div>
        <div class="edit-field">
          <label>一级分类</label>
          <select id="ed-cat1">${extraCat}${catOptions}</select>
        </div>
        <div class="edit-field">
          <label>二级分类</label>
          <input id="ed-cat2" type="text" value="${escapeHTML(c.cat2 || '')}" />
        </div>
        <div class="edit-field" style="flex:0 0 auto;">
          <label>卡片颜色</label>
          <input id="ed-color" type="color" value="${accent}" style="height:38px; padding:2px;" />
        </div>
      </div>
      <div class="edit-field">
        <label>原始事件</label>
        <textarea id="ed-input" rows="3">${escapeHTML(c.input || '')}</textarea>
      </div>
      <div class="edit-field">
        <label>理由</label>
        <textarea id="ed-reason" rows="2">${escapeHTML(c.reason || '')}</textarea>
      </div>
      <div class="edit-field">
        <label>核心变化</label>
        <textarea id="ed-change" rows="2">${escapeHTML(c.change || '')}</textarea>
      </div>
      <div class="edit-field">
        <label>背景/值得想</label>
        <textarea id="ed-background" rows="2">${escapeHTML(c.background || '')}</textarea>
      </div>
      <div class="edit-field">
        <label>趋势标签（回车或逗号添加）</label>
        <div class="tag-editor" id="ed-tags-editor">
          <input id="ed-tag-input" type="text" placeholder="输入标签后回车" />
        </div>
      </div>
      <div class="edit-field">
        <label>深度报告（Markdown）</label>
        <textarea id="ed-report" class="report-area">${escapeHTML(c.report || '')}</textarea>
      </div>
    </div>
  `;
  initTagEditor(c.tags || []);
}

// 标签胶囊编辑器
let editTags = [];
function initTagEditor(initial) {
  editTags = initial.slice();
  const editor = $("ed-tags-editor");
  const input = $("ed-tag-input");
  function render() {
    editor.querySelectorAll(".chip").forEach(n => n.remove());
    editTags.forEach((t, i) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.innerHTML = `#${escapeHTML(t)} <button data-i="${i}" type="button">×</button>`;
      editor.insertBefore(chip, input);
    });
  }
  editor.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) { input.focus(); return; }
    editTags.splice(+b.dataset.i, 1);
    render();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const v = input.value.trim().replace(/^#/, "");
      if (v && !editTags.includes(v)) { editTags.push(v); render(); }
      input.value = "";
    } else if (e.key === "Backspace" && !input.value && editTags.length) {
      editTags.pop(); render();
    }
  });
  input.addEventListener("blur", () => {
    const v = input.value.trim().replace(/^#/, "");
    if (v && !editTags.includes(v)) { editTags.push(v); render(); }
    input.value = "";
  });
  render();
}

els.modalBody.addEventListener("click", (e) => {
  const action = e.target.getAttribute && e.target.getAttribute("data-modal-action");
  if (!action) return;
  if (action === "edit") {
    const c = Store.loadCards().find(x => x.id === modalState.id);
    if (c) { modalState.edit = true; renderModalEdit(c); }
  } else if (action === "cancel") {
    const c = Store.loadCards().find(x => x.id === modalState.id);
    if (c) { modalState.edit = false; renderModalView(c); }
  } else if (action === "save") {
    saveEditedCard();
  }
});

function saveEditedCard() {
  const cards = Store.loadCards();
  const idx = cards.findIndex(x => x.id === modalState.id);
  if (idx < 0) return;
  const c = cards[idx];
  c.verdict = $("ed-verdict").value;
  c.cat1 = $("ed-cat1").value.trim();
  c.cat2 = $("ed-cat2").value.trim();
  c.color = $("ed-color").value;
  c.input = $("ed-input").value.trim();
  c.reason = $("ed-reason").value.trim();
  c.change = $("ed-change").value.trim();
  c.background = $("ed-background").value.trim();
  c.tags = editTags.slice();
  c.report = $("ed-report").value;
  c.updatedAt = Date.now();
  Store.saveCards(cards);
  modalState.edit = false;
  renderModalView(c);
  renderCards();
}

els.modalClose.addEventListener("click", closeModal);
els.modal.addEventListener("click", (e) => { if (e.target === els.modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!els.modal.classList.contains("hidden")) closeModal();
    if (!els.catModal.classList.contains("hidden")) closeCatModal();
  }
});

// ---------- 分类管理弹窗 ----------
function openCatModal() {
  renderCatList();
  els.catModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeCatModal() {
  els.catModal.classList.add("hidden");
  document.body.style.overflow = "";
}
function renderCatList() {
  const cats = Store.loadCategories();
  const cards = Store.loadCards();
  const counts = {};
  cards.forEach(c => { if (c.cat1) counts[c.cat1] = (counts[c.cat1] || 0) + 1; });
  els.catList.innerHTML = "";
  cats.forEach((c, i) => {
    const row = document.createElement("div");
    row.className = "cat-row";
    row.innerHTML = `
      <span class="swatch" style="background:${c.color}"></span>
      <input type="text" value="${escapeHTML(c.name)}" data-i="${i}" data-field="name" maxlength="16" />
      <input type="color" value="${c.color}" data-i="${i}" data-field="color" />
      <span class="count-badge">${counts[c.name] || 0} 张</span>
      <button class="ghost" data-cat-action="delete" data-i="${i}">删除</button>
    `;
    els.catList.appendChild(row);
  });
}

els.catList.addEventListener("change", (e) => {
  const t = e.target;
  const i = +t.getAttribute("data-i");
  const field = t.getAttribute("data-field");
  if (isNaN(i) || !field) return;
  const cats = Store.loadCategories();
  if (!cats[i]) return;
  if (field === "name") {
    const newName = t.value.trim();
    if (!newName) { renderCatList(); return; }
    const oldName = cats[i].name;
    if (cats.some((x, j) => j !== i && x.name === newName)) {
      alert("分类名重���"); renderCatList(); return;
    }
    cats[i].name = newName;
    // 同步已有卡片
    const cards = Store.loadCards();
    cards.forEach(c => { if (c.cat1 === oldName) c.cat1 = newName; });
    Store.saveCards(cards);
  } else if (field === "color") {
    cats[i].color = t.value;
    // 重置使用默认色的卡片颜色
    const cards = Store.loadCards();
    cards.forEach(c => { if (c.cat1 === cats[i].name && (!c.color || c.color.toLowerCase() === ("#"+t.value.replace(/^#/,"")).toLowerCase().slice(0,7))) { /* 不强改 */ } });
    Store.saveCards(cards);
  }
  Store.saveCategories(cats);
  refreshCategoryFilter();
  renderCatList();
  renderCards();
});

els.catList.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-cat-action]");
  if (!b) return;
  const i = +b.getAttribute("data-i");
  const cats = Store.loadCategories();
  if (!cats[i]) return;
  const cards = Store.loadCards();
  const used = cards.filter(c => c.cat1 === cats[i].name).length;
  let msg = `确认删除分类"${cats[i].name}"？`;
  if (used) msg += `\n\n有 ${used} 张���片仍归在此分类下，删除后这些卡片的"一级分类"会保留为该名字（仅过滤下拉中不再显示）。`;
  if (!confirm(msg)) return;
  cats.splice(i, 1);
  Store.saveCategories(cats);
  refreshCategoryFilter();
  renderCatList();
  renderCards();
});

els.catAddBtn.addEventListener("click", () => {
  const name = els.catNewName.value.trim();
  const color = els.catNewColor.value;
  if (!name) { els.catNewName.focus(); return; }
  const cats = Store.loadCategories();
  if (cats.some(x => x.name === name)) { alert("分类名已存在"); return; }
  cats.push({ name, color });
  Store.saveCategories(cats);
  els.catNewName.value = "";
  els.catNewColor.value = "#7c5cff";
  refreshCategoryFilter();
  renderCatList();
});

els.catMgrBtn.addEventListener("click", openCatModal);
els.catModalClose.addEventListener("click", closeCatModal);
els.catModal.addEventListener("click", (e) => { if (e.target === els.catModal) closeCatModal(); });

// ---------- 其它绑定 ----------
els.settingsBtn.addEventListener("click", () => els.settingsPanel.classList.toggle("hidden"));

els.analyzeBtn.addEventListener("click", async () => {
  const text = els.eventInput.value.trim();
  if (!text) { setStatus("请先粘贴一条新鲜事", "error"); return; }
  setStatus("空间站雷达扫描中（生成判定卡 + 深度报告，可能耗时 10-30 秒）…");
  els.analyzeBtn.disabled = true;
  try {
    const out = await callClaude(text);
    showPreview(out);
    setStatus("判定完成，可以编辑后『收录』", "success");
  } catch (err) {
    setStatus(err.message || String(err), "error");
  } finally {
    els.analyzeBtn.disabled = false;
  }
});

els.manualBtn.addEventListener("click", () => {
  const text = els.eventInput.value.trim();
  if (!text) { setStatus("请把按格式书写的判定结果粘贴到上方输入框", "error"); return; }
  if (!text.includes("【判定】")) { setStatus("看起来不像判定输出，请粘贴包含【判定】等字段的完整文本", "error"); return; }
  showPreview(text);
  setStatus("已载入预览，可编辑后再收录", "success");
});

els.clearInputBtn.addEventListener("click", () => { els.eventInput.value = ""; setStatus(""); });

els.saveBtn.addEventListener("click", () => {
  if (!pendingParsed) return;
  const edited = els.previewText.textContent;
  const parsed = parseOutput(edited);
  const card = {
    id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
    createdAt: Date.now(),
    input: els.eventInput.value.trim(),
    verdict: parsed.verdict,
    reason: parsed.reason,
    change: parsed.change,
    background: parsed.background,
    cat1: parsed.cat1,
    cat2: parsed.cat2,
    tags: parsed.tags,
    report: parsed.report,
    color: els.previewColor.value,
    raw: edited
  };
  const cards = Store.loadCards();
  cards.unshift(card);
  Store.saveCards(cards);
  hidePreview();
  els.eventInput.value = "";
  setStatus("已收录到空间站 ✓", "success");
  renderCards();
});

els.discardBtn.addEventListener("click", () => { hidePreview(); setStatus(""); });

els.searchInput.addEventListener("input", renderCards);
els.categoryFilter.addEventListener("change", renderCards);
els.verdictFilter.addEventListener("change", renderCards);

els.exportBtn.addEventListener("click", () => {
  const data = JSON.stringify({
    cards: Store.loadCards(),
    categories: Store.loadCategories()
  }, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "station_" + new Date().toISOString().slice(0,10) + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
});

els.importBtn.addEventListener("click", () => els.importFile.click());
els.importFile.addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const txt = await f.text();
    const data = JSON.parse(txt);
    let arr, cats;
    if (Array.isArray(data)) { arr = data; }
    else { arr = data.cards || []; cats = data.categories; }
    if (!Array.isArray(arr)) throw new Error("文件格式错误");
    const cur = Store.loadCards();
    const ids = new Set(cur.map(c => c.id));
    let added = 0;
    for (const c of arr) if (!ids.has(c.id)) { cur.push(c); added++; }
    Store.saveCards(cur);
    if (Array.isArray(cats) && cats.length) {
      const curCats = Store.loadCategories();
      const names = new Set(curCats.map(x => x.name));
      for (const x of cats) if (!names.has(x.name)) curCats.push(x);
      Store.saveCategories(curCats);
      refreshCategoryFilter();
    }
    renderCards();
    setStatus("导入完成：新增 " + added + " 张卡片", "success");
  } catch (err) {
    setStatus("导入失败：" + err.message, "error");
  } finally {
    els.importFile.value = "";
  }
});

// ---------- 启动 ----------
injectCustomThemeStyles();
applyTheme(Store.loadTheme());
initSettings();
refreshCategoryFilter();
renderCards();

// ---------- 自定义主题导入 ----------
els.themeAddBtn.addEventListener("click", () => {
  els.themeName.value = "";
  els.themeIcon.value = "◈";
  els.themeVars.value = "";
  els.themeFile.value = "";
  els.themeModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
});
els.themeModalClose.addEventListener("click", () => {
  els.themeModal.classList.add("hidden"); document.body.style.overflow = "";
});
els.themeModal.addEventListener("click", (e) => {
  if (e.target === els.themeModal) { els.themeModal.classList.add("hidden"); document.body.style.overflow = ""; }
});

els.themeFile.addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const txt = await f.text();
    if (f.name.endsWith(".css")) {
      // 简易 CSS → JSON：提取所有 --xxx: yyy;
      const map = {};
      txt.replace(/(--[\w-]+)\s*:\s*([^;]+);/g, (_, k, v) => { map[k] = v.trim(); });
      els.themeVars.value = JSON.stringify(map, null, 2);
    } else {
      // 尝试解析 JSON
      const obj = JSON.parse(txt);
      if (obj && obj.vars) {
        if (obj.name) els.themeName.value = obj.name;
        if (obj.icon) els.themeIcon.value = obj.icon;
        if (obj.base) els.themeBase.value = obj.base;
        els.themeVars.value = JSON.stringify(obj.vars, null, 2);
      } else {
        els.themeVars.value = JSON.stringify(obj, null, 2);
      }
    }
  } catch (err) {
    alert("读取失败：" + err.message);
  }
});

els.themeSaveBtn.addEventListener("click", () => {
  const name = els.themeName.value.trim();
  if (!name) { alert("请填主题名"); return; }
  let vars = {};
  const varsText = els.themeVars.value.trim();
  if (varsText) {
    try { vars = JSON.parse(varsText); }
    catch (err) { alert("CSS 变量 JSON 解析失败：" + err.message); return; }
    if (typeof vars !== "object" || Array.isArray(vars)) { alert("变量应为对象"); return; }
  }
  const id = "custom-" + Date.now().toString(36) + Math.random().toString(36).slice(2,4);
  const theme = {
    id, name,
    icon: (els.themeIcon.value.trim() || "◈").slice(0, 2),
    base: els.themeBase.value,
    vars
  };
  const arr = Store.loadCustomThemes();
  arr.push(theme);
  Store.saveCustomThemes(arr);
  injectCustomThemeStyles();
  applyTheme(id);
  els.themeModal.classList.add("hidden");
  document.body.style.overflow = "";
});

// ---------- 多选 ----------
const Selection = {
  active: false,
  ids: new Set(),
  toggleMode() {
    this.active = !this.active;
    document.body.classList.toggle("select-mode", this.active);
    els.selectToggle.classList.toggle("active", this.active);
    els.selectToggle.innerHTML = this.active ? "☑ 多选中" : "☐ 选择";
    if (!this.active) { this.ids.clear(); }
    this.refreshBar();
    renderCards();
  },
  toggleId(id) {
    if (this.ids.has(id)) this.ids.delete(id);
    else this.ids.add(id);
    this.refreshBar();
    const el = els.cards.querySelector(`.card[data-id="${id}"]`);
    if (el) el.classList.toggle("selected", this.ids.has(id));
  },
  clear() {
    this.ids.clear();
    els.cards.querySelectorAll(".card.selected").forEach(n => n.classList.remove("selected"));
    this.refreshBar();
  },
  refreshBar() {
    els.selectionCount.textContent = this.ids.size;
    const show = this.active && this.ids.size > 0;
    els.selectionBar.classList.toggle("hidden", !show);
    els.synthesizeBtn.disabled = this.ids.size < 2;
    els.synthesizeBtn.style.opacity = this.ids.size < 2 ? 0.5 : 1;
  }
};

els.selectToggle.addEventListener("click", () => Selection.toggleMode());
els.clearSelectionBtn.addEventListener("click", () => Selection.clear());
els.exitSelectBtn.addEventListener("click", () => Selection.toggleMode());

// 在多选模式下，点击卡片切换选中状态而非打开弹窗
function isSelectMode() { return Selection.active; }

// 渲染后给已选卡片标记
const _origRenderCards = renderCards;
function paintSelected() {
  for (const id of Selection.ids) {
    const el = els.cards.querySelector(`.card[data-id="${id}"]`);
    if (el) el.classList.add("selected");
  }
}
// 监听 cards 容器变化（每次 renderCards 后会清空再填充）
const _obs = new MutationObserver(() => { if (Selection.active) paintSelected(); });
_obs.observe(els.cards, { childList: true });

// 在 cards click handler 之前拦截：把选择模式下的点击转为切换
els.cards.addEventListener("click", (e) => {
  if (!Selection.active) return;
  if (e.target.closest("[data-action]") || e.target.type === "color") return;
  const cardEl = e.target.closest(".card");
  if (!cardEl) return;
  e.stopImmediatePropagation();
  Selection.toggleId(cardEl.dataset.id);
}, true);  // 捕获阶段，优先级高于��有 handler

// ---------- 合并洞察 ----------
const SYNTH_PROMPT = `你是趋势洞察分析师。用户会给你 2 张或更多"新鲜事归档卡"（每张卡都包含：原始事件 / 判定 / 核心变化 / 背景 / 一级二级分类 / 趋势标签 / 可能附带的��度报告）。

你的任务是横向对比、抽取它们的共通点和趋势信号，给出可继续延展研究的方向。

要求：中文；不编造没有依据的判断；不写新闻通稿口吻；不堆砌空泛大词；如果各卡片之间联系微弱，要直说"信号尚弱"而不是强行拼凑。

严格按以下 Markdown 格式输出，不要任何额外说明：

# 合集趋势洞察

## 1. 一句话概括
用一句话点出这组卡片共同指向的趋势主线。

## 2. 共通点
- **共同涉及的群体：**
- **共同涉及的领域：**
- **共同的行为/心态变化：**
- **共同的背景驱动因素：**（从经济 / 技术 / 平台 / 代际观念 / 情绪 / 产业 / 社交 / 城市 / 政策 / 消费心理 中选 2-4 项）

## 3. 共同反映的趋势
**趋势公式：** ____ 群体，在 ____ 领域，正在从「____」转向「____」。
然后用 2-3 句解释为什么这些零散事件其实是同一件事的不同切面。

## 4. 差异与张力
不强行求同。指出这些卡片之间最值得注意的差异、矛盾或张力点，1-3 条即可。如果没有���显差异，写"基本一致，差异不显著"。

## 5. 信号强度判断
- **当前信号强度：** 弱 / 中 / 强（给出判断词）
- **理由：** 1-2 句，结合样本数量、时间跨度、人群��样性等。

## 6. 继续关注的方向
列出 4-6 个值得继续观察/补充的问题或角度。要具体，能直接转化为下一步的搜索查询、问卷题目或访谈问题。每条以"-"开头。

## 7. 可能的衍生机会
- **对内容创作者：** 一句话
- **对品牌或产品：** 一句话
- **对研究者/观察者：** 一句话`;

async function callSynthesize(cards) {
  const s = Store.loadSettings();
  if (!s.apiKey) throw new Error("请先在 ⚙ 设置 中填入 API Key");
  const base = (s.proxyUrl && s.proxyUrl.trim()) || "https://api.anthropic.com";
  const url = base.replace(/\/+$/, "") + "/v1/messages";

  const payload = cards.map((c, i) => {
    return `【卡片 ${i+1}】
- 原始事件：${c.input || "（无）"}
- 判定：${c.verdict}
- 一级分类：${c.cat1 || "（无）"}  二级分类：${c.cat2 || "（无）"}
- 核心变化：${c.change || "（无）"}
- 理由：${c.reason || "（无）"}
- 背景/值得想：${c.background || "（无）"}
- 趋势标签：${(c.tags||[]).map(t=>"#"+t).join(" ") || "（无��"}
${c.report ? "- 深度报告摘录：\n" + c.report.slice(0, 1200) : ""}`;
  }).join("\n\n---\n\n");

  const userText = `以下是 ${cards.length} 张归档卡。请按系统提示的格式合成"合集趋势洞察"。\n\n${payload}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": s.apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify({
      model: (s.model && s.model.trim()) || "claude-3-5-sonnet-20241022",
      max_tokens: 2500,
      system: SYNTH_PROMPT,
      messages: [{ role: "user", content: userText }]
    })
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error("API 调用失败 " + res.status + "：" + t.slice(0, 300));
  }
  const data = await res.json();
  const text = (data.content || []).map(b => b.text || "").join("").trim();
  if (!text) throw new Error("API 返回为空");
  return text;
}

let lastSynth = null;
els.synthesizeBtn.addEventListener("click", async () => {
  const ids = Array.from(Selection.ids);
  if (ids.length < 2) return;
  const all = Store.loadCards();
  const picked = ids.map(id => all.find(c => c.id === id)).filter(Boolean);
  openSynthModal(`<div style="padding:40px; text-align:center; color:var(--muted);">
    🛰 空间站正在对比 ${picked.length} 张卡片，提炼趋势线索…<br>
    <small>预计 15-30 秒</small>
  </div>`);
  els.synthesizeBtn.disabled = true;
  try {
    const out = await callSynthesize(picked);
    lastSynth = { md: out, cardIds: ids, picked };
    renderSynthResult(out, picked);
  } catch (err) {
    openSynthModal(`<div style="padding:30px; color:var(--bad);">
      ❌ ${escapeHTML(err.message || String(err))}
    </div>`);
  } finally {
    els.synthesizeBtn.disabled = false;
  }
});

function openSynthModal(html) {
  els.synthModalBody.innerHTML = html;
  els.synthModalBody.style.setProperty("--c", "var(--accent)");
  els.synthModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}
function closeSynthModal() {
  els.synthModal.classList.add("hidden");
  document.body.style.overflow = "";
}
els.synthModalClose.addEventListener("click", closeSynthModal);
els.synthModal.addEventListener("click", (e) => { if (e.target === els.synthModal) closeSynthModal(); });

function renderSynthResult(md, picked) {
  const cardsHtml = picked.map(c => `<span class="tag" style="background:${c.color || getCategoryColor(c.cat1)}; border-color:transparent; color:#fff;">${escapeHTML((c.input||"").slice(0,18) || c.cat1 || "卡片")}…</span>`).join(" ");
  openSynthModal(`
    <div class="modal-edit-actions">
      <button data-synth-action="save" class="primary">📌 保存为合集卡</button>
      <button data-synth-action="copy">⧉ ���制</button>
    </div>
    <h3 style="margin:0 0 10px;">合集趋势洞察</h3>
    <div style="margin-bottom:14px; font-size:12px; color:var(--muted);">基于 ${picked.length} 张卡片：${cardsHtml}</div>
    <section class="modal-section report">${renderMarkdown(md)}</section>
  `);
}

els.synthModalBody.addEventListener("click", async (e) => {
  const action = e.target.getAttribute && e.target.getAttribute("data-synth-action");
  if (!action || !lastSynth) return;
  if (action === "copy") {
    try {
      await navigator.clipboard.writeText(lastSynth.md);
      e.target.textContent = "✓ 已复制";
      setTimeout(() => { e.target.textContent = "⧉ 复制"; }, 1500);
    } catch { alert("复制失败，请手动选中文本"); }
  } else if (action === "save") {
    // 保存为一张特殊卡片
    const head = (lastSynth.md.match(/##\s*1\.\s*一句话概括\s*\n([^\n#]+)/) || [,""])[1].trim();
    const tags = Array.from(new Set(lastSynth.picked.flatMap(c => c.tags || []))).slice(0, 6);
    const card = {
      id: "syn_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      createdAt: Date.now(),
      input: "【合集洞察】基于 " + lastSynth.picked.length + " 张卡片",
      verdict: "达标",
      reason: "由多张卡片合并提炼的趋势信号。",
      change: head || "（见深度报告）",
      background: "包含卡片 ID：" + lastSynth.cardIds.join(", "),
      cat1: "趋势合集",
      cat2: "多卡合并",
      tags,
      report: lastSynth.md,
      color: "#a78bfa",
      raw: lastSynth.md,
      synthesis: { sourceIds: lastSynth.cardIds.slice() }
    };
    // 确保"趋势合集"分类存在
    const cats = Store.loadCategories();
    if (!cats.find(x => x.name === "趋势合集")) {
      cats.push({ name: "趋势合集", color: "#a78bfa" });
      Store.saveCategories(cats);
      refreshCategoryFilter();
    }
    const all = Store.loadCards();
    all.unshift(card);
    Store.saveCards(all);
    e.target.textContent = "✓ 已保存到归档";
    e.target.disabled = true;
    renderCards();
  }
});
