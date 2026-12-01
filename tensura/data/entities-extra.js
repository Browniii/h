/* =========================================================
   補充資訊框：第 11～23 卷出現、但先前未建立的人名・技能・地點・概念
   主要依據：Tensura Wiki 各條目（小說設定）＋官方用語集
   wk：Tensura Wiki 條目內使用的圖片檔名（由 images-wiki.js 轉成網址）
   ========================================================= */
(function () {
  const TS = window.TS, S = TS.src;
  TS.wikiFiles = TS.wikiFiles || {};
  const W = TS.wikiFiles; // id -> wiki 檔名
  const add = (id, o) => {
    const wiki = o.wiki || o.en;
    if (o.wk) W[id] = o.wk;
    TS.entities[id] = Object.assign({ aliases: [], tags: [], facts: [], related: [], imgs: [], spoilerVol: o.firstVol || 1,
      sources: [S.page(wiki)].concat(o.src || []) }, o);
    delete TS.entities[id].wiki; delete TS.entities[id].src;
  };

  /* ---------- 角色 ---------- */
  add('pico', { type: 'character', name: '皮可', ja: 'ピコ', en: 'Pico', aliases: [], tags: ['始原七天使', '墮天族', '迪諾的部下'], wk: 'Pico LN.png', firstVol: 16,
    summary: '始原七天使之一，與加拉夏一同跟隨迪諾的墮天少女。',
    desc: ['Tensura Wiki 皮可頁面：她是{{veldanava}}創造的{{angels-of-origin}}之一，目前與{{garasha}}一同擔任{{dino}}的部下；曾隸屬於米迦勒與費爾德威麾下的「{{seven-generals}}」。她是個子嬌小的少女，綠色眼睛、淺金色雙馬尾，背後有三對黑色翅膀——這是熾天使墮落之後的特徵。', '她活潑、心直口快、愛玩，有時顯得孩子氣。Wiki 迪諾頁面記載，維爾達納瓦把迪諾、皮可與加拉夏派到中央世界擔任「監視者」，觀察魔王與勇者的平衡是否正常運作；迪諾作為魔王引人注目，皮可與加拉夏則在暗處調查。維爾達納瓦死後，迪諾陷入虛無，是她們一直陪在他身邊，讓他沒有從世界上消散。', '第 16 卷她出現在天使軍一方；第 21 卷，{{shuna}}以「{{yaoyorozu}}」協助把她與加拉夏從費爾德威的支配中解放（Tensura Wiki 第 21 卷插圖）。她也能與迪諾一樣進入「{{apotheosis}}」狀態。'],
    facts: [['種族', '{{fallen}}（原為{{seraph}}）'], ['主人', '{{dino}}'], ['搭檔', '{{garasha}}'], ['第21卷', '被朱菜解放']], related: ['dino', 'garasha', 'angels-of-origin', 'shuna', 'apotheosis'] });
  add('garasha', { type: 'character', name: '加拉夏', ja: 'ガラシャ', en: 'Garasha', aliases: ['格拉夏'], tags: ['始原七天使', '墮天族', '迪諾的部下'], wk: 'Gracia LN.png', firstVol: 16,
    summary: '始原七天使之一，與皮可一同跟隨迪諾的冷靜女戰士。',
    desc: ['Tensura Wiki 加拉夏頁面：她是{{veldanava}}創造的{{angels-of-origin}}之一，目前與{{pico}}一同擔任{{dino}}的部下，過去也曾隸屬「{{seven-generals}}」。她有小麥色肌膚、波浪紅髮與金色眼睛，穿著黃黑相間的無袖服裝與銀色鎧甲，持有一面以熾天使之翼為紋章的盾牌，背後有三對黑色翅膀。', '她冷靜、能幹，與活潑的皮可形成對比。三人原本受維爾達納瓦之命在中央世界擔任「監視者」——迪諾在檯面上當魔王，皮可與加拉夏在暗處調查魔王與勇者的因果關係是否正常運作（Tensura Wiki 迪諾頁面）。', '第 16 卷，她們被米迦勒的支配強迫加入天使軍；第 21 卷，{{shuna}}以新覺醒的「{{yaoyorozu}}」協助解放了她們。之後迪諾背叛了昔日上司費爾德威，協助魔國聯邦擊敗維加。'],
    facts: [['種族', '{{fallen}}'], ['主人', '{{dino}}'], ['搭檔', '{{pico}}'], ['武裝', '熾天使紋章之盾']], related: ['dino', 'pico', 'angels-of-origin', 'shuna'] });
  add('zess', { type: 'character', name: '傑斯', ja: 'ゼス', en: 'Zess', tags: ['蟲魔族', '王子'], firstVol: 18,
    summary: '蟲魔族的王子、傑拉努斯的長子；忌憚傑基翁與阿比特而追殺兩人，最後死於卡蕾拉之手。',
    desc: ['Tensura Wiki 傑斯頁面：他是蟲魔族的王子、{{zelanus}}的繼承人，最後死於{{carrera}}之手。傑拉努斯在被維爾達納瓦命名後生下了女王{{peliod}}，大量繁衍蟲型魔物；之後又生下傑斯，表面上要他繼承王位，實際上卻打算等他變強之後吃掉他（Tensura Wiki）。', '傑斯被任命為「{{twelve-generals}}」的統帥。當傑拉努斯為了天魔大戰生下第二個兒子{{zegion}}、並讓佩利歐德生下新女王{{apito}}時，傑斯太像他的父親，對兩人的潛力心生戒備而發動攻擊，迫使他們逃往中央世界——正是這次逃亡，讓傑基翁與阿比特在第 3 卷遇見了利姆路。', '換言之，若沒有傑斯的猜忌，魔國聯邦就不會有迷宮十傑最強的傑基翁。天魔大戰中，他成了魔國聯邦的敵人，最後被原初之黃卡蕾拉擊敗（Tensura Wiki）。'],
    facts: [['父', '{{zelanus}}'], ['職位', '{{twelve-generals}}統帥'], ['結局', '被{{carrera}}擊敗']], related: ['zelanus', 'zegion', 'apito', 'carrera', 'peliod'] });
  add('peliod', { type: 'character', name: '佩利歐德', ja: 'ピリオド', en: 'Peliod', aliases: ['皮利歐德'], tags: ['蟲魔族', '女王'], wk: 'LN 20 05.jpg', firstVol: 18,
    summary: '蟲魔族的女王、傑拉努斯的長女；第 20 卷以流星雨攻擊蜜莉姆軍，敗於卡蕾拉與近藤的英靈。',
    desc: ['Tensura Wiki 佩利歐德頁面：她是蟲魔族的女王，也是{{zelanus}}的第一個孩子。她擁有「女王」之力，能創造出數量難以計算的蟲型魔物，讓傑拉努斯在異界的勢力大幅擴張；從這些蟲型魔物中誕生了強大的{{insectar}}，成為管理眾蟲的統治階層。據說她有一對細長美麗、七彩的翅膀。', '{{apito}}與傑基翁同期的阿比特就是由她所生。小說第 20 卷插圖：「{{geld}}與半獸人們從佩利歐德的流星雨中守護{{milim}}的軍隊。」', 'Tensura Wiki 記載，她最後死於{{carrera}}與近藤達也的「{{einherjar}}」之手——也就是第 20 卷插圖中，英靈近藤把「斷罪」之力集中到卡蕾拉黃金槍的那一幕。'],
    facts: [['父／夫', '{{zelanus}}'], ['能力', '女王（大量繁衍蟲型魔物）'], ['第20卷', '流星雨攻擊蜜莉姆軍'], ['結局', '敗於{{carrera}}與英靈{{kondou}}']], related: ['zelanus', 'apito', 'carrera', 'kondou', 'einherjar', 'geld'] });
  add('dagruel-sons', { type: 'character', name: '達古拉・利烏拉・德布拉', ja: 'ダグラ・リューラ・デブラ', en: 'Dagura, Liura & Debura', wiki: 'Dagura', aliases: ['達古拉', '利烏拉', '德布拉', '巨人三兄弟'], tags: ['巨人族', '紫苑粉絲團'], wk: 'Dagura LN.png', firstVol: 8,
    summary: '達格魯爾的三個兒子；被父親送到魔國聯邦後敗給紫苑，成為她的部下與粉絲團。',
    desc: ['Tensura Wiki：達古拉（長男）、利烏拉（次男）、德布拉（三男）是{{dagruel}}的三個兒子，父親受不了他們，把三人送到了魔國聯邦（第 8 卷登場）。三人被{{shion}}單方面痛扁之後，開始崇拜她、成為她的部下，並以她的名義組成粉絲團——這個粉絲團同時也是一支強大的軍事力量。', '外貌上，三人臉上都有垂直的淚滴狀紋路：達古拉高大，藍髮夾雜金色；利烏拉瘦削，藍色刺蝟頭配黑頭巾；德布拉體型圓胖，藍色油頭。三人的母親是巨人族的真祖奇莎拉，在生下三胞胎時過世（Tensura Wiki 達格魯爾頁面）。', '小說第 20 卷插圖：紫苑痛打德布拉讓他清醒，達古拉與利烏拉在旁看著兄弟的命運而苦惱；同卷也收錄了三兄弟的草圖。天魔大戰中，他們夾在父親與魔國聯邦之間，處境十分為難。'],
    facts: [['父', '{{dagruel}}'], ['母', '奇莎拉（巨人族真祖）'], ['所屬', '{{shion}}的部下・粉絲團'], ['初登場', '第8卷']], related: ['dagruel', 'shion', 'giant-brothers'], src: [S.page('Liura'), S.page('Debura')] });
  add('giant-brothers', { type: 'character', name: '格拉索德與芬恩', ja: 'グラソード・フェン', en: 'Glassord & Fenn', wiki: 'Fenn', aliases: ['格拉索德', '芬恩'], tags: ['巨人族', '邪神的碎片'], wk: 'Fenn LN.png', firstVol: 19,
    summary: '與達格魯爾同為「邪神（阿修羅）」分裂而成的巨人兄弟：溫和的劍士格拉索德，與從未悔改的芬恩。',
    desc: ['Tensura Wiki：遠古神話時代，一個從大地誕生的邪惡巨人開始肆虐，被{{veldanava}}擊敗並分成三兄弟——{{dagruel}}、格拉索德與芬恩。達格魯爾與格拉索德後來改過向善，芬恩卻始終保持暴力與破壞的本性而被封印；維爾達納瓦因此託付達格魯爾看守{{heaven-tower}}，防止芬恩被釋放。', '格拉索德個性溫和、擅長用劍，身高約兩公尺——以其他種族標準算高大，以巨人標準卻很矮小；紫色眼睛與頭髮。芬恩則是高大粗獷的男人，綠色亂髮、翡翠色眼睛，雙臂與腰間纏著維爾達納瓦打造的神話級鎖鏈「{{gleipnir}}」。他表面冷靜迷人，內心卻是視自己高於一切、想要毀滅世界的瘋狂（Tensura Wiki）。', '第 19 卷終章，芬恩被解放；第 21 卷，三兄弟合體為{{ashura}}，又被維爾德拉分開。'],
    facts: [['兄弟', '{{dagruel}}'], ['前身', '{{ashura}}（邪神）'], ['芬恩的武器', '{{gleipnir}}'], ['芬恩解放', '第19卷終章']], related: ['dagruel', 'ashura', 'gleipnir', 'heaven-tower', 'veldanava'], src: [S.page('Glassord')] });
  add('kisara-basara', { type: 'character', name: '奇莎拉與巴薩拉', ja: 'キサラ・バサラ', en: 'Kisara & Basara', wiki: 'Kisara', aliases: ['奇莎拉', '巴薩拉'], tags: ['巨人族', '真祖'], firstVol: 20,
    summary: '巨人族的兩位真祖：達格魯爾之妻奇莎拉，與她的雙胞胎弟弟巴薩拉。',
    desc: ['Tensura Wiki：奇莎拉與巴薩拉是巨人族的兩位「真祖」，同時也是{{twilight}}所創造的「神祖的高弟」——黃昏常向好友{{dagruel}}炫耀自己的得意之作，兩人因此向達格魯爾挑戰，落敗後成了他的弟子。', '奇莎拉後來嫁給達格魯爾，暫時平息了達格魯爾與魯米納斯的權力鬥爭；她生下三胞胎{{dagruel-sons}}時不幸過世，讓達格魯爾悲痛欲絕。失去姐姐的巴薩拉陷入暴走，達格魯爾不得不為了眾人的安全把他封印起來（Tensura Wiki 達格魯爾頁面）。', 'Wiki 巴薩拉頁面記載，他一直被封印，直到第 20 卷《天地鳴動》才再度登場。'],
    facts: [['奇莎拉', '達格魯爾之妻・三兄弟之母（已故）'], ['巴薩拉', '奇莎拉的雙胞胎弟弟・曾被封印'], ['創造者', '{{twilight}}']], related: ['dagruel', 'dagruel-sons', 'twilight'], src: [S.page('Basara'), S.page('Dagruel')] });
  add('suphia', { type: 'character', name: '蘇菲亞', ja: 'スフィア', en: 'Suphia', aliases: [], tags: ['獸人', '三獸士', '尤拉薩尼亞'], wk: 'Suphia LN.png', firstVol: 4,
    summary: '獸王國尤拉薩尼亞「三獸士」之一，白虎獸人女戰士。',
    desc: ['Tensura Wiki 蘇菲亞頁面：她是獸王國{{eurazania}}的「{{three-beastketeers}}」之一，散發著被形容為「身經百戰的領袖」般的兇猛氣勢。人型時有一雙貓眼與筆直光亮的白色長髮，身形精瘦；獸化後是一頭白虎。', '她非常直率、心直口快，有點看不起人類；她熱愛戰鬥，甚至會與{{shion}}比試。三獸士在尤拉薩尼亞的地位僅次於前魔王{{carrion}}，第 6 卷與克雷曼的戰爭中，正是她們讓獸人軍接受魔國聯邦總大將紅丸的指揮（Tensura Wiki）。', '小說第 20 卷插圖：{{gabiru}}在與蟲魔族的戰鬥中，被蘇菲亞一句真心話弄得一頭霧水——蜜莉姆麾下的各國戰士並肩作戰的一幕。'],
    facts: [['所屬', '{{three-beastketeers}}'], ['國家', '{{eurazania}}'], ['獸型', '白虎'], ['第20卷', '與蓋比爾並肩作戰']], related: ['carrion', 'albis', 'three-beastketeers', 'eurazania', 'gabiru'] });
  add('cornu', { type: 'character', name: '柯爾努', ja: 'コルヌ', en: 'Cornu', tags: ['始原七天使', '三妖帥', '妖天'], firstVol: 16,
    summary: '始原七天使之一、費爾德威「三妖帥」的一員；挑釁維爾格琳德而被消滅，第 23 卷被怨念召喚復活。',
    desc: ['Tensura Wiki 柯爾努頁面：他是{{veldanava}}創造的{{angels-of-origin}}之一，曾是{{feldway}}的「{{three-admirals}}」成員，直接聽命於費爾德威。他愚蠢地挑釁{{velgrynd}}，最後死於她之手；但在第 23 卷《相剋創世》中，他與{{jahil}}、{{vega}}一同被維爾達納瓦以「怨念召喚」復活。', '他體格魁梧，有一雙掠食者般的眼睛，穿著閃耀黑金光芒的神話級鎧甲，背後有三對純白的翅膀——熾天使級天使的特徵。他驕傲而有能力，最大的缺點是過度自信；過去習慣把弱者當作「蟲子」玩弄，在一場失去整支軍隊的慘敗之後，變得更謹慎、更急躁，也更渴望雪恥（Tensura Wiki 引用第 16 卷第 1 章）。'],
    facts: [['種族', '{{mystic-angel}}'], ['所屬', '{{three-admirals}}'], ['死因', '{{velgrynd}}'], ['第23卷', '被怨念召喚復活']], related: ['feldway', 'three-admirals', 'velgrynd', 'zalario', 'obera'] });
  add('zalario', { type: 'character', name: '札拉里歐', ja: 'ザラリオ', en: 'Zalario', tags: ['始原七天使', '三妖帥', '妖天'], wk: 'Zalario LN.png', firstVol: 16,
    summary: '始原七天使之一、費爾德威「三妖帥」之首席部下；冷靜難以挑釁的戰士。',
    desc: ['Tensura Wiki 札拉里歐頁面：札拉里歐是{{veldanava}}創造的{{angels-of-origin}}之一，曾是{{feldway}}的「{{three-admirals}}」成員，並且是其中直屬費爾德威的首席部下。', '札拉里歐外貌美麗，黑色長髮帶著「破碎星光」般的光澤；黑金色的神話級鎧甲覆蓋身軀，底下是純白衣裳，背後六片白翼，額頭有醒目的紅色印記。性格冷靜、難以被激怒，是與柯爾努截然不同的戰士（Tensura Wiki）。', '三妖帥原本是隨費爾德威前往異界監視伊瓦拉潔的三位始原天使，與費爾德威一樣被魔素侵蝕成為{{mystic-angel}}；在柯爾努戰死與{{obera}}倒戈之後，三妖帥被「三星帥」取代（Tensura Wiki 三妖帥頁面）。'],
    facts: [['種族', '{{mystic-angel}}'], ['所屬', '{{three-admirals}}（首席）'], ['外貌', '黑髮・六翼・額頭紅印']], related: ['feldway', 'three-admirals', 'cornu', 'obera'] });
  add('clayman', { type: 'character', name: '克雷曼', ja: 'クレイマン', en: 'Clayman', aliases: ['人形傀儡師'], tags: ['魔王', '中庸道化連', '反派'], wk: 'Clayman LN.png', firstVol: 2,
    summary: '十大魔王時代的魔王「人形傀儡師」；受優樹指使策劃毀滅魔國聯邦，在魔王宴上被利姆路討伐。',
    desc: ['Tensura Wiki 克雷曼頁面：克雷曼是「十大魔王」時代的魔王，又稱「人形傀儡師」。他在{{yuuki}}的指使下策劃毀滅朱拉・坦派斯特聯邦與利姆路本人，最終被利姆路所殺（第 6 卷魔王宴）。他外貌像一位富有的貴族，淡紫色頭髮、尖下巴與尖耳朵，紅色眼睛透著聰明卻神經質的氣息。', '他是{{laplace}}的成員：Tensura Wiki 蒂亞頁面記載，古代魔導王朝索瑪的城堡被年幼的蜜莉姆摧毀後，{{kagali}}以「{{deathman}}」之身復活了{{tear}}、{{footman}}與克雷曼三人。他們建立了國家「{{jistav}}」，克雷曼成為統治者。', '第 3～6 卷，他以操縱他人的手段在幕後挑起戰亂：例如把從卡加里與優樹那裡得到的支配道具交給芙蕾，再由芙蕾送給蜜莉姆（Tensura Wiki 蜜莉姆經歷）。第 20 卷，蒂亞因移植了克雷曼的核心碎片而治癒傷勢、完全成熟（Tensura Wiki）。外傳漫畫《{{clayman-revenge}}》描寫他重生後的故事。'],
    facts: [['稱號', '人形傀儡師'], ['所屬', '{{laplace}}'], ['國家', '{{jistav}}'], ['結局', '第6卷被利姆路討伐']], related: ['laplace', 'kagali', 'tear', 'footman', 'yuuki', 'walpurgis', 'jistav', 'clayman-revenge'] });
  add('footman', { type: 'character', name: '弗特曼', ja: 'フットマン', en: 'Footman', aliases: ['憤怒的小丑'], tags: ['中庸道化連', '妖死族'], wk: 'Footman LN.png', firstVol: 3,
    summary: '中庸道化連的「憤怒的小丑」；第 18 卷身體被賈希爾奪取。',
    desc: ['Tensura Wiki 弗特曼頁面：他是{{laplace}}的成員，人稱「憤怒的小丑」。他是一個戴著覆蓋整張臉面具的魁梧男人，面具上的表情會在暴怒與喜悅之間瞬間切換。儘管外表與自嘲的態度看似隨便，他其實極為沉著精明，說話謹慎有禮。', '他原是古代魔導王朝索瑪時代效忠{{kagali}}的人之一；城堡被蜜莉姆摧毀後，被卡加里以{{deathman}}之身復活，與{{tear}}、{{clayman}}一同戴上面具陪伴她（Tensura Wiki 蒂亞頁面）。第 3 卷，他與蒂亞在魔國聯邦附近策動事件。', '第 18 卷《野望終焉》，遠古的高等人類始祖{{jahil}}奪取了弗特曼的身體——中庸道化連因此失去了一位同伴，這也成為第 18 卷「道化們的復仇」的導火線。'],
    facts: [['稱號', '憤怒的小丑'], ['種族', '{{deathman}}'], ['第18卷', '身體被{{jahil}}奪取']], related: ['laplace', 'tear', 'kagali', 'clayman', 'jahil'] });
  add('middray', { type: 'character', name: '米德雷', ja: 'ミッドレイ', en: 'Middray', tags: ['龍人族', '神官長', '蜜莉姆'], firstVol: 6,
    summary: '崇拜蜜莉姆的「祀龍之民」神官長，單純好戰的龍人族武僧。',
    desc: ['Tensura Wiki 米德雷頁面：米德雷是{{dragonewt}}，也是崇拜{{milim}}的「{{dragon-faithful}}」的神官長。他是一個高大肌肉發達的光頭男子，穿著神官袍，額頭中央有一顆痣。', '他是個頭腦簡單的戰鬥狂，不喜歡思考複雜的事，容易發怒；不過在某些場合也能保持冷靜。他堅信所有食材都應該生吃、不經烹調——這讓擅長料理的魔國聯邦與他之間發生過不少趣事（Tensura Wiki）。', '蜜莉姆的領地「被遺忘的龍之都」住著不到十萬人，他們與自然和諧共處、自願崇拜並服從蜜莉姆（Tensura Wiki 祀龍之民頁面）。米德雷是其中最強的戰士之一，在第 18 卷之後的天魔大戰中也追隨蜜莉姆參戰。'],
    facts: [['種族', '{{dragonewt}}'], ['職位', '{{dragon-faithful}}神官長'], ['信仰', '{{milim}}']], related: ['milim', 'dragon-faithful', 'dragonewt'] });
  add('hakurou', { type: 'character', name: '白老', ja: '白老（ハクロウ）', en: 'Hakurou', aliases: ['劍鬼'], tags: ['鬼人', '劍術指南役', '魔國聯邦'], firstVol: 2,
    summary: '傳奇劍術大師，魔國聯邦軍的劍術指南役；紅丸、紫苑等人的老師。',
    desc: ['Tensura Wiki 白老頁面：白老是侍奉{{rimuru}}的魔人。他早在還是無名的{{ogre}}時，劍技就已是傳說級；被利姆路接納並命名之後變得更強，擔任魔國聯邦軍的劍術總指南與幹部。作為大鬼族時，他是一位身材矮小的老人，銀髮、象牙般的白角。', 'Tensura Wiki 紅丸頁面記載，紅丸從小與同齡的大鬼們一起接受「劍鬼」白老的戰鬥訓練。第 2 卷大鬼族的村莊被半獸人攻滅後，他與紅丸、朱菜、紫苑、蒼影、黑兵衛一同來到利姆路身邊。', '他的女兒是天狗族的{{momiji}}，母親是天狗族的創始者{{kaede}}（Tensura Wiki 紅葉頁面）。在魔國聯邦，哥布塔等人都是被白老嚴格訓練出來的——第 13 卷帝國侵攻時，這些弟子們的成長就是他最好的成績單。'],
    facts: [['種族', '{{ogre}} → 鬼人'], ['職務', '劍術指南役'], ['女兒', '{{momiji}}'], ['弟子', '{{benimaru}}・{{gobta}}等']], related: ['benimaru', 'shion', 'shuna', 'souei', 'momiji', 'gobta'] });
  add('momiji', { type: 'character', name: '紅葉', ja: '紅葉（モミジ）', en: 'Momiji', tags: ['天狗族', '紅丸之妻'], firstVol: 8,
    summary: '天狗族族長楓之女、白老的女兒；後來成為紅丸的妻子。',
    desc: ['Tensura Wiki 紅葉頁面：紅葉是{{hakurou}}與天狗族始祖{{kaede}}的孩子。母親把她託付給白老，希望她能精進修行，但最重要的是與父親建立感情。她目前住在利姆路城。', '她身材嬌小，純白色及肩短髮在耳際漸變成紅色，嘴唇是櫻花色，眼神像狼一樣銳利；平時穿東方長袍、頭頂戴小帽子。與其他天狗不同，紅葉的外貌與人類相同。她看起來驕傲又急躁（Tensura Wiki）。', '她後來成為{{benimaru}}的妻子；Tensura Wiki 阿爾比斯頁面稱{{albis}}為紅丸的「第二位妻子」。'],
    facts: [['父', '{{hakurou}}'], ['母', '{{kaede}}'], ['夫', '{{benimaru}}'], ['初登場', '第8卷']], related: ['hakurou', 'kaede', 'benimaru', 'albis'] });
  add('kaede', { type: 'character', name: '楓', ja: '楓（カエデ）', en: 'Kaede', tags: ['天狗族', '始祖'], firstVol: 8,
    summary: '天狗族的創始者、紅葉的母親。',
    desc: ['Tensura Wiki 楓頁面：楓是天狗族的創始者，也是{{momiji}}的母親。她是一位高大美麗、有犬耳的女性，及腰白髮——年輕時她的白髮與女兒一樣在髮尾漸變成紅色，隨著年齡增長變成全白；她穿著深色幾何花紋的浴衣。', '作為天狗族的長老，她意志堅強而優雅；作為母親，她慈愛又溫柔。她把女兒託付給孩子的父親{{hakurou}}，希望紅葉不只精進修行，也能與父親建立感情（Tensura Wiki 紅葉頁面）。', '天狗族因此與魔國聯邦結下深厚的緣分：紅葉後來成為{{benimaru}}的妻子。'],
    facts: [['種族', '天狗族（始祖）'], ['女兒', '{{momiji}}'], ['伴侶', '{{hakurou}}']], related: ['momiji', 'hakurou'] });
  add('albis', { type: 'character', name: '阿爾比斯', ja: 'アルビス', en: 'Albis', aliases: ['黃蛇角'], tags: ['獸人', '三獸士', '紅丸之妻'], firstVol: 4,
    summary: '「黃蛇角」，尤拉薩尼亞三獸士之首；後來成為紅丸的第二位妻子。',
    desc: ['Tensura Wiki 阿爾比斯頁面：她人稱「黃蛇角」，是{{carrion}}麾下的獸人，也是{{eurazania}}「{{three-beastketeers}}」的領袖；她同時是{{benimaru}}的第二位妻子。', '她眼神冷淡、有一雙蛇眼，黑金色頭髮，身材豐滿。平時以人型出現，展現力量時會化為介於人型與完全獸化之間的姿態——雙腿變成蛇尾、頭上長角；喝醉時也會出現這個樣子。完全戰鬥型態時，她幾乎全身覆蓋鱗片（Tensura Wiki）。', '第 6 卷魔王宴前後，她與蘇菲亞率領獸人軍在紅丸的指揮下對抗克雷曼軍；此後她與魔國聯邦關係日益密切。'],
    facts: [['稱號', '黃蛇角'], ['所屬', '{{three-beastketeers}}（首領）'], ['夫', '{{benimaru}}']], related: ['carrion', 'suphia', 'benimaru', 'momiji', 'three-beastketeers'] });
  add('venom', { type: 'character', name: '維諾姆', ja: 'ヴェノム', en: 'Venom', tags: ['惡魔', '黑色軍團', '迪亞布羅的部下'], firstVol: 11,
    summary: '迪亞布羅的直屬部下、黑色軍團的龐克惡魔；天生擁有獨有技能的轉生者惡魔。',
    desc: ['Tensura Wiki 維諾姆頁面：維諾姆是{{diablo}}的直屬部下，屬於{{black-numbers}}的黑系惡魔。與{{three-devils}}不同，他從不敢質疑上司的命令。據說他非常年輕，卻天生擁有獨有技能，是「獨有惡魔」；他手下有一百名部下。', '迪亞布羅在魔界遇見他時，無論被打多少次都死不服輸，迪亞布羅因此認為他或許對利姆路有用。他看起來像個龐克搖滾歌手；作為上位惡魔，他的外貌異常接近人類，可能是因為他是轉生者（Tensura Wiki）。', '第 11 卷起登場，在帝國篇與天魔大戰中隨迪亞布羅行動。'],
    facts: [['所屬', '{{black-numbers}}'], ['上司', '{{diablo}}'], ['特徵', '天生獨有技能・轉生者']], related: ['diablo', 'black-numbers', 'demon'] });
  add('kurobe', { type: 'character', name: '黑兵衛', ja: '黒兵衛（クロベエ）', en: 'Kurobe', tags: ['鬼人', '鍛冶師', '魔國聯邦'], firstVol: 2,
    summary: '魔國聯邦首屈一指的鍛冶師，原大鬼族村的刀匠；紫苑的剛力丸就出自他手。',
    desc: ['Tensura Wiki 黑兵衛頁面：黑兵衛是鬼人，朱拉・坦派斯特聯邦最頂尖的鍛冶師。作為大鬼族時，他是一個灰色肌膚的肌肉大漢；被命名後卻變成一個相當普通的中年男子——利姆路還因此對他產生了某種來自前世的親切感。', '儘管外表兇猛，他說話溫和、善良有禮。他原本就是大鬼族村的鍛冶師，熱愛鍛造；在第 2 卷投靠利姆路的六名大鬼中，他是最不擅戰鬥的一位（Tensura Wiki）。', '{{shion}}的愛刀「{{gorikimaru}}」最初就是他在半獸人戰爭決戰前打造的大劍（Tensura Wiki 剛力丸頁面）。他也與{{kaijin}}等矮人工匠合作，為魔國聯邦打造武器與防具。'],
    facts: [['種族', '{{ogre}} → 鬼人'], ['職務', '首席鍛冶師'], ['代表作', '{{gorikimaru}}']], related: ['kaijin', 'shion', 'gorikimaru', 'benimaru'] });
  add('treyni', { type: 'character', name: '特蕾妮', ja: 'トレイニー', en: 'Treyni', aliases: ['樹妖精'], tags: ['樹妖精', '朱拉大森林'], firstVol: 2,
    summary: '住在朱拉大森林的樹妖精（Dryad），森林的管理者；菈米莉絲的部下。',
    desc: ['Tensura Wiki 特蕾妮頁面：特蕾妮是住在{{jura-forest}}的樹妖精（ドライアド）。她外貌是一位成熟的年輕女性，綠髮藍眼、五官分明，是一位半透明的空靈美人，穿著水藍色長裙、赤腳。', '身為森林的管理者，她擁有與這個身分相稱的威嚴與優雅，口才好、聰明，能輕鬆地居中協調多方勢力。但在那份外表之下，她其實是個孩子氣又情緒化的人，很像她的主人（菈米莉絲）（Tensura Wiki）。', '第 2 卷，她為了半獸人王的威脅前來請求利姆路協助，促成了朱拉大森林大同盟。'],
    facts: [['種族', '樹妖精'], ['居所', '{{jura-forest}}'], ['主人', '{{ramiris}}']], related: ['ramiris', 'jura-forest', 'rimuru'] });
  add('minitz', { type: 'character', name: '米尼茲', ja: 'ミニッツ', en: 'Minitz', tags: ['東方帝國', '宰相'], wk: 'Minitz LN.png', firstVol: 13,
    summary: '前東方帝國機甲軍團少將、卡利古利奧的左右手；戰後成為正幸新帝國的宰相。',
    desc: ['Tensura Wiki 米尼茲頁面：米尼茲曾是東方帝國{{armored-division}}的高階少將，也是{{calgurio}}的左右手。他退役後，被選為正幸治下改革後的東方帝國新任宰相。', '他是一位衣著講究的中年男子，初登場時穿著仿帝國制服的昂貴服裝，退役後改穿簡單的黑色西裝；黑髮、短短的八字鬍。他是個怪人，加入軍隊是為了比拚智謀，熱愛戰鬥、總是在尋找樂趣（Tensura Wiki）。', '第 13 卷帝國侵攻時，他隨機甲軍團進入魔國聯邦；戰後在卡利古利奧的重建工作與{{masayuki}}的新帝國中扮演關鍵角色。'],
    facts: [['原職', '{{armored-division}}少將'], ['上司', '{{calgurio}}'], ['戰後', '新帝國宰相']], related: ['calgurio', 'masayuki', 'eastern-empire', 'armored-division'] });
  add('gozaline', { type: 'character', name: '葛莎琳', ja: 'ゴウザリン', en: 'Gozaline', tags: ['東方帝國', '魔獸軍團'], firstVol: 15,
    summary: '東方帝國魔獸軍團三將之一；第 15 卷與加德拉交戰，最後敗於轉生的加德拉。',
    desc: ['Tensura Wiki 葛莎琳頁面：她是東方帝國魔獸軍團「三將」之一，格拉迪姆的部下，最後死於{{gadra}}之手。她原是異民族的巫女，後來追隨一頭羅蕾萊（海妖），格拉迪姆擊敗羅蕾萊之後，她改為追隨格拉迪姆。', '第 15 卷，魔獸軍團抵達戰場時，葛莎琳選擇加德拉作為對手。加德拉駕駛「魔導巨像」牽制維爾格琳德後與她交戰，巨像失去四肢，加德拉以獻祭魔法與她同歸於盡，她卻存活了下來（Tensura Wiki 加德拉經歷）。', '之後加德拉以魔導巨像的殘骸受肉、轉生為金屬惡魔，以「魔導書」擊敗了葛莎琳（本站第 15 卷）。'],
    facts: [['所屬', '帝國魔獸軍團三將'], ['對手', '{{gadra}}'], ['結局', '第15卷敗於加德拉']], related: ['gadra', 'eastern-empire'] });
  add('arios', { type: 'character', name: '阿里歐斯', ja: 'アリオス', en: 'Arios', tags: ['異世界人', '妖天', '米迦勒軍'], firstVol: 14,
    summary: '流浪的異世界人，被達姆拉達所殺後以死人之身復活、成為妖天；最後死於維加之手。',
    desc: ['Tensura Wiki 阿里歐斯頁面：他是一名「流浪異世界人」，也是效命{{michael}}的{{mystic-angel}}，最後死於{{vega}}之手。他身材矮小，自尊心卻很大、對自己的能力過度自信。', '他對殺死自己的{{damrada}}懷有強烈的怨恨，並靠著這份怨恨以{{deathman}}之身復活，追求更強的力量（Tensura Wiki）。Wiki 斷罪之王頁面記載：米迦勒在近藤死前回收了「{{sandalphon}}」，把它作為究極賦予「刑罰之王」交給阿里歐斯。', '本站第 19 卷：{{souei}}以「{{parallel-existence}}」閃避阿里歐斯的審判之彈，施展「千影死」殲滅對手（《轉スラX》收錄插圖）。'],
    facts: [['出身', '流浪異世界人'], ['種族', '{{mystic-angel}}'], ['能力', '刑罰之王（{{sandalphon}}）'], ['結局', '死於{{vega}}之手']], related: ['michael', 'damrada', 'souei', 'sandalphon', 'vega'] });
  add('shinji', { type: 'character', name: '谷村真治', ja: '谷村 真治', en: 'Shinji Tanimura', aliases: ['真治'], tags: ['異世界人', '加德拉的弟子', '研究員'], wk: 'Shinji.PNG', firstVol: 12,
    summary: '日本出身的異世界人、加德拉的弟子；投靠魔國聯邦後成為菈米莉絲的研究助手。',
    desc: ['Tensura Wiki 谷村真治頁面：他是來自日本的異世界人、{{gadra}}的弟子，曾任東方帝國的軍官；獲得魔國聯邦庇護後，目前擔任{{ramiris}}的助手。他是一位黑髮黑眼、穿著白袍的年輕人。', '他個性悠閒，對帝國的軍階之爭毫無興趣，比起追求力量更喜歡待在研究室裡（Tensura Wiki）。', '第 12 卷，他與同伴以 A 級高段冒險者的身分潛入迷宮，被沐浴在迷宮魔素中進化的亞達爾曼一行輕鬆擊敗（本站第 12 卷）。', '他與加德拉的師徒關係，也讓魔國聯邦與帝國的魔法研究者之間多了一條連結。'],
    facts: [['出身', '日本（異世界人）'], ['師父', '{{gadra}}'], ['現職', '{{ramiris}}的助手']], related: ['gadra', 'ramiris', 'adalmann', 'otherworlder'] });
  add('seven-generals', { type: 'organization', name: '七凶天將', ja: '七凶天将', en: 'Seven Heavenly Generals', aliases: ['七天'], tags: ['天使軍', '費爾德威'], firstVol: 19,
    summary: '費爾德威為了協助米迦勒復活維爾達納瓦而集結的強大魔人集團。',
    desc: ['Tensura Wiki 七凶天將頁面：七凶天將又稱「七天」，是{{feldway}}為了協助自己與{{michael}}復活{{veldanava}}而集結的強大魔人集團。', '費爾德威原本的計畫是只讓持有天使系究極能力的人加入，並任命{{kagali}}與{{obera}}為七凶天將；{{vega}}原本要編入「四星帥」，{{mai-furuki}}與奧莉亞則擔任後援。然而計畫不得不大幅修改——歐貝拉倒戈投向蜜莉姆，就是最大的變數之一（Tensura Wiki）。', '{{pico}}與{{garasha}}也曾隸屬七凶天將；她們在第 21 卷被朱菜解放、回到迪諾身邊。', '這個集團的成員組成，反映了天使陣營內部的複雜關係：有被支配的人、有自願加入的人，也有中途倒戈的人。'],
    facts: [['組建者', '{{feldway}}'], ['目的', '復活{{veldanava}}'], ['相關成員', '{{kagali}}・{{obera}}・{{pico}}・{{garasha}}']], related: ['feldway', 'michael', 'kagali', 'obera', 'pico', 'garasha', 'vega'] });
  add('three-admirals', { type: 'organization', name: '三妖帥', ja: '三妖帥', en: 'Three Mystic Admirals', tags: ['妖魔族', '始原七天使'], firstVol: 16,
    summary: '隨費爾德威前往異界監視伊瓦拉潔、一同墮落為妖天的三位始原天使。',
    desc: ['Tensura Wiki 三妖帥頁面：三妖帥指的是追隨{{feldway}}前往異界（冥界）、協助監視{{ivarage}}的三位{{angels-of-origin}}；他們與費爾德威一樣被魔素侵蝕，成為{{mystic-angel}}。', 'Wiki 妖天頁面記載，最初的妖天正是費爾德威、{{cornu}}、{{obera}}與{{zalario}}被伊瓦拉潔的魔素侵蝕而誕生的。三妖帥因此由柯爾努、歐貝拉、札拉里歐組成，札拉里歐是首席。', '在柯爾努戰死、歐貝拉倒戈之後，三妖帥被「三星帥」取代（Tensura Wiki）。歐貝拉的倒戈是第 18～19 卷天使陣營分裂的關鍵。', '三妖帥的瓦解，正是天使陣營從內部開始崩潰的徵兆。'],
    facts: [['首領', '{{feldway}}'], ['成員', '{{zalario}}・{{cornu}}・{{obera}}'], ['後繼', '三星帥']], related: ['feldway', 'zalario', 'cornu', 'obera', 'mystic-angel'] });
  add('twelve-generals', { type: 'organization', name: '十二蟲將', ja: '十二蟲将', en: 'Twelve Insect Generals', tags: ['蟲魔族', '傑拉努斯'], firstVol: 18,
    summary: '蟲魔王傑拉努斯麾下的最高幹部，率領三百萬以上的蟲魔大軍。',
    desc: ['Tensura Wiki 十二蟲將頁面：十二蟲將是蟲之王{{zelanus}}麾下的最高幹部，合計率領超過三百萬的蟲型魔物大軍，經常與妖魔族及幻獸族交戰。統帥是傑拉努斯的長子{{zess}}。', '原本有十二位，最後只剩九位：{{razul}}背棄了蟲魔族，{{apito}}與{{zegion}}則被傑斯攻擊而逃離異界。拉祖爾在第 11 卷被紫苑與嵐牙擊敗，另一位蟲將米娜札在第 15 卷同樣死於紫苑之手（Tensura Wiki）。', '換言之，迷宮十傑的傑基翁與阿比特，原本就是要填補十二蟲將空缺而誕生的——他們成了魔國聯邦的守護者，與原本的同族兵戎相見。'],
    facts: [['主君', '{{zelanus}}'], ['統帥', '{{zess}}'], ['兵力', '三百萬以上'], ['脫離者', '{{razul}}・{{zegion}}・{{apito}}']], related: ['zelanus', 'zess', 'razul', 'zegion', 'apito', 'insectar'] });
  add('imperial-guardians', { type: 'organization', name: '帝國皇帝近衛騎士團', ja: '帝国皇帝近衛騎士団', en: 'Imperial Guardians', aliases: ['皇帝近衛騎士團', '近衛騎士'], tags: ['東方帝國'], firstVol: 12,
    summary: '東方帝國軍中最強者的集團，兼任皇帝的近衛與處理要務的精英特務。',
    desc: ['Tensura Wiki 帝國皇帝近衛騎士團頁面：這是東方帝國軍中由強者組成的集團，同時擔任皇帝的皇家近衛與處理重要任務的精英特務。它原本是為了從帝國軍中挑選出最強者而設立，每位成員至少都有「仙人」級的實力。', '成員被授予國家最高的榮譽，包括「近衛騎士」的正式稱號，在與其他部隊往來時至少擁有上校級的權限（Tensura Wiki）。團長是{{kondou}}，副團長是{{damrada}}（本站第 12 卷）。', 'Wiki 古城舞衣頁面記載，{{mai-furuki}}正是死於帝國近衛之手——優樹的政變，與這支皇帝最忠誠的部隊正面衝突。'],
    facts: [['團長', '{{kondou}}'], ['副團長', '{{damrada}}'], ['實力', '至少仙人級']], related: ['kondou', 'damrada', 'eastern-empire', 'rudra', 'iib'] });
  add('iib', { type: 'organization', name: '帝國情報局', ja: '帝国情報局', en: 'Imperial Intelligence Bureau', aliases: ['情報局'], tags: ['東方帝國', '近藤'], firstVol: 12,
    summary: '東方帝國的情報機關，由近藤達也創立並擔任局長。',
    desc: ['Tensura Wiki 帝國情報局頁面：帝國情報局（IIB）是東方帝國的情報組織，隸屬於帝國皇帝近衛騎士團體系。', 'Wiki 近藤達也頁面記載：近藤為了全面蒐集情報而創立帝國情報局，建立起延伸到帝國國境之外的龐大諜報網。他靈活地穿梭在政治陰謀之間，以外交手腕與暗中清除並用來解決衝突；儘管握有莫大的權力與影響力，他始終保留「中尉」的軍階，象徵自己作為皇帝副官的忠誠。', '第 12 卷，近藤在皇帝居所刺殺加德拉的一幕（第 12 卷插圖），就是情報局局長「暗中清除」手段的一例。'],
    facts: [['創立者・局長', '{{kondou}}'], ['所屬', '{{imperial-guardians}}']], related: ['kondou', 'imperial-guardians', 'eastern-empire'], src: [S.page('Tatsuya Kondou')] });
  add('armored-division', { type: 'organization', name: '機甲軍團', ja: '機甲軍団', en: 'Armored Division', tags: ['東方帝國', '卡利古利奧'], firstVol: 12,
    summary: '卡利古利奧指揮的帝國最大軍團，融合異世界科技與魔導科學，兵力超過兩百萬。',
    desc: ['Tensura Wiki 機甲軍團頁面：機甲軍團由{{calgurio}}指揮，是融合了各個世界的科學技術與魔法科技的部隊。它是帝國規模最大的軍團，兵力超過兩百萬，其中一百萬可立即投入侵略。', '軍團分為三個部分：採用異世界改造技術的「機甲改造兵團」、「魔導戰車師團」與「空戰飛行兵團」（Tensura Wiki）。', '第 13 卷帝國侵攻時，它是進攻魔國聯邦的主力之一；小說插圖描繪了{{carrera}}與{{geld}}聯手殲滅機甲軍團的一幕。{{minitz}}是軍團的高階少將。', '它代表了東方帝國「科技帝國」的一面，與魔國聯邦的魔法、魔物戰力形成對比。'],
    facts: [['指揮官', '{{calgurio}}'], ['兵力', '超過兩百萬'], ['編制', '機甲改造兵團・魔導戰車師團・空戰飛行兵團']], related: ['calgurio', 'minitz', 'eastern-empire', 'carrera', 'geld'] });
  add('cerberus', { type: 'organization', name: '三巨頭（地下組織）', ja: '三巨頭（ケルベロス）', en: 'Cerberus', aliases: ['三巨頭', 'ケルベロス'], tags: ['東方帝國', '優樹', '地下組織'], firstVol: 7,
    summary: '神樂坂優樹在東方帝國創立並領導的秘密結社，由達姆拉達、米夏、維加三位首領管理。',
    desc: ['Tensura Wiki 三巨頭頁面：三巨頭（ケルベロス）是以東方帝國為據點的秘密結社，由{{yuuki}}創立並領導，是與自由公會相對的龐大組織。從合法到非法，只要對組織有利，任何工作都會接；他們在黑市的支配力，來自於他們的工作背後總有貴族或大勢力撐腰。', '官方用語集說明「三巨頭」是地下組織的三位首領；本站第 12 卷：新任帝國軍團長優樹帶著卡加里，出席與三巨頭——{{damrada}}、{{misha}}、{{vega}}——的會議，米夏從達姆拉達手中接手與羅佐一族的交涉。', '三巨頭的三人後來走上截然不同的道路：達姆拉達其實效忠魯德拉、米夏留在優樹身邊、維加則成為天使軍的一員。'],
    facts: [['創立者', '{{yuuki}}'], ['首領', '{{damrada}}・{{misha}}・{{vega}}'], ['據點', '{{eastern-empire}}']], related: ['yuuki', 'damrada', 'misha', 'vega', 'rozzo'] });
  add('five-elders', { type: 'organization', name: '五大老', ja: '五大老', en: 'Five Elders', tags: ['西方評議會', '羅佐一族'], wk: 'Five Elders Manga.png', firstVol: 7,
    summary: '在幕後操縱西方諸國評議會的五名人類，首領是格蘭貝爾・羅佐。',
    desc: ['Tensura Wiki 五大老頁面：五大老是在幕後秘密操縱{{council}}的一群人類，其中四人是首領的後代。他們的終極目標是透過經濟掌控世界，卻因為新國家魔國聯邦的出現而受到威脅；在多次對付魔國聯邦的陰謀失敗後，這個集團最終瓦解。', '他們曾計畫利用七曜老師、十大聖人等勢力消滅魔國聯邦（Tensura Wiki）。首領就是{{granbell}}——本站第 11 卷：瑪麗亞貝爾死後，格蘭貝爾最後一次召集「五大老」，展開擊潰利姆路、魯米納斯與雷昂的最終計畫。', '官方用語集也收錄了這個詞。五大老與{{rozzo}}的關係密切，是第 7～11 卷「人類一方的黑幕」。'],
    facts: [['首領', '{{granbell}}'], ['操縱對象', '{{council}}'], ['結局', '第11卷前後瓦解']], related: ['granbell', 'rozzo', 'council', 'maribel', 'seven-days'] });
  add('three-beastketeers', { type: 'organization', name: '三獸士', ja: '三獣士', en: 'Three Beastketeers', tags: ['尤拉薩尼亞', '獸人'], wk: 'Three Beastketeers Manga.png', firstVol: 3,
    summary: '獸王國尤拉薩尼亞中地位僅次於卡利翁的三位獸人：阿爾比斯、蘇菲亞、弗比歐。',
    desc: ['Tensura Wiki 三獸士頁面：三獸士指的是獸王國{{eurazania}}中地位僅次於前魔王{{carrion}}的三位獸人——{{albis}}、{{suphia}}與弗比歐。', '她們在尤拉薩尼亞備受尊敬，在卡利翁之後擁有獸人中最大的權威；第 6 卷，正是她們讓獸人軍接受魔國聯邦總大將紅丸的指揮，對抗克雷曼的軍隊（Tensura Wiki）。尤拉薩尼亞是實力主義國家，三獸士的地位也是靠實力換來的。', '弗比歐在第 3 卷曾受克雷曼唆使到魔國聯邦鬧事，之後卡利翁因此被克雷曼誣為叛徒；本站第 3、6 卷的劇情都與三獸士有關。'],
    facts: [['成員', '{{albis}}・{{suphia}}・弗比歐'], ['主君', '{{carrion}}'], ['國家', '{{eurazania}}']], related: ['carrion', 'albis', 'suphia', 'eurazania'] });
  add('dragon-faithful', { type: 'organization', name: '祀龍之民', ja: '竜を祀る民', en: 'Dragon Faithful', tags: ['蜜莉姆', '信仰'], wk: 'Dragon Faithful Manga.jpg', firstVol: 6,
    summary: '崇拜「龍之公主」蜜莉姆的人們，住在她的領地「被遺忘的龍之都」。',
    desc: ['Tensura Wiki 祀龍之民頁面：祀龍之民是崇拜「龍之公主」{{milim}}的人們。嚴格來說，他們在成為蜜莉姆的正式部下之前，就已自願崇拜並服從她的命令。', '蜜莉姆的領地被稱為「被遺忘的龍之都」，住著不到十萬人，他們與自然和諧共處、依靠土地維生（Tensura Wiki）。神官長是{{dragonewt}}的{{middray}}。', '第 6 卷之後，蜜莉姆把卡利翁的尤拉薩尼亞與芙蕾的領地納入旗下，祀龍之民也與魔國聯邦有了更多往來；天魔大戰中，他們追隨蜜莉姆對抗蟲魔族。'],
    facts: [['信仰對象', '{{milim}}'], ['居所', '被遺忘的龍之都'], ['神官長', '{{middray}}']], related: ['milim', 'middray', 'dragonewt'] });

  /* ---------- 技能・技藝・道具 ---------- */
  add('drago-nova', { type: 'skill', name: '龍星爆炎霸', ja: '竜星爆炎覇（ドラゴノヴァ）', en: 'Drago Nova', aliases: ['龍星爆炎', 'Drago Nova'], tags: ['蜜莉姆', '星魔法'], wk: 'LN 20 06.jpg', firstVol: 5,
    summary: '蜜莉姆的王牌「星魔法」，以星塵代替魔素、足以毀滅星系的光束。',
    desc: ['Tensura Wiki 龍星爆炎霸頁面：這是{{milim}}使用的「星魔法」，運作原理不明，使用的是星塵而非魔素。使用者在雙手之間把星塵聚成球體，再向前方以光束形式爆發。', '它是一種威力驚人的攻擊，沒有任何結界能承受，能輕易毀滅一顆行星、甚至一整個星系；威力大到即使想把它送往異次元也無法阻止，最多只能稍微減輕損害（Tensura Wiki）。小說初次使用可追溯到第 5 卷。', '小說第 20 卷插圖：蜜莉姆為了迅速擊敗{{zelanus}}，發動了她的王牌「龍星爆炎霸」。'],
    facts: [['使用者', '{{milim}}'], ['分類', '星魔法'], ['能源', '星塵'], ['第20卷', '對傑拉努斯']], related: ['milim', 'zelanus', 'satanael'] });
  add('satanael', { type: 'skill', name: '憤怒之王', ja: '憤怒之王（サタナエル）', en: 'Satanael', aliases: ['サタナエル', 'Stampede'], tags: ['蜜莉姆', '究極能力', '七大罪系'], wk: 'Milim Nava Stampede LN.png', firstVol: 18,
    summary: '蜜莉姆的究極能力，七大罪系之一；以怒氣增殖魔素，第 20 卷暴走型態的根源。',
    desc: ['Tensura Wiki 憤怒之王頁面：這是{{milim}}的究極能力，也是七大罪系技能之一（第 6 卷被提及，第 18 卷正式命名）。其子技能「魔素增殖爐」以使用者的憤怒與魔素為燃料：吸收周圍的魔素與自己的魔素混合，以類似核融合的過程產生更多魔素。', '這讓使用者的能量大幅增加、無論消耗多少都不會減少，幾乎可以無限地戰鬥下去，甚至在「停止的世界」中也能運作（Tensura Wiki）。Wiki 傲慢之王頁面記載，基伊曾解析憤怒之王，但只能安全使用到四成。', 'Wiki 為本條目收錄的圖片是小說第 20 卷蜜莉姆「暴走（Stampede）」型態的草圖——失去同伴的憤怒，讓這份無限增殖的力量失去了控制，並被費爾德威的{{regalia-dominion}}利用。'],
    facts: [['持有者', '{{milim}}'], ['分類', '七大罪系究極能力'], ['子技能', '魔素增殖爐'], ['第20卷', '暴走型態']], related: ['milim', 'regalia-dominion', 'lucifer', 'drago-nova'] });
  add('sanctuary', { type: 'skill', name: '聖域化', ja: '聖域化', en: 'Sanctuary', aliases: ['神聖崩壞', '神聖復活', 'Sanctuary'], tags: ['魯米納斯', '奧義'], firstVol: 20,
    summary: '魯米納斯「信仰與恩寵之秘奧」的最深奧義；借用信徒的力量，能戰勝遠比自己強大的對手。',
    desc: ['Tensura Wiki 聖域化頁面：聖域化是{{luminus}}所修習的「信仰與恩寵之秘奧」的最深奧義，被稱為王牌的力量，能讓使用者戰勝遠比自己強大的對手。', '它把信仰與恩寵的原理顛倒過來：不是信徒向神借力，而是神借用信徒的力量。它以信徒大腦的運算能力為媒介進行「並列演算」，擴大使用者的演算領域並借用其力量（Tensura Wiki）。', '小說第 20 卷插圖：魯米納斯為了掩護紫苑，以究極的「神聖崩壞（Sanctuary Disintegration）」攻向達格魯爾；第 22 卷插圖則收錄了「神聖復活（Sanctuary Resurrection）」。本站中文的「神聖崩壞」「神聖復活」依英文插圖說明翻譯，日文原名待確認。'],
    facts: [['使用者', '{{luminus}}'], ['原理', '借用信徒的運算力（並列演算）'], ['第20卷', '神聖崩壞'], ['第22卷', '神聖復活']], related: ['luminus', 'dagruel', 'western-church'] });
  add('yaoyorozu', { type: 'skill', name: '導之巫女（八百萬）', ja: '導之巫女（ヤオヨロズ）', en: 'Yaoyorozu', aliases: ['八百萬', '導之巫女', 'ヤオヨロズ'], tags: ['朱菜', '究極能力'], firstVol: 21,
    summary: '朱菜在第 21 卷覺醒的究極能力，統合「解析者」與「製作者」；終極的輔助能力。',
    desc: ['Tensura Wiki 導之巫女頁面：導之巫女（讀作ヤオヨロズ，八百萬）是{{shuna}}覺醒的究極能力，由她的獨有技能「解析者」與「製作者」統合而成。', '它可以說是「豐穰之王（シュブ・ニグラス）」的孩子，是利姆路複製的眾多技能的集大成；據說擁有引導與強化他人的力量，是終極的輔助能力。子技能包括「解析鑑定」，相關技藝有「模倣改變」（Tensura Wiki）。', '小說第 21 卷插圖：朱菜以新覺醒的導之巫女，協助把{{dino}}的同伴{{pico}}與{{garasha}}從費爾德威的支配中解放——第 2 卷那位被護在身後的公主，成了解開天使長支配的關鍵。'],
    facts: [['持有者', '{{shuna}}'], ['統合來源', '解析者＋製作者'], ['性質', '終極輔助'], ['第21卷', '解放皮可與加拉夏']], related: ['shuna', 'pico', 'garasha', 'dino', 'ultimate-dominion'] });
  add('apotheosis', { type: 'skill', name: '生體神格化', ja: '生体神格化', en: 'Apotheosis', aliases: ['神化'], tags: ['迪諾', '墮天族'], wk: 'LN 21 02.png', firstVol: 21,
    summary: '迪諾、皮可、加拉夏能進入的狀態：以神話級神器暫時解除身體限制，讓神之權限寄宿於體內。',
    desc: ['Tensura Wiki 生體神格化頁面：這是{{dino}}、{{pico}}與{{garasha}}能夠進入的狀態。透過神話級的神聖武裝，暫時解除他們身體上的限制，讓「神的權限」被迫寄宿在體內，把他們提升到更適合戰鬥的層次。', '由於負擔沉重，這個狀態無法長時間維持，否則可能遭到反噬（Tensura Wiki）。', 'Wiki 迪諾頁面描述了神化後的樣貌：他化為閃耀的身影，背生黑白交錯的六對十二翼，髮色轉為灰濛，額頭出現星形印記，身穿漆黑的祭司服。小說第 21 卷插圖：「迪諾發動神化，釋放了沉睡的力量與型態。」'],
    facts: [['使用者', '{{dino}}・{{pico}}・{{garasha}}'], ['媒介', '神話級神聖武裝'], ['代價', '負擔沉重・不可長時間使用']], related: ['dino', 'pico', 'garasha', 'fallen'] });
  add('void-fist', { type: 'skill', name: '虛空拳', ja: '虚空拳', en: 'Void Fist', aliases: ['虛無崩拳'], tags: ['傑基翁', '維爾德拉流鬥殺法'], wk: 'LN 21 09.jpg', firstVol: 21,
    summary: '傑基翁的維爾德拉流鬥殺法：把能量壓縮在拳中，以時空操作送入對手體內，擦過即致命。',
    desc: ['Tensura Wiki 虛空拳頁面：這是{{zegion}}使用的「{{veldora-style}}」技藝。它把使用者的能量聚集、壓縮在拳頭裡，接觸時以時空操作把能量傳入對手體內。', '因此即使只是擦過，也會成為致命一擊——使用者的能量會從內部摧毀目標。與{{azathoth}}產生的破壞能量結合時尤其有效（Tensura Wiki）。', '小說第 21 卷插圖：「傑基翁以虛空拳勉強擦過{{zelanus}}。」本站第 21 卷正文中的「虛無崩拳」即指此招，正式名稱依 Wiki 為「虛空拳」。', '這也是維爾德拉流鬥殺法中，少數由弟子發揚光大的招式之一。'],
    facts: [['使用者', '{{zegion}}'], ['流派', '{{veldora-style}}'], ['特性', '擦過即致命']], related: ['zegion', 'veldora-style', 'zelanus', 'veldora'] });
  add('draconic-flare', { type: 'skill', name: '黑炎龍化爆獄霸', ja: '黒炎竜化爆獄覇', en: 'Draconic Flare', aliases: ['龍炎'], tags: ['卡利斯', '維爾德拉流鬥殺法'], firstVol: 21,
    summary: '卡利斯（伊弗利特）反覆改良「炎化爆獄陣」而成的維爾德拉流鬥殺法，最強的火焰系技藝之一。',
    desc: ['Tensura Wiki 黑炎龍化爆獄霸頁面：這是卡利斯（{{ifrit}}）使用的「{{veldora-style}}」技藝。卡利斯反覆改良{{flare-circle}}，最後完成了更實用的技術：範圍直徑約三公尺，封入其中的熱能也隨之增加。', '它超越了「地獄火焰」，是最強的火焰系技藝之一；而且發動後不會結束，卡利斯可以隨意調整內部溫度。他運用自己與利姆路戰鬥時學到的經驗，把能量集中在敵人身上（Tensura Wiki）。', '第 1 卷，伊弗利特以炎化爆獄陣困住利姆路；第 21 卷，他以進化後的同一招，在迷宮中撞擊被強化的邪龍獸——昔日的敵人，成了魔國聯邦的戰力。'],
    facts: [['使用者', '{{ifrit}}（卡利斯）'], ['前身', '{{flare-circle}}'], ['第21卷', '對邪龍獸']], related: ['ifrit', 'flare-circle', 'veldora-style'] });
  add('veldora-style', { type: 'skill', name: '維爾德拉流鬥殺法', ja: 'ヴェルドラ流闘殺法', en: 'Veldora-Style Killing Arts', aliases: [], tags: ['維爾德拉', '技藝'], firstVol: 6,
    summary: '維爾德拉在利姆路胃袋中閱讀漫畫、重現其中招式而創造的一系列技藝。',
    desc: ['Tensura Wiki 維爾德拉流鬥殺法頁面：這是{{veldora}}在{{rimuru}}胃袋中創造的一系列技藝。他翻閱利姆路記憶中的虛構招式，把有用的重現出來；因此這套技藝分為兩類：原創招式，以及「抄襲」自熱門漫畫的重現招式。', '已知的原創招式包括「灼熱連彈」「霸龍絕影拳」，以及卡利斯的「{{draconic-flare}}」等；{{zegion}}的「{{void-fist}}」也屬於這個流派（Tensura Wiki）。', '第 1 卷，利姆路把維爾德拉吞進胃袋解析無限牢獄；維爾德拉在裡面讀了三上悟的漫畫記憶，於是有了這套招式。第 10 卷之後正式命名，傑基翁、卡利斯等人都是維爾德拉的弟子。'],
    facts: [['創始者', '{{veldora}}'], ['來源', '三上悟記憶中的漫畫'], ['門徒', '{{zegion}}・{{ifrit}}']], related: ['veldora', 'zegion', 'ifrit', 'void-fist', 'draconic-flare'] });
  add('einherjar', { type: 'skill', name: '死去的英雄（英靈）', ja: '死せる英雄（エインヘリャル）', en: 'Einherjar', aliases: ['英靈', '死せる英雄', 'エインヘリャル'], tags: ['正幸', '真勇者'], wk: 'LN 20 07.jpg', firstVol: 19,
    summary: '把「並列存在」套用在真勇者「霸王之旗」上產生的英靈；第 20 卷，英靈近藤協助卡蕾拉。',
    desc: ['Tensura Wiki 死去的英雄頁面：英靈是把「{{parallel-existence}}」套用在{{true-hero}}的「霸王之旗」上所產生的結果。英靈幾乎完美地複製了本人，擁有其所有記憶與經驗，並處於類似「藝術家」變身般的「完美型態」。', '英靈能獨立於使用者行動，連本人生前使用的武器都會以「物質創造」完整重現，即使英靈被解除也會保留下來（Tensura Wiki）。', '小說第 20 卷插圖：「英靈{{kondou}}，把『斷罪』之力集中到{{carrera}}的{{golden-gun}}中。」Wiki 佩利歐德頁面也記載，她死於卡蕾拉與近藤的英靈之手。這份力量的源頭是{{masayuki}}的真勇者——帝國的忠臣，在繼承魯德拉靈魂的少年手中再度上陣。'],
    facts: [['來源', '{{true-hero}}（霸王之旗）＋{{parallel-existence}}'], ['持有者', '{{masayuki}}'], ['第20卷', '英靈近藤']], related: ['masayuki', 'true-hero', 'kondou', 'carrera', 'golden-gun'] });
  add('golden-gun', { type: 'item', name: '黃金槍', ja: '黄金銃', en: 'Golden Gun', aliases: [], tags: ['卡蕾拉', '神話級'], wk: 'Golden Gun LN.png', firstVol: 15,
    summary: '卡蕾拉的神話級手槍，由近藤達也的南部手槍進化而成。',
    desc: ['Tensura Wiki 黃金槍頁面：黃金槍是{{carrera}}持有的槍，由{{kondou}}的南部手槍進化而成。作為神話級武器，它能讓使用者的肉體帶有靈子生命體的性質。', '它不只是槍，還能變形為「黃金劍」，讓卡蕾拉在近身戰中也能保有神話級的威力。它常與她的究極能力「阿巴頓」並用，射出連龍種都會受到威脅的子彈（Tensura Wiki）。', '小說第 20 卷插圖：英靈近藤把「斷罪」之力集中到卡蕾拉的黃金槍中——槍的前主人，與現在的主人並肩作戰。'],
    facts: [['持有者', '{{carrera}}'], ['前身', '{{kondou}}的南部手槍'], ['等級', '神話級'], ['變形', '黃金劍']], related: ['carrera', 'kondou', 'sandalphon', 'einherjar'] });
  add('sandalphon', { type: 'skill', name: '斷罪之王', ja: '断罪之王（サンダルフォン）', en: 'Sandalphon', aliases: ['サンダルフォン', '刑罰之王'], tags: ['近藤', '天使系', '究極能力'], firstVol: 15,
    summary: '維爾達納瓦創造的十四個天使系技能之一，近藤達也的究極能力，之後傳給卡蕾拉。',
    desc: ['Tensura Wiki 斷罪之王頁面：這是{{veldanava}}創造的十四個天使系技能之一，原本是{{kondou}}的究極能力，之後由他傳給{{carrera}}。由於米迦勒在近藤死前回收了它，因此能把它作為究極賦予「刑罰之王」交給{{arios}}，並在過程中吸收了獨有技能「殺人者」。', '子技能都是「彈」：「破界彈」破壞目標的防禦結界、「解咒彈」抵消魔法效果、「咒壞彈」摧毀目標的魔力迴路使其無法使用魔法與以魔素為基礎的治療，以及「消去」等（Tensura Wiki）。', '第 20 卷，英靈近藤把「斷罪（Judgment）」之力集中到卡蕾拉的黃金槍中，正是這份能力的延續。'],
    facts: [['原持有者', '{{kondou}}'], ['繼承', '{{carrera}}'], ['分類', '天使系究極能力'], ['子技能', '破界彈・解咒彈・咒壞彈']], related: ['kondou', 'carrera', 'arios', 'golden-gun', 'michael'] });
  add('body-snatch', { type: 'skill', name: '肉體奪取', ja: '肉体奪取', en: 'Body Snatch', aliases: ['奪體'], tags: ['賈希爾', '邪法'], firstVol: 18,
    summary: '賈希爾的固有邪法：以自己的死為媒介奪取目標的身體。',
    desc: ['Tensura Wiki 肉體奪取頁面：這是{{jahil}}使用的固有邪法、禁忌邪術。使用者以自己的死亡為媒介，奪取目標的身體。要成功必須滿足兩個條件：使用者必須進入目標體內，並且在精神上壓倒目標。', '第 23 卷，賈希爾對{{vega}}使用此術：他靠「被吃掉」滿足了第一個條件。一般來說，精神攻擊對擁有究極能力的存在無效，但維加的心智不成熟又非常孩子氣，而且他的心核因被困在時空盡頭而瀕臨消失，於是賈希爾得以成功（Tensura Wiki）。', '第 18 卷，賈希爾也奪取了{{footman}}的身體。最終，他被{{luminus}}消滅。'],
    facts: [['使用者', '{{jahil}}'], ['條件', '進入目標體內＋精神上壓倒目標'], ['受害者', '{{footman}}（第18卷）・{{vega}}（第23卷）']], related: ['jahil', 'vega', 'footman', 'luminus'] });
  add('traveler', { type: 'skill', name: '旅行者', ja: '旅行者', en: 'Traveler', tags: ['古城舞衣', '獨有技能'], firstVol: 18,
    summary: '古城舞衣的獨有技能，反映她想回到家鄉、回到弟弟身邊的心願。',
    desc: ['Tensura Wiki 旅行者頁面：旅行者是{{mai-furuki}}的獨有技能，Wiki 目前尚未記載其具體能力。', 'Wiki 古城舞衣頁面寫道：她的目標與誓言是回到家鄉、回到體弱多病的弟弟身邊，這份心願完美地反映在她的獨有技能「旅行者」中。在轉スラ的世界裡，獨有技能往往由持有者強烈的願望或性格而生——利姆路「想吃東西」得到捕食者，希娜塔「總是弄丟東西、想把東西拿回來」得到簒奪者。', '第 21 卷，舞衣把維加放逐到「時空的盡頭」（Tensura Wiki 維加頁面）；這是否與旅行者有關，Wiki 未明言，本站不作推測。'],
    facts: [['持有者', '{{mai-furuki}}'], ['分類', '獨有技能'], ['心願', '回到家鄉與弟弟身邊']], related: ['mai-furuki', 'end-of-spacetime', 'skill-system'] });
  add('usurper', { type: 'skill', name: '簒奪者', ja: '簒奪者（ウバウモノ）', en: 'Usurper', aliases: ['ウバウモノ'], tags: ['希娜塔', '克蘿耶', '獨有技能'], firstVol: 4,
    summary: '希娜塔的獨有技能，能解析並奪取對手的技能；之後因命名克蘿諾雅而轉移到克蘿耶身上。',
    desc: ['Tensura Wiki 簒奪者頁面：簒奪者是{{hinata}}的獨有技能。她來到中央世界時，因為總是弄丟東西、想把東西拿回來的願望，與「數學者」一同獲得了它。後來，她的靈魂寄宿在克蘿耶體內時無意間為{{chronoa}}命名，因此把這個技能失去給了{{chloe}}。', '它專精於「奪取」——無論是技能，還是精靈、惡魔等召喚物。它能完整鑑定目標的技能與技藝，進而複製甚至奪取；但只對比使用者強的對象有效（Tensura Wiki）。', '官方用語集記載，利姆路的智慧之王日後統合了克蘿諾雅的「無限牢獄」「絕對切斷」「簒奪者」，進化為究極能力「時空之王」（本站第 11 卷）。'],
    facts: [['原持有者', '{{hinata}}'], ['轉移', '{{chloe}}（命名克蘿諾雅時）'], ['能力', '鑑定・複製・奪取'], ['後續', '統合為{{yog-sothoth}}']], related: ['hinata', 'chloe', 'chronoa', 'yog-sothoth', 'absolute-end'] });
  add('absolute-end', { type: 'skill', name: '絕對切斷', ja: '絶対切断', en: 'Absolute End', aliases: [], tags: ['克蘿耶', '魯德拉', '技藝'], firstVol: 11,
    summary: '魯德拉把「絕對防禦」反轉為攻擊而創造的技藝；克蘿耶覺醒的獨有技能之一，能傷及龍種。',
    desc: ['Tensura Wiki 絕對切斷頁面：絕對切斷是{{rudra}}把「誓約之王（烏列爾）」的「絕對防禦」反轉為攻擊而創造的技藝，也是{{chloe}}覺醒的獨有技能之一。', '它以魔法與物理兩種現象切斷空間，藉此傷害並壓倒目標；威力與究極能力相當，能傷及龍種（Tensura Wiki）。', '官方用語集記載克蘿諾雅的獨有技能包括「無限牢獄」「絕對切斷」「簒奪者」；第 11 卷與格蘭貝爾及暴走的克蘿諾雅一戰之後，利姆路的智慧之王把它們統合，進化為{{yog-sothoth}}。'],
    facts: [['創造者', '{{rudra}}'], ['持有者', '{{chloe}}・{{chronoa}}'], ['威力', '可傷及龍種']], related: ['chloe', 'chronoa', 'rudra', 'usurper', 'yog-sothoth', 'infinity-prison'] });
  add('chosen-one', { type: 'skill', name: '英雄霸道', ja: '英雄覇道（エラバレシモノ）', en: 'Chosen One', aliases: ['エラバレシモノ'], tags: ['正幸', '魯德拉', '獨有技能'], firstVol: 9,
    summary: '魯德拉在與基伊對立前獲得的獨有技能；轉生為正幸後重新取得。好運不斷、名聲高漲。',
    desc: ['Tensura Wiki 英雄霸道頁面：這是{{rudra}}在與{{guy}}對立之前獲得的獨有技能。他因反覆轉生、靈魂受損而失去了它，卻在轉生為{{masayuki}}並回到中央世界後重新取得。', '它是一種接近究極能力水準的離譜能力，能完全扭轉戰局（Tensura Wiki）。官方用語集記載：不論本人意願，好運持續不斷、名聲一路上升；權能包括「英雄補正」「英雄魅了」「英雄行動」——「英雄行動」會違背本人意願，讓他做出成為同伴表率的行動。', '第 9 卷正幸被誤會成勇者、第 12 卷被迫擔任義勇兵團司令、第 16 卷被迫成為一國之君，全都是這份技能的「功勞」。第 19 卷，它的主人終於覺醒為{{true-hero}}。'],
    facts: [['原持有者', '{{rudra}}'], ['現持有者', '{{masayuki}}'], ['權能', '英雄補正・英雄魅了・英雄行動']], related: ['masayuki', 'rudra', 'true-hero', 'skill-system'], src: [S.kw] });
  add('astarte', { type: 'skill', name: '至天之王', ja: '至天之王（アスタルテ）', en: 'Astarte', aliases: ['アスタルテ'], tags: ['迪諾', '天使系', '究極能力'], firstVol: 16,
    summary: '迪諾的究極能力，維爾達納瓦創造的十四個天使系技能之一，兼具創造與破壞。',
    desc: ['Tensura Wiki 至天之王頁面：至天之王是維爾達納瓦創造的十四個天使系技能之一，是{{dino}}的究極能力。連維爾達納瓦都讚賞這份能力，因為它兼具「創造」與「破壞」這毀滅性的組合。', '子技能「創造進化」能讓技能朝使用者希望的方向進化；只要能量足夠，甚至能讓獨有技能進化為究極能力（Tensura Wiki）。', 'Wiki 迪諾頁面記載，維爾達納瓦與露西亞被殺時，迪諾在狂怒中解放了至天之王，毀滅了元凶的國家；之後他對自己的激情所造成的破壞感到內疚，封印了自己的力量，墮落為{{fallen}}。也因為這是天使系技能，他在第 16 卷成了米迦勒支配的目標。'],
    facts: [['持有者', '{{dino}}'], ['分類', '天使系究極能力'], ['子技能', '創造進化']], related: ['dino', 'veldanava', 'ultimate-dominion', 'fallen'] });
  add('lucifer', { type: 'skill', name: '傲慢之王', ja: '傲慢之王（ルシファー）', en: 'Lucifer', aliases: ['ルシファー'], tags: ['基伊', '究極能力', '七大罪系'], firstVol: 16,
    summary: '基伊的究極能力，七大罪系之一；本質是完整重現看過一次的能力。',
    desc: ['Tensura Wiki 傲慢之王頁面：傲慢之王是{{guy}}的究極能力，七大罪系技能之一。它是在基伊與{{velzard}}一戰之後，由獨有技能「傲慢者」進化而來。', '它的本質是「完整重現看過一次的能力」，子技能為「解析」。Wiki 列出的已解析能力包括「暴食之王」「嫉妒之王」「憤怒之王」（可安全使用到四成）、「擬龍體」等（Tensura Wiki）。', 'Wiki 基伊頁面記載，維爾札德因嫉妒基伊與兄長維爾達納瓦的往來而襲擊他，兩人戰成平手；基伊的力量在那場戰鬥中進化，得到了傲慢之王，維爾札德也從那天起一直觀察著他。'],
    facts: [['持有者', '{{guy}}'], ['分類', '七大罪系究極能力'], ['本質', '重現看過一次的能力'], ['契機', '與{{velzard}}一戰']], related: ['guy', 'velzard', 'satanael', 'beelzebuth'] });
  add('raguel', { type: 'skill', name: '救恤之王', ja: '救恤之王（ラグエル）', en: 'Raguel', aliases: ['拉貴爾', 'ラグエル'], tags: ['維爾格琳德', '究極能力', '七美德系'], firstVol: 15,
    summary: '維爾達納瓦賜給維爾格琳德的究極能力，七美德之一；本質是「支援」與「增幅」。',
    desc: ['Tensura Wiki 救恤之王頁面：救恤之王是{{veldanava}}賜給{{velgrynd}}的究極能力，也是七美德之一。它的本質是「支援」，在於自由操控一切能量的「效果增大」或「增幅」。', '子技能「施予」能把效果增幅到使用者希望的程度，幾乎可以無限；用在生物身上可以提升其力量，但也可能……（Tensura Wiki）。本站第 17 卷：維爾格琳德是「加速」概念的化身，維爾達納瓦授予她拉貴爾，可能正是因為加速的本質。', '本站第 18 卷提到，社群一般把以天使之名命名的究極能力視為天使系，「拉貴爾」就是一例——持有這類能力的人都可能成為米迦勒支配的目標。'],
    facts: [['持有者', '{{velgrynd}}'], ['授予者', '{{veldanava}}'], ['本質', '支援・增幅'], ['子技能', '施予']], related: ['velgrynd', 'veldanava', 'ultimate-dominion'] });
  add('soul-gluttony', { type: 'skill', name: '魂暴喰', ja: '魂暴喰（ソウルイーター）', en: 'Soul Gluttony', aliases: [], tags: ['利姆路', '虛空之神'], firstVol: 16,
    summary: '捕食・暴食的超強化版：能瞬間吞噬感知到的一切，連靈魂都不放過。',
    desc: ['Tensura Wiki 魂暴喰頁面：這是{{rimuru}}、{{guy}}與先前的露薇爾潔使用的技能。它是捕食與暴食的超強化版，能吞噬使用者感知到的任何東西，並把它隔離到儲存空間或轉化為使用者的能量。', '它無視時間與空間瞬間發動，完全吞噬目標——包括靈魂。不過特別強大的生命體，仍需要先削弱、使其陷入劣勢或擊敗之後才能吞噬（Tensura Wiki）。', '本站第 16 卷：{{azathoth}}的權能包括「魂暴喰」「虛無崩壞」「虛數空間」。從第 1 卷的{{predator}}到第 16 卷的魂暴喰，利姆路「吃」的能力一路進化到能吞下靈魂。'],
    facts: [['使用者', '{{rimuru}}・{{guy}}・露薇爾潔'], ['前身', '{{predator}}→{{gluttony}}→{{beelzebuth}}'], ['所屬', '{{azathoth}}的權能']], related: ['azathoth', 'predator', 'gluttony', 'beelzebuth', 'imaginary-space'] });
  add('nihility-collapse', { type: 'skill', name: '虛無崩壞', ja: '虚無崩壊', en: 'Nihility Collapse', aliases: [], tags: ['利姆路', '維爾達納瓦', '虛空之神'], firstVol: 16,
    summary: '能持續產生並駕馭連「資訊」本身都能摧毀的究極破壞能量；只有在神智核輔助下才能完全控制。',
    desc: ['Tensura Wiki 虛無崩壞頁面：這是{{rimuru}}與{{veldanava}}使用的技能。它讓使用者能持續產生並駕馭究極的破壞能量，連資訊本身都能摧毀。', '只有在「神智核（マナス）」的輔助下，才可能完全控制虛無崩壞；它的威力強大到難以控制，連利姆路自己使用時也可能受到傷害。相關技藝包括「星天圓環」「虛無之劍擊」等（Tensura Wiki）。', '利姆路的神智核正是{{ciel}}。Wiki 虛空拳頁面也提到，傑基翁的虛空拳與{{azathoth}}產生的破壞能量結合時尤其有效——魔國聯邦的戰力，都與這份「虛無」的力量相連。'],
    facts: [['使用者', '{{rimuru}}・{{veldanava}}'], ['條件', '需神智核（{{ciel}}）輔助'], ['所屬', '{{azathoth}}的權能']], related: ['azathoth', 'ciel', 'veldanava', 'kohorou'] });
  add('imaginary-space', { type: 'concept', name: '虛數空間', ja: '虚数空間', en: 'Imaginary Space', aliases: ['幽世'], tags: ['利姆路', '基伊', '混沌世界'], firstVol: 1,
    summary: '無限大的混沌世界，也是利姆路與基伊的技能；胃袋與隔離的超進化版。最終卷露薇爾潔被封入此處。',
    desc: ['Tensura Wiki 虛數空間頁面：虛數空間是一個「混沌世界」，同時也是{{rimuru}}與{{guy}}使用的技能；它是「胃袋」與「隔離」的超進化版。它是一個無限大的空間，據說裡面的一切都混雜在混沌之中，也被稱為「靈之世界」與「幽世」。', '作為混沌世界，它是一座大小無限的監獄，用來關押需要隔離的存在；作為技能，使用者能取得並操控屬於自己的混沌世界（Tensura Wiki）。Wiki 將其初登場列為第 1 卷——利姆路的胃袋，就是它的起點。', '第 23 卷，Tensura Wiki 露薇爾潔頁面記載，利姆路把露薇爾潔吸收並封入虛數空間，直到永遠。第 1 卷收容維爾德拉的胃袋，最後收容了滅界龍。'],
    facts: [['性質', '無限大的混沌世界'], ['使用者', '{{rimuru}}・{{guy}}'], ['前身', '胃袋・隔離'], ['第23卷', '封印露薇爾潔']], related: ['rimuru', 'guy', 'azathoth', 'predator', 'ivarage', 'kohorou'] });
  add('gorikimaru', { type: 'item', name: '神・剛力丸', ja: '神・剛力丸', en: 'Divine Gorikimaru', wiki: 'Gorikimaru', aliases: ['剛力丸'], tags: ['紫苑', '神話級'], wk: 'Anime Artbook - Gorikimaru.png', firstVol: 2,
    summary: '紫苑的愛刀，黑兵衛打造的大劍進化成的神話級武器，帶有「魂喰」效果。',
    desc: ['Tensura Wiki 神・剛力丸頁面：這是{{shion}}的愛用武器。除了作為存在值超過一百萬的神話級武器所具備的優勢之外，它還帶有「魂喰」效果，可以直接攻擊靈體。', '它最初是{{kurobe}}在半獸人戰爭決戰前打造的一把大得不切實際的大劍；從那時起，紫苑就非常珍惜這把武器（Tensura Wiki）。隨著紫苑的進化與長年使用，它一路成長為神話級。', '本站第 21 卷：紫苑成功抵達「浮游世界」，帶著剛力丸遇見了達格魯爾（Tensura Wiki 第 21 卷插圖）。'],
    facts: [['持有者', '{{shion}}'], ['鍛造者', '{{kurobe}}'], ['等級', '神話級'], ['效果', '魂喰']], related: ['shion', 'kurobe'] });
  add('gleipnir', { type: 'item', name: '格萊普尼爾', ja: '聖魔封じの鎖（グレイプニル）', en: 'Gleipnir', aliases: ['聖魔封鎖'], tags: ['芬恩', '神話級'], wk: 'Gleipnir LN.png', firstVol: 19,
    summary: '維爾達納瓦打造的神話級鎖鏈「聖魔封印之鎖」，芬恩的武器。',
    desc: ['Tensura Wiki 格萊普尼爾頁面：這是{{veldanava}}打造的鎖鏈，也是芬恩（{{giant-brothers}}）的愛用武器。日文名「聖魔封じの鎖」意為封印聖與魔的鎖鏈。', '除了作為神話級武器的優勢之外，格萊普尼爾能自行移動、瞬間延伸到遠方的目標，並捕捉使用者以外的存在。相關技藝為「縛鎖封滅獄」（Tensura Wiki）。', '名字源自北歐神話中束縛巨狼芬里爾的魔法繩索——而它的主人恰好叫「芬恩」。原本是封印之鎖，卻成了被封印者手中的武器，諷刺地呼應了芬恩被維爾達納瓦封印的過去。'],
    facts: [['打造者', '{{veldanava}}'], ['使用者', '芬恩'], ['等級', '神話級'], ['技藝', '縛鎖封滅獄']], related: ['giant-brothers', 'veldanava', 'ashura'] });
  add('moonlight', { type: 'item', name: '月光細劍', ja: '月光の細剣', en: 'Moonlight', aliases: [], tags: ['希娜塔', '克蘿耶', '傳說級'], firstVol: 7,
    summary: '魯米納斯贈予希娜塔的傳說級細劍，之後傳給克蘿耶；歷經數千年使用進化為「月之女主人」。',
    desc: ['Tensura Wiki 月光細劍頁面：這是{{luminus}}贈予{{hinata}}的傳說級細劍，希娜塔之後把它交給了{{chloe}}。經過數千年的使用，它進化為「月之女主人（Moon Mistress）」。', '注入鬥氣時，它帶有致命效果：所發出的波長會改寫世界的法則，使它造成的傷口無法被大多數治療方式再生，還能突破究極能力持有者的「多重結界」，連擁有超速再生的敵人也無法倖免（Tensura Wiki）。', '本站第 7、11 卷：希娜塔的「崩魔靈子斬」把神聖魔法最強的{{disintegration}}纏繞在月光細劍上，以光速斬擊。克蘿耶的兩千年旅程中，這把劍一直陪著她——所以才能進化為「月之女主人」。'],
    facts: [['贈予者', '{{luminus}}'], ['持有者', '{{hinata}} → {{chloe}}'], ['等級', '傳說級 → 進化'], ['特性', '傷口無法再生']], related: ['hinata', 'chloe', 'luminus', 'disintegration'] });
  add('disintegration', { type: 'skill', name: '靈子崩壞', ja: '霊子崩壊（ディスインティグレーション）', en: 'Disintegration', aliases: [], tags: ['神聖魔法', '希娜塔'], firstVol: 5,
    summary: '神聖魔法體系中最強的攻擊魔法，終極的對個體・對物體破壞魔法。',
    desc: ['Tensura Wiki 靈子崩壞頁面：靈子崩壞是神聖魔法體系中最強的攻擊咒文，也是終極的對個體、對物體破壞魔法。', '發動時，使用者伸出雙手在空中描繪複雜的幾何圖形，將其展開為圍繞目標、實體存在的多層魔法陣，同時以祈禱的方式詠唱。它的攻擊會使目標的靈子崩壞（Tensura Wiki）。', '本站第 7 卷：{{hinata}}開發的「崩魔靈子斬」，就是把靈子崩壞纏繞在{{moonlight}}上以光速斬擊。小說第 5 卷起即有登場。', '它是西方聖教會一方對抗魔物的最強武器，也是第 7 卷希娜塔與利姆路一戰的關鍵招式之一。'],
    facts: [['分類', '神聖魔法（最強攻擊咒文）'], ['使用者', '{{hinata}}等聖騎士'], ['衍生', '崩魔靈子斬']], related: ['hinata', 'moonlight', 'western-church'] });

  /* ---------- 種族・存在 ---------- */
  add('phantom', { type: 'race', name: '妖魔族', ja: '妖魔族', en: 'Phantom', aliases: [], tags: ['異界', '費爾德威'], firstVol: 15,
    summary: '來自異界、能附身於生物的侵略者；費爾德威是其王。',
    desc: ['Tensura Wiki 妖魔族頁面：妖魔族是一種「幽體族」，是來自其他世界的侵略者，能附身於生物。他們往往很殘忍，目標是透過武力或詭計侵略、征服其他世界；不過他們也很謹慎，避免一次與整個世界為敵，而是分而治之、慢慢征服。', '若附身於意志過強的人，他們可能反而失去自我（Tensura Wiki）。Wiki 費爾德威頁面記載，費爾德威與部下奉命在{{otherworld}}監視{{ivarage}}的封印，漫長歲月中被異界的魔素（因伊瓦拉潔的存在而更加濃厚）侵蝕，於是誕生了以費爾德威為王的妖魔族。', 'Wiki 近藤頁面也記載，妖魔族曾入侵近藤原本的世界——他在自殺攻擊中被轉移到了中央世界。'],
    facts: [['王', '{{feldway}}'], ['故鄉', '{{otherworld}}'], ['特性', '附身・侵略']], related: ['feldway', 'otherworld', 'mystic-angel', 'ivarage', 'kondou'] });
  add('mystic-angel', { type: 'race', name: '妖天', ja: '妖天', en: 'Mystic angel', aliases: ['帥'], tags: ['妖魔族', '熾天使'], firstVol: 15,
    summary: '熾天使被伊瓦拉潔的魔素侵蝕而成的妖魔族存在；最初是費爾德威與三妖帥。',
    desc: ['Tensura Wiki 妖天頁面：妖天又稱「帥」，是妖魔族中相當於{{seraph}}的存在。最初的妖天，是{{feldway}}、{{cornu}}、{{obera}}與{{zalario}}被{{ivarage}}的魔素侵蝕而誕生的。', '妖天是擁有怪物般力量的存在，甚至有可能與龍種平起平坐；作為神性存在，他們擁有不會衰老的不死物質身體。熾天使墮落為妖天的方法有兩種，其一是暴露在魔素濃厚的地方（Tensura Wiki）。', '{{mai-furuki}}與{{arios}}等人則是在天星宮被納入熾天使的力量，成為妖天、被迫加入米迦勒的軍隊（Tensura Wiki 古城舞衣頁面）。'],
    facts: [['相當於', '{{seraph}}'], ['最初', '{{feldway}}・{{cornu}}・{{obera}}・{{zalario}}'], ['特性', '不老不死・可比肩龍種']], related: ['seraph', 'fallen', 'phantom', 'feldway', 'three-admirals'] });
  add('seraph', { type: 'race', name: '熾天使', ja: '熾天使（セラフィム）', en: 'Seraphim', wiki: 'Seraph', aliases: ['セラフィム'], tags: ['天使'], wk: 'Zalario LN.png', firstVol: 6,
    summary: '天使中位階最高、力量最強者；最早由維爾達納瓦以光之大聖靈創造。',
    desc: ['Tensura Wiki 熾天使頁面：熾天使是所有天使中位階最高、力量最強的存在。最早的熾天使是在創世之初，由{{veldanava}}以光之大聖靈創造的——也就是{{angels-of-origin}}。', '很久之後，在第 18 卷《野望終焉》中，米迦勒為了天魔大戰召喚天使軍：他沒有創造大量低階天使，而是選擇質重於量，集中力量創造了數位新的熾天使，讓這些無名熾天使受肉到特定人物身上（Tensura Wiki）。', '熾天使的特徵是背後的三對翅膀。熾天使墮落後成為{{fallen}}，被異界魔素侵蝕則成為{{mystic-angel}}。'],
    facts: [['位階', '天使中最高'], ['創造者', '{{veldanava}}'], ['特徵', '三對翅膀'], ['墮落後', '{{fallen}}／{{mystic-angel}}']], related: ['angels-of-origin', 'fallen', 'mystic-angel', 'michael'] });
  add('fallen', { type: 'race', name: '墮天族', ja: '堕天族', en: 'Fallen', aliases: ['墮天'], tags: ['天使', '迪諾'], wk: 'Pico LN.png', firstVol: 6,
    summary: '被魔素侵蝕、墮落的熾天使；保有天使時的力量，翅膀由白轉黑。迪諾、皮可、加拉夏即是。',
    desc: ['Tensura Wiki 墮天族頁面：墮天族是被魔素侵蝕、從恩寵中墮落的{{seraph}}。他們擁有怪物般的力量，甚至可能與龍種平起平坐；作為神性存在，他們擁有不會衰老的不死物質身體。', '墮天族保有天使時的所有外貌特徵，只是翅膀變暗、由白轉黑；也保有天使時的所有力量與能力（Tensura Wiki）。', 'Wiki 迪諾頁面記載：維爾達納瓦死後，迪諾在狂怒中毀滅了元凶的國家，之後封印力量、失去目標——不只迪諾，三位熾天使都在那一刻墮落，成為墮天族。{{dino}}、{{pico}}、{{garasha}}背後的黑色翅膀，就是這段過去的印記。'],
    facts: [['前身', '{{seraph}}'], ['特徵', '黑色翅膀'], ['代表', '{{dino}}・{{pico}}・{{garasha}}']], related: ['seraph', 'dino', 'pico', 'garasha', 'mystic-angel'] });
  add('insectar', { type: 'race', name: '蟲型魔人', ja: '蟲型魔人（インセクター）', en: 'Insectar', aliases: ['蟲魔族', 'インセクター'], tags: ['蟲魔族', '異界'], firstVol: 11,
    summary: '來自異界的半精神生命體魔人，蟲型魔物的完全體；最強者擁有魔王級的力量。',
    desc: ['Tensura Wiki 蟲型魔人頁面：蟲型魔人是源自另一個宇宙的半精神生命體魔人種族，是蟲型魔物（{{insect}}）的「完全體」，其中最強者擁有相當於魔王的強大力量。', '與蟲型魔物不同，他們擁有大致的人型，以雙腿直立；外貌依昆蟲種類與個體特質差異很大。身體覆蓋著含有金屬的外骨骼，看起來像穿著鎧甲（Tensura Wiki）。', '他們的王是{{zelanus}}；{{twelve-generals}}、{{zegion}}、{{apito}}、{{razul}}都屬於此種族。本站正文中的「蟲魔族」即指他們。', '蟲型魔人與魔國聯邦的關係因此十分複雜：有的是敵人，有的是迷宮的守護者。'],
    facts: [['王', '{{zelanus}}'], ['性質', '半精神生命體'], ['代表', '{{zegion}}・{{apito}}・{{razul}}']], related: ['insect', 'zelanus', 'zegion', 'apito', 'twelve-generals', 'cryptid'] });
  add('cryptid', { type: 'race', name: '幻獸族', ja: '幻獣族', en: 'Cryptid', aliases: ['幻獸'], tags: ['異界', '伊瓦拉潔'], firstVol: 6,
    summary: '來自異次元的半精神生命體魔獸，由滅界龍伊瓦拉潔的魔素誕生。',
    desc: ['Tensura Wiki 幻獸族頁面：幻獸族是源自另一個次元的半精神生命體魔獸，由滅界龍{{ivarage}}的魔素誕生。', '幻獸都有某種魔獸的外貌，從狐狸、兔子等哺乳類到甲蟲、黃蜂等昆蟲都有；體型各異，多半從小型開始，卻能成長為巨獸。若幻獸獲得足夠的力量與智慧，就會獲得驚人的力量，並能變化成人型（Tensura Wiki）。', '{{zelanus}}是從伊瓦拉潔的魔素中誕生的第一隻有智慧的幻獸；伊瓦拉潔的三子（{{cryptid-three}}）則是統治級幻獸。第 6 卷蜜莉姆戰鬥過的幻獸，就來自這個種族。'],
    facts: [['起源', '{{ivarage}}的魔素'], ['故鄉', '{{otherworld}}'], ['代表', '{{zelanus}}・{{cryptid-three}}']], related: ['ivarage', 'zelanus', 'cryptid-three', 'insectar', 'otherworld'] });
  add('deathman', { type: 'race', name: '妖死族', ja: '妖死族（デスマン）', en: 'Deathman', aliases: ['死人', 'デスマン'], tags: ['不死者', '中庸道化連'], firstVol: 2,
    summary: '不死系魔人種族，以禁忌魔法「誕生」用數千具屍體的力量與血肉構成，魔王級的怪物。',
    desc: ['Tensura Wiki 妖死族頁面：妖死族是不死系的魔人種族。他們的身體由禁忌魔法「誕生（Birthday）」以數千具屍體的力量與血肉構成，是魔王級的怪物。', '作為高位存在，他們的外貌取決於自我形象，因此與生前的樣子或理想的樣子完全相同；有時也會有受不死者本質影響、類似殭屍的第二型態（Tensura Wiki）。', '{{kagali}}以此術復活了{{tear}}、{{footman}}與{{clayman}}；卡加里看到三人外貌完好、自己卻像腐爛的屍體，因此消沉，三人便戴上面具陪伴她（Tensura Wiki 蒂亞頁面）。{{mai-furuki}}與{{arios}}也曾以妖死族之身復活。'],
    facts: [['魔法', '禁忌魔法「誕生」'], ['實力', '魔王級'], ['代表', '{{tear}}・{{footman}}・{{clayman}}']], related: ['kagali', 'laplace', 'tear', 'footman', 'clayman'] });
  add('high-human', { type: 'race', name: '真正的人類（高等人類）', ja: '真なる人類', en: 'High human', aliases: ['高等人類'], tags: ['黃昏', '賈希爾'], firstVol: 6,
    summary: '始祖黃昏最早創造的種族；長壽且有魔法天賦，卻因傲慢與暴力被視為失敗品。',
    desc: ['Tensura Wiki 真正的人類頁面：這是{{twilight}}最早創造的種族。他們天生擁有魔法才能與漫長的壽命，最長可以活到一千年。', '然而由於他們自大、有暴力傾向，被視為失敗品，黃昏拋棄了他們；之後在{{guy}}被召喚後，他們被基伊殺到瀕臨滅絕（Tensura Wiki）。Wiki 白冰宮頁面記載，基伊正是被高等人類的魔導皇帝{{jahil}}召喚到中央世界的，地點就是超魔導帝國的帝都——也就是後來的{{frost-palace}}。', '賈希爾就是倖存的高等人類，也是殺害維爾達納瓦與露西亞的元凶。'],
    facts: [['創造者', '{{twilight}}'], ['壽命', '最長約一千年'], ['代表', '{{jahil}}'], ['結局', '被{{guy}}殺到瀕臨滅絕']], related: ['twilight', 'jahil', 'guy', 'frost-palace'] });
  add('dragonewt', { type: 'race', name: '龍人族', ja: '龍人族（ドラゴニュート）', en: 'Dragonewt', aliases: ['ドラゴニュート'], tags: ['蓋比爾', '亞人'], firstVol: 2,
    summary: '龍與人的後裔，或恢復血統而進化的蜥蜴人；蓋比爾與飛龍眾即屬此族。',
    desc: ['Tensura Wiki 龍人族頁面：龍人族是龍與人類後裔的獸人系亞人種族。他們可能天生如此，也可能是蜥蜴人恢復了血統之後進化而成。龍人族平均為 B 級，平均壽命約兩百年。', '龍人族的外貌依血統而異；由蜥蜴人進化而來的個體，則取決於他們進化時的意志——有些平時看起來與人類沒什麼不同（Tensura Wiki）。', '{{gabiru}}與他率領的{{hiryuu}}就是由蜥蜴人進化而來的龍人族；第 13 卷，飛龍眾發動「龍體化」迎擊帝國軍。崇拜蜜莉姆的神官長{{middray}}也是龍人族。'],
    facts: [['等級', '平均 B 級'], ['壽命', '約兩百年'], ['代表', '{{gabiru}}・{{hiryuu}}・{{middray}}']], related: ['gabiru', 'hiryuu', 'middray'] });
  add('heart-core', { type: 'concept', name: '心核', ja: '心核', en: 'Heart core', wiki: 'Soul', aliases: ['思念體'], tags: ['靈魂', '設定'], firstVol: 1,
    summary: '包覆「自我」的資訊集合體，兼具容器與記錄裝置的功能；靈魂的核心結構之一。',
    desc: ['Tensura Wiki 靈魂頁面：靈魂是一切存在最根本的構成要素，是最基本的自我與一切生命的力量來源。靈魂最內層稱為「自我」，是一種無定形的波長，是意圖與意志的源頭；包覆自我的是名為「心核」（又稱「思念體」）的資訊子超集合體，既是自我的容器，也是記錄資訊的裝置。', '心核外面再包覆著能量結晶（Tensura Wiki）。本站多處提到心核：{{twilight}}請維爾札德冰封自己的心核，讓扭曲的人格固定；維加的心核因被困在時空盡頭而瀕臨消失，讓賈希爾得以奪取他的身體。', '第 23 卷，維爾達納瓦與露西亞的心核沒有被露薇爾潔完全同化，兩人引導{{gaia}}吃下心核，讓牠成為{{velgaia}}（Tensura Wiki 露西亞頁面）。'],
    facts: [['位置', '包覆「自我」'], ['功能', '容器・記錄裝置'], ['第23卷', '傳給{{velgaia}}']], related: ['twilight', 'velgaia', 'lucia', 'body-snatch'] });
  add('demon-lord-seed', { type: 'concept', name: '魔王種', ja: '魔王種', en: 'Demon lord seed', wiki: 'Demon lord', aliases: [], tags: ['魔王', '進化'], firstVol: 1,
    summary: '已符合條件、能經由「收穫祭」覺醒為真魔王的個體；存在值至少二十萬。',
    desc: ['Tensura Wiki 魔王頁面：「魔王種」指的是已符合必要條件、能夠經歷「收穫祭」並成為魔王的個體。單就魔素量而言，他們至少是特 A 級，條件之一是存在值至少達到二十萬。', '魔王（又稱真魔王、覺醒魔王）是魔物可以達到的一種特殊進化或地位，其目的是定期削減人類、制衡人類（Tensura Wiki）。', '第 5 卷，利姆路以魔王種之身經歷{{harvest-festival}}，覺醒為真魔王；第 22 卷，伊瓦拉潔之子卡凱亞希的毒霧據說能瞬間溶解魔王種。'],
    facts: [['條件', '存在值≥20萬・特A級以上'], ['下一步', '{{harvest-festival}}'], ['結果', '{{demon-lord}}（真魔王）']], related: ['demon-lord', 'harvest-festival', 'rimuru'] });
  add('tempest-star-wolf', { type: 'race', name: '黑嵐星狼', ja: '黒嵐星狼（テンペストスターウルフ）', en: 'Tempest star wolf', aliases: ['星狼族'], tags: ['嵐牙', '進化'], firstVol: 2,
    summary: '星狼族的首領種；嵐牙的進化型態，漆黑的巨狼，額生兩角。',
    desc: ['Tensura Wiki 黑嵐星狼頁面：黑嵐星狼是星狼族的首領種。牠們比星狼更大，身高十六英尺、身長幾乎是兩倍；毛皮漆黑帶紫色光澤，爪子強化，額頭長出兩根角。', '固有技能包括「黑雷」「威壓」「{{shadow-motion}}」「思念傳達」「超嗅覺」（Tensura Wiki）。官方用語集記載後續進化：「星狼族（スターウルフ）」以及嵐牙本身的「黑嵐星狼」，屬於第 2 卷以後的內容。', '{{ranga}}由{{tempest-wolf}}進化而來；利姆路也能以擬態化為黑嵐星狼（Wiki 將第 1 卷利姆路的擬態列為初登場）。'],
    facts: [['代表', '{{ranga}}'], ['前一階段', '{{tempest-wolf}}'], ['固有技能', '黑雷・威壓・影移動・思念傳達・超嗅覺']], related: ['ranga', 'tempest-wolf', 'direwolf', 'shadow-motion'], src: [S.kw] });

  /* ---------- 地點・世界 ---------- */
  add('otherworld', { type: 'place', name: '異界', ja: '異界', en: 'Otherworld', aliases: ['冥界'], tags: ['妖魔族', '伊瓦拉潔'], firstVol: 16,
    summary: '與精靈界、魔界重疊的半物質世界；侵略者與封印伊瓦拉潔的妖異宮所在地。',
    desc: ['Tensura Wiki 異界頁面：異界又稱「冥界」或「封印」，是與精靈界、魔界等靈之世界重疊的半物質世界，是侵略者與{{spooky-palace}}的所在地。據說它與魔界相鄰，可經由「冥界門」進出。', '異界比地球的宇宙還要大；由於沒有重力，環境類似外太空，沒有傳統意義上的上下或地面天空之分（Tensura Wiki）。', '{{feldway}}奉維爾達納瓦之命在此監視{{ivarage}}的封印，因此誕生了{{phantom}}；{{zelanus}}的蟲魔族與幻獸族也住在這裡。{{zegion}}與{{apito}}就是從異界逃往中央世界的。', '天魔大戰的敵人，幾乎全都來自這個世界。'],
    facts: [['性質', '半物質世界'], ['居民', '{{phantom}}・{{insectar}}・{{cryptid}}'], ['設施', '{{spooky-palace}}']], related: ['spooky-palace', 'phantom', 'ivarage', 'feldway', 'central-world'] });
  add('spooky-palace', { type: 'place', name: '妖異宮', ja: '妖異宮', en: 'Spooky Palace', aliases: ['怪異宮殿'], tags: ['伊瓦拉潔', '封印'], firstVol: 16,
    summary: '維爾達納瓦封印滅界龍伊瓦拉潔的地方，位於異界。',
    desc: ['Tensura Wiki 妖異宮頁面：妖異宮是{{veldanava}}封印{{ivarage}}的地方（第 16 卷被提及）。它位於{{otherworld}}之中（Tensura Wiki 異界頁面）。', 'Wiki 露薇爾潔頁面記載：伊瓦拉潔在中央世界肆虐、與始原七天使及基伊交戰之後，被維爾達納瓦封印在異界；她在妖異宮中被封印了數十億年，直到第 19 卷之後找到機會掙脫，一時興起吞噬了歐貝拉部下的靈魂，引發了{{halloween-carnival}}。', '費爾德威的任務就是監視這座宮殿——監視者最終被監視對象的魔素侵蝕，成為妖魔族之王。本站第 22 卷曾譯作「怪異宮殿」，正式名稱依 Wiki 為「妖異宮」。'],
    facts: [['封印對象', '{{ivarage}}'], ['所在', '{{otherworld}}'], ['監視者', '{{feldway}}']], related: ['ivarage', 'otherworld', 'feldway', 'veldanava'] });
  add('heaven-tower', { type: 'place', name: '天通閣', ja: '天通閣', en: 'Heaven Tower', aliases: ['天之塔'], tags: ['聖遺物', '天星宮'], wk: 'Heaven Tower LN.png', firstVol: 6,
    summary: '維爾達納瓦為保護中央世界而造的兩座聖遺物之一，位於聖虛達瑪爾加尼亞，也是通往天星宮的入口。',
    desc: ['Tensura Wiki 天通閣頁面：天通閣是{{veldanava}}為了保護中央世界不被毀滅而創造、目前僅存的兩座聖遺物之一，位於聖虛達瑪爾加尼亞；它同時也是通往{{heavenly-palace}}的入口。', 'Wiki 阿修羅頁面記載，維爾達納瓦把阿修羅分為三之後，賜給悔改的{{dagruel}}一片土地，並託付他看守「天之塔」，防止芬恩被釋放（第 6 卷未命名登場，第 18 卷命名）。', 'Wiki 達格魯爾頁面也記載，達格魯爾在天之塔遇見了{{twilight}}，兩人成為摯友。本站正文中的「天之塔」即指天通閣。'],
    facts: [['創造者', '{{veldanava}}'], ['位置', '聖虛達瑪爾加尼亞'], ['看守', '{{dagruel}}'], ['通往', '{{heavenly-palace}}']], related: ['heavenly-palace', 'dagruel', 'giant-brothers', 'twilight'] });
  add('central-world', { type: 'place', name: '基軸世界', ja: '基軸世界', en: 'Central World', aliases: ['中央世界'], tags: ['世界觀'], firstVol: 1,
    summary: '轉スラ故事主要發生的宇宙；維爾達納瓦創造的眾多世界中的「原初世界」。',
    desc: ['Tensura Wiki 基軸世界頁面：基軸世界是《轉生史萊姆》系列主要的故事舞台，至少住著十三億的智慧生命。它是{{veldanava}}創造的眾多世界中的「原初世界」，是兼具物質世界與靈之世界性質的「混沌世界」。', '來自其他宇宙的物體與存在經常偶然流落到基軸世界，但要離開卻困難得多（Tensura Wiki）。這也解釋了為什麼這個世界有那麼多異世界人——三上悟、靜、希娜塔、優樹、正幸都是。', '本站正文多譯作「中央世界」。第 23 卷，維爾達納瓦一度試圖「重置」所有世界，基軸世界也在其中。'],
    facts: [['創造者', '{{veldanava}}'], ['性質', '混沌世界（物質＋靈）'], ['人口', '至少13億智慧生命']], related: ['veldanava', 'otherworld', 'otherworlder', 'world-voice'] });
  add('frost-palace', { type: 'place', name: '白冰宮', ja: '白氷宮', en: 'Frost Palace', aliases: ['冰之宮殿'], tags: ['基伊', '維爾札德', '冰土大陸'], wk: 'White Ice Palace.png', firstVol: 6,
    summary: '魔王基伊統治的美麗城堡，位於冰土大陸；原為高等人類超魔導帝國的帝都。',
    desc: ['Tensura Wiki 白冰宮頁面：白冰宮是魔王{{guy}}統治的美麗城堡，位於{{ice-continent}}。它原本是高等人類時代「超魔導帝國」的帝都，也是基伊被魔導皇帝{{jahil}}召喚到中央世界的地方。', '城堡之所以完好，是因為{{raine-mizeri}}在屠殺城中居民時避免使用破壞性魔法。基伊周遊世界、被維爾達納瓦擊敗之後，決定定居於此（Tensura Wiki）。', '{{velzard}}很少離開白冰宮，她的氣息讓周圍保持冰封；本站第 20 卷「冰之宮殿」即指此處。', '它是魔王基伊數千年來的居所，也是魔王們舉行秘密會面的地點之一。'],
    facts: [['主人', '{{guy}}'], ['所在', '{{ice-continent}}'], ['前身', '超魔導帝國帝都'], ['居民', '{{velzard}}・{{raine-mizeri}}']], related: ['guy', 'velzard', 'ice-continent', 'raine-mizeri', 'jahil'] });
  add('ice-continent', { type: 'place', name: '冰土大陸', ja: '氷土の大陸', en: 'Ice Continent', aliases: [], tags: ['基伊', '維爾札德'], firstVol: 6,
    summary: '魔大陸北方的永凍大陸，終年暴風雪；基伊的白冰宮所在地。',
    desc: ['Tensura Wiki 冰土大陸頁面：冰土大陸位於魔大陸北方，以魔王{{guy}}的{{frost-palace}}所在地聞名。', '這片土地終年被永凍土覆蓋，{{velzard}}的氣息造成持續不斷的暴風雪，在整個大陸周圍形成屏障，使氣溫降到攝氏零下一百二十度以下；因此幾乎沒有任何有機生命生活在這片大陸上（Tensura Wiki）。', '冰土大陸與魔國聯邦相距遙遠，但第 18 卷魔王宴與天魔大戰期間，基伊與維爾札德的動向始終牽動著整個世界的局勢。', '正因為環境如此嚴酷，基伊與維爾札德才能在這裡不受打擾地度過漫長的歲月。'],
    facts: [['位置', '魔大陸北方'], ['氣溫', '零下120度以下'], ['設施', '{{frost-palace}}']], related: ['frost-palace', 'guy', 'velzard'] });
  add('el-dorado', { type: 'place', name: '黃金鄉', ja: '黄金郷（エルドラド）', en: 'Golden City of El Dorado', wiki: 'El Dorado', aliases: ['エルドラド'], tags: ['雷昂', '國家'], firstVol: 11,
    summary: '魔王雷昂統治的國家，位於比澳洲還大的另一塊大陸，以魔法陣守護的人造自然之都。',
    desc: ['Tensura Wiki 黃金鄉頁面：黃金鄉是魔王{{leon}}統治的國家，位於另一塊比地球上的澳洲還大的大陸。國土廣大，城鎮分為森林、田野、湖泊、河川、山岳等區，每個區域都有魔法陣守護——是一座人工打造的自然與寧靜之地、魔法都市。', '大陸中央有一座巨大的活火山，是兩千多年前{{velgrynd}}與{{veldora}}交戰造成的，至今仍不斷冒出煙與火焰（Tensura Wiki）。', '動畫第 4 期第 92 話官方簡介稱雷昂為「黃金鄉的魔王」；第 18 卷，天使軍的第一波奇襲就是攻向黃金鄉的雷昂。'],
    facts: [['統治者', '{{leon}}'], ['特色', '分區・魔法陣守護'], ['第18卷', '遭天使軍奇襲']], related: ['leon', 'velgrynd', 'veldora'] });
  add('falmuth', { type: 'place', name: '法爾姆斯王國', ja: 'ファルムス王国', en: 'Kingdom of Falmuth', aliases: ['法爾姆斯'], tags: ['國家', '西方諸國'], wk: 'Farmenas Kingdom LN.PNG', firstVol: 3,
    summary: '曾是「西方諸國門戶」的強國；為維持貿易壟斷向魔國聯邦開戰而敗亡。',
    desc: ['Tensura Wiki 法爾姆斯王國頁面：法爾姆斯王國位於武裝國家德瓦崗西方，在朱拉・坦派斯特聯邦建國之前被稱為「西方諸國的門戶」。它為了維持貿易壟斷向魔國聯邦開戰，戰敗後解體。', '法爾姆斯曾是極為強大富裕的國家，在整個西方諸國中，只有英格拉西亞王國能與其超級大國的地位匹敵；它也是西方諸國評議會最大的贊助國之一（Tensura Wiki）。', '第 5 卷，法爾姆斯的襲擊奪走了紫苑等魔國聯邦居民的生命，利姆路因此殲滅其大軍、以兩萬條性命為祭品覺醒為真魔王。戰後王國解體，迪亞布羅主導了新國家的建立。'],
    facts: [['位置', '德瓦崗西方'], ['稱號', '西方諸國的門戶'], ['第5卷', '襲擊魔國聯邦→被殲滅'], ['結局', '解體']], related: ['harvest-festival', 'diablo', 'council', 'dwargon'] });
  add('jistav', { type: 'place', name: '傀儡國家吉斯塔夫', ja: '傀儡国ジスターヴ', en: 'Puppet Nation of Jistav', wiki: 'Jistav', aliases: ['吉斯塔夫'], tags: ['克雷曼', '國家'], firstVol: 3,
    summary: '前魔王克雷曼統治的國家，兩千年前作為黑暗精靈的避難所而建立；現由利姆路與蜜莉姆共同統治。',
    desc: ['Tensura Wiki 傀儡國家吉斯塔夫頁面：這是前魔王{{clayman}}統治的國家。它在兩千年前作為黑暗精靈的避難所而建立，目前由{{rimuru}}與{{milim}}共同統治，並計畫最終完全併入蜜莉姆的領地；實際管理由黑暗精靈長老伊娃擔任總督。', '兩千多年前，古代魔導王朝索瑪的首都被「龍之公主」蜜莉姆摧毀，貴族們逃亡（Tensura Wiki）。Wiki 蒂亞頁面記載，卡加里復活的蒂亞、弗特曼、克雷曼與新生的拉普拉斯會合，召集仍忠於卡加里的精靈倖存者，建立了吉斯塔夫，並組成中庸道化連。', '第 6 卷，克雷曼在魔王宴上被利姆路討伐後，吉斯塔夫由兩位魔王接管。'],
    facts: [['前統治者', '{{clayman}}'], ['現統治', '{{rimuru}}＋{{milim}}'], ['居民', '黑暗精靈']], related: ['clayman', 'laplace', 'kagali', 'milim'] });
  add('eurazania', { type: 'place', name: '獸王國尤拉薩尼亞', ja: '獣王国ユーラザニア', en: 'Beast Kingdom of Eurazania', aliases: ['尤拉薩尼亞'], tags: ['卡利翁', '國家'], firstVol: 3,
    summary: '朱拉大森林南方的獸人國家，實力至上；第 6 卷後成為蜜莉姆的附庸國，仍由卡利翁管理。',
    desc: ['Tensura Wiki 獸王國尤拉薩尼亞頁面：尤拉薩尼亞位於朱拉大森林南方，住著各種獸人系亞人。它在第 6 卷《八星輝翔》期間成為{{milim}}的附庸國，但人民的忠誠與國家的管理仍歸{{carrion}}。', '尤拉薩尼亞信奉「力量就是正義」的理念並將其推到極致，這也反映在它的階級制度上（Tensura Wiki）。地位僅次於卡利翁的是{{three-beastketeers}}。', '三獸士的弗比歐曾受克雷曼唆使到魔國聯邦鬧事；克雷曼事件期間，尤拉薩尼亞被蜜莉姆摧毀，居民疏散到魔國聯邦，兩國從此關係密切。'],
    facts: [['統治者', '{{carrion}}'], ['宗主', '{{milim}}（第6卷後）'], ['理念', '實力至上']], related: ['carrion', 'three-beastketeers', 'albis', 'suphia', 'milim'] });

  /* ---------- 補充：官方用語集收錄 ---------- */
  add('anti-skill', { type: 'skill', name: '能力殺封', ja: '能力殺封（アンチスキル）', en: 'Anti-Skill', wiki: 'Yuuki Kagurazaka', aliases: ['アンチスキル'], tags: ['優樹', '特異體質'], firstVol: 10, src: [S.kw],
    summary: '神樂坂優樹的超特異體質：封殺魔法與技能，連利姆路「誓約之王」的萬能結界都能突破。',
    desc: ['官方用語集：「能力殺封（アンチスキル）」是{{yuuki}}的超特異體質，能封殺魔法與技能；連利姆路的究極能力「誓約之王」的萬能結界都能破除。', '這份體質讓優樹成為轉スラ中最難對付的人物之一：大多數角色的強大來自技能與魔法，而優樹恰好能讓這些力量失效。第 10 卷（動畫第 81～83 話），他一度被{{maribel}}的「強欲者」支配，最後反過來打倒了瑪麗亞貝爾（本站第 10～11 卷相關資訊框）。', '優樹也是自由公會總帥、靜的前弟子、地下組織「{{cerberus}}」的創立者。能力殺封讓他在帝國篇與天魔大戰中，始終保有與魔王、天使周旋的本錢。'],
    facts: [['持有者', '{{yuuki}}'], ['分類', '超特異體質'], ['效果', '封殺魔法與技能'], ['來源', '官方用語集']], related: ['yuuki', 'maribel', 'cerberus'] });
  add('resurrection-bracelet', { type: 'item', name: '復活手環', ja: '復活の腕輪', en: 'Resurrection Bracelet', wiki: 'Dungeon', aliases: ['復活的手環'], tags: ['迷宮', '道具'], firstVol: 8, src: [S.kw],
    summary: '只在地下迷宮中有效、死亡後也能復活的道具，也有減輕疼痛的效果。',
    desc: ['官方用語集：「復活手環（復活の腕輪）」是只在地下迷宮之中、即使死亡也能蘇生的道具，同時也有減輕疼痛的效果。', '它是{{ramiris}}與利姆路打造的迷宮最重要的設計之一：冒險者可以在迷宮中放心挑戰、反覆練習，迷宮也因此成為魔國聯邦的觀光與訓練設施。本站第 13 卷：對魔國聯邦一方而言，迷宮是可以反覆作戰的主場，對帝國軍而言則是一旦踏入就無法生還的死地。', '本站第 12 卷還提到：達姆拉達知道加德拉身上帶著復活手環，為了不讓他落入近藤手中而出手（Tensura Wiki 達姆拉達經歷）。一個觀光道具，也能成為政治與戰爭的關鍵。'],
    facts: [['有效範圍', '地下迷宮內'], ['效果', '死亡後復活・減輕疼痛'], ['來源', '官方用語集']], related: ['ramiris', 'dungeon-ten', 'gadra', 'damrada'] });
  add('meltslash', { type: 'skill', name: '崩魔靈子斬', ja: '崩魔霊子斬（メルトスラッシュ）', en: 'Melt Slash', wiki: 'Hinata Sakaguchi', aliases: ['メルトスラッシュ'], tags: ['希娜塔', '技藝'], firstVol: 7, src: [S.kw],
    summary: '希娜塔的必殺技：把神聖魔法最強的「靈子崩壞」纏繞在月光細劍上，以光速斬擊。',
    desc: ['官方用語集記載{{hinata}}開發的「崩魔靈子斬（メルトスラッシュ）」：把神聖魔法最強的{{disintegration}}纏繞在{{luminus}}賜予的{{moonlight}}上，以光速斬擊（本站第 7 卷希娜塔資訊框）。', '它也影響了利姆路：官方用語集「暴風黑魔斬（ストームブレイク）」條目寫道，這是利姆路參考希娜塔的崩魔靈子斬，結合究極能力「暴風之王」的暴風系魔法與自己的劍技而成的技藝。', '第 7 卷，這一招讓利姆路陷入險境；之後兩人和解，希娜塔的劍技反而成了利姆路學習的對象——轉スラ中「敵人成為老師」的典型例子。'],
    facts: [['使用者', '{{hinata}}'], ['構成', '{{disintegration}}＋{{moonlight}}'], ['影響', '利姆路的「暴風黑魔斬」']], related: ['hinata', 'disintegration', 'moonlight', 'rimuru'] });
  add('holy-demon-core', { type: 'concept', name: '聖魔核', ja: '聖魔核', en: 'Holy-Demon Core', wiki: 'Beretta', aliases: ['天邪鬼'], tags: ['貝雷塔', '進化'], firstVol: 12, src: [S.kw],
    summary: '貝雷塔以獨有技能「天邪鬼」讓精靈核與惡魔核融合而成的核心，使他能操控聖屬性。',
    desc: ['官方用語集：「聖魔核」是進化後的{{beretta}}獲得的獨有技能「天邪鬼（ウラガエルモノ）」，讓體內產生的「精靈核」與原有的「惡魔核」融合而生成的核心。因此，貝雷塔連聖屬性都能操控。', '官方用語集另一條目提到，特蕾妮也是以嵌入貝雷塔所造的聖魔核而得以受肉——聖魔核不只是貝雷塔的力量，也成了魔國聯邦的技術之一。', '本站第 12 卷：貝雷塔協助{{adalmann}}把「晝夜反轉」改良為「聖魔反轉」（Tensura Wiki）。惡魔之身操控聖之力，正是「天邪鬼」這個名字的由來——反其道而行的人。'],
    facts: [['持有者', '{{beretta}}'], ['來源技能', '天邪鬼（獨有技能）'], ['構成', '精靈核＋惡魔核'], ['應用', '{{treyni}}受肉']], related: ['beretta', 'adalmann', 'treyni', 'ramiris'] });
  add('magic-colossus', { type: 'item', name: '魔導巨像', ja: '魔導巨像', en: 'Magic Colossus', wiki: 'Gadra', aliases: [], tags: ['加德拉', '兵器'], firstVol: 15,
    summary: '加德拉在第 15 卷駕駛參戰的巨像；損毀後的殘骸成了他轉生為金屬惡魔的依代。',
    desc: ['Tensura Wiki 加德拉經歷（本站第 15 卷）：駕駛「魔導巨像」參戰的{{gadra}}牽制維爾格琳德後，與帝國魔獸軍團的{{gozaline}}交戰；巨像失去四肢之後，他以獻祭魔法與對手同歸於盡，對方卻存活了下來。', '肉體死亡的加德拉，之後以魔導巨像的殘骸受肉，轉生為金屬惡魔，並以「魔導書」擊敗了葛莎琳（本站第 15 卷時間軸）。巨像因此從兵器變成了加德拉新身體的「依代」。', '加德拉是活了漫長歲月的大魔法使，也是谷村真治的師父；他從帝國陣營轉投魔國聯邦，魔導巨像與他的轉生，象徵著這位老魔法使的新生。'],
    facts: [['駕駛者', '{{gadra}}'], ['第15卷', '對{{gozaline}}・損毀'], ['之後', '加德拉轉生的依代']], related: ['gadra', 'gozaline', 'shinji'] });
  add('phobio', { type: 'character', name: '弗比歐', ja: 'フォビオ', en: 'Phobio', aliases: ['佛比歐'], tags: ['獸人', '三獸士', '尤拉薩尼亞'], wk: 'PhobioManga2.png', firstVol: 3,
    summary: '尤拉薩尼亞「三獸士」之一；第 3 卷受克雷曼唆使到魔國聯邦鬧事。',
    desc: ['Tensura Wiki 弗比歐頁面：弗比歐是獸王國{{eurazania}}的「{{three-beastketeers}}」之一。他外貌狂野粗獷，黑色短刺髮、銳利的貓眼反映出獸人的本性，濃眉讓他看起來很兇；常穿無袖黑色上衣，手臂纏著繃帶。', '第 3 卷，他到魔國聯邦鬧事，之後又受到克雷曼一方的唆使——Tensura Wiki 蜜莉姆經歷記載，由於弗比歐先前在魔國聯邦的行動，{{carrion}}被克雷曼誣為叛徒，蜜莉姆因此向卡利翁挑戰。', '這段插曲間接引發了第 5～6 卷的一連串事件：卡利翁敗給蜜莉姆、尤拉薩尼亞被摧毀、居民疏散到魔國聯邦，最後在魔王宴上真相大白。'],
    facts: [['所屬', '{{three-beastketeers}}'], ['國家', '{{eurazania}}'], ['第3卷', '在魔國聯邦鬧事']], related: ['carrion', 'three-beastketeers', 'eurazania', 'clayman', 'milim'] });
  add('gradim', { type: 'character', name: '格拉迪姆', ja: 'グラディム', en: 'Gradim', tags: ['東方帝國', '魔獸軍團', '獸人'], firstVol: 12,
    summary: '從帝國皇帝近衛騎士團中選出、率領魔獸軍團的虎型獸人；最後死於卡利翁之手。',
    desc: ['Tensura Wiki 格拉迪姆頁面：格拉迪姆是虎型的獸人，從東方帝國的{{imperial-guardians}}中被選出，率領魔獸軍團；最後死於{{carrion}}之手。', '魔獸軍團抵達戰場時，格拉迪姆想與{{gazel}}交手，卻被{{gabiru}}打斷——蓋比爾同時擊敗了巴拉加。之後他接到薩姆多的魔法通訊，要求增援（Tensura Wiki）。', '他的部下{{gozaline}}原本追隨一頭羅蕾萊，在格拉迪姆擊敗羅蕾萊之後改為追隨他。同為虎型獸人的格拉迪姆與獸王卡利翁的對決，是帝國篇中少數「獸人對獸人」的戰鬥，也是卡利翁在帝國篇的代表戰績。'],
    facts: [['種族', '虎型獸人'], ['職位', '魔獸軍團長'], ['結局', '死於{{carrion}}之手']], related: ['carrion', 'gozaline', 'imperial-guardians', 'gabiru', 'gazel'] });
})();
