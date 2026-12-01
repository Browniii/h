/* 靜態頁：網站架構 / GitHub 資源 / 資料來源 */
window.TS = window.TS || {};
window.TS.staticPages = {
  about: {
    eyebrow: 'ARCHITECTURE', title: '網站架構與資料結構',
    html: `
<h2>1. 技術選型</h2>
<p><strong>目前實作：純 HTML／CSS／原生 JavaScript 的單頁應用（SPA），零依賴、零建置。</strong>理由：可直接部署到 GitHub Pages、iOS Safari 載入極快、內容（data/*.js）與引擎（js/app.js）完全分離，非工程師也能新增卷數與資訊框。</p>
<p>當內容成長到全 23 卷（約 115 頁、上千個資訊框）時，建議遷移到 <strong>Vite + React（或 Astro）</strong>：資料改為 JSON／Markdown，於建置時產生全文索引與每頁的靜態 HTML（利於 SEO 與分享預覽），資訊框資料庫可依卷數分檔、按需載入。現有資料結構已按此規劃，遷移時可原樣沿用。</p>
<table class="simple"><tr><th>層</th><th>現在</th><th>擴充建議</th></tr>
<tr><td>路由</td><td>Hash router（#/read/1/1、#/e/rimuru）</td><td>React Router／Astro 檔案路由</td></tr>
<tr><td>資料</td><td>data/*.js（window.TS）</td><td>JSON／MDX＋建置期驗證（zod）</td></tr>
<tr><td>搜尋</td><td>記憶體內子字串索引</td><td>Fuse.js 或 Pagefind（靜態全文索引）</td></tr>
<tr><td>時間軸</td><td>自製（pointer events 縮放・拖曳）</td><td>vis-timeline</td></tr>
<tr><td>技能樹／關係圖</td><td>自製 SVG＋決定性力導向</td><td>Cytoscape.js／d3-force</td></tr>
<tr><td>離線</td><td>Service Worker（sw.js）</td><td>Workbox</td></tr></table>

<h2>2. 檔案結構</h2>
<div class="code">index.html            ← App shell（頂欄、底部分頁列、Bottom Sheet、搜尋面板）
css/style.css         ← 設計系統（魔王紫／史萊姆藍／金；深淺色；iOS safe-area）
js/app.js             ← 引擎：路由、資訊框、搜尋、時間軸、技能樹、關係圖、比較、收藏
data/images.js        ← 官方圖片登錄表（全部 hotlink 官方來源＋版權標示）
data/entities.js      ← 中央資訊框資料庫（第 1 卷）
data/works.js         ← 外傳・動畫・遊戲資訊框
data/volumes.js       ← 23 卷索引（官方簡介中譯、ISBN、發售日）
data/pages-v01.js     ← 第 1 卷 5 頁正文
data/timeline.js      ← 時間軸節點
data/graphs.js        ← 技能樹／關係圖
data/static.js        ← 本頁等靜態內容</div>

<h2>3. 中央資訊框資料庫（JSON 結構範例）</h2>
<p>每個資訊框集中定義一次，正文用 <code>{{id}}</code> 或 <code>{{id|顯示文字}}</code> 引用；資訊框內的說明也能再引用其他資訊框，形成巢狀探索（Bottom Sheet 內有麵包屑與返回）。</p>
<div class="code">{
  "predator": {
    "type": "skill",                       // character|skill|place|item|race|concept|event|work|organization
    "name": "捕食者",
    "ja": "捕食者（ほしょくしゃ）",
    "en": "Predator",
    "aliases": ["捕食"],
    "tags": ["獨有技能", "初始技能"],
    "summary": "把對象吞入體內…",
    "desc": ["官方用語集：…", "權能可整理為…{{great-sage}}…"],   // ≥200字，可內嵌連結
    "facts": [["分類", "獨有技能"], ["進化（劇透）", "第2卷 → {{gluttony}}"]],
    "imgs": ["ep1-3", "ep2-4"],          // 指向 images 登錄表（皆為官方圖）
    "related": ["great-sage", "mimicry", "gluttony"],
    "firstVol": 1,
    "spoilerVol": null,                   // >使用者劇透上限時自動模糊
    "confuse": "讀者常混淆…",              // 黃色「?」框
    "versions": "動畫／WEB版差異…",         // 藍色「⇄」框
    "sources": [{ "label": "官方入口網站 KEYWORD", "url": "https://www.ten-sura.com/keyword" }]
  }
}</div>
<p>圖片登錄表：</p>
<div class="code">{ "ep1-3": { "src": "https://www.ten-sura.com/…/story/no1/img3.jpg",
            "caption": "在封印洞窟水中醒來的史萊姆｜TV動畫第1期 第1話劇照",
            "credit": "© 川上泰樹・伏瀬・講談社／転スラ製作委員会",
            "source": "https://www.ten-sura.com/anime/tensura/story/no1",
            "fit": "cover" } }</div>
<p>正文頁面：</p>
<div class="code">{ "id": "v01p1", "vol": 1, "page": 1, "title": "死亡，與世界之聲",
  "blocks": [ { "t": "h", "text": "…" },
              { "t": "p", "text": "…{{world-voice}}…" },
              { "t": "fig", "img": "ep1-1", "caption": "…" },
              { "t": "callout", "kind": "confuse", "src": "main", "title": "…", "text": "…" },
              { "t": "skills", "ids": ["great-sage", "predator"] } ],
  "timeline": ["ev-death", "ev-reborn"], "sources": [ … ] }</div>
<p>時間軸節點：<code>{ id, order, vol, page, type, when, title, desc, ents[] }</code>；技能樹：<code>nodes{ id, group, col, row, tier, label, ja, vol, ent }＋edges{ from, to, label }</code>。</p>

<h2>4. 每卷撰寫流程（品質規範）</h2>
<ol>
<li><strong>一手資料優先</strong>：GCノベルズ官方簡介（gcnovels.jp/book/…）、官方入口網站 KEYWORD 用語集與 CHARACTER、動畫官方劇照、小説家になろう WEB 版（版本比較）。</li>
<li><strong>交叉比對</strong>：小說本文 ↔ 公式設定資料集（8.5／13.5）↔ 官方用語集 ↔ 社群共識。</li>
<li><strong>標註可信度</strong>：<span class="badge-src main">主線較接近</span><span class="badge-src other">其他版本</span><span class="badge-src community">社群主流說法</span>。</li>
<li><strong>每頁 ≥1000 字</strong>，寫完後掃描所有可能令讀者疑惑的名詞並建立資訊框（≥200 字、至少 1 張官方圖）。</li>
<li><strong>圖片</strong>：優先使用官方圖（動畫劇照、角色立繪、書影）；動畫尚未登場的角色與概念，使用 Tensura Wiki 該條目本身所用的小說插圖・漫畫・動畫截圖（標示「非官方」），並逐一比對縮圖確認對應正確。絕不使用 AI 生成圖。每張圖附版權與來源連結。</li>
<li><strong>自動連結</strong>：正文中只要出現資訊框的完整名稱或別名，就自動變成可點擊的連結，前面附上小圓圈頭像（同一段落只連結第一次出現）。</li>
<li>更新時間軸、技能樹、關係圖節點，並設定 <code>spoilerVol</code>。</li></ol>

<h2>5. iOS 優化重點</h2>
<ul><li><code>viewport-fit=cover</code>＋<code>env(safe-area-inset-*)</code>，瀏海與 Home 指示條不遮擋。</li>
<li>所有觸控目標 ≥44px；Bottom Sheet 支援下滑關閉；<code>overscroll-behavior</code> 防止背景跟著捲動。</li>
<li>輸入框字級 16px（避免 iOS 自動放大）；<code>-webkit-overflow-scrolling: touch</code>；<code>prefers-reduced-motion</code> 時關閉動畫。</li>
<li>可「加入主畫面」以全螢幕 PWA 方式使用（manifest＋Service Worker）。</li></ul>
<h2>6. 視覺設計：大賢者技能視窗</h2>
<p>整站以作品中的「技能／系統訊息介面」為概念：每個區塊是帶切角與解析青光線的系統視窗，資訊框是一次「解析鑑定」（開啟時有掃描線與「解。」打字效果），通知以《告。》呈現，技能獲得以《確認しました》列出。標題使用 Noto Serif TC（明朝體，呼應官方網站的 Shippori Mincho），正文使用 Noto Sans TC。</p>
<p>設計過程參考的線上技能（Agent Skills）：</p>
<table class="simple">
<tr><th>技能</th><th>採用的原則</th></tr>
<tr><td><a href="https://github.com/anthropics/skills/tree/main/skills/frontend-design" target="_blank" rel="noopener">anthropics/skills — frontend-design</a></td><td>從題材本身取得視覺語言、先規劃再自我審查、避免模板化（全大寫標籤、emoji 圖示、千篇一律的卡片）、只保留一個有意義的動效時刻。</td></tr>
<tr><td><a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill" target="_blank" rel="noopener">nextlevelbuilder/ui-ux-pro-max-skill</a></td><td>參考其資料庫中的 HUD／Sci-Fi FUI 與遊戲類配色、優先順序規則（對比 4.5:1、觸控 44px、避免版面位移、SVG 圖示取代 emoji、底部導覽 ≤5）。</td></tr>
<tr><td><a href="https://github.com/erkamyaman/unslop-anything" target="_blank" rel="noopener">erkamyaman/unslop-anything</a></td><td>「不要用一種模板換另一種模板」、不改動常用控制項位置、不捏造數據。</td></tr>
</table>`
  },
  resources: {
    eyebrow: 'OPEN SOURCE', title: 'GitHub 開源資源',
    html: `
<p>以下為以 GitHub API 搜尋「tensura／Tensei Shitara Slime／slime isekai」後實際找到、且與本站功能相關的公開倉庫（2026-11 檢索）。<strong>本站沒有直接複製任何倉庫的程式碼或資料</strong>；表中列出可借鑑之處。授權條款請以各倉庫為準。</p>
<table class="simple">
<tr><th>倉庫</th><th>內容</th><th>可借鑑之處</th></tr>
<tr><td><a href="https://github.com/KartoffelChipss/TensuraMap" target="_blank" rel="noopener">KartoffelChipss/TensuraMap</a></td><td>轉スラ世界的互動地圖（網站 tensura.j4n.net）</td><td>地點資訊框可加「在地圖上查看」連結；地圖互動（縮放/標記）的實作方式。</td></tr>
<tr><td><a href="https://github.com/jianmingyong/SlimeIMWiki" target="_blank" rel="noopener">jianmingyong/SlimeIMWiki</a></td><td>手遊《SLIME - ISEKAI Memories》資料庫</td><td>手遊角色／活動資料的結構化欄位設計，可對應本站「手遊劇情」資訊框。</td></tr>
<tr><td><a href="https://github.com/fermafu/SlimeIM_TeamBuilder" target="_blank" rel="noopener">fermafu/SlimeIM_TeamBuilder</a></td><td>Isekai Memories 組隊工具</td><td>「並排比較」功能的 UI 參考。</td></tr>
<tr><td><a href="https://github.com/BanditHelps/TensuraAddonExample" target="_blank" rel="noopener">BanditHelps/TensuraAddonExample</a></td><td>Minecraft 模組 Tensura: Reincarnated 的擴充範例</td><td>技能分層（Common / Intrinsic / Extra / Unique / Ultimate）與種族資料的程式化建模方式。</td></tr>
<tr><td><a href="https://github.com/0n1udra/TenseiPy" target="_blank" rel="noopener">0n1udra/TenseiPy</a></td><td>以漫畫為本的 Python 文字冒險遊戲</td><td>事件／技能獲得流程的狀態機設計，可參考作為時間軸事件模型。（作者註明對白非 100% 準確）</td></tr>
<tr><td><a href="https://github.com/jnscrtm/tensura-fonts" target="_blank" rel="noopener">jnscrtm/tensura-fonts</a></td><td>依動畫／漫畫中異世界文字製作的同人字型</td><td>標題裝飾字型（使用前確認授權；作者聲明原作權利屬於權利人）。</td></tr>
</table>
<h2>通用開源元件（擴充時建議）</h2>
<table class="simple">
<tr><th>元件</th><th>用途</th></tr>
<tr><td><a href="https://github.com/visjs/vis-timeline" target="_blank" rel="noopener">visjs/vis-timeline</a></td><td>大量節點的可縮放時間軸（分組、群集）</td></tr>
<tr><td><a href="https://github.com/cytoscape/cytoscape.js" target="_blank" rel="noopener">cytoscape/cytoscape.js</a></td><td>技能進化 DAG（dagre 版面）與角色關係圖</td></tr>
<tr><td><a href="https://github.com/d3/d3-force" target="_blank" rel="noopener">d3/d3-force</a></td><td>力導向關係圖</td></tr>
<tr><td><a href="https://github.com/krisk/Fuse" target="_blank" rel="noopener">krisk/Fuse</a>／<a href="https://github.com/CloudCannon/pagefind" target="_blank" rel="noopener">CloudCannon/pagefind</a></td><td>模糊搜尋／靜態全文索引（支援中日文）</td></tr>
<tr><td><a href="https://github.com/timmywil/panzoom" target="_blank" rel="noopener">timmywil/panzoom</a></td><td>觸控縮放平移</td></tr>
<tr><td><a href="https://github.com/GoogleChrome/workbox" target="_blank" rel="noopener">GoogleChrome/workbox</a></td><td>PWA 離線快取</td></tr>
</table>
<div class="callout note"><b class="c-title">說明</b>搜尋中也出現了提供小說非官方翻譯全文的倉庫；為尊重版權，本站不予收錄或連結。</div>`
  },
  sources: {
    eyebrow: 'SOURCES & CREDITS', title: '資料來源與版權',
    html: `
<h2>一手資料來源</h2>
<ul class="sources">
<li><a href="https://gcnovels.jp/book/2" target="_blank" rel="noopener">GCノベルズ（マイクロマガジン社）</a>：全 23 卷官方簡介、發售日、ISBN、封面（書影）。官方註明：「書影は書籍紹介の目的に限りご自由にお使いいただけます」（書影僅限書籍介紹目的可自由使用）。</li>
<li><a href="https://www.ten-sura.com/keyword" target="_blank" rel="noopener">TV 動畫官方入口網站 KEYWORD</a>：用語定義（本站資訊框的「官方用語集：…」皆為其中譯）。</li>
<li><a href="https://www.ten-sura.com/character" target="_blank" rel="noopener">官方入口網站 CHARACTER</a>：角色介紹與角色立繪。</li>
<li><a href="https://www.ten-sura.com/anime/tensura/story" target="_blank" rel="noopener">官方入口網站 STORY</a>：TV 動畫第 1 期第 1～8 話劇照（對應原作第 1 卷）。</li>
<li><a href="https://ncode.syosetu.com/novelview/infotop/ncode/n6316bn/" target="_blank" rel="noopener">小説家になろう（WEB 版作品頁）</a>：WEB 版連載資訊。</li>
<li><a href="https://ten-sura-m.bn-ent.net/" target="_blank" rel="noopener">萬代南夢宮《魔王與龍的建國譚》官方網站</a>、<a href="https://ten-sura-t.bn-ent.net/" target="_blank" rel="noopener">《Tempest Stories》官方網站</a>：遊戲資訊與原創角色。</li>
</ul>
<h2>圖片政策</h2>
<p>本站圖片均直接引用（hotlink）原始檔案、不轉存：官方圖片來自上述官方網站；標示「非官方」的圖片來自 Tensura Wiki（static.wikia.nocookie.net），版權屬原權利人。每張圖片下方標示版權與來源頁面連結。<strong>本站不使用任何 AI 生成圖片或來源不明的同人圖。</strong>若官方日後更換檔案路徑，圖片位置會顯示「官方圖片暫時無法載入」與來源連結。</p>
<h2>版權聲明</h2>
<p>《転生したらスライムだった件》© 伏瀬・みっつばー・マイクロマガジン社；動畫相關 © 川上泰樹・伏瀬・講談社／転スラ製作委員会；遊戲相關 © Bandai Namco Entertainment Inc.。本站為非營利的讀者整理與導讀，文字摘要為原創撰寫，引用官方文字時皆註明出處。請支持正版。</p>`
  },
};
