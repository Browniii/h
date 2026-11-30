/* =========================================================
   時間軸節點
   第 1 卷：細節節點（含頁面連結）；第 2～23 卷：依 GCノベルズ官方簡介的主要事件
   ========================================================= */
window.TS = window.TS || {};
window.TS.eventTypes = {
  life: { label: '生死・轉生', color: '#e25563' },
  meet: { label: '相遇・結盟', color: '#3fbf8a' },
  battle: { label: '戰鬥', color: '#ff8c3c' },
  naming: { label: '命名・進化', color: '#8b63e6' },
  skill: { label: '技能取得', color: '#3fb6e8' },
  politics: { label: '政治・外交', color: '#d9a93c' },
  book: { label: '出版・里程碑', color: '#9aa0b8' },
};
window.TS.timeline = [
  // ---- 第 1 卷 ----
  { id: 'ev-death', order: 1, vol: 1, page: 1, type: 'life', when: '轉生前', title: '三上悟遇刺身亡', desc: '37 歲的{{mikami}}為保護後輩被隨機殺人犯刺殺，臨死前聽見{{world-voice}}。', ents: ['mikami', 'world-voice'] },
  { id: 'ev-reborn', order: 2, vol: 1, page: 1, type: 'skill', when: '轉生直後', title: '轉生為史萊姆，獲得大賢者與捕食者', desc: '在洞窟中以{{slime}}之身醒來，擁有{{great-sage}}、{{predator}}與五項耐性。', ents: ['rimuru', 'great-sage', 'predator', 'slime'] },
  { id: 'ev-waterblade', order: 3, vol: 1, page: 1, type: 'skill', when: '洞窟', title: '開發出「水刃」', desc: '掉入地底湖後學會{{water-propulsion}}，再自行開發出{{water-blade}}。', ents: ['water-blade', 'rimuru'] },
  { id: 'ev-veldora', order: 4, vol: 1, page: 2, type: 'meet', when: '洞窟深處', title: '與暴風龍維爾德拉相遇', desc: '{{veldora}}以念話搭話，並傳授{{magic-sense}}，利姆路首次「看見」世界。', ents: ['veldora', 'rimuru', 'magic-sense'] },
  { id: 'ev-naming-tempest', order: 5, vol: 1, page: 2, type: 'naming', when: '洞窟深處', title: '互相命名：利姆路・坦派斯特誕生', desc: '維爾德拉命名「利姆路」，兩人共用姓氏「坦派斯特」。', ents: ['rimuru', 'veldora', 'naming'] },
  { id: 'ev-eat-veldora', order: 6, vol: 1, page: 2, type: 'skill', when: '洞窟深處', title: '將維爾德拉連同無限牢獄吞入胃袋', desc: '為了從內外同時解析{{infinity-prison}}，利姆路以{{predator}}收納維爾德拉。暴風龍的氣息從世上消失。', ents: ['veldora', 'infinity-prison', 'predator'] },
  { id: 'ev-cave-exit', order: 7, vol: 1, page: 2, type: 'skill', when: '洞窟出口', title: '捕食洞窟魔物、與冒險者擦身而過', desc: '取得{{steel-thread}}、{{ultrasonic}}等技能；{{fuze}}派遣的{{kaval}}三人組進入洞窟調查。', ents: ['steel-thread', 'ultrasonic', 'kaval', 'fuze'] },
  { id: 'ev-goblin', order: 8, vol: 1, page: 3, type: 'meet', when: '朱拉大森林', title: '接受哥布林村的求援', desc: '{{goblin-village}}遭{{direwolf}}威脅，村長向利姆路求助。', ents: ['rigurd', 'goblin-village', 'rimuru'] },
  { id: 'ev-direwolf', order: 9, vol: 1, page: 3, type: 'battle', when: '哥布林村', title: '哥布林村攻防戰：牙狼族首領之死', desc: '以鋼絲陣地限制狼群，{{water-blade}}斬殺首領，再以擬態＋{{direwolf-skills|威壓}}使狼群臣服。', ents: ['direwolf', 'ranga', 'water-blade', 'direwolf-skills'] },
  { id: 'ev-mass-naming', order: 10, vol: 1, page: 3, type: 'naming', when: '哥布林村', title: '大規模命名與種族進化', desc: '{{rigurd}}、{{rigur}}、{{gobta}}、{{ranga}}等獲名；哥布林進化為{{hobgoblin}}、牙狼族進化為{{tempest-wolf}}，利姆路陷入{{sleep-mode}}。', ents: ['naming', 'rigurd', 'rigur', 'gobta', 'ranga', 'sleep-mode'] },
  { id: 'ev-rules', order: 11, vol: 1, page: 3, type: 'politics', when: '哥布林村', title: '訂下三條規則', desc: '不襲擊人類、同伴不內鬥、不輕視他種族——{{three-rules}}。', ents: ['three-rules', 'rimuru'] },
  { id: 'ev-dwargon', order: 12, vol: 1, page: 4, type: 'meet', when: '德瓦崗', title: '抵達武裝國家德瓦崗、入獄與治療礦工', desc: '城門騷動後入獄；以{{potion|回復藥}}治好重傷礦工，結識{{kaijin}}。', ents: ['dwargon', 'gobta', 'kaijin', 'potion'] },
  { id: 'ev-swords', order: 13, vol: 1, page: 4, type: 'skill', when: '德瓦崗', title: '以魔礦石複製長劍', desc: '以{{magic-ore}}與捕食者的解析能力替凱金解決{{vester}}的刁難。', ents: ['kaijin', 'magic-ore', 'vester'] },
  { id: 'ev-fortune', order: 14, vol: 1, page: 4, type: 'meet', when: '德瓦崗', title: '精靈酒館的占卜與毆打事件', desc: '水晶球映出戴面具的「命運之人」；{{vester}}羞辱利姆路，{{kaijin}}揮拳。', ents: ['kaijin', 'vester', 'shizu'] },
  { id: 'ev-trial', order: 15, vol: 1, page: 4, type: 'politics', when: '德瓦崗王宮', title: '英雄王加澤爾的御前審判', desc: '{{gazel}}判決凱金一行國外放逐、貝斯塔失勢；凱金與三兄弟加入利姆路。', ents: ['gazel', 'kaijin', 'vester', 'dwarf-brothers'] },
  { id: 'ev-shizu-meet', order: 16, vol: 1, page: 5, type: 'meet', when: '朱拉大森林', title: '與「爆炎之支配者」靜相遇', desc: '救下被巨蟻追趕的{{shizu}}與{{kaval}}三人組，兩位日本人在異世界相遇。', ents: ['shizu', 'kaval', 'eren', 'gido'] },
  { id: 'ev-ifrit', order: 17, vol: 1, page: 5, type: 'battle', when: '哥布林村附近', title: '伊弗利特暴走，被利姆路捕食', desc: '{{ifrit}}奪取靜的身體；利姆路以{{resist-temp}}無視火焰並將其捕食，取得{{clone|分身體}}。', ents: ['ifrit', 'resist-temp', 'clone'] },
  { id: 'ev-shizu-death', order: 18, vol: 1, page: 5, type: 'life', when: '哥布林村附近', title: '靜之死與繼承', desc: '靜託付心願後被利姆路捕食；利姆路獲得人類形態、{{anti-magic-mask}}與{{degenerate}}。', ents: ['shizu', 'rimuru', 'degenerate', 'anti-magic-mask', 'leon'] },
  // ---- 第 2 卷以後（依官方簡介） ----
  { id: 'ev-v2', order: 101, vol: 2, type: 'battle', when: '朱拉大森林', title: '大鬼族來訪與豬頭族大軍', desc: '六名大鬼族告知村子被豬頭族殲滅；豬頭族的下一個目標是蜥蜴人（官方第2卷簡介）。', ents: [] },
  { id: 'ev-v3', order: 102, vol: 3, type: 'politics', when: '魔物之國', title: '朱拉森林大同盟、加澤爾王與魔王蜜莉姆來訪', desc: '利姆路成為朱拉森林大同盟盟主；加澤爾王來訪，「破壞暴君」蜜莉姆出現（官方第3卷簡介）。', ents: ['gazel'] },
  { id: 'ev-v4', order: 103, vol: 4, type: 'meet', when: '英格拉西亞王國', title: '為了靜的學生前往英格拉西亞', desc: '夢見靜「請救救學生們」的呼喊，利姆路啟程（官方第4卷簡介）。', ents: ['shizu'] },
  { id: 'ev-v5', order: 104, vol: 5, type: 'life', when: '坦派斯特', title: '坦派斯特危機與新魔王誕生', desc: '武裝人類集團逼近、思念傳達中斷——絕望之後，新的魔王誕生（官方第5卷簡介）。', ents: ['raphael', 'beelzebuth'] },
  { id: 'ev-v6', order: 105, vol: 6, type: 'politics', when: '魔王宴', title: '魔王宴：擊潰克雷曼、八星魔王成立', desc: '利用魔王宴反制克雷曼（官方第6卷簡介）；第7卷簡介稱利姆路成為「八星魔王」之一。', ents: [] },
  { id: 'ev-v7', order: 106, vol: 7, type: 'battle', when: '盧貝利歐斯', title: '希娜塔獨自前往坦派斯特', desc: '為避免全面戰爭，聖騎士團長希娜塔攬下一切責任（官方第7卷簡介）。', ents: [] },
  { id: 'ev-v8', order: 107, vol: 8, type: 'politics', when: '坦派斯特', title: '與聖騎士團和解、籌備祭典', desc: '以魔王襲名為名目籌辦大規模祭典（官方第8卷簡介）。', ents: [] },
  { id: 'ev-v9', order: 108, vol: 9, type: 'politics', when: '坦派斯特', title: '坦派斯特開國祭', desc: '音樂會、研究發表會、大迷宮與鬥技大會；「勇者」閃光的正幸參戰（官方第9卷簡介）。', ents: ['kyuka-novel'] },
  { id: 'ev-v10', order: 109, vol: 10, type: 'politics', when: '西方評議會', title: '加盟西方評議會與瑪麗亞貝爾的陰謀', desc: '「強欲」的瑪麗亞貝爾決心抹殺利姆路（官方第10卷簡介）。', ents: [] },
  { id: 'ev-v11', order: 110, vol: 11, type: 'politics', when: '盧貝利歐斯', title: '與魯米納斯約定的音樂會', desc: '音樂會背後張開了狡猾的陰謀（官方第11卷簡介）。', ents: [] },
  { id: 'ev-v12', order: 111, vol: 12, type: 'politics', when: '坦派斯特', title: '東方帝國動向與勇者克蘿耶的警告', desc: '帝國密探潛入坦派斯特（官方第12卷簡介）。', ents: ['chloe'] },
  { id: 'ev-v13', order: 112, vol: 13, type: 'battle', when: '朱拉大森林', title: '帝國 94 萬大軍入侵', desc: '城鎮避難至迷宮，迎擊帝國軍（官方第13卷簡介）。', ents: [] },
  { id: 'ev-v14', order: 113, vol: 14, type: 'battle', when: '帝都', title: '進攻帝都', desc: '優樹的政變計畫與帝國真正的戰力（官方第14卷簡介）。', ents: [] },
  { id: 'ev-v15', order: 114, vol: 15, type: 'battle', when: '帝國', title: '維爾德拉落入敵手，最終決戰', desc: '利姆路為救維爾德拉再度進化（官方第15卷簡介）。', ents: ['veldora'] },
  { id: 'ev-v16', order: 115, vol: 16, type: 'politics', when: '坦派斯特', title: '戰後整頓與部下面談', desc: '米迦勒與費爾德威暗中活動（官方第16卷簡介）。', ents: [] },
  { id: 'ev-v17', order: 116, vol: 17, type: 'book', when: '—', title: '首部短篇集', desc: '米約爾麥爾、維爾格琳德、卡利古利奧、蕾茵的故事（官方第17卷簡介）。', ents: ['ln-main'] },
  { id: 'ev-v18', order: 117, vol: 18, type: 'politics', when: '魔王宴', title: '對抗米迦勒的魔王宴', desc: '龍種長女維爾札德也落入敵手（官方第18卷簡介）。', ents: [] },
  { id: 'ev-v19', order: 118, vol: 19, type: 'battle', when: '各地', title: '勇者，胎動', desc: '魔王雷昂被奪，米迦勒親自出手（官方第19卷簡介）。', ents: ['leon'] },
  { id: 'ev-v20', order: 119, vol: 20, type: 'battle', when: '各地', title: '暴走與覺醒', desc: '維爾札德冰封戰場，蜜莉姆暴走（官方第20卷簡介）。', ents: [] },
  { id: 'ev-v21', order: 120, vol: 21, type: 'battle', when: '地下迷宮', title: '利姆路消滅之報', desc: '幹部們確信利姆路生存，迎擊入侵迷宮的天使軍團（官方第21卷簡介）。', ents: [] },
  { id: 'ev-v22', order: 121, vol: 22, type: 'battle', when: '各地', title: '「滅界龍」伊瓦拉潔行動', desc: '天使軍瓦解，但最惡之獸開始行動（官方第22卷簡介）。', ents: [] },
  { id: 'ev-v23', order: 122, vol: 23, type: 'book', when: '2025.11.29', title: '本篇完結', desc: '總力戰——一切交託給一隻史萊姆（官方第23卷簡介）。', ents: ['ln-main'] },
];
