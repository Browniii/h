/* =========================================================
   官方圖片登錄表（全部為官方來源 hotlink，已逐一驗證 HTTP 200）
   ・角色立繪／動畫劇照：TV動畫官方入口網站 ten-sura.com
   ・小說封面：GCノベルズ（官方註明「書影は書籍紹介の目的に限りご自由にお使いいただけます」）
   ・手遊：萬代南夢宮官方網站 ten-sura-m.bn-ent.net
   不使用任何 AI 生成或自製替代圖。
   ========================================================= */
window.TS = window.TS || {};
(function () {
  const CH = 'https://www.ten-sura.com/4GfGdAp7/wp-content/themes/tensura_portal/assets/images/character/';
  const ST = 'https://www.ten-sura.com/4GfGdAp7/wp-content/themes/tensura_portal/anime/tensura-portal-anime-tensura/assets/images/story/';
  const BNR = 'https://www.ten-sura.com/4GfGdAp7/wp-content/themes/tensura_portal/assets/images/bnr/';
  const COVER = 'https://microgrouplibrary.com/web/img/uploads/book/';
  const MR = 'https://ten-sura-m.bn-ent.net/assets/img/home/';
  const C_ANIME = '© 川上泰樹・伏瀬・講談社／転スラ製作委員会';
  const C_NOVEL = '© 伏瀬 © みっつばー © マイクロマガジン社';
  const C_GAME = '© 川上泰樹・伏瀬・講談社／転スラ製作委員会 © Bandai Namco Entertainment Inc.';
  const PORTAL = 'https://www.ten-sura.com/character/';
  const STORY = 'https://www.ten-sura.com/anime/tensura/story/no';

  const I = {};
  // ---- 角色立繪（官方入口網站 CHARACTER）----
  const chars = {
    rimuru: '利姆路（初期造型，含史萊姆形態）', greatsage: '大賢者（官方以文字形象呈現）', veldora: '暴風龍維爾德拉（人形）', shizu: '井澤靜江（靜）',
    rigurd: '利格魯德（哥布林・領主）', rigur: '利格魯', gobta: '哥布塔', ranga: '嵐牙', kaijin: '凱金', gazel: '英雄王加澤爾・德瓦崗',
    vesta: '貝斯塔', eren: '艾蓮', gido: '基多', kaval: '卡巴爾', leon: '魔王雷昂・克羅姆威爾', ifrit: '伊弗利特', fuze: '富茲（自由公會布魯蒙德支部長）', kurobe: '黑兵衛',
  };
  Object.entries(chars).forEach(([k, cap]) => {
    I[k + '-1'] = { src: `${CH}${k}/character-image.png?v=6`, caption: `${cap}｜官方角色立繪`, credit: C_ANIME, source: PORTAL + k, fit: 'contain' };
  });
  I['rimuru-2'] = { src: `${CH}rimuru/character-image_1.png?v=4`, caption: '利姆路（覺醒魔王後的造型）｜官方角色立繪', credit: C_ANIME, source: PORTAL + 'rimuru', fit: 'contain' };
  I['rimuru-thumb'] = { src: `${CH}rimuru/character-thum.png?v=4`, caption: '利姆路｜官方頭像', credit: C_ANIME, source: PORTAL + 'rimuru', fit: 'contain' };

  // ---- TV動畫第1期劇照（第1～8話＝原作第1卷範圍）----
  const stills = {
    'ep1-1': [1, 1, '三上悟與後輩田村、澤渡（轉生前）'],
    'ep1-2': [1, 2, '暴風龍維爾德拉'],
    'ep1-3': [1, 3, '在封印洞窟水中醒來的史萊姆'],
    'ep1-4': [1, 4, '三百年前：勇者與維爾德拉之戰'],
    'ep1-5': [1, 5, '利姆路與被封印的維爾德拉相遇'],
    'ep2-1': [2, 1, '「無限牢獄」中的維爾德拉'],
    'ep2-2': [2, 2, '布魯蒙德王國自由公會支部長富茲'],
    'ep2-4': [2, 4, '洞窟中的「水刃」'],
    'ep2-5': [2, 5, '全副武裝迎接利姆路的哥布林們'],
    'ep3-1': [3, 1, '哥布林村與利姆路'],
    'ep3-2': [3, 2, '夜間防守牙狼族的哥布林弓手'],
    'ep3-3': [3, 3, '牙狼族首領'],
    'ep3-4': [3, 4, '命名後進化成大哥布林的利格魯德'],
    'ep3-5': [3, 5, '命名後魔素耗盡、進入低位活動狀態的利姆路'],
    'ep4-1': [4, 1, '牙狼族與利姆路'],
    'ep4-2': [4, 2, '前往矮人王國途中的夜營'],
    'ep4-3': [4, 3, '抵達武裝國家德瓦崗'],
    'ep4-4': [4, 4, '矮人工匠'],
    'ep4-5': [4, 5, '矮人王國的精靈酒館'],
    'ep5-1': [5, 1, '占卜中映出的「命運之人」'],
    'ep5-2': [5, 2, '凱金（揮拳的一幕）'],
    'ep5-3': [5, 3, '地牢中的哥布塔'],
    'ep5-4': [5, 4, '英雄王加澤爾・德瓦崗'],
    'ep5-5': [5, 5, '在王宮審判中被鎖住的利姆路'],
    'ep6-1': [6, 1, '被巨蟻追趕的卡巴爾一行人與靜'],
    'ep6-2': [6, 2, '持劍的靜'],
    'ep6-3': [6, 3, '戴上抗魔面具的史萊姆'],
    'ep6-4': [6, 4, '夕陽下的靜'],
    'ep6-5': [6, 5, '魔王雷昂'],
    'ep7-1': [7, 1, '空襲中的幼年靜'],
    'ep7-2': [7, 2, '魔王雷昂・克羅姆威爾'],
    'ep7-3': [7, 3, '被伊弗利特奪去主導權的靜'],
    'ep7-4': [7, 4, '炎之上位精靈伊弗利特'],
    'ep7-5': [7, 5, '施展魔法的艾蓮'],
    'ep8-1': [8, 1, '靜的最後時刻'],
    'ep8-4': [8, 4, '卡巴爾、艾蓮、基多'],
    'ep8-5': [8, 5, '烈焰中的靜'],
  };
  Object.entries(stills).forEach(([k, [ep, n, cap]]) => {
    I[k] = { src: `${ST}no${ep}/img${n}.jpg`, caption: `${cap}｜TV動畫第1期 第${ep}話劇照`, credit: C_ANIME, source: STORY + ep, fit: 'cover' };
  });

  // ---- 小說封面（GCノベルズ book id）----
  const ids = { 1: 2, 2: 6, 3: 10, 4: 17, 5: 18, 6: 25, 7: 38, 8: 46, 9: 56, 10: 70, 11: 102, 12: 112, 13: 136, 14: 157, 15: 590, 16: 628, 17: 702, 18: 1164, 19: 1245, 20: 1403, 21: 1578, 22: 1807, 23: 1997 };
  Object.entries(ids).forEach(([v, id]) => {
    I['cover-' + v] = { src: `${COVER}${id}.jpg`, caption: `小說第${v}卷封面（みっつばー 繪）`, credit: C_NOVEL, source: `https://gcnovels.jp/book/${id}`, fit: 'contain' };
  });
  [['cover-8.5', 47, '第8.5卷 公式設定資料集'], ['cover-13.5', 154, '第13.5卷 公式設定資料集'], ['cover-ex', 1998, '番外編 ～とある休暇の過ごし方～'], ['cover-x', 1597, '10th ANNIVERSARY BOOK 転スラX']].forEach(([k, id, cap]) => {
    I[k] = { src: `${COVER}${id}.jpg`, caption: `${cap} 封面`, credit: C_NOVEL, source: `https://gcnovels.jp/book/${id}`, fit: 'contain' };
  });

  // ---- 官方入口網站作品橫幅 ----
  const bnr = {
    'bnr-anime': ['anime-tensura_v5.jpg?v=5', 'TV動畫《轉生史萊姆》'], 'bnr-nikki': ['anime-tensura-nikki.jpg?v=2', 'TV動畫《轉生史萊姆日記》'],
    'bnr-movie1': ['movie_v2.jpg', '劇場版 紅蓮之絆篇'], 'bnr-movie2': ['movie02_v3.jpg?v=2', '劇場版 蒼海之淚篇'], 'bnr-oad': ['anime-oad.jpg', 'OAD'],
    'bnr-coleus': ['anime-coleus.jpg', '柯利烏斯之夢'], 'bnr-clayman-anime': ['anime-clayman-revenge.jpg', '克雷曼 REVENGE（動畫）'],
    'bnr-novel': ['novel-tensura.jpg', '原作小說'], 'bnr-comic': ['comic-tensura.jpg', '漫畫版（川上泰樹）'], 'bnr-comic-nikki': ['comic-nikki.jpg', '轉スラ日記（漫畫）'],
    'bnr-trinity': ['comic-trinity.jpg', '異聞～魔國生活的三位一體～'], 'bnr-shachiku': ['comic-shachiku.jpg', '轉生後也是社畜'], 'bnr-tenchura': ['comic-tenchura.jpg', '轉ちゅら！'],
    'bnr-shima': ['comic-shima.jpg', '轉生成島耕作'], 'bnr-arukikata': ['comic-arukikata.jpg', '魔物之國的漫步指南'], 'bnr-kids': ['novel-kids.jpg', '兒童書籍版'],
    'bnr-clayman-comic': ['comic-clayman-revenge.jpg', '克雷曼 REVENGE（漫畫）'], 'bnr-gourmet': ['comic-gourmet-story.jpg', '美食傳～佩可與利姆路的料理手帖～'],
    'bnr-kyuka': ['comic-bangaihen.jpg', '番外編～某個休假的度過方式～'], 'bnr-ehon': ['novel-tensura-ehon.jpg', '轉スラ繪本'],
    'bnr-lot': ['game-load-of-tempest.png', '手遊《魔國聯邦創世記》'], 'bnr-maoryu': ['tensura_game.jpg', '手遊《魔王與龍的建國譚》'], 'bnr-tempest': ['game-tempest-stories.jpg', '家用主機《Tempest Stories》'],
  };
  Object.entries(bnr).forEach(([k, [f, cap]]) => { I[k] = { src: BNR + f, caption: `${cap}｜官方入口網站橫幅`, credit: C_ANIME, source: 'https://www.ten-sura.com/', fit: 'cover' }; });

  // ---- 手遊《魔王與龍的建國譚》原創角色（官方網站）----
  I['mr-shinshiya'] = { src: MR + 'character-01_v1.png', caption: '辛西亞（シンシヤ，自稱利姆路的女兒）｜手遊原創角色', credit: C_GAME, source: 'https://ten-sura-m.bn-ent.net/', fit: 'contain' };
  I['mr-ijisu'] = { src: MR + 'character-02_v1.png', caption: '伊吉斯（イジス，鏡之魔女）｜手遊原創角色', credit: C_GAME, source: 'https://ten-sura-m.bn-ent.net/', fit: 'contain' };
  I['mr-story'] = { src: MR + 'story/story-img1.jpg', caption: '手遊主線：以全語音重現動畫劇情｜官方網站', credit: C_GAME, source: 'https://ten-sura-m.bn-ent.net/', fit: 'cover' };
  I['mr-orig'] = { src: MR + 'story/a1.jpg', caption: '手遊原創劇情（原作者監修）｜官方網站', credit: C_GAME, source: 'https://ten-sura-m.bn-ent.net/', fit: 'cover' };

  window.TS.images = I;
})();
