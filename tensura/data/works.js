/* =========================================================
   衍生作品資訊框（外傳・動畫・遊戲）
   一手來源：官方入口網站 ten-sura.com、GCノベルズ、小説家になろう、萬代南夢宮官方網站
   ========================================================= */
window.TS = window.TS || {};
(function () {
  const P = (path, label) => ({ label: `官方入口網站：${label}`, url: `https://www.ten-sura.com/${path}` });
  const GC = (id, label) => ({ label: `GCノベルズ：${label}`, url: `https://gcnovels.jp/book/${id}` });
  const W = {
  'ln-main': {
    type: 'work', name: '原作輕小說（本篇 23 卷）', ja: '転生したらスライムだった件（GCノベルズ）', en: 'That Time I Got Reincarnated as a Slime (Light Novel)', tags: ['本篇', '已完結'],
    summary: '伏瀬著、みっつばー插畫，GCノベルズ（マイクロマガジン社）2014–2025，全 23 卷完結。',
    desc: [
      '本站整理的核心對象。第 1 卷於 2014 年 5 月 30 日發售，最終第 23 卷於 2025 年 11 月 29 日發售，GCノベルズ官方稱之為「異世界轉生奇幻的金字塔，終於完結」。',
      '書籍版以作者在「小説家になろう」連載的{{web-novel|WEB版}}為基礎大幅加筆改寫，中後期劇情與 WEB 版差異極大。系列另有兩本公式設定資料集（第 8.5、13.5 卷）與短篇集（第 17 卷），以及 2025 年同日發售的{{kyuka-novel|番外編小說}}。',
      '本站以書籍版為準；凡引用動畫官方資料（角色介紹、用語集、劇照）的地方，都會標註來源，並註明動畫與小說的差異。'
    ],
    facts: [['作者', '伏瀬'], ['插畫', 'みっつばー'], ['出版', 'GCノベルズ（マイクロマガジン社）'], ['期間', '2014.05.30 – 2025.11.29'], ['卷數', '本篇 23 卷＋設定集 2 冊']],
    imgs: ['cover-1', 'cover-23', 'bnr-novel'], related: ['web-novel', 'manga-main', 'kyuka-novel', 'setting-books', 'tensura-x'], firstVol: 1,
    confuse: '「第 17 卷」是**短篇集**（GCノベルズ官方：『轉スラ』首部短篇集），不是本篇主線；而第 8.5、13.5 卷是設定資料集，不計入 23 卷。',
    sources: [GC(2, '第1卷'), GC(1997, '第23卷'), { label: 'GCノベルズ 原作小說完結記念情報', url: 'https://gcnovels.jp/blog/521' }]
  },
  'web-novel': {
    type: 'work', name: 'WEB 版（小説家になろう）', ja: '転生したらスライムだった件（Web版）', en: 'Web Novel', tags: ['原點', '已完結'],
    summary: '作者伏瀬於「小説家になろう」連載的原始版本，2013 年 2 月 20 日開始，全 304 話完結。',
    desc: [
      '第一手資料：小説家になろう作品頁（Nコード N6316BN）顯示，本作於 2013 年 2 月 20 日開始刊載，狀態為「完結済」，全 304 話，最終更新為 2020 年 7 月 4 日（含番外編）。作者自述的簡介是「37 歲的好男人被路上的隨機殺人犯刺死，醒來發現變成了史萊姆」。',
      '書籍版以 WEB 版為骨架，但加入大量新角色、新事件並重構後半劇情；因此「WEB 版的結局／某角色的立場」不能直接套用到書籍版——這是社群最常出現的混淆來源。',
      '本站凡提及 WEB 版內容都會以「其他版本」標記，以書籍版為主線。'
    ],
    facts: [['平台', '小説家になろう'], ['開始', '2013.02.20'], ['話數', '全 304 話（完結）'], ['最終更新', '2020.07.04']],
    imgs: ['bnr-novel'], related: ['ln-main'],
    confuse: '「書籍版＝WEB 版修訂」只對前期大致成立；中後期（帝國篇以降）兩者的事件、人物命運都有大幅差異，屬社群共識。',
    sources: [{ label: '小説家になろう 作品情報（N6316BN）', url: 'https://ncode.syosetu.com/novelview/infotop/ncode/n6316bn/' }]
  },
  'manga-main': {
    type: 'work', name: '漫畫版（川上泰樹）', ja: '転生したらスライムだった件（コミック）', en: 'Manga', tags: ['漫畫', '月刊少年シリウス'],
    summary: '川上泰樹作畫、原作者完全監修的漫畫版，於講談社「月刊少年シリウス」連載。',
    desc: [
      '官方入口網站介紹：「被隨機殺人犯刺死，結果在異世界轉生成史萊姆！？以奪取對手能力的『捕食者』與知曉世界真理的『大賢者』兩大獨有技能為武器，史萊姆的大冒險就此展開！」並強調是「WEB 累計 7 億 PV 的異世界轉生名作，由原作者完全監修的漫畫化」，單行本卷末收錄原作者書寫的短篇小說。',
      'GCノベルズ第 4 卷官方簡介也提到「月刊少年シリウス（講談社）好評連載中」。漫畫版整體依照書籍版的劇情推進，並加入原作者監修的補充場面。',
      '動畫版的角色造型與分鏡多以漫畫版為基礎，因此官方入口網站的版權標示為「©川上泰樹・伏瀬・講談社／轉スラ製作委員會」。'
    ],
    facts: [['作畫', '川上泰樹'], ['原作', '伏瀬'], ['角色原案', 'みっつばー'], ['出版', '講談社（月刊少年シリウス）']],
    imgs: ['bnr-comic'], related: ['ln-main', 'anime-tv'],
    sources: [P('comic/tensura', '漫畫版')]
  },
  'setting-books': {
    type: 'work', name: '公式設定資料集（8.5／13.5）', ja: '転生したらスライムだった件 8.5／13.5 公式設定資料集', en: 'Official Setting Books', tags: ['設定集'],
    summary: '第 8.5 卷（2016）與第 13.5 卷（2019）兩本官方設定資料集，含世界地圖、技能分析與書下短篇。',
    desc: [
      'GCノベルズ官方：第 8.5 卷（2016.08.30）收錄各角色介紹、各國介紹、技能分析、世界地圖等，並收錄伏瀬原創書下 SS 以及歷來購書特典 SS、各店舖限定 SS。',
      '第 13.5 卷（2019.01.30）則整理小說第 9 卷以後的故事、人物與世界觀，收錄伏瀬書下 SS「紅に染まる湖畔事変」，以及みっつばー與漫畫《魔物之國的漫步指南》作者岡霧硝的對談。',
      '對整理技能進化與人物立場而言，這兩本是僅次於本篇的一手參考資料；本站在後續卷數撰寫時會優先對照。'
    ],
    facts: [['8.5', '2016.08.30'], ['13.5', '2019.01.30'], ['內容', '角色・國家・技能・地圖・SS']],
    imgs: ['cover-8.5', 'cover-13.5'], related: ['ln-main', 'arukikata'],
    sources: [GC(47, '8.5 公式設定資料集'), GC(154, '13.5 公式設定資料集')]
  },
  'kyuka-novel': {
    type: 'work', name: '番外編～某個休假的度過方式～（小說）', ja: '転生したらスライムだった件 番外編 ～とある休暇の過ごし方～', en: 'Side Story: How to Spend a Vacation', tags: ['番外編', '2025'],
    summary: '轉スラ首部番外編小說（2025.11.29），利姆路、希娜塔、維爾德拉前往「魔法聖地」魔塔的休假之旅。',
    desc: [
      'GCノベルズ官方簡介：開國祭圓滿結束後，魔國聯邦久違地恢復平靜。某天維爾德拉說想「開發獸魔術」——出自《3×3 EYES》的魔術體系。利姆路半信半疑，但在魯米納斯的推波助瀾下，決定前往「魔塔」開發新魔法，於是利姆路、維爾德拉與希娜塔三人的魔法開發旅行（帶薪休假）就此展開。',
      '書中收錄漫畫版作者高田裕三與原作者伏瀬的特別對談，以及小說完結後的書下 SS。',
      '時間點位於本篇第 9 卷（開國祭）之後，閱讀前建議至少讀到第 9 卷。同名漫畫版由高田裕三作畫，見{{kyuka-comic}}。'
    ],
    facts: [['發售', '2025.11.29（與第23卷同日）'], ['時間點', '第9卷開國祭之後'], ['登場', '利姆路・希娜塔・維爾德拉']],
    imgs: ['cover-ex', 'bnr-kyuka'], related: ['kyuka-comic', 'ln-main'], firstVol: 9, spoilerVol: 9,
    sources: [GC(1998, '番外編')]
  },
  'tensura-x': {
    type: 'work', name: '10th ANNIVERSARY BOOK 轉スラX', ja: '転生したらスライムだった件 10th ANNIVERSARY BOOK 転スラX', en: '10th Anniversary Book', tags: ['紀念書'],
    summary: '2023 年 11 月發售的十週年紀念本：全彩 160 頁，含作者對談、天魔大戰主要角色解說、書下 SS。',
    desc: [
      'GCノベルズ官方：伏瀬×責任編輯 8 小時對談、みっつばー大量書下插畫、「天魔大戰」主要角色完全解說、特集「擴展的轉スラ世界」、舞台劇利姆路役尾木波菜長篇訪談、歷代合作傑作選、十週年祝福訊息（含《勇者鬥惡龍》系列堀井雄二的特別寄稿），以及伏瀬書下 SS「ミザリーの同僚評価」。',
      '其中「天魔大戰主要角色完全解說」對整理第 18 卷以後的人物關係特別有幫助。',
      '全彩 160 頁，屬於收藏向資料書。'
    ],
    facts: [['發售', '2023.11.30'], ['頁數', '全彩 160 頁']],
    imgs: ['cover-x'], related: ['ln-main', 'setting-books'], firstVol: 18, spoilerVol: 18,
    sources: [GC(1597, '轉スラX')]
  },
  'kids-novel': {
    type: 'work', name: '兒童書籍版', ja: '児童書籍版 転生したらスライムだった件シリーズ', en: "Children's Edition", tags: ['兒童書'],
    summary: '以易讀尺寸與改稿重新出版的兒童版小說，插畫もりょ。',
    desc: [
      '官方入口網站：大人氣怪物轉生奇幻以易讀的尺寸重新出版，內容也改寫得更容易閱讀。插畫由もりょ擔任，角色原案みっつばー。',
      'GCノベルズ官方頁面另列有套書如「①最強のスライム誕生！？ 上・中・下巻セット」「②ジュラの森の大異変 上・中・下巻セット」，可見兒童版把本篇一卷拆成上中下三冊。',
      '適合作為入門或親子共讀版本；劇情主軸與本篇相同。'
    ],
    facts: [['作者', '伏瀬'], ['插畫', 'もりょ'], ['出版', 'マイクロマガジン社']],
    imgs: ['bnr-kids'], related: ['ln-main', 'ehon'],
    sources: [P('novel/kids', '兒童書籍版'), { label: 'GCノベルズ 既刊紹介', url: 'https://gcnovels.jp/slime/special.html' }]
  },
  ehon: {
    type: 'work', name: '轉スラ繪本 小小利姆路與魔物王國', ja: '転スラえほん ちいさいリムルとまもののおうこく', en: 'Picture Book', tags: ['繪本'],
    summary: '漫畫版作者川上泰樹全篇書下的繪本，描寫利姆路與維爾德拉的相遇與建國。',
    desc: [
      '官方入口網站：「『轉生史萊姆』的角色變成可愛繪本！漫畫版的川上泰樹老師全篇書下，以美麗插畫描繪利姆路與維爾德拉的相遇與友情、建國的樣子。」',
      '嵐牙、朱菜、蓋爾德、托雷妮、凱金、蓋比爾等人氣角色陸續登場，大開本並附有「找找坦派斯特角色」小遊戲。',
      '作畫協力八色にゃん、故事協力小暮通誉。'
    ],
    facts: [['繪', '川上泰樹'], ['原作', '伏瀬']],
    imgs: ['bnr-ehon'], related: ['manga-main', 'kids-novel'],
    sources: [P('novel/tensura-ehon', '轉スラ繪本')]
  },
  nikki: {
    type: 'work', name: '轉スラ日記', ja: '転スラ日記 転生したらスライムだった件', en: 'The Slime Diaries', tags: ['外傳漫畫', '四格', 'TV動畫'],
    summary: '柴作畫的官方外傳四格，描寫與本篇不同的利姆路等人的日常；2021 年 4 月 TV 動畫化。',
    desc: [
      '官方入口網站：「『轉生史萊姆』外傳四格！大量描繪與本篇不同的利姆路等人的日常！」漫畫由《おおきなのっぽの、》的柴老師擔任。',
      '時間點大致位於本篇第 2～3 卷之間的和平時期，以季節活動、料理、溫泉等日常小品為主，是觀察角色私下性格的好素材。',
      'TV 動畫《轉スラ日記》於 2021 年 4 月播出。外傳的日常設定一般不視為本篇正史的嚴格依據。'
    ],
    facts: [['漫畫', '柴'], ['原作', '伏瀬'], ['出版', '講談社'], ['動畫', '2021年4月']],
    imgs: ['bnr-comic-nikki', 'bnr-nikki'], related: ['manga-main', 'anime-tv'],
    sources: [P('comic/tensura-nikki', '轉スラ日記（漫畫）'), P('anime/tensura-nikki', '轉スラ日記（動畫）')]
  },
  trinity: {
    type: 'work', name: '異聞～魔國生活的三位一體～', ja: '転生したらスライムだった件 異聞 ～魔国暮らしのトリニティ～', en: 'Trinity in Tempest', tags: ['外傳漫畫'],
    summary: '伏瀬原案・監修的官方外傳：三位少女戰士奉魔王密令來到魔國聯邦。',
    desc: [
      '官方入口網站：來自魔王卡利翁統治的獸王國尤拉薩尼亞、崇拜魔王蜜莉姆的龍之都，以及魔王芙蕾統治的天翼國芙爾布洛吉亞的三名少女戰士，各自奉主君密令來到利姆路的魔國聯邦，在這個國家掀起各種騷動。',
      '作畫戸野タエ。透過「外國人眼中的魔國」視角，介紹本篇中只被帶過的城市生活、設施與居民，是了解魔國日常的絕佳補充。',
      '時間點位於本篇第 6～8 卷前後（八星魔王成立後）。'
    ],
    facts: [['漫畫', '戸野タエ'], ['原作・監修', '伏瀬'], ['出版', '講談社']],
    imgs: ['bnr-trinity'], related: ['arukikata', 'nikki'], firstVol: 6, spoilerVol: 6,
    sources: [P('comic/trinity', '異聞')]
  },
  arukikata: {
    type: 'work', name: '魔物之國的漫步指南', ja: '転生したらスライムだった件 魔物の国の歩き方', en: 'The Ways of the Monster Nation', tags: ['外傳漫畫'],
    summary: '兔人族少女芙拉梅雅受利姆路委託，替魔國製作觀光導覽手冊。',
    desc: [
      '官方入口網站：「受魔國聯邦盟主利姆路之託，兔人族少女芙拉梅雅負責製作這座城市的導覽手冊。她看見的是魔物與人類自然共存的驚人光景，以及前所未見的嶄新街景。光是散步就興奮不已的芙拉梅雅，今天也精神十足地出發取材！」',
      '漫畫岡霧硝，マイクロマガジン社出版。13.5 設定資料集收錄了作者與みっつばー的對談。',
      '屬於「城市導覽」型外傳，對理解魔國的街道、商店與生活細節很有參考價值。'
    ],
    facts: [['漫畫', '岡霧硝'], ['出版', 'マイクロマガジン社']],
    imgs: ['bnr-arukikata'], related: ['trinity', 'setting-books'], firstVol: 6, spoilerVol: 6,
    sources: [P('comic/arukikata', '魔物之國的漫步指南')]
  },
  tenchura: {
    type: 'work', name: '轉ちゅら！', ja: '転ちゅら！転生したらスライムだった件', en: 'Tenchura!', tags: ['外傳漫畫', '四格'],
    summary: '學會擬態人類的利姆路，不知為何變成 3 歲小孩！？官方外傳四格。',
    desc: [
      '官方入口網站：「與靜相遇、學會擬態成人類的利姆路，姿態卻不知為何變成 3 歲小孩！？調皮的小利姆路讓大家都忍不住寵溺……直擊母性本能的官方外傳四格！」',
      '漫畫茶々，講談社出版。設定起點正好在第 1 卷結尾（捕食靜、獲得人類形態），可視為第 1 卷的平行世界 if 喜劇。',
      '屬於輕鬆搞笑向，不影響本篇設定。'
    ],
    facts: [['漫畫', '茶々'], ['出版', '講談社'], ['起點', '第1卷末（獲得人類形態）']],
    imgs: ['bnr-tenchura'], related: ['nikki', 'shizu'],
    sources: [P('comic/tenchura', '轉ちゅら！')]
  },
  shachiku: {
    type: 'work', name: '轉生後也是社畜', ja: '転生しても社畜だった件', en: 'Reincarnated as a Corporate Slave', tags: ['外傳漫畫', '四格', '搞笑'],
    summary: '利姆路醒來發現自己還是上班族，在維爾德拉社長的黑心企業「坦派斯特商事」當課長！？',
    desc: [
      '官方入口網站：「我利姆路醒來時，雖然還是史萊姆，卻跟前世一樣是上班族！？而且紅丸、朱菜他們是我的部下、我是課長！？在維爾德拉社長的超黑心企業『坦派斯特商事』，利姆路不合理的中間管理職生活開始了！」',
      '漫畫明地雫，講談社出版，伏瀬公認的破天荒外傳四格。',
      '完全的平行世界搞笑作品，可作為角色性格的趣味延伸閱讀。'
    ],
    facts: [['漫畫', '明地雫'], ['出版', '講談社']],
    imgs: ['bnr-shachiku'], related: ['nikki'],
    sources: [P('comic/shachiku', '轉生後也是社畜')]
  },
  shima: {
    type: 'work', name: '轉生成島耕作', ja: '転生したら島耕作だった件', en: 'Reincarnated as Kosaku Shima', tags: ['合作漫畫'],
    summary: '三上悟沒有轉生成史萊姆，而是轉生成《課長 島耕作》！？本家作家陣的傳說級合作。',
    desc: [
      '官方入口網站：「被隨機殺人犯刺死的三上悟，37 歲、處男。醒來後轉生成史萊姆——不對，是轉生成那位『島耕作』了！？」這是讓本家作家陣挑戰「如果主角沒變成史萊姆，而是變成《課長 島耕作》」這個終極 if 的傳說級合作企劃。',
      '著者為弘兼憲史、伏瀬、川上泰樹，講談社出版。',
      '與第 1 卷序章完全相同的開頭，是比較兩部作品風格的有趣讀物。'
    ],
    facts: [['著', '弘兼憲史・伏瀬・川上泰樹'], ['出版', '講談社']],
    imgs: ['bnr-shima'], related: ['mikami'],
    sources: [P('comic/shima', '轉生成島耕作')]
  },
  clayman: {
    type: 'work', name: '克雷曼 REVENGE', ja: '転生したらスライムだった件 クレイマンREVENGE', en: 'Clayman REVENGE', tags: ['外傳漫畫', 'TV動畫'],
    summary: '原作者親自構思的外傳：魔王宴上落幕的小丑之夢，因命運的惡作劇再度開演。2027 年 4 月 TV 動畫化。',
    desc: [
      '官方入口網站：「在魔王宴上響起的臨終慘叫。小丑的夢原以為就此終結——然而或許是命運的惡作劇、或許是世界的選擇，克雷曼劇場再度揭幕。原作者伏瀬親自構思的『轉スラ』新外傳開演！」',
      '漫畫カジカ航，講談社出版。官方入口網站已公布 2027 年 4 月播出 TV 動畫版並公開前導視覺圖。',
      '由於故事起點是第 6 卷魔王宴，閱讀前強烈建議讀完本篇第 6 卷。'
    ],
    facts: [['漫畫', 'カジカ航'], ['原案', '伏瀬'], ['TV動畫', '2027年4月播出（官方）']],
    imgs: ['bnr-clayman-comic', 'bnr-clayman-anime'], related: ['manga-main'], firstVol: 6, spoilerVol: 6,
    sources: [P('comic/clayman-revenge', '克雷曼REVENGE（漫畫）'), P('anime/clayman-revenge', '克雷曼REVENGE（動畫）')]
  },
  gourmet: {
    type: 'work', name: '美食傳～佩可與利姆路的料理手帖～', ja: '転生したらスライムだった件 美食伝 ～ペコとリムルの料理手帖～', en: 'Gourmet Story', tags: ['外傳漫畫', '美食'],
    summary: '受傷的哥布林戰士從利姆路那裡得到名字與使命：「讓大家吃飽」！',
    desc: [
      '官方入口網站：「受傷的哥布林戰士，從利姆路那裡得到名字與使命——那就是『讓大家吃飽』！？舞台從戰場移到廚房，新手廚師佩可的新挑戰開始了！」',
      '著者中谷チカ，講談社出版。以「命名」這個第 1 卷核心設定為起點，延伸出料理主題的外傳。',
      '適合搭配第 1 卷「命名」相關資訊框一起閱讀。'
    ],
    facts: [['著', '中谷チカ'], ['出版', '講談社'], ['主角', '佩可（ペコ）']],
    imgs: ['bnr-gourmet'], related: ['naming', 'goblin'],
    sources: [P('comic/gourmet-story', '美食傳')]
  },
  'kyuka-comic': {
    type: 'work', name: '番外編～某個休假的度過方式～（漫畫）', ja: '転生したらスライムだった件 番外編 ～とある休暇の過ごし方～（コミック）', en: 'Side Story (Manga)', tags: ['外傳漫畫'],
    summary: '高田裕三作畫的番外編漫畫：利姆路、維爾德拉、希娜塔前往魔法聖地「魔塔」。',
    desc: [
      '官方入口網站：開國祭（各國首腦會談、武鬥大會、技術發表會、地下迷宮公開）結束後，魔國聯邦恢復了平靜的日常。維爾德拉說出「我也要開發獸魔術」，對新魔法開發產生興趣的利姆路，再加上希娜塔，三人一起前往魔法聖地・魔塔——',
      '漫畫高田裕三（《3×3 EYES》作者），講談社出版。小說版見{{kyuka-novel}}。',
      '時間點同樣位於本篇第 9 卷之後。'
    ],
    facts: [['漫畫', '高田裕三'], ['出版', '講談社']],
    imgs: ['bnr-kyuka'], related: ['kyuka-novel'], firstVol: 9, spoilerVol: 9,
    sources: [P('comic/kyuka', '番外編（漫畫）')]
  },
  'anime-tv': {
    type: 'work', name: 'TV 動畫《轉生史萊姆》', ja: 'TVアニメ「転生したらスライムだった件」', en: 'TV Anime', tags: ['動畫'],
    summary: '2018 年起播出的 TV 動畫系列；第 4 期於 2026 年 4 月 3 日開播，分割 5 季度。',
    desc: [
      'TV 動畫第 1 期於 2018 年播出，第 1～8 話大致對應原作第 1 卷（本站劇照即取自官方入口網站第 1～8 話）。之後陸續製作第 2 期、第 3 期。',
      '第 4 期於 2026 年 4 月 3 日起在日本電視台系「FRIDAY ANIME NIGHT」時段播出，採分割 5 季度構成；第 2 季度 7 月開播，官方宣布第 3 季度於 2027 年 7 月播出（依新聞報導）。',
      '動畫在節奏上會調動部分事件順序並加入原創場面；本站以小說為準，必要時以「版本差異」標註。'
    ],
    facts: [['第1期', '2018年'], ['第4期', '2026.04.03 開播（分割5季度）'], ['第1卷對應', '第1期 第1～8話']],
    imgs: ['bnr-anime', 'ep1-3'], related: ['manga-main', 'movie1', 'movie2', 'nikki'],
    sources: [P('anime/tensura', 'TV動畫'), { label: '電擊Online 等新聞報導（第4期播出）', url: 'https://dengekionline.com/' }]
  },
  movie1: {
    type: 'work', name: '劇場版 紅蓮之絆篇', ja: '劇場版 転生したらスライムだった件 紅蓮の絆編', en: 'The Movie: Scarlet Bond', tags: ['劇場版'],
    summary: '2022 年上映的第一部劇場版，原作者伏瀨構思的原創故事。',
    desc: [
      '轉スラ首部劇場版，於 2022 年上映，故事由原作者伏瀬原案。官方入口網站將其列為動畫系列作品之一。',
      '劇情以紅丸等大鬼族出身角色的過去羈絆為主軸，並加入小國「拉賈」等原創舞台（社群整理）；時間點約在 TV 動畫第 2 期之後。',
      '屬原創故事，不在小說本篇之中；閱讀本篇時無需以此為前提。'
    ],
    facts: [['上映', '2022年'], ['原案', '伏瀬']],
    imgs: ['bnr-movie1'], related: ['anime-tv', 'movie2'], firstVol: 6, spoilerVol: 6,
    sources: [{ label: '官方入口網站：劇場版 紅蓮之絆篇', url: 'https://movie.ten-sura.com/' }]
  },
  movie2: {
    type: 'work', name: '劇場版 蒼海之淚篇', ja: '劇場版 転生したらスライムだった件 蒼海の涙編', en: 'The Movie: Tears of the Azure Sea', tags: ['劇場版', '2026'],
    summary: '2026 年 2 月 27 日上映的第二部劇場版，片長 104 分鐘。',
    desc: [
      '轉スラ第二部劇場版，於 2026 年 2 月 27 日（五）在日本全國上映，片長 104 分鐘（電影情報網站資料）。',
      '官方入口網站設有專屬網站 movie02.ten-sura.com。與第一部相同，屬動畫原創故事。',
      '劇情細節請以官方網站為準；本站不收錄未經官方確認的劇情。'
    ],
    facts: [['上映', '2026.02.27'], ['片長', '104 分鐘']],
    imgs: ['bnr-movie2'], related: ['movie1', 'anime-tv'],
    sources: [{ label: '官方網站：劇場版 蒼海之淚篇', url: 'https://movie02.ten-sura.com/' }, { label: '電影情報（上映日・片長）', url: 'https://movie.jorudan.co.jp/film/101140/' }]
  },
  oad: {
    type: 'work', name: 'OAD', ja: '転生したらスライムだった件 OAD', en: 'OAD', tags: ['OAD'],
    summary: '隨漫畫單行本限定版發行的原創動畫（OAD）。',
    desc: [
      '官方入口網站將「轉生史萊姆 OAD」列為動畫系列之一。OAD 以日常與番外小故事為主，並與漫畫單行本限定版同捆發行（社群整理）。',
      '內容多為 TV 版未收錄的輕鬆插曲，例如角色們的休閒活動。',
      '收錄集數與對應單行本請見官方頁面。'
    ],
    facts: [['形式', 'OAD（單行本同捆）']],
    imgs: ['bnr-oad'], related: ['anime-tv', 'manga-main'],
    sources: [P('anime/oad', 'OAD')]
  },
  coleus: {
    type: 'work', name: '柯利烏斯之夢', ja: '転生したらスライムだった件 コリウスの夢', en: 'Visions of Coleus', tags: ['動畫'],
    summary: '官方入口網站列於動畫系列的作品《柯利烏斯之夢》。',
    desc: [
      '官方入口網站動畫分類收錄的作品，設有介紹（INTRODUCTION）、故事（STORY）、角色與 STAFF&CAST 等頁面。',
      '官方入口網站將它與 TV 動畫、劇場版、OAD 並列為動畫系列作品；可透過官方頁面的 STORY 與 CHARACTER 分頁確認登場角色。',
      '詳細劇情與播出形式請參考官方頁面；本站暫不收錄未經官方文字確認的劇情摘要。'
    ],
    facts: [['分類', '動畫（官方入口網站）']],
    imgs: ['bnr-coleus'], related: ['anime-tv'],
    sources: [P('anime/coleus', '柯利烏斯之夢')]
  },
  maoryu: {
    type: 'work', name: '手遊《魔王與龍的建國譚》', ja: '転生したらスライムだった件 魔王と竜の建国譚（まおりゅう）', en: 'SLIME - ISEKAI Memories', tags: ['手遊', '原創劇情', '營運中'],
    summary: '萬代南夢宮 2021 年 10 月 28 日推出的手遊；以全語音重現動畫劇情，並有原作者監修的原創故事。',
    desc: [
      '官方網站說明遊戲劇情分為兩條：①「動畫《轉生史萊姆》的故事以豪華聲優陣容全語音展開，追體驗利姆路走過的軌跡」；②「只有在這裡才看得到、原作者監修的 APP 限定原創故事，遊戲原創服裝與原創角色陸續登場，跳進還沒有人知道的『轉スラ』世界」。',
      '原創故事的核心人物是自稱利姆路女兒的{{mr-shinshiya}}與鏡之魔女{{mr-ijisu}}。官方網站另介紹：以辛西亞的理想為藍本、由伊吉斯的能力創造出的「與利姆路相似但言行粗暴的完全不同人物」；創造伊吉斯、結界術強到能困住利姆路的黑暗精靈；以紅丸等鬼人族為基礎創造、曾在法爾姆斯戰爭時計畫暗殺利姆路的存在；以及以蓋比爾為基礎創造的「三叉戟（トリシューラ）」。',
      '系統面包含「建國系統」（從村莊發展為城鎮、都市）、3D 戰鬥與可「捕食」敵人強化技能的特殊關卡。2026 年的活動中還有原作者伏瀬執筆劇本的海賊主題活動。國際版名稱為《SLIME - ISEKAI Memories》。'
    ],
    facts: [['開發／發行', 'Bandai Namco Entertainment'], ['日版上線', '2021.10.28'], ['國際版', 'SLIME - ISEKAI Memories'], ['原創角色', '{{mr-shinshiya}}、{{mr-ijisu}}、三叉戟 等']],
    imgs: ['bnr-maoryu', 'mr-story', 'mr-orig'], related: ['mr-shinshiya', 'mr-ijisu', 'tempest-stories', 'lord-of-tempest'],
    confuse: '手遊原創劇情是「原作者監修」的平行故事，與小說本篇互不矛盾但**不屬於本篇正史**；角色如辛西亞自稱是利姆路的女兒，並不代表本篇中利姆路有女兒。',
    sources: [{ label: '萬代南夢宮官方網站《魔王與龍的建國譚》', url: 'https://ten-sura-m.bn-ent.net/' }, { label: '4Gamer：正式上線報導（2021.10.28）', url: 'https://www.4gamer.net/games/561/G056196/20211028060/' }]
  },
  'mr-shinshiya': {
    type: 'character', name: '辛西亞', ja: 'シンシヤ', en: 'Shinshiya', tags: ['手遊原創', '自稱利姆路的女兒'],
    summary: '手遊《魔王與龍的建國譚》原創角色。自稱「利姆路的女兒」。',
    desc: [
      '官方網站介紹：「自稱：利姆路的女兒。與利姆路一樣擁有大賢者，也具備捕食能力，因此獲得了大量其他魔物的能力。」官方台詞為「初次見面！我是利姆路＝坦派斯特的女兒——辛西亞！請多指教！！」',
      '她擁有與利姆路相同的{{great-sage}}與捕食能力（對照本篇的{{predator}}），這讓她的身世成為手遊原創劇情最大的謎團之一。',
      '鏡之魔女{{mr-ijisu}}的能力曾以「辛西亞的理想」為藍本創造出一個與利姆路外貌相似、性格粗暴的存在（官方網站），可見兩人的關係是原創劇情的主軸。'
    ],
    facts: [['登場', '{{maoryu}}'], ['能力', '{{great-sage}}・捕食'], ['定位', '原創劇情核心人物']],
    imgs: ['mr-shinshiya'], related: ['maoryu', 'mr-ijisu', 'rimuru'],
    sources: [{ label: '萬代南夢宮官方網站 ORIGINAL CHARACTER', url: 'https://ten-sura-m.bn-ent.net/' }, { label: '4Gamer：事前登錄與原創角色公開', url: 'https://www.4gamer.net/games/561/G056196/20210831022/' }]
  },
  'mr-ijisu': {
    type: 'character', name: '伊吉斯', ja: 'イジス', en: 'Ijisu', tags: ['手遊原創', '鏡之魔女'],
    summary: '手遊原創角色「鏡之魔女」。盯上利姆路，為達成悲願不擇手段。',
    desc: [
      '官方網站介紹：「散發妖豔氣息的鏡之魔女。盯上利姆路，為了實現悲願而不擇手段。」官方台詞：「我是鏡之魔女——伊吉斯。」',
      '她的能力可以「以某人為藍本創造存在」：官方網站提到以辛西亞的理想創造出酷似利姆路的人物、以紅丸等鬼人族為基礎創造出的存在，以及以蓋比爾為基礎的「三叉戟」。她本身則是由一名結界術極強的黑暗精靈所創造。',
      '遊戲中有「魔國聯合 VS 鏡國聯合」活動與「鏡界女王」版本的伊吉斯（攻略網站資料），聲優為高橋李依（新聞報導）。'
    ],
    facts: [['登場', '{{maoryu}}'], ['稱號', '鏡之魔女'], ['能力', '以他人為藍本創造存在'], ['配音', '高橋李依（報導）']],
    imgs: ['mr-ijisu'], related: ['maoryu', 'mr-shinshiya'],
    sources: [{ label: '萬代南夢宮官方網站 ORIGINAL CHARACTER', url: 'https://ten-sura-m.bn-ent.net/' }]
  },
  'tempest-stories': {
    type: 'work', name: '家用主機《Tempest Stories》', ja: '転生したらスライムだった件 テンペストストーリーズ', en: 'ISEKAI Chronicles', tags: ['家用主機', '2024'],
    summary: '2024 年 8 月 8 日發售的動作 RPG（Switch／PS5／PS4／Xbox／Steam），收錄原作者參與的新冒險。',
    desc: [
      '萬代南夢宮發行，日版名《テンペストストーリーズ》、英文版《That Time I Got Reincarnated as a Slime ISEKAI Chronicles》，2024 年 8 月 8 日發售，平台為 Nintendo Switch、PS5／PS4、Xbox Series X|S／Xbox One 與 PC（Steam）。',
      '萬代南夢宮官方說明：以全語音追體驗新的魔國聯邦創世故事，並收錄 IP 原作者伏瀬參與的新冒險；玩法結合 JRPG 戰鬥與城鎮建設。',
      '官方網站列出的 DLC 有「數奇な運命」「妖精の…」「武闘大会」三彈。'
    ],
    facts: [['發售', '2024.08.08'], ['平台', 'Switch／PS5／PS4／Xbox／Steam'], ['類型', '動作RPG＋城鎮建設']],
    imgs: ['bnr-tempest'], related: ['maoryu', 'lord-of-tempest'],
    sources: [{ label: '官方網站《テンペストストーリーズ》', url: 'https://ten-sura-t.bn-ent.net/' }, { label: 'Bandai Namco 官方新聞稿', url: 'https://www.bandainamcoent.com/news/that-time-i-got-reincarnated-as-a-slime-isekai-chronicles-available-now' }]
  },
  'lord-of-tempest': {
    type: 'work', name: '手遊《魔國聯邦創世記》', ja: '転生したらスライムだった件 ～魔国連邦創世記～', en: 'Lord of Tempest', tags: ['手遊'],
    summary: '官方入口網站介紹為「轉スラ角色齊聚一堂的痛快動作 RPG」。',
    desc: [
      '官方入口網站 GAME 分類收錄的作品，宣傳語為「轉スラ的角色一字排開、齊聚一堂的痛快動作 RPG 世界，終於開始轉生！！」。',
      '與《魔王與龍的建國譚》同為手機平台作品，但遊戲類型偏向動作 RPG。',
      '營運狀態與詳細內容請以官方頁面為準；本站不收錄未經官方確認的資訊。'
    ],
    facts: [['類型', '動作RPG（手機）']],
    imgs: ['bnr-lot'], related: ['maoryu', 'tempest-stories'],
    sources: [P('game/load-of-tempest', '魔國聯邦創世記')]
  },
  };
  Object.assign(window.TS.entities, W);
  window.TS.workGroups = [
    { label: '原作小說與相關書籍', ids: ['ln-main', 'web-novel', 'setting-books', 'kyuka-novel', 'tensura-x', 'kids-novel', 'ehon'] },
    { label: '漫畫與外傳漫畫', ids: ['manga-main', 'nikki', 'trinity', 'arukikata', 'tenchura', 'shachiku', 'shima', 'clayman', 'gourmet', 'kyuka-comic'] },
    { label: '動畫・劇場版', ids: ['anime-tv', 'movie1', 'movie2', 'oad', 'coleus'] },
    { label: '遊戲（含手遊原創劇情）', ids: ['maoryu', 'mr-shinshiya', 'mr-ijisu', 'tempest-stories', 'lord-of-tempest'] },
  ];
})();
