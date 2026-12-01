/* 資料修正：別名衝突、名稱統一、圖片順序 */
(function () {
  const E = window.TS.entities;
  const drop = (id, ...a) => { if (E[id]) E[id].aliases = (E[id].aliases || []).filter(x => !a.includes(x)); };
  const addA = (id, ...a) => { if (E[id]) E[id].aliases = [...new Set([...(E[id].aliases || []), ...a])]; };
  drop('angels-of-origin', '七凶天將');
  drop('ultimate-dominion', '王權發動');
  drop('velgaia', '蓋亞');
  drop('laplace', '弗特曼', '蒂亞');
  addA('ifrit', '卡利斯', 'カリス', 'Charys');
  if (E.ifrit && !E.ifrit.imgs.includes('charys-1')) E.ifrit.imgs.push('charys-1');
  addA('luminus', '魯米納斯・黃昏・瓦倫泰');
  addA('eastern-empire', '東方帝國');
  addA('harvest-festival', '人工收穫祭');
  addA('gaia', '混沌龍');
  addA('angels-of-origin', '始原天使');
  addA('ivarage', '露薇爾潔');
  addA('heavenly-palace', '天界');
  if (E['great-demon-lord']) E['great-demon-lord'].imgs = ['rimuru-1', 'cover-23', 'guy-1'];
  if (E.kohorou) E.kohorou.imgs = ['rimuru-2', 'cover-23'];
})();
