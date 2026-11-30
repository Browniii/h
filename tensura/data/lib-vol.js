/* =========================================================
   卷資料輔助函式：TS.addVolume(cfg) 統一登錄第 12～23 卷
   ========================================================= */
window.TS = window.TS || {};
(function () {
  const TS = window.TS;
  const CHB = 'https://www.ten-sura.com/4GfGdAp7/wp-content/themes/tensura_portal/assets/images/character/';
  const C_ANIME = '© 川上泰樹・伏瀬・講談社／転スラ製作委員会';
  const GCID = { 12: 112, 13: 136, 14: 157, 15: 590, 16: 628, 17: 702, 18: 1164, 19: 1245, 20: 1403, 21: 1578, 22: 1807, 23: 1997 };
  const ARC_EN = { 12: 'Light_novel_volume_12', 13: 'Light_novel_volume_13', 14: 'Light_novel_volume_14', 15: 'Light_novel_volume_15', 16: 'Light_novel_volume_16', 17: 'Light_novel_volume_17', 18: 'Light_novel_volume_18', 19: 'Light_novel_volume_19', 20: 'Light_novel_volume_20', 21: 'Light_novel_volume_21', 22: 'Light_novel_volume_22', 23: 'Light_novel_volume_23' };
  TS.src = {
    gc: n => ({ label: `GCノベルズ《転生したらスライムだった件 ${n}》官方頁（官方簡介）`, url: `https://gcnovels.jp/book/${GCID[n]}` }),
    wiki: n => ({ label: `Tensura Wiki：Light novel volume ${n}（章節・插圖・後記）`, url: `https://tensura.fandom.com/wiki/${ARC_EN[n]}` }),
    chr: name => ({ label: `Tensura Wiki：${name}/Chronology（小說各卷經歷）`, url: `https://tensura.fandom.com/wiki/${name.replace(/ /g, '_')}/Chronology` }),
    page: name => ({ label: `Tensura Wiki：${name}`, url: `https://tensura.fandom.com/wiki/${name.replace(/ /g, '_')}` }),
    ciatr: n => ({ label: `ciatr「転スラ」全巻ネタバレ解説（${n}巻）`, url: 'https://ciatr.jp/topics/313559' }),
    kw: { label: '官方入口網站 KEYWORD（用語集）', url: 'https://www.ten-sura.com/keyword' },
    ch: k => ({ label: `官方入口網站 CHARACTER：${k}`, url: `https://www.ten-sura.com/character/${k}` }),
  };
  // 官方角色立繪登錄（已逐一驗證 HTTP 200）
  TS.portrait = (slug, caption) => {
    const key = slug + '-1';
    if (!TS.images[key]) TS.images[key] = { src: `${CHB}${slug}/character-image.png?v=6`, caption: `${caption}｜官方角色立繪`, credit: C_ANIME, source: `https://www.ten-sura.com/character/${slug}`, fit: 'contain' };
    return key;
  };
  TS.basis = n => ({ t: 'callout', kind: 'version', src: 'main', title: '本卷資料依據（小說）', text: `本卷以小說為準：GCノベルズ第 ${n} 卷官方簡介、Tensura Wiki 的章節目錄・插圖說明・後記與角色小說經歷、ciatr 小說各卷解說。TV 動畫尚未改編到本卷，圖片使用官方書影與官方角色立繪。資料未能確認的細節不予收錄。` });
  TS.addVolume = cfg => {
    const n = cfg.n, pad = String(n).padStart(2, '0');
    Object.assign(TS.images, cfg.images || {});
    Object.assign(TS.entities, cfg.ents || {});
    const ids = [];
    (cfg.pages || []).forEach((p, i) => {
      const id = `v${pad}p${i + 1}`; ids.push(id);
      const set = new Set();
      p.blocks.forEach(b => { const t = (b.text || '') + (b.caption || '') + (b.ids ? b.ids.map(x => `{{${x}}}`).join('') : ''); for (const m of t.matchAll(/\{\{([a-z0-9\-]+)/g)) set.add(m[1]); });
      TS.pages[id] = Object.assign({ id, vol: n, page: i + 1, ents: [...set] }, p);
    });
    const v = TS.volumes.find(x => x.n === n);
    if (v) { v.pages = ids; if (cfg.arc) v.arc = cfg.arc; }
    const k = TS.timeline.findIndex(t => t.id === `ev-v${n}`); if (k >= 0) TS.timeline.splice(k, 1);
    (cfg.timeline || []).forEach((t, i) => TS.timeline.push(Object.assign({ order: 100 + n + (i + 1) / 100, vol: n }, t)));
    if (cfg.tree) { if (cfg.tree.group) TS.skillTree.groups.push(cfg.tree.group); TS.skillTree.nodes.push(...(cfg.tree.nodes || [])); TS.skillTree.edges.push(...(cfg.tree.edges || [])); }
    if (cfg.rel) { (cfg.rel.nodes || []).forEach(id => { if (!TS.relations.nodes.some(x => x.id === id)) TS.relations.nodes.push({ id, vol: n }); }); TS.relations.links.push(...(cfg.rel.links || [])); }
  };
})();
