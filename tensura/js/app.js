/* =========================================================
   轉スラ聖經 — SPA 引擎（零依賴、純原生 JS）
   資料來源：window.TS（data/*.js 建立）
   ========================================================= */
(function () {
  'use strict';
  const TS = window.TS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const main = $('#main');

  const TYPE_LABEL = { character: '角色', skill: '技能', place: '地點', item: '物品', race: '種族', concept: '設定', event: '事件', work: '作品', organization: '組織' };
  const SRC_LABEL = { main: '主線較接近', other: '其他版本', community: '社群主流說法' };

  /* ---------------- Store ---------------- */
  const Store = {
    k: 'tsb.',
    get(key, def) { try { const v = localStorage.getItem(this.k + key); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(key, val) { try { localStorage.setItem(this.k + key, JSON.stringify(val)); } catch (e) {} },
  };
  const state = {
    read: new Set(Store.get('read', [])),
    favs: new Set(Store.get('favs', [])),
    spoiler: Store.get('spoiler', (window.TS.mangaBridge && window.TS.mangaBridge.vol) || 1),   // 劇透上限：預設＝漫畫進度對應的卷
    last: Store.get('last', null),
  };
  const saveRead = () => Store.set('read', [...state.read]);
  const saveFavs = () => Store.set('favs', [...state.favs]);

  /* ---------------- Helpers ---------------- */
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 1800);
  }
  function ent(id) { return TS.entities[id]; }
  function imgRec(id) { return TS.images[id]; }
  function firstImg(e) { return e && e.imgs && e.imgs.length ? imgRec(e.imgs[0]) : null; }
  function isSpoiler(vol) { return vol && vol > state.spoiler; }

  // 官方圖片：hotlink + 失敗時顯示文字替代（絕不使用 AI 生成圖）
  function imgTag(rec, cls = '', alt = '') {
    if (!rec) return '';
    return `<img class="${cls}" src="${esc(rec.src)}" alt="${esc(alt || rec.caption || '')}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=&quot;img-fallback&quot;>官方圖片暫時無法載入<br>請點下方來源連結查看</div>'">`;
  }
  function creditTag(rec) {
    if (!rec) return '';
    return `<span class="credit">${esc(rec.credit || '')}${rec.source ? ` ・<a href="${esc(rec.source)}" target="_blank" rel="noopener">官方來源</a>` : ''}</span>`;
  }

  // 內文標記語法：{{entityId}} / {{entityId|顯示文字}} / **粗體**
  function rich(text) {
    let s = esc(text);
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\{\{([a-z0-9\-]+)(?:\|([^}]+))?\}\}/g, (m, id, label) => {
      const e = ent(id);
      const text = label || (e ? e.name : id);
      if (!e) return `<span class="ib missing" title="資訊框待建立">${text}</span>`;
      return `<button type="button" class="ib t-${e.type}-ib" data-ib="${id}" aria-haspopup="dialog">${text}</button>`;
    });
    return s;
  }
  function tagChip(type) { return `<span class="tag t-${type}">${TYPE_LABEL[type] || type}</span>`; }
  function setTitle(t) { document.title = t ? `${t}｜轉スラ聖經` : '轉生史萊姆 聖經級互動總結'; }


  /* ---------------- 圖示（SVG，不使用 emoji） ---------------- */
  const IC = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    book: '<path d="M5 4h5v16H5zM10 4h4v16h-4zM15 5l4 1-3 14-4-1z"/>',
    time: '<path d="M3 12h18"/><path d="M7 12l0-4M12 12v6M17 12V7"/><circle cx="7" cy="7" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="17" cy="6" r="1.6"/>',
    tree: '<circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="M12 7.2v4M12 11l-5 5M12 11l5 5"/>',
    graph: '<circle cx="6" cy="7" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M8.2 8l2.6 7.6M15.9 7.4l-2.8 8.4M8.4 7h7.2"/>',
    scale: '<path d="M12 4v16M6 20h12M4 8h16M7 8l-3 6h6zM17 8l-3 6h6z"/>',
    works: '<rect x="3" y="6" width="18" height="12"/><path d="M8 10v4M6 12h4M15 11h.01M17 13h.01"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
    compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    code: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
    scroll: '<path d="M7 4h11v13a3 3 0 0 1-3 3H7a3 3 0 0 1 0-6h8"/>',
    page: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    manga: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/><path d="M6 9h3M15 9h3M6 12h3"/>',
  };
  const ico = (k, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${IC[k] || ''}</svg>`;

  /* ---------------- Theme ---------------- */
  $('#btnTheme').addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = cur; Store.set('theme', cur);
    try { localStorage.setItem('tsb.theme', cur); } catch (e) {}
  });

  /* ---------------- Drawer ---------------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  function buildDrawer() {
    const vols = TS.volumes.map(v => `<a href="#/vol/${v.n}" class="${v.pages && v.pages.length ? 'has' : ''}" aria-label="第${v.n}卷">${v.n}</a>`).join('');
    $('#drawerInner').innerHTML = `
      <h3>導覽</h3>
      <a class="nav-item" href="#/">${ico('home')}首頁</a>
      <a class="nav-item" href="#/volumes">${ico('book')}本篇 23 卷</a>
      <a class="nav-item" href="#/timeline">${ico('time')}互動時間軸</a>
      <a class="nav-item" href="#/skills">${ico('tree')}技能進化樹</a>
      <a class="nav-item" href="#/relations">${ico('graph')}角色關係圖</a>
      <a class="nav-item" href="#/compare">${ico('scale')}並排比較</a>
      <a class="nav-item" href="#/works">${ico('works')}外傳・動畫・手遊劇情</a>
      <a class="nav-item" href="#/library">${ico('star')}收藏・進度・設定</a>
      <h3>卷數（亮起＝已撰寫）</h3>
      <div class="vol-grid">${vols}</div>
      <h3>關於</h3>
      <a class="nav-item" href="#/about">${ico('compass')}網站架構與資料結構</a>
      <a class="nav-item" href="#/resources">${ico('code')}GitHub 開源資源</a>
      <a class="nav-item" href="#/sources">${ico('scroll')}資料來源與版權</a>`;
  }
  function openDrawer(open) {
    if (open) { drawer.hidden = false; scrim.hidden = false; requestAnimationFrame(() => { drawer.classList.add('open'); scrim.classList.add('show'); }); }
    else { drawer.classList.remove('open'); scrim.classList.remove('show'); setTimeout(() => { drawer.hidden = true; scrim.hidden = true; }, 320); }
    $('#btnMenu').setAttribute('aria-expanded', String(open));
  }
  $('#btnMenu').addEventListener('click', () => openDrawer(true));
  scrim.addEventListener('click', () => openDrawer(false));
  drawer.addEventListener('click', e => { if (e.target.closest('a')) openDrawer(false); });

  /* ---------------- Bottom Sheet（資訊框） ---------------- */
  const sheet = $('#sheet'), sheetScrim = $('#sheetScrim'), sheetBody = $('#sheetBody');
  const stack = [];
  function openSheet(id, push = true) {
    const e = ent(id); if (!e) { toast('此資訊框尚未建立'); return; }
    if (push) { if (stack[stack.length - 1] !== id) stack.push(id); } else { stack.length = 0; stack.push(id); }
    renderSheet(id);
    if (sheet.hidden) {
      sheet.hidden = false; sheetScrim.hidden = false;
      requestAnimationFrame(() => { sheet.classList.add('open'); sheetScrim.classList.add('show'); });
      document.body.style.overflow = 'hidden';
    }
    // 更新網址但不觸發路由（方便分享）
    const base = location.hash.split('?')[0];
    history.replaceState(null, '', `${base.startsWith('#/e/') ? '#/' : base}?ib=${id}`);
  }
  function closeSheet() {
    sheet.classList.remove('open'); sheetScrim.classList.remove('show');
    setTimeout(() => { sheet.hidden = true; sheetScrim.hidden = true; sheet.style.transform = ''; }, 380);
    document.body.style.overflow = '';
    stack.length = 0;
    history.replaceState(null, '', location.hash.split('?')[0] || '#/');
  }
  function renderSheet(id) {
    const e = ent(id);
    const spoil = isSpoiler(e.spoilerVol);
    const imgs = (e.imgs || []).map(imgRec).filter(Boolean);
    const gallery = imgs.map(r => `<figure>${imgTag(r, r.fit === 'cover' ? 'cover' : '', e.name)}<figcaption>${esc(r.caption || '')}</figcaption></figure>`).join('');
    const dots = imgs.length > 1 ? `<div class="dots">${imgs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : '';
    const facts = (e.facts || []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${rich(v)}</dd>`).join('');
    const rel = (e.related || []).filter(ent).map(rid => {
      const r = ent(rid), ri = firstImg(r);
      return `<button type="button" data-ib="${rid}">${ri ? imgTag(ri, '', r.name) : `<span class="ph">${esc(r.name[0])}</span>`}${esc(r.name)}</button>`;
    }).join('');
    const desc = (e.desc || []).map(p => `<p>${rich(p)}</p>`).join('');
    const tlLinks = (TS.timeline || []).filter(t => (t.ents || []).includes(id)).slice(0, 6)
      .map(t => `<button type="button" class="chip" data-go="#/timeline?ev=${t.id}">${ico('time')}${esc(t.title)}</button>`).join('');
    const inTree = (TS.skillTree.nodes || []).some(n => n.ent === id);
    const inRel = (TS.relations.nodes || []).some(n => n.id === id);
    const srcs = (e.sources || []).map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('');
    const credits = [...new Map(imgs.map(r => [r.credit, r])).values()].map(r => `<span class="credit">${esc(r.credit)}${imgs.filter(x => x.credit === r.credit).map((x, i) => ` ・<a href="${esc(x.source)}" target="_blank" rel="noopener">來源${imgs.filter(y => y.credit === r.credit).length > 1 ? i + 1 : ''}</a>`).join('')}</span>`).join('');
    sheetBody.innerHTML = `
      <div class="ib-hero">${gallery ? `<div class="gallery">${gallery}</div>${dots}` : ''}</div>
      <div class="ib-main">
        <div>${tagChip(e.type)} ${(e.tags || []).map(t => `<span class="chip" style="min-height:24px;padding:0 8px;font-size:11px">${esc(t)}</span>`).join(' ')}</div>
        <p class="ib-sys" id="ibSys"></p>
        <h2 class="ib-title" id="sheetTitle">${esc(e.name)}</h2>
        <div class="ib-ja">${esc(e.ja || '')}${e.en ? ` ・ ${esc(e.en)}` : ''}</div>
        ${e.summary ? `<p class="ib-sum ${spoil ? 'spoiler-mask' : ''}">${rich(e.summary)}</p>` : ''}
        ${credits ? `<div style="margin-top:6px">${credits}</div>` : ''}
        ${spoil ? `<div class="callout spoiler"><b class="c-title">劇透保護</b>此資訊框含第 ${e.spoilerVol} 卷以後的內容（你的劇透上限：第 ${state.spoiler} 卷）。點擊模糊文字可顯示。</div>` : ''}
        <div class="ib-section"><h4>詳細說明</h4><div class="ib-desc ${spoil ? 'spoiler-mask' : ''}" data-spoiler>${desc}</div></div>
        ${facts ? `<div class="ib-section"><h4>基本資料</h4><dl class="facts ${spoil ? 'spoiler-mask' : ''}">${facts}</dl></div>` : ''}
        ${e.confuse ? `<div class="callout confuse"><b class="c-title">讀者常混淆</b>${rich(e.confuse)}</div>` : ''}
        ${e.versions ? `<div class="callout version"><b class="c-title">版本差異</b>${rich(e.versions)}</div>` : ''}
        ${rel ? `<div class="ib-section"><h4>相關資訊框</h4><div class="rel-list">${rel}</div></div>` : ''}
        <div class="ib-section"><h4>跳轉</h4><div class="ib-actions">
          ${tlLinks}
          ${inTree ? `<button type="button" class="chip" data-go="#/skills?focus=${id}">${ico('tree')}在技能樹中查看</button>` : ''}
          ${inRel ? `<button type="button" class="chip" data-go="#/relations?focus=${id}">${ico('graph')}在關係圖中查看</button>` : ''}
          <button type="button" class="chip" data-go="#/compare?a=${id}">${ico('scale')}加入比較</button>
          ${e.firstVol ? `<button type="button" class="chip" data-go="#/vol/${e.firstVol}">${ico('book')}初登場：第 ${e.firstVol} 卷</button>` : ''}
        </div></div>
        ${srcs ? `<details class="more"><summary>資料來源（${(e.sources || []).length}）</summary><div><ul class="sources">${srcs}</ul></div></details>` : ''}
      </div>`;
    sheetBody.scrollTop = 0;
    sheet.classList.remove('scan'); void sheet.offsetWidth; sheet.classList.add('scan');
    typeSys(spoil ? '告。此資訊含劇透，已施加遮蔽。' : `解。「${e.name}」的解析鑑定已完成。`);
    // 圖片廊 dots
    const g = $('.gallery', sheetBody);
    if (g && imgs.length > 1) g.addEventListener('scroll', () => {
      const i = Math.round(g.scrollLeft / g.clientWidth);
      $$('.dots i', sheetBody).forEach((d, k) => d.classList.toggle('on', k === i));
    }, { passive: true });
    // crumbs
    $('#sheetCrumbs').innerHTML = stack.map((sid, i) => `${i ? '<span>›</span>' : ''}<button type="button" data-crumb="${i}">${esc(ent(sid).name)}</button>`).join('');
    const cr = $('#sheetCrumbs'); cr.scrollLeft = cr.scrollWidth;
    $('#sheetBack').hidden = stack.length < 2;
    $('#sheetFav').setAttribute('aria-pressed', String(state.favs.has(id)));
  }
  function typeSys(text) {
    const el = $('#ibSys'); if (!el) return; clearInterval(typeSys._t);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = text; return; }
    let i = 0; el.textContent = ''; typeSys._t = setInterval(() => { el.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(typeSys._t); }, 28);
  }
  sheetBody.addEventListener('click', ev => {
    const sp = ev.target.closest('.spoiler-mask'); if (sp && !sp.classList.contains('revealed')) { sp.classList.add('revealed'); return; }
  });
  $('#sheetClose').addEventListener('click', closeSheet);
  sheetScrim.addEventListener('click', closeSheet);
  $('#sheetBack').addEventListener('click', () => { if (stack.length > 1) { stack.pop(); renderSheet(stack[stack.length - 1]); } });
  $('#sheetCrumbs').addEventListener('click', ev => {
    const b = ev.target.closest('[data-crumb]'); if (!b) return;
    stack.length = +b.dataset.crumb + 1; renderSheet(stack[stack.length - 1]);
  });
  $('#sheetFav').addEventListener('click', () => {
    const id = stack[stack.length - 1];
    if (state.favs.has(id)) { state.favs.delete(id); toast('已取消收藏'); } else { state.favs.add(id); toast('資訊框已登錄至收藏'); }
    saveFavs(); $('#sheetFav').setAttribute('aria-pressed', String(state.favs.has(id)));
  });
  $('#sheetShare').addEventListener('click', () => {
    const id = stack[stack.length - 1]; share(`${location.origin}${location.pathname}#/e/${id}`, ent(id).name);
  });
  async function share(url, title) {
    try {
      if (navigator.share) { await navigator.share({ title: `${title}｜轉スラ聖經`, url }); return; }
      await navigator.clipboard.writeText(url); toast('連結已複製');
    } catch (e) { if (e && e.name !== 'AbortError') { prompt('複製連結：', url); } }
  }
  // 拖曳關閉（iOS 手勢）
  (function dragSheet() {
    let y0 = null, dy = 0;
    const start = e => { y0 = e.touches ? e.touches[0].clientY : e.clientY; dy = 0; sheet.classList.add('dragging'); };
    const move = e => { if (y0 == null) return; const y = e.touches ? e.touches[0].clientY : e.clientY; dy = Math.max(0, y - y0); sheet.style.transform = `translateY(${dy}px)`; };
    const end = () => { if (y0 == null) return; sheet.classList.remove('dragging'); sheet.style.transform = ''; if (dy > 110) closeSheet(); y0 = null; };
    [$('#sheetGrip'), $('.sheet-head')].forEach(el => {
      el.addEventListener('touchstart', start, { passive: true });
      el.addEventListener('touchmove', move, { passive: true });
      el.addEventListener('touchend', end);
      el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.target.closest('button')) { start(e); const mm = ev => move(ev); const mu = () => { end(); removeEventListener('pointermove', mm); removeEventListener('pointerup', mu); }; addEventListener('pointermove', mm); addEventListener('pointerup', mu); } });
    });
  })();

  // 全域委派：任何 data-ib 都開資訊框；data-go 跳轉
  document.addEventListener('click', ev => {
    const ib = ev.target.closest('[data-ib]');
    if (ib) { ev.preventDefault(); openSheet(ib.dataset.ib, !sheet.hidden); return; }
    const go = ev.target.closest('[data-go]');
    if (go) { ev.preventDefault(); const to = go.dataset.go; if (!sheet.hidden) closeSheet(); setTimeout(() => { location.hash = to; }, sheet.hidden ? 0 : 50); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('#searchPanel').hidden) closeSearch(); else if (!sheet.hidden) closeSheet(); else openDrawer(false); }
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openSearch(); }
  });

  /* ---------------- Search ---------------- */
  const sp = $('#searchPanel'), si = $('#searchInput');
  let searchType = 'all';
  function buildIndex() {
    const idx = [];
    Object.entries(TS.entities).forEach(([id, e]) => idx.push({
      kind: 'ent', id, type: e.type, title: e.name, sub: [e.ja, e.en].filter(Boolean).join(' ・ '),
      hay: [e.name, e.ja, e.en, (e.aliases || []).join(' '), e.summary, (e.desc || []).join(' '), (e.tags || []).join(' ')].join(' ').toLowerCase(), vol: e.spoilerVol || e.firstVol,
    }));
    Object.entries(TS.pages).forEach(([pid, p]) => p.blocks.forEach((b, i) => {
      if (b.t === 'p' || b.t === 'h' || b.t === 'callout') {
        const plain = (b.text || '').replace(/\{\{[a-z0-9\-]+\|([^}]+)\}\}/g, '$1').replace(/\{\{([a-z0-9\-]+)\}\}/g, (m, id) => ent(id) ? ent(id).name : id).replace(/\*\*/g, '');
        idx.push({ kind: 'page', id: pid, block: i, type: 'page', title: `第${p.vol}卷 第${p.page}頁｜${p.title}`, sub: plain, hay: plain.toLowerCase(), vol: p.vol });
      }
    }));
    return idx;
  }
  let INDEX = null;
  function openSearch() {
    INDEX = INDEX || buildIndex();
    sp.hidden = false; si.value = ''; renderSearch(); setTimeout(() => si.focus(), 60);
    const types = ['all', 'page', 'character', 'skill', 'place', 'item', 'race', 'concept', 'work'];
    $('#searchTags').innerHTML = types.map(t => `<button type="button" class="chip ${t === searchType ? 'on' : ''}" data-st="${t}">${t === 'all' ? '全部' : t === 'page' ? '正文' : TYPE_LABEL[t]}</button>`).join('');
  }
  function closeSearch() { sp.hidden = true; }
  $('#btnSearch').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);
  $('#searchTags').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; searchType = b.dataset.st; $$('#searchTags .chip').forEach(c => c.classList.toggle('on', c === b)); renderSearch(); });
  si.addEventListener('input', () => renderSearch());
  function hl(text, q) { if (!q) return esc(text); const i = text.toLowerCase().indexOf(q); if (i < 0) return esc(text.slice(0, 80)); const a = Math.max(0, i - 24); return (a ? '…' : '') + esc(text.slice(a, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length, i + q.length + 60)); }
  function renderSearch() {
    const q = si.value.trim().toLowerCase();
    let res = INDEX.filter(r => (searchType === 'all' || r.type === searchType) && (!q || r.hay.includes(q)));
    if (!q) res = res.filter(r => r.kind === 'ent');
    res.sort((a, b) => (a.kind === 'ent' ? 0 : 1) - (b.kind === 'ent' ? 0 : 1) || (b.title.toLowerCase().includes(q) ? 1 : 0) - (a.title.toLowerCase().includes(q) ? 1 : 0));
    res = res.slice(0, 80);
    $('#searchResults').innerHTML = res.length ? res.map(r => {
      if (r.kind === 'ent') { const e = ent(r.id), im = firstImg(e); return `<button type="button" class="result" data-ib="${r.id}">${im ? imgTag(im, '', e.name) : `<span class="ph">${esc(e.name[0])}</span>`}<span class="r-main"><b>${hl(e.name, q)} ${tagChip(e.type)}</b><small>${esc(r.sub)}</small></span></button>`; }
      return `<button type="button" class="result" data-go="#/read/${TS.pages[r.id].vol}/${TS.pages[r.id].page}?b=${r.block}"><span class="ph">文</span><span class="r-main"><b>${esc(r.title)}</b><small>${isSpoiler(r.vol) ? '（劇透遮蔽）' : hl(r.sub, q)}</small></span></button>`;
    }).join('') : `<div class="empty">找不到「${esc(q)}」相關結果</div>`;
  }
  $('#searchResults').addEventListener('click', e => { if (e.target.closest('[data-go]')) closeSearch(); });

  /* ---------------- Views ---------------- */
  function vHome() {
    setTitle('');
    const writtenPages = Object.keys(TS.pages).length;
    const entCount = Object.keys(TS.entities).length;
    const last = state.last && TS.pages[state.last] ? TS.pages[state.last] : null;
    const rim = imgRec('rimuru-2');
    const written = TS.volumes.filter(v => v.pages && v.pages.length);
    const bridge = TS.mangaBridge;
    return `
      <section class="hero" aria-label="讀者狀態">
        ${rim ? `<img class="hero-img" src="${esc(rim.src)}" alt="" referrerpolicy="no-referrer">` : ''}
        <div class="hero-content">
          <p class="sys-line">告。</p>
          <h1 class="h1">轉生史萊姆<br>聖經級總結</h1>
          <p>原作輕小說全 23 卷＋外傳＋手遊劇情。點擊正文中發光的詞，即可展開解析鑑定。</p>
          <dl class="status">
            <div><dt>個體名</dt><dd>讀者</dd></div>
            <div><dt>已閱讀</dt><dd>${state.read.size} / ${writtenPages} 頁</dd></div>
            <div><dt>已收藏</dt><dd>${state.favs.size} 個資訊框</dd></div>
            <div><dt>劇透上限</dt><dd>第 ${state.spoiler} 卷</dd></div>
          </dl>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <a class="btn gold" href="#/read/${last ? last.vol : bridge.vol}/${last ? last.page : 1}">${last ? '繼續閱讀' : `從第 ${bridge.vol} 卷開始`}</a>
            <a class="btn" href="#/volumes">卷冊總覽</a>
          </div>
        </div>
      </section>
      <a class="card manga-bridge" href="#/vol/${bridge.vol}">
        <span class="n">${bridge.ch}</span>
        <span><b style="font-family:var(--serif)">漫畫讀到第 ${bridge.ch} 話？</b><br><span class="dim" style="font-size:14px">${esc(bridge.note)}</span></span>
      </a>
      <div class="stats">
        <div class="stat"><b>${writtenPages}</b><span>已撰寫頁面</span></div>
        <div class="stat"><b>${entCount}</b><span>資訊框</span></div>
        <div class="stat"><b>${written.length}</b><span>已完成卷數</span></div>
      </div>
      <h2 class="h2">解析功能</h2>
      <div class="grid grid-2">
        ${[['#/timeline', 'time', '互動時間軸', '縮放、拖曳、依卷數與角色篩選'], ['#/skills', 'tree', '技能進化樹', '捕食者 → 暴食者 → 暴食之王'], ['#/relations', 'graph', '角色關係圖', '點節點開啟資訊框'], ['#/compare', 'scale', '並排比較', '角色、技能、種族'], ['#/works', 'works', '外傳與手遊', '官方衍生作品一覽'], ['#/library', 'star', '收藏與進度', '劇透上限設定']]
          .map(([h, i, t, d]) => `<a class="card card-pad quick" href="${h}">${ico(i)}<b>${t}</b><span class="dim" style="font-size:13px">${d}</span></a>`).join('')}
      </div>
      <h2 class="h2">已撰寫的卷</h2>
      <div class="grid">${written.slice().reverse().map(volCard).join('')}</div>`;
  }
  function volCard(v) {
    const done = (v.pages || []).filter(p => state.read.has(p)).length;
    const total = (v.pages || []).length;
    const cover = imgRec(`cover-${v.n}`);
    return `<a class="card vol-card" href="#/vol/${v.n}">
      <div class="cover">${cover ? imgTag(cover, '', `第${v.n}卷封面`) : ''}</div>
      <div class="meta">
        <span class="status-tag ${total ? 'done' : 'todo'}">${total ? `已撰寫 ${total} 頁` : '待撰寫'}</span>${v.n === TS.mangaBridge.vol ? `<span class="status-tag manga">漫畫第 ${TS.mangaBridge.ch} 話接續</span>` : ''}
        <h3>第 ${v.n} 卷 <span class="dim" style="font-size:13px;font-weight:500">${esc(v.date)}</span></h3>
        <p>${esc(v.hook)}</p>
        ${total ? `<div class="bar"><i style="width:${(done / total) * 100}%"></i></div><span class="progress-ring">已讀 ${done}/${total}</span>` : ''}
      </div></a>`;
  }
  function vVolumes() {
    setTitle('卷冊總覽');
    return `<div class="eyebrow">書庫</div><h1 class="h1">本篇 23 卷</h1>
      <p class="muted">GCノベルズ（マイクロマガジン社）2014.05.30 – 2025.11.29。第 8.5／13.5 卷為公式設定資料集，第 17 卷為短篇集。</p>
      <div class="grid">${TS.volumes.map(volCard).join('')}</div>
      <h2 class="h2">相關書籍</h2>
      <div class="grid">${TS.extraBooks.map(b => `<div class="card vol-card"><div class="cover">${imgTag(imgRec(b.img), '', b.title)}</div><div class="meta"><span class="status todo">${esc(b.kind)}</span><h3 style="font-size:16px">${esc(b.title)}</h3><p>${esc(b.note)}</p><a href="${esc(b.url)}" target="_blank" rel="noopener" style="font-size:13px">GCノベルズ官方頁 ↗</a></div></div>`).join('')}</div>`;
  }
  function vVol(n) {
    const v = TS.volumes.find(x => x.n === n); if (!v) return vNotFound();
    setTitle(`第${n}卷`);
    const cover = imgRec(`cover-${n}`);
    const pages = (v.pages || []).map(pid => TS.pages[pid]);
    const spoil = isSpoiler(n);
    return `
      <div class="vol-head">
        <div class="cover">${imgTag(cover, '', `第${n}卷封面`)}</div>
        <div><div class="eyebrow">第 ${n} 卷</div><h1 class="h1" style="font-size:28px">第 ${n} 卷</h1>
        <div class="dim" style="font-size:13px">${esc(v.date)} 發售 ・ ISBN ${esc(v.isbn)}</div></div>
      </div>
      ${creditTag(cover)}
      <div class="card card-pad" style="margin-top:12px">
        <div class="eyebrow" style="margin-bottom:6px">官方簡介（GCノベルズ，中譯）</div>
        <div class="${spoil ? 'spoiler-mask' : ''}" onclick="this.classList.add('revealed')">${v.synopsis.map(p => `<p style="margin:0 0 .6em">${esc(p)}</p>`).join('')}</div>
        ${spoil ? `<div class="dim" style="font-size:12px">超過你的劇透上限（第 ${state.spoiler} 卷），點擊顯示。</div>` : ''}
        <a href="${esc(v.url)}" target="_blank" rel="noopener" style="font-size:13px">GCノベルズ官方頁 ↗</a>
      </div>
      ${v.arc ? `<div class="callout note"><b class="c-title">篇章定位</b>${rich(v.arc)}</div>` : ''}
      <h2 class="h2">頁面</h2>
      ${pages.length ? `<div class="card page-list">${pages.map(p => `<a href="#/read/${p.vol}/${p.page}" class="${state.read.has(p.id) ? 'read' : ''}"><span class="num">${state.read.has(p.id) ? '✓' : p.page}</span><span class="title"><b>${esc(p.title)}</b><small>${esc(p.sub)}</small></span><span class="dim">›</span></a>`).join('')}</div>`
        : `<div class="card empty">本卷 5 頁正文尚未撰寫。<br>目前已完成：${TS.volumes.filter(x => x.pages && x.pages.length).map(x => `第 ${x.n} 卷`).join('、')}</div>`}
      <div class="page-nav">
        ${n > 1 ? `<a href="#/vol/${n - 1}"><small>上一卷</small>第 ${n - 1} 卷</a>` : '<span></span>'}
        ${n < 23 ? `<a class="next" href="#/vol/${n + 1}"><small>下一卷</small>第 ${n + 1} 卷</a>` : '<span></span>'}
      </div>`;
  }
  function vRead(n, p, q) {
    const pid = `v${String(n).padStart(2, '0')}p${p}`;
    const pg = TS.pages[pid]; if (!pg) return vVol(n);
    setTitle(`第${n}卷 第${p}頁 ${pg.title}`);
    state.last = pid; Store.set('last', pid);
    const heads = pg.blocks.map((b, i) => b.t === 'h' ? { i, text: b.text } : null).filter(Boolean);
    const body = pg.blocks.map((b, i) => block(b, i)).join('');
    const v = TS.volumes.find(x => x.n === n);
    const idx = v.pages.indexOf(pid);
    const prev = idx > 0 ? TS.pages[v.pages[idx - 1]] : null;
    const next = idx < v.pages.length - 1 ? TS.pages[v.pages[idx + 1]] : null;
    const chars = pg.blocks.filter(b => b.t === 'p').map(b => b.text.replace(/\{\{[a-z0-9\-]+\|?([^}]*)\}\}/g, '$1')).join('').length;
    const tl = (pg.timeline || []).map(id => TS.timeline.find(t => t.id === id)).filter(Boolean);
    return `
      <div class="eyebrow">第 ${n} 卷 ・ 第 ${p} / ${v.pages.length} 頁</div>
      <h1 class="page-title">${esc(pg.title)}</h1>
      <p class="page-sub">${esc(pg.sub)}</p>
      <div class="page-meta"><span class="chip">約 ${chars.toLocaleString()} 字</span><span class="chip">${Math.max(1, Math.round(chars / 500))} 分鐘</span><span class="chip">${pg.ents ? pg.ents.length : 0} 個資訊框</span></div>
      <div class="page-actions">
        <button class="btn" data-act="toggle-read">${state.read.has(pid) ? '✓ 已讀' : '標記已讀'}</button>
        <button class="btn" data-act="share">分享本頁</button>
      </div>
      ${heads.length ? `<details class="toc card"><summary>本頁目錄 <span class="dim">${heads.length} 節</span></summary><ol>${heads.map(h => `<li><a href="#" data-jump="b${h.i}">${esc(h.text)}</a></li>`).join('')}</ol></details>` : ''}
      <article class="article">${body}</article>
      ${tl.length ? `<h2 class="h2">本頁時間軸節點</h2><div class="tl-suggest">${tl.map(t => `<button type="button" data-go="#/timeline?ev=${t.id}"><span class="dot" style="background:${TS.eventTypes[t.type].color}"></span><span><b>${esc(t.title)}</b><br><span class="dim" style="font-size:13px">${esc(TS.eventTypes[t.type].label)} ・ ${esc(t.when || '')}</span></span></button>`).join('')}</div>` : ''}
      ${pg.sources ? `<h2 class="h2">本頁資料來源</h2><ul class="sources">${pg.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>${s.note ? ` — ${esc(s.note)}` : ''}</li>`).join('')}</ul>` : ''}
      <div class="page-nav">
        ${prev ? `<a href="#/read/${n}/${prev.page}"><small>上一頁</small>${esc(prev.title)}</a>` : `<a href="#/vol/${n}"><small>返回</small>第 ${n} 卷目錄</a>`}
        ${next ? `<a class="next" href="#/read/${n}/${next.page}"><small>下一頁</small>${esc(next.title)}</a>` : `<a class="next" href="#/vol/${n + 1}"><small>下一卷</small>第 ${n + 1} 卷</a>`}
      </div>`;
  }
  function block(b, i) {
    const id = `b${i}`;
    switch (b.t) {
      case 'h': return `<h2 id="${id}">${esc(b.text)}</h2>`;
      case 'h3': return `<h3 id="${id}">${esc(b.text)}</h3>`;
      case 'p': return `<p id="${id}">${rich(b.text)}</p>`;
      case 'fig': { const r = imgRec(b.img); return `<figure class="figure ${r && r.fit === 'contain' ? 'portrait' : ''}" id="${id}">${imgTag(r, '', b.caption)}<figcaption>${rich(b.caption || (r && r.caption) || '')}${creditTag(r)}</figcaption></figure>`; }
      case 'callout': { const src = b.src ? `<span class="badge-src ${b.src}">${SRC_LABEL[b.src]}</span>` : ''; return `<div class="callout ${b.kind}" id="${id}"><b class="c-title">${esc(b.title || '')}${src}</b>${rich(b.text)}</div>`; }
      case 'skills': return `<div class="skill-gain" id="${id}">${b.ids.map(x => `{{${x}}}`).map(rich).join('')}</div>`;
      default: return '';
    }
  }
  main.addEventListener('click', e => {
    const j = e.target.closest('[data-jump]');
    if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const pid = state.last;
    if (a.dataset.act === 'toggle-read') { if (state.read.has(pid)) state.read.delete(pid); else state.read.add(pid); saveRead(); a.textContent = state.read.has(pid) ? '✓ 已讀' : '標記已讀'; toast(state.read.has(pid) ? '確認しました。本頁已登錄為已讀。' : '已取消已讀登錄'); }
    if (a.dataset.act === 'share') share(location.href.split('?')[0], document.title);
  });

  /* ---------- Timeline ---------- */
  let tl = { scale: 1, x: 0, filterType: 'all', filterVol: 'all', filterChar: 'all' };
  function vTimeline(q) {
    setTitle('互動時間軸');
    const types = TS.eventTypes;
    const chars = [...new Set(TS.timeline.flatMap(t => t.ents || []))].filter(id => ent(id) && ent(id).type === 'character');
    return `<div class="eyebrow">世界記錄</div><h1 class="h1">全系列大事記</h1>
      <p class="muted">雙指縮放／拖曳平移，或用右下角 ＋－。點節點看詳情、跳到頁面或資訊框。超過劇透上限（第 ${state.spoiler} 卷）的節點會被遮蔽。</p>
      <div class="chip-row" id="tlTypes"><button class="chip ${tl.filterType === 'all' ? 'on' : ''}" data-ft="all">全部類型</button>${Object.entries(types).map(([k, t]) => `<button class="chip ${tl.filterType === k ? 'on' : ''}" data-ft="${k}"><i style="width:9px;height:9px;border-radius:50%;background:${t.color};display:inline-block"></i>${t.label}</button>`).join('')}</div>
      <div class="cmp-pick">
        <select id="tlVol" aria-label="篩選卷數"><option value="all">全部卷數</option>${TS.volumes.map(v => `<option value="${v.n}" ${String(tl.filterVol) === String(v.n) ? 'selected' : ''}>第 ${v.n} 卷</option>`).join('')}</select>
        <select id="tlChar" aria-label="篩選角色"><option value="all">全部角色</option>${chars.map(c => `<option value="${c}" ${tl.filterChar === c ? 'selected' : ''}>${esc(ent(c).name)}</option>`).join('')}</select>
      </div>
      <div class="tl-wrap" id="tlWrap"><div class="tl-zoom"><button aria-label="放大" data-z="1.25">＋</button><button aria-label="縮小" data-z="0.8">－</button><button aria-label="重設" data-z="0" style="font-size:13px">⟲</button></div><div class="tl-canvas" id="tlCanvas"></div></div>
      <div class="tl-detail" id="tlDetail"></div>
      <h2 class="h2">清單檢視</h2><ul class="tl-list" id="tlList"></ul>`;
  }
  function mountTimeline(q) {
    const wrap = $('#tlWrap'), canvas = $('#tlCanvas');
    const GAP = 170, PAD = 90;
    const evs = TS.timeline.slice().sort((a, b) => a.order - b.order);
    const W = PAD * 2 + (evs.length - 1) * GAP;
    canvas.style.width = W + 'px';
    let html = '<div class="tl-axis"></div>';
    let lastVol = null;
    evs.forEach((t, i) => {
      const x = PAD + i * GAP;
      if (t.vol !== lastVol) { html += `<div class="tl-vol" style="left:${x - GAP / 2}px">第${t.vol}卷</div>`; lastVol = t.vol; }
      const sp = isSpoiler(t.vol);
      const c = TS.eventTypes[t.type].color;
      html += `<button type="button" class="tl-node ${i % 2 ? 'up' : ''}" data-ev="${t.id}" style="left:${x}px;top:${i % 2 ? 40 : 152}px;color:${c}"><span class="pin"></span><span class="lbl">${sp ? '［劇透遮蔽］' : esc(t.title)}</span></button>`;
    });
    canvas.innerHTML = html;
    // 調整上方節點位置
    $$('.tl-node.up', canvas).forEach(n => { n.style.top = (168 - n.offsetHeight) + 'px'; });
    const apply = () => { canvas.style.transform = `translateX(${tl.x}px) scale(${tl.scale})`; };
    const clamp = () => { const minX = Math.min(0, wrap.clientWidth - W * tl.scale); tl.x = Math.max(minX - 40, Math.min(40, tl.x)); };
    const filter = () => {
      $$('.tl-node', canvas).forEach(n => {
        const t = TS.timeline.find(e => e.id === n.dataset.ev);
        const ok = (tl.filterType === 'all' || t.type === tl.filterType) && (tl.filterVol === 'all' || String(t.vol) === String(tl.filterVol)) && (tl.filterChar === 'all' || (t.ents || []).includes(tl.filterChar));
        n.classList.toggle('dim', !ok);
      });
      $('#tlList').innerHTML = evs.filter(t => (tl.filterType === 'all' || t.type === tl.filterType) && (tl.filterVol === 'all' || String(t.vol) === String(tl.filterVol)) && (tl.filterChar === 'all' || (t.ents || []).includes(tl.filterChar)))
        .map(t => `<li><button type="button" data-ev="${t.id}"><span class="v">第${t.vol}卷</span><span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${TS.eventTypes[t.type].color};margin-right:6px"></i>${isSpoiler(t.vol) ? '［劇透遮蔽］' : esc(t.title)}</span></button></li>`).join('');
    };
    const focus = id => {
      const i = evs.findIndex(e => e.id === id); if (i < 0) return;
      const t = evs[i];
      tl.x = wrap.clientWidth / 2 - (PAD + i * GAP) * tl.scale; clamp(); apply();
      $$('.tl-node', canvas).forEach(n => n.classList.toggle('sel', n.dataset.ev === id));
      const sp = isSpoiler(t.vol);
      $('#tlDetail').innerHTML = `<div class="card card-pad"><div>${`<span class="tag" style="background:${TS.eventTypes[t.type].color}33;color:${TS.eventTypes[t.type].color}">${TS.eventTypes[t.type].label}</span>`} <span class="dim" style="font-size:13px">第 ${t.vol} 卷 ・ ${esc(t.when || '')}</span></div>
        <h3 style="margin:8px 0">${sp ? '［劇透遮蔽］' : esc(t.title)}</h3>
        <p class="${sp ? 'spoiler-mask' : ''}" onclick="this.classList.add('revealed')" style="margin:0 0 10px;line-height:1.8">${rich(t.desc)}</p>
        <div class="ib-actions">${t.page ? `<a class="chip" href="#/read/${t.vol}/${t.page}">${ico('page')}前往第 ${t.vol} 卷第 ${t.page} 頁</a>` : `<a class="chip" href="#/vol/${t.vol}">${ico('book')}第 ${t.vol} 卷</a>`}${(t.ents || []).filter(ent).map(id => `<button class="chip" data-ib="${id}">${esc(ent(id).name)}</button>`).join('')}</div></div>`;
    };
    apply(); filter();
    // 互動：拖曳 + 雙指縮放 + 滾輪
    const pts = new Map(); let lastDist = 0, lastX = 0, moved = false;
    wrap.addEventListener('pointerdown', e => { if (e.target.closest('.tl-zoom')) return; wrap.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); lastX = e.clientX; moved = false; if (pts.size === 2) { const [a, b] = [...pts.values()]; lastDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); } });
    wrap.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
      if (pts.size === 1) { const dx = e.clientX - lastX; if (Math.abs(dx) > 3) moved = true; tl.x += dx; lastX = e.clientX; clamp(); apply(); }
      else if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); const cx = (a.clientX + b.clientX) / 2 - wrap.getBoundingClientRect().left; zoomAt(d / lastDist, cx); lastDist = d; moved = true; }
    });
    const up = e => { pts.delete(e.pointerId); if (pts.size === 1) lastX = [...pts.values()][0].clientX; };
    wrap.addEventListener('pointerup', e => { up(e); if (!moved) { const n = document.elementFromPoint(e.clientX, e.clientY); const node = n && n.closest('.tl-node'); if (node) focus(node.dataset.ev); } });
    wrap.addEventListener('pointercancel', up);
    wrap.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX) && e.shiftKey === false && e.ctrlKey) zoomAt(e.deltaY < 0 ? 1.1 : 0.9, e.offsetX); else { tl.x -= (e.deltaX || e.deltaY); clamp(); apply(); } }, { passive: false });
    function zoomAt(f, cx) { const ns = Math.max(0.35, Math.min(2.2, tl.scale * f)); tl.x = cx - (cx - tl.x) * (ns / tl.scale); tl.scale = ns; clamp(); apply(); }
    $('.tl-zoom', wrap).addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; const z = +b.dataset.z; if (!z) { tl.scale = 1; tl.x = 0; clamp(); apply(); } else zoomAt(z, wrap.clientWidth / 2); });
    $('#tlTypes').addEventListener('click', e => { const b = e.target.closest('[data-ft]'); if (!b) return; tl.filterType = b.dataset.ft; $$('#tlTypes .chip').forEach(c => c.classList.toggle('on', c === b)); filter(); });
    $('#tlVol').addEventListener('change', e => { tl.filterVol = e.target.value; filter(); const f = evs.find(t => String(t.vol) === e.target.value); if (f) focus(f.id); });
    $('#tlChar').addEventListener('change', e => { tl.filterChar = e.target.value; filter(); });
    $('#tlList').addEventListener('click', e => { const b = e.target.closest('[data-ev]'); if (b) { focus(b.dataset.ev); wrap.scrollIntoView({ behavior: 'smooth', block: 'center' }); } });
    if (q.ev) setTimeout(() => focus(q.ev), 60);
  }

  /* ---------- SVG pan/zoom（技能樹、關係圖共用） ---------- */
  function panZoom(svg, g) {
    let s = 1, x = 0, y = 0; const pts = new Map(); let last = null, dist = 0, moved = false;
    const apply = () => g.setAttribute('transform', `translate(${x},${y}) scale(${s})`);
    const api = { set(nx, ny, ns) { x = nx; y = ny; s = ns; apply(); }, get() { return { x, y, s }; }, moved: () => moved };
    svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); last = e; moved = false; if (pts.size === 2) { const [a, b] = [...pts.values()]; dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); } });
    svg.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
      if (pts.size === 1 && last) { const dx = e.clientX - last.clientX, dy = e.clientY - last.clientY; if (Math.abs(dx) + Math.abs(dy) > 3) moved = true; x += dx; y += dy; last = e; apply(); }
      else if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); const r = svg.getBoundingClientRect(); const cx = (a.clientX + b.clientX) / 2 - r.left, cy = (a.clientY + b.clientY) / 2 - r.top; const f = d / dist; const ns = Math.max(.3, Math.min(3, s * f)); x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; dist = d; moved = true; apply(); }
    });
    const up = e => { pts.delete(e.pointerId); last = pts.size ? [...pts.values()][0] : null; };
    svg.addEventListener('pointerup', e => { up(e); if (!moved) { const el = document.elementFromPoint(e.clientX, e.clientY); const n = el && el.closest('[data-node]'); if (n) svg.dispatchEvent(new CustomEvent('nodetap', { detail: n.dataset.node })); } });
    svg.addEventListener('pointercancel', up);
    svg.addEventListener('wheel', e => { e.preventDefault(); const r = svg.getBoundingClientRect(); const cx = e.clientX - r.left, cy = e.clientY - r.top; const ns = Math.max(.3, Math.min(3, s * (e.deltaY < 0 ? 1.1 : .9))); x = cx - (cx - x) * ns / s; y = cy - (cy - y) * ns / s; s = ns; apply(); }, { passive: false });
    return api;
  }

  /* ---------- Skill tree ---------- */
  function vSkills() {
    setTitle('技能進化樹');
    return `<div class="eyebrow">技能解析</div><h1 class="h1">技能／種族進化樹</h1>
      <p class="muted">拖曳平移、雙指縮放，點節點開資訊框。半透明＝超過劇透上限（第 ${state.spoiler} 卷）。卷數為該能力在本篇中確立的卷。</p>
      <div class="chip-row" id="treeTabs">${TS.skillTree.groups.map((g, i) => `<button class="chip ${i ? '' : 'on'}" data-g="${g.id}">${esc(g.label)}</button>`).join('')}</div>
      <div class="graph-wrap"><svg id="treeSvg" role="img" aria-label="技能進化樹"><g id="treeG"></g></svg></div>
      <p class="graph-hint">手機上可左右拖曳查看完整樹狀圖；下方另有清單檢視。</p><div class="legend">${Object.entries(TS.skillTree.tiers).map(([k, t]) => `<span><i style="background:${t.color}"></i>${t.label}</span>`).join('')}</div>
      <div class="callout confuse"><b class="c-title">技能進化常見誤解</b>${rich(TS.skillTree.note)}</div><h2 class="h2">清單檢視</h2><ul id="treeList" style="padding:0;margin:0;list-style:none"></ul>`;
  }
  function mountSkills(q) {
    const svg = $('#treeSvg'), g = $('#treeG');
    const pz = panZoom(svg, g);
    let group = TS.skillTree.groups[0].id;
    if (q.focus) { const n = TS.skillTree.nodes.find(n => n.ent === q.focus); if (n) group = n.group; }
    const draw = () => {
      const nodes = TS.skillTree.nodes.filter(n => n.group === group);
      const ids = new Set(nodes.map(n => n.id));
      const edges = TS.skillTree.edges.filter(e => ids.has(e.from) && ids.has(e.to));
      // 依 col（世代）/row 排版
      const W = 170, H = 92, NW = 148, NH = 56;
      const pos = {}; nodes.forEach(n => pos[n.id] = { x: 30 + n.col * W, y: 30 + n.row * H });
      let out = '<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor" style="color:var(--text-3)"/></marker></defs>';
      edges.forEach(e => { const a = pos[e.from], b = pos[e.to]; const x1 = a.x + NW, y1 = a.y + NH / 2, x2 = b.x, y2 = b.y + NH / 2, mx = (x1 + x2) / 2;
        out += `<path class="edge" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 2},${y2}" marker-end="url(#arr)"/>`;
        if (e.label) out += `<text class="edge-label" x="${mx}" y="${(y1 + y2) / 2 - 6}" text-anchor="middle">${esc(e.label)}</text>`; });
      nodes.forEach(n => { const p = pos[n.id], t = TS.skillTree.tiers[n.tier]; const sp = isSpoiler(n.vol);
        out += `<g class="node ${sp ? 'spoil' : ''}" data-node="${n.id}" transform="translate(${p.x},${p.y})"><rect width="${NW}" height="${NH}" rx="12" fill="var(--bg-2)" stroke="${t.color}" stroke-width="${q.focus && n.ent === q.focus ? 4 : 2}"/><rect width="6" height="${NH}" rx="3" fill="${t.color}"/><text x="14" y="23">${esc(sp ? '［遮蔽］' + n.label : n.label)}</text><text class="sub" x="14" y="42">${esc(n.ja || '')} ・ 第${n.vol}卷</text></g>`; });
      g.innerHTML = out;
      const r = svg.getBoundingClientRect();
      const maxX = Math.max(...nodes.map(n => pos[n.id].x)) + NW + 30, maxY = Math.max(...nodes.map(n => pos[n.id].y)) + NH + 30;
      const fit = Math.min(1.1, r.width / maxX, r.height / maxY); const s = Math.max(0.8, fit);
      pz.set(fit >= 0.8 ? (r.width - maxX * s) / 2 : 4, fit >= 0.8 ? (r.height - maxY * s) / 2 : 8, s);
      $('#treeList').innerHTML = edges.map(e => { const a = nodes.find(n => n.id === e.from), b = nodes.find(n => n.id === e.to); const chip = n => n.ent && ent(n.ent) ? `<button class="chip" data-ib="${n.ent}">${esc(n.label)}</button>` : `<span class="chip">${esc(n.label)}</span>`; return `<li style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid var(--line)">${chip(a)}<span class="dim">→${e.label ? ` ${esc(e.label)} →` : ''}</span>${chip(b)}<span class="dim" style="font-size:12px;margin-left:auto">第${b.vol}卷</span></li>`; }).join('');
    };
    $('#treeTabs').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; group = b.dataset.g; $$('#treeTabs .chip').forEach(c => c.classList.toggle('on', c === b)); draw(); });
    $$('#treeTabs .chip').forEach(c => c.classList.toggle('on', c.dataset.g === group));
    svg.addEventListener('nodetap', e => { const n = TS.skillTree.nodes.find(x => x.id === e.detail); if (n && n.ent && ent(n.ent)) openSheet(n.ent, false); else if (n) toast(`${n.label}（${n.ja}）資訊框將於第 ${n.vol} 卷撰寫時建立`); });
    draw();
  }

  /* ---------- Relations（力導向，預先模擬） ---------- */
  function vRelations() {
    setTitle('角色關係圖');
    return `<div class="eyebrow">關係解析</div><h1 class="h1">角色關係圖</h1>
      <p class="muted">目前收錄至第 ${Math.max(...TS.relations.nodes.map(n => n.vol))} 卷登場角色。點節點開資訊框；拖曳平移、雙指縮放。</p>
      <div class="graph-wrap"><svg id="relSvg" role="img" aria-label="角色關係圖"><g id="relG"></g></svg></div>
      <div class="legend">${Object.entries(TS.relations.kinds).map(([k, v]) => `<span><i style="background:${v.color}"></i>${v.label}</span>`).join('')}</div>`;
  }
  function mountRelations(q) {
    const svg = $('#relSvg'), g = $('#relG'); const pz = panZoom(svg, g);
    const nodes = TS.relations.nodes.map(n => ({ ...n })); const idx = Object.fromEntries(nodes.map((n, i) => [n.id, i]));
    const links = TS.relations.links.filter(l => l.s in idx && l.t in idx);
    // 初始圓形分佈 + 固定次數的模擬（決定性結果）
    nodes.forEach((n, i) => { const a = i / nodes.length * Math.PI * 2; n.x = Math.cos(a) * 260; n.y = Math.sin(a) * 260; n.vx = 0; n.vy = 0; });
    for (let it = 0; it < 420; it++) {
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]; let dx = a.x - b.x, dy = a.y - b.y; let d2 = dx * dx + dy * dy || 1; const f = 9000 / d2; const d = Math.sqrt(d2);
        a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f;
      }
      links.forEach(l => { const a = nodes[idx[l.s]], b = nodes[idx[l.t]]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; const f = (d - 140) * 0.02; a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f; });
      nodes.forEach(n => { n.vx -= n.x * 0.004; n.vy -= n.y * 0.004; n.x += n.vx * 0.5; n.y += n.vy * 0.5; n.vx *= 0.6; n.vy *= 0.6; });
    }
    let out = '';
    links.forEach(l => { const a = nodes[idx[l.s]], b = nodes[idx[l.t]]; const k = TS.relations.kinds[l.k];
      out += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${k.color}" stroke-width="2" opacity=".75"/><text class="edge-label" x="${(a.x + b.x) / 2}" y="${(a.y + b.y) / 2 - 4}" text-anchor="middle" style="font-size:10px;fill:var(--text-2)">${esc(l.label)}</text>`; });
    nodes.forEach(n => { const e = ent(n.id); const im = firstImg(e); const sp = isSpoiler(n.vol); const R = n.id === 'rimuru' ? 34 : 26;
      out += `<g class="node ${sp ? 'spoil' : ''}" data-node="${n.id}" transform="translate(${n.x},${n.y})">
        <clipPath id="cp-${n.id}"><circle r="${R}"/></clipPath><circle r="${R + 3}" fill="var(--bg-2)" stroke="${q.focus === n.id ? 'var(--gold)' : 'var(--accent)'}" stroke-width="${q.focus === n.id ? 4 : 2}"/>
        ${im ? `<image href="${esc(im.src)}" x="${-R}" y="${-R * 0.7}" width="${R * 2}" height="${R * 2.8}" preserveAspectRatio="xMidYMin slice" clip-path="url(#cp-${n.id})" referrerpolicy="no-referrer"/>` : ''}
        <text y="${R + 18}" text-anchor="middle" style="font-weight:700">${esc(e ? e.name : n.id)}</text></g>`; });
    g.innerHTML = out;
    const xs = nodes.map(n => n.x), ys = nodes.map(n => n.y);
    const minX = Math.min(...xs) - 60, maxX = Math.max(...xs) + 60, minY = Math.min(...ys) - 50, maxY = Math.max(...ys) + 70;
    const r = svg.getBoundingClientRect(); const fit = Math.min(r.width / (maxX - minX), r.height / (maxY - minY)); const s = Math.max(0.75, fit);
    const c = nodes[idx[q.focus && idx[q.focus] != null ? q.focus : 'rimuru']] || { x: 0, y: 0 };
    if (fit >= 0.75) pz.set(-minX * s + (r.width - (maxX - minX) * s) / 2, -minY * s + (r.height - (maxY - minY) * s) / 2, s); else pz.set(r.width / 2 - c.x * s, r.height / 2 - c.y * s, s);
    svg.addEventListener('nodetap', e => openSheet(e.detail, false));
  }

  /* ---------- Compare ---------- */
  function vCompare(q) {
    setTitle('並排比較');
    const opts = sel => Object.entries(TYPE_LABEL).map(([t, l]) => { const items = Object.entries(TS.entities).filter(([, e]) => e.type === t); return items.length ? `<optgroup label="${l}">${items.map(([id, e]) => `<option value="${id}" ${sel === id ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</optgroup>` : ''; }).join('');
    const a = q.a || 'rimuru', b = q.b || (a === 'veldora' ? 'rimuru' : 'veldora');
    return `<div class="eyebrow">並列鑑定</div><h1 class="h1">並排比較</h1><p class="muted">選擇兩個資訊框（角色、技能、種族…）並排比較。比較結果網址可分享。</p>
      <div class="cmp-pick"><select id="cmpA" aria-label="比較項目 A">${opts(a)}</select><select id="cmpB" aria-label="比較項目 B">${opts(b)}</select></div>
      <div id="cmpOut"></div>`;
  }
  function mountCompare(q) {
    const render = () => {
      const ids = [$('#cmpA').value, $('#cmpB').value]; const es = ids.map(ent);
      const keys = [...new Set(es.flatMap(e => (e.facts || []).map(f => f[0])))];
      $('#cmpOut').innerHTML = `<div class="cmp-table">${es.map((e, i) => { const im = firstImg(e); const fm = Object.fromEntries(e.facts || []);
        return `<div class="cmp-col">${im ? imgTag(im, '', e.name) : ''}<div class="in"><b style="font-size:17px">${esc(e.name)}</b><div class="dim" style="font-size:12px">${esc(e.ja || '')}</div><div style="margin:6px 0">${tagChip(e.type)}</div>
          <div class="cmp-row"><b>概要</b>${rich(e.summary || '')}</div>
          ${keys.map(k => `<div class="cmp-row"><b>${esc(k)}</b>${fm[k] ? rich(fm[k]) : '<span class="dim">—</span>'}</div>`).join('')}
          <div class="cmp-row"><b>初登場</b>第 ${e.firstVol || '?'} 卷</div>
          <button class="btn" style="width:100%;margin-top:8px" data-ib="${ids[i]}">開啟資訊框</button></div></div>`; }).join('')}</div>`;
      history.replaceState(null, '', `#/compare?a=${ids[0]}&b=${ids[1]}`);
    };
    $('#cmpA').addEventListener('change', render); $('#cmpB').addEventListener('change', render); render();
  }

  /* ---------- Works（外傳・動畫・遊戲） ---------- */
  function vWorks() {
    setTitle('外傳・動畫・手遊');
    return `<div class="eyebrow">衍生記錄</div><h1 class="h1">外傳・動畫・手遊劇情</h1>
      <p class="muted">官方衍生作品一覽（資料取自官方入口網站 ten-sura.com、GCノベルズ、萬代南夢宮官方網站）。點卡片開資訊框。</p>
      ${TS.workGroups.map(gp => `<h2 class="h2">${esc(gp.label)}</h2><div class="grid grid-2">${gp.ids.filter(ent).map(id => { const e = ent(id), im = firstImg(e); return `<button type="button" class="card work-card" data-ib="${id}" style="text-align:left">${im ? imgTag(im, '', e.name) : ''}<div class="in"><h3>${esc(e.name)}</h3><p>${esc(e.summary || '')}</p></div></button>`; }).join('')}</div>`).join('')}`;
  }

  /* ---------- Library（收藏/進度/設定） ---------- */
  function vLibrary() {
    setTitle('收藏與進度');
    const favs = [...state.favs].filter(ent);
    const allPages = Object.values(TS.pages);
    return `<div class="eyebrow">個體記錄</div><h1 class="h1">收藏・進度・設定</h1>
      <h2 class="h2">設定</h2>
      <div class="card">
        <div class="setting-row"><span><b>劇透上限</b><br><span class="dim" style="font-size:13px">超過此卷的內容會被模糊/鎖定</span></span>
          <select id="spoilerSel">${TS.volumes.map(v => `<option value="${v.n}" ${state.spoiler === v.n ? 'selected' : ''}>讀到第 ${v.n} 卷</option>`).join('')}</select></div>
        <div class="setting-row"><span><b>深色／淺色</b></span><button class="btn" onclick="document.getElementById('btnTheme').click()">切換</button></div>
        <div class="setting-row"><span><b>重設閱讀紀錄</b></span><button class="btn" id="resetRead">清除</button></div>
      </div>
      <h2 class="h2">閱讀進度</h2>
      <div class="card page-list">${allPages.map(p => `<a href="#/read/${p.vol}/${p.page}" class="${state.read.has(p.id) ? 'read' : ''}"><span class="num">${state.read.has(p.id) ? '✓' : p.page}</span><span class="title"><b>第${p.vol}卷｜${esc(p.title)}</b><small>${esc(p.sub)}</small></span></a>`).join('')}</div>
      <h2 class="h2">收藏的資訊框（${favs.length}）</h2>
      ${favs.length ? `<div class="rel-list">${favs.map(id => { const e = ent(id), im = firstImg(e); return `<button type="button" data-ib="${id}">${im ? imgTag(im, '', e.name) : `<span class="ph">${esc(e.name[0])}</span>`}${esc(e.name)}</button>`; }).join('')}</div>` : '<div class="card empty">在資訊框右上角點 ☆ 即可收藏</div>'}`;
  }
  function mountLibrary() {
    $('#spoilerSel').addEventListener('change', e => { state.spoiler = +e.target.value; Store.set('spoiler', state.spoiler); toast(`劇透上限已設定為第 ${state.spoiler} 卷`); });
    $('#resetRead').addEventListener('click', () => { if (confirm('確定清除所有已讀紀錄？')) { state.read.clear(); saveRead(); route(); } });
  }

  /* ---------- 靜態頁：架構 / 資源 / 來源 ---------- */
  function vStatic(key) { const p = TS.staticPages[key]; setTitle(p.title); return `<div class="eyebrow">${esc(p.eyebrow)}</div><h1 class="h1">${esc(p.title)}</h1><div class="article">${p.html}</div>`; }
  function vNotFound() { setTitle('找不到頁面'); return `<div class="empty"><h2>找不到頁面</h2><p><a href="#/">回首頁</a></p></div>`; }

  /* ---------------- Router ---------------- */
  function parse() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [path, qs] = h.split('?');
    const q = Object.fromEntries(new URLSearchParams(qs || ''));
    return { parts: path.split('/').filter(Boolean), q };
  }
  function route() {
    const { parts, q } = parse();
    let html, mount = null, tab = 'home';
    const [a, b, c] = parts;
    if (!a) html = vHome();
    else if (a === 'volumes') { html = vVolumes(); tab = 'volumes'; }
    else if (a === 'vol') { html = vVol(+b); tab = 'volumes'; }
    else if (a === 'read') { html = vRead(+b, +c, q); tab = 'volumes'; }
    else if (a === 'e') { html = vHome(); setTimeout(() => openSheet(b, false), 30); }
    else if (a === 'timeline') { html = vTimeline(q); mount = () => mountTimeline(q); tab = 'timeline'; }
    else if (a === 'skills') { html = vSkills(); mount = () => mountSkills(q); tab = 'skills'; }
    else if (a === 'relations') { html = vRelations(); mount = () => mountRelations(q); tab = 'skills'; }
    else if (a === 'compare') { html = vCompare(q); mount = () => mountCompare(q); }
    else if (a === 'works') html = vWorks();
    else if (a === 'library') { html = vLibrary(); mount = mountLibrary; tab = 'library'; }
    else if (TS.staticPages[a]) html = vStatic(a);
    else html = vNotFound();
    main.innerHTML = html;
    main.classList.remove('view-enter'); void main.offsetWidth; main.classList.add('view-enter');
    $$('.tabbar a').forEach(x => x.classList.toggle('active', x.dataset.tab === tab));
    if (mount) requestAnimationFrame(mount);
    if (q.b) { setTimeout(() => { const t = document.getElementById('b' + q.b); if (t) { t.scrollIntoView({ block: 'center' }); t.style.transition = 'background 1.2s'; t.style.background = 'var(--hl-bg)'; setTimeout(() => t.style.background = '', 1500); } }, 80); }
    else window.scrollTo(0, 0);
    if (q.ib && a !== 'e') setTimeout(() => openSheet(q.ib, false), 30);
    updateProgress();
  }
  window.addEventListener('hashchange', () => { if (!sheet.hidden && !location.hash.includes('ib=')) { sheet.classList.remove('open'); sheetScrim.classList.remove('show'); sheet.hidden = true; sheetScrim.hidden = true; document.body.style.overflow = ''; stack.length = 0; } route(); });

  /* ---------------- 閱讀進度條＋自動標記已讀 ---------------- */
  function updateProgress() {
    const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? Math.min(1, h.scrollTop / max) : 0;
    $('#readBar').style.width = (pct * 100) + '%';
    if (pct > 0.92 && location.hash.startsWith('#/read/') && state.last && !state.read.has(state.last)) { state.read.add(state.last); saveRead(); toast('確認しました。本頁已登錄為已讀。'); const btn = $('[data-act="toggle-read"]'); if (btn) btn.textContent = '✓ 已讀'; }
  }
  addEventListener('scroll', updateProgress, { passive: true });

  buildDrawer();
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
