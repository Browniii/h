/* =========================================================
   第 11 卷 正文（5 頁）— 盧貝利歐斯篇
   主要依據：小說（GCノベルズ官方簡介、Tensura Wiki 章節・插圖・角色小說經歷、ciatr 小說解說）；補充：TV動畫第4期第84～96話官方簡介與劇照、官方角色介紹與用語集
   ========================================================= */
window.TS = window.TS || {};
(function () {
  const GC11 = { label: 'GCノベルズ《転生したらスライムだった件 11》官方頁（簡介）', url: 'https://gcnovels.jp/book/102' };
  const KW = { label: 'TV動畫官方入口網站 KEYWORD（用語定義）', url: 'https://www.ten-sura.com/keyword' };
  const CH = { label: 'TV動畫官方入口網站 CHARACTER（角色介紹）', url: 'https://www.ten-sura.com/character' };
  const ep = (no, n) => ({ label: `TV動畫 第${n}話 官方簡介・劇照`, url: `https://www.ten-sura.com/anime/tensura/story/no${no}` });
  const BASIS = { t: 'callout', kind: 'version', src: 'other', title: '本卷資料依據', text: '第 11 卷各頁以 **GCノベルズ官方簡介**、**TV 動畫第 4 期官方各話簡介**（第 4 期為小說第 10～11 卷的動畫化）、官方角色介紹與用語集整理。事件主幹與官方資料一致；小說原文中的細節順序與對白，可能與動畫有所不同。' };

  const WIKI = { label: 'Tensura Wiki：Light novel volume 11（章節・插圖・後記）', url: 'https://tensura.fandom.com/wiki/Light_novel_volume_11' };
  const CHR = n => ({ label: `Tensura Wiki：${n}/Chronology（小說各卷經歷）`, url: `https://tensura.fandom.com/wiki/${n.replace(/ /g, '_')}/Chronology` });
  const CIATR = { label: 'ciatr「転スラ」全巻ネタバレ解説（11巻）', url: 'https://ciatr.jp/topics/313559' };
  const LNBASIS = { t: 'callout', kind: 'version', src: 'main', title: '本卷資料依據（以小說為準）', text: '本卷以**小說**為主線：GCノベルズ官方簡介、小說章節目錄與插圖說明、Tensura Wiki 各角色的小說經歷整理、ciatr 小說各卷解說；**TV 動畫第 4 期**（第 84～96 話）官方簡介與劇照作為補充。小說獨有、動畫省略或改動的內容，會以「小說獨有」標示。' };
  const P = {};
  P.v11p1 = {
    id: 'v11p1', vol: 11, page: 1, title: '新的同伴與原初惡魔', sub: '序章「黃金的憂鬱」～第 2 章「新的同伴們」：第 10 卷回顧、魔導列車、依代、黑色軍團、雷昂的動向',
    blocks: [
      { t: 'callout', kind: 'note', title: '從漫畫第 144 話接著讀的讀者', text: '依 Tensura Wiki 的對照，漫畫第 131～148 話對應本卷；第 144 話「勇者の旅路」是第 4 頁的內容。已讀到 144 話的話，第 5 頁才是你還沒看過的部分（漫畫第 145～148 話）。' },
      LNBASIS,
      { t: 'h', text: '第 10 卷回顧：「強欲」的落幕' },
      { t: 'p', text: 'GCノベルズ第 10 卷官方簡介：開國祭結束後，利姆路的目標是加盟{{council}}；評議會的幕後支配者、持有「強欲」技能的{{maribel}}則決心擊潰他。依 ciatr 的小說解說，在古代遺跡調查那天，瑪麗亞貝爾以「強欲者」操控{{yuuki}}襲擊利姆路——但真相是，優樹從一開始就沒有被洗腦，被利用的反而是瑪麗亞貝爾。優樹奪走她的技能並殺死了她，說出「成為這個世界之王」的野心。' },
      { t: 'p', text: '動畫第 82～83 話把這一段改成「擺脫支配的優樹打倒瑪麗亞貝爾」，弱化了優樹的黑幕色彩；這是動畫與小說最需要分清的差異之一。而祖父{{granbell}}並不知道是優樹下的手——小說中他以為仇人是利姆路（Tensura Wiki 格蘭貝爾經歷）。' },
      { t: 'callout', kind: 'confuse', title: '小說 vs 動畫：瑪麗亞貝爾是誰殺的？', src: 'main', text: '**小說**：優樹假裝被支配，實際上奪取「強欲者」並殺害瑪麗亞貝爾，暴露了他「比克雷曼更深的黑幕」身分（ciatr 第 10 卷解說）。**動畫**：描寫成被操控的優樹擺脫支配後打倒她。本站以小說為準。' },
      { t: 'h', text: '序章「黃金的憂鬱」：魔王雷昂' },
      { t: 'p', text: '本卷序章的主角是黃金鄉的魔王{{leon}}（章名「黃金的憂鬱」）。Tensura Wiki 記載，他雇用{{laplace|中庸道化連}}替他尋找召喚失敗的異世界人孩子；得知{{chloe}}的存在後，他重新開始尋找她，並著手調查魔國聯邦——而這一切，早已在優樹與格蘭貝爾的算計之中。' },
      { t: 'h', text: '視察與研究成果：魔導列車與依代' },
      { t: 'fig', img: 'e90-3', caption: '研究室中的利姆路與魔王{{dino}}（動畫第 85 話）。' },
      { t: 'p', text: '第 1 章「視察與研究成果」。利姆路推動國家升級與新法律，並視察剛完成的**魔導列車**——紫苑與克蘿耶等學生也參加了通車慶典（Tensura Wiki）。研究室則忙著為樹妖精、{{ifrit}}以及迪亞布羅的新部下製作「依代」。官方用語集說明，惡魔是精神生命體，在物質界顯現需要依代肉體。' },
      { t: 'p', text: '魔王{{guy}}把懶散的魔王{{dino}}推給利姆路照顧，利姆路勉強讓他在迷宮工作。另一段小說獨有的插曲是：蜜莉姆寄放在迷宮中的龍蛋孵化了，孵出的「{{gaia|蓋亞}}」必須留在迷宮才能存活，芙蕾則前來帶蜜莉姆回國（Tensura Wiki）。學生之中，九尾的{{kumara}}已經取得人形，和孩子們一起上學。' },
      { t: 'h', text: '新的同伴們：黑色軍團' },
      { t: 'fig', img: 'e91-1', caption: '迪亞布羅招攬的三位原初惡魔（動畫第 86 話）。小說插圖則描繪了「七柱原初」並列的畫面。' },
      { t: 'p', text: '第 2 章「新的同伴們」。迪亞布羅從惡魔界帶回原初之黃、原初之白、原初之紫。Tensura Wiki 記載：她們與擬似魂融合、進入利姆路準備的培養槽肉體而受肉，三人的骨骼混入黃金、化為山銅（神輝金鋼）；利姆路分別命名為{{carrera}}、{{testarossa}}、{{ultima}}，同時也替她們的部下命名——泰絲塔羅莎的兩名部下得名「西恩」與「莫斯」，連同兩百名士兵。迪亞布羅成為這支{{black-numbers}}的首領。' },
      { t: 'p', text: '命名使泰絲塔羅莎與莫斯進化為惡魔公。之後利姆路替三人安排了在評議會的職位，泰絲塔羅莎擔任魔國聯邦派駐{{council}}的外交武官（Tensura Wiki）。第 1 卷那套「命名→進化」的規則，此刻已經被用在世界最上位的惡魔身上。' },
      { t: 'skills', ids: ['black-numbers', 'testarossa', 'ultima', 'carrera'] },
    ],
    timeline: ['ev11-maribel', 'ev11-numbers', 'ev11-leon'],
    sources: [GC11, WIKI, CIATR, CHR('Rimuru Tempest'), CHR('Testarossa'), CHR('Leon Cromwell'), CHR('Milim Nava'), KW, ep(90, 85), ep(91, 86)],
  };

  P.v11p2 = {
    id: 'v11p2', vol: 11, page: 2, title: '前往盧貝利歐斯：格蘭貝爾的決意', sub: '第 3 章「不穩的氣息」：音樂會邀請、S 班學生同行、魯米納斯的警告、格蘭貝爾與五大老、雷昂與艾爾梅西亞',
    blocks: [
      { t: 'fig', img: 'e99-4', caption: '利姆路與魔王{{luminus}}。' },
      { t: 'h', text: '音樂會的邀請' },
      { t: 'p', text: 'GCノベルズ第 11 卷官方簡介：「為了舉辦與魔王魯米納斯約定的音樂會，利姆路一行人造訪神聖法皇國盧貝利歐斯。」Tensura Wiki 補充了小說的細節：魯米納斯請{{hinata}}去邀請利姆路，希娜塔還被聖騎士弗里茲、巴卡斯取笑了一番；她同時在魔國聯邦協助指導學生戰鬥，利姆路與白老也一起授課。' },
      { t: 'p', text: '受邀前往{{ruberios}}的不只是利姆路的幹部，還有靜的學生們（S 班）與{{kumara}}。ciatr 的小說解說特別提到，利姆路看到曾經救下的克蘿耶等五個孩子已經長大，深感欣慰——第 4 卷的承諾，在這裡化為一趟溫馨的校外教學。' },
      { t: 'h', text: '魯米納斯的警告' },
      { t: 'p', text: '抵達後，魯米納斯向利姆路警告：{{granbell}}與優樹各有不軌的盤算（Tensura Wiki）。動畫第 88 話則把這段對話寫成「格蘭貝爾是勇者之卵孵化的真勇者」。小說中魯米納斯還感知到利姆路的未來有不祥的預兆，這與克蘿耶所知的「某條時間軸」遙相呼應。' },
      { t: 'callout', kind: 'note', title: '小說獨有：聖櫃裡的「成年克蘿耶」', text: 'Tensura Wiki 記載，小說中**成年的克蘿耶**一直在魯米納斯的保護下被封存於聖櫃（Holy Ark）中——也就是官方角色介紹所說「被封印在魯米納斯聖櫃中的謎之少女」{{chronoa}}。與此同時，**年幼的克蘿耶**正以學生身分跟著利姆路來到盧貝利歐斯。同一個靈魂的兩個時間點，第一次在同一座城市裡相遇。' },
      { t: 'h', text: '格蘭貝爾的決意' },
      { t: 'fig', img: 'granville-1', caption: '{{granbell}}（官方角色立繪）。小說插圖描繪了他「下定決心、準備行動」的一幕。' },
      { t: 'p', text: 'Tensura Wiki 的格蘭貝爾經歷：孫女瑪麗亞貝爾死後，他探望亡妻{{maria}}，為「守護人類、剷除魔王」的計畫節節失敗而痛苦。他決定喚醒魯米納斯保護下的克蘿耶，期望她能打倒利姆路；並把實際行動交給優樹，最後一次召集「五大老」，展開擊潰利姆路、魯米納斯與雷昂的最終計畫。' },
      { t: 'p', text: '「五大老」是官方用語集也收錄的詞，指支撐羅佐一族支配體制的長老們。格蘭貝爾把最後的會議稱為「最終計畫」，意味著他已經準備好賭上一切——甚至不惜把魯米納斯這位昔日盟友也列為目標。' },
      { t: 'p', text: '官方角色介紹補足了他的來歷：昔日的勇者格蘭，與魯米納斯締結盟約建立希爾特羅佐王國，又以盧貝利歐斯的「日曜師格蘭」（{{seven-days|七曜老師}}之一）暗中活動，企圖以支配守護人類。ciatr 的第 7 卷解說也提到，七曜之一其實被格蘭貝爾這個精神體附身——他早在聖教會篇就埋伏在幕後。' },
      { t: 'h', text: '雷昂、艾爾梅西亞與優樹的佈局' },
      { t: 'fig', img: 'e94-5', caption: '雷昂與魔導王朝薩利昂的{{elmesia}}（動畫第 89 話）。' },
      { t: 'p', text: '雷昂得知原初之黃已經離開惡魔界、而異世界人學生們正在魯米納斯的國度，便決定親自前往——這正是優樹與格蘭貝爾預先設計好的誘餌。他先拜訪天帝艾爾梅西亞詢問學生與克蘿耶的事，艾爾梅西亞答應協助，並警告他盧貝利歐斯正在打仗。雷昂懷疑是陷阱，仍決定赴約，並期待基伊會出手（Tensura Wiki 雷昂經歷）。' },
      { t: 'p', text: '另一邊，優樹與{{laplace|中庸道化連}}的拉普拉斯、弗特曼、蒂亞也動了起來，計畫協助格蘭貝爾喚醒「勇者」。各方勢力就這樣朝盧貝利歐斯匯聚——動畫第 89 話的標題「集束之地」恰如其分。' },
    ],
    timeline: ['ev11-festival', 'ev11-confession'],
    sources: [GC11, WIKI, CIATR, CHR('Hinata Sakaguchi'), CHR('Luminous Twilight Valentine'), CHR('Granbell Rosso'), CHR('Leon Cromwell'), CHR('Kumara'), CH, ep(93, 88), ep(94, 89)],
  };

  P.v11p3 = {
    id: 'v11p3', vol: 11, page: 3, title: '西方動亂：盧貝利歐斯之戰', sub: '第 4 章「西方動亂」：格蘭貝爾來襲、雷昂與利姆路被挑撥、迪亞布羅與基伊、泰絲塔羅莎與評議會、聖櫃被奪、希娜塔之死',
    blocks: [
      { t: 'fig', img: 'e94-1', caption: '在戰場化的盧貝利歐斯並肩作戰的利姆路與{{hinata}}（動畫第 89 話）。' },
      { t: 'h', text: '格蘭貝爾來襲' },
      { t: 'p', text: '格蘭貝爾襲擊魯米納斯的領地，正面迎戰希娜塔、十大聖人與利姆路，打著「為瑪麗亞貝爾復仇」的旗號。他召喚來的「被洗腦的異世界人」被利姆路擊敗，但利姆路發現他們**其實並不是真正的異世界人**（Tensura Wiki 利姆路經歷）。ciatr 的解說形容取回全盛期力量的格蘭貝爾「連利姆路都陷入苦戰」。' },
      { t: 'p', text: '然而這一切只是拖延時間。雷昂抵達後，格蘭貝爾挑撥兩位魔王互鬥——但利姆路與雷昂其實都察覺了他的意圖（Tensura Wiki）。動畫第 91 話描寫兩人「為看清格蘭貝爾的目的而交劍」，與小說的精神一致。另一處戰場，拉普拉斯與弗特曼對上了魯米納斯麾下的甘特與路易，拉普拉斯不敵而撤退。' },
      { t: 'h', text: '迪亞布羅、基伊與泰絲塔羅莎' },
      { t: 'fig', img: 'e95-1', caption: '魔王{{guy}}與{{diablo}}（動畫第 90 話）。' },
      { t: 'p', text: '迪亞布羅先與{{razul}}交手，之後前去應對原初之青{{raine-mizeri|蕾茵}}——他打倒的其實是她的分身。蕾茵隨後帶來了基伊；迪亞布羅說明了三位原初加入魔國的經過，基伊便離開了。小說插圖還描繪了基伊摟著迪亞布羅的肩膀、想說服他讓自己去魔國聯邦玩的一幕（Tensura Wiki）。' },
      { t: 'p', text: '同一時間，{{council}}陷入危機：西德爾邊境的主力防衛軍突然消失，基伊領地的惡魔可以長驅直入英格拉西亞。會議一致決定由泰絲塔羅莎負責緊急防衛，她微笑著要部下莫斯向全體報告局勢（Tensura Wiki 泰絲塔羅莎經歷），並當場拆穿了議員約翰的陰謀（小說插圖）。' },
      { t: 'fig', img: 'e95-2', caption: '在評議會應對危機的{{testarossa}}（動畫第 90 話）。' },
      { t: 'h', text: '聖櫃被奪' },
      { t: 'p', text: '小說揭露了聖櫃被盜的真相：格蘭貝爾**欺騙優樹**，讓他把封存著成年克蘿耶的{{holy-coffin}}打開，優樹帶著她逃了出去（Tensura Wiki 克蘿耶、克蘿諾雅經歷）。小說插圖中，拉普拉斯、弗特曼與瑪莉亞在尋找「勇者的身體」時撞見了魯米納斯。' },
      { t: 'p', text: '魯米納斯原本在對付瑪莉亞被操縱的屍體；發現克蘿諾雅不見後，她怒而消滅瑪莉亞，命甘特追捕盜走者，自己趕往利姆路與雷昂所在之處（Tensura Wiki 魯米納斯經歷）。' },
      { t: 'h', text: '希娜塔之死' },
      { t: 'fig', img: 'e96-3', caption: '與格蘭貝爾交戰的{{hinata}}（動畫第 91 話）。' },
      { t: 'p', text: '年幼的克蘿耶想幫利姆路，被要求待在原地，但她還是趕到了利姆路與雷昂身邊，與魯米納斯同時抵達。格蘭貝爾吸收了瑪莉亞的屍體強化自身，向年幼的克蘿耶發動攻擊——希娜塔、迪亞布羅麾下的維諾姆與雷昂為了保護她而受傷，利姆路擋下了攻擊。雷昂與維諾姆活了下來，希娜塔卻傷重不治（Tensura Wiki）。ciatr 的解說則指出，那一擊是格蘭貝爾放出的「靈子崩壞」。' },
      { t: 'p', text: '臨死前，希娜塔把一只**手環**交給年幼的克蘿耶——下一瞬間，克蘿耶從眾人眼前消失了（Tensura Wiki）。連魯米納斯都無法治癒希娜塔，震怒的她準備撲向格蘭貝爾……這時，優樹、拉普拉斯與弗特曼帶著已被喚醒的{{chronoa}}出現了。' },
      { t: 'callout', kind: 'confuse', title: '小說 vs 動畫：細節差異', src: 'main', text: '**小說**：聖櫃是被格蘭貝爾欺騙的優樹打開的；受傷護住克蘿耶的有希娜塔、維諾姆、雷昂三人，利姆路擋下攻擊；希娜塔把手環交給克蘿耶後，克蘿耶消失。**動畫**：簡化為「希娜塔挺身擋下攻擊」，盜走聖櫃者未明示。' },
    ],
    timeline: ['ev11-attack', 'ev11-guy', 'ev11-leon-sword', 'ev11-hinata'],
    sources: [GC11, WIKI, CIATR, CHR('Rimuru Tempest'), CHR('Diablo'), CHR('Testarossa'), CHR('Luminous Twilight Valentine'), CHR('Chloe Aubert'), CHR('Laplace'), ep(95, 90), ep(96, 91)],
  };

  P.v11p4 = {
    id: 'v11p4', vol: 11, page: 4, title: '勇者克蘿諾雅的兩千年', sub: '第 5 章「勇者覺醒」前半：時間旅行的真相、兩千年前、「克蘿諾雅」之名、封印暴風龍、面具交給靜（漫畫第 144 話）',
    blocks: [
      { t: 'callout', kind: 'note', title: '漫畫第 144 話「勇者の旅路」', text: '本頁＝漫畫第 144 話揭曉的內容。' },
      { t: 'fig', img: 'e97-1', caption: '時間旅行之後的{{hinata}}（動畫第 92 話）。' },
      { t: 'h', text: '時間旅行的觸發條件' },
      { t: 'p', text: '消失的克蘿耶，帶著希娜塔的靈魂回到了兩千年前。官方用語集對{{time-traveler}}的定義是「能力發動的契機發生時，會向過去時間跳躍」；小說具體說明了那個「契機」：**希娜塔的死**（Tensura Wiki 克蘿耶、希娜塔經歷）。' },
      { t: 'p', text: '克蘿耶向希娜塔坦白，她已經一次又一次經歷同樣的時間循環。在上一條時間軸中，利姆路被東方帝國殺死，維爾德拉因此暴走，希娜塔也被某人殺害，觸發了時間旅行；而這一次，因為格蘭貝爾殺了希娜塔，時間旅行**提早**觸發了（Tensura Wiki）。GCノベルズ第 12 卷官方簡介「在某條時間軸上，利姆路被帝國擊敗、坦派斯特崩潰」，指的正是這段記憶。' },
      { t: 'h', text: '兩千年前：重走歷史' },
      { t: 'fig', img: 'e98-1', caption: '戴著面具的勇者（動畫第 93 話）。' },
      { t: 'p', text: '為了讓歷史不偏離軌道、避免利姆路與希娜塔在未來死去，兩人先從守護一座村莊開始（Tensura Wiki）。希娜塔做了過去循環中克蘿耶從未做過的事：預先警告魯米納斯維爾德拉即將來襲，並勸她不要協助擊退維爾德拉，以免大幅改變歷史。動畫第 92 話中克蘿耶前往「夜薔薇宮」，就是這段與魯米納斯的結盟。' },
      { t: 'p', text: '對熟悉第 1 卷的讀者來說，這一段的意義格外沉重：維爾德拉三百年前那場「肆虐」與「封印」，在兩千年的時間軸上原來是被刻意保存下來的歷史，為的是讓三百年後的利姆路能在洞窟裡遇見他。' },
      { t: 'p', text: '兩人以「戴面具的勇者」之名活動，最後依照兩人熟知的歷史，封印了{{veldora}}（Tensura Wiki 克蘿諾雅經歷）。第 1 卷那位以{{infinity-prison}}封印暴風龍的{{hero-sealer|勇者}}，正是此時的她們。' },
      { t: 'fig', img: 'e98-5', caption: '勇者封印暴風龍（動畫第 93 話）。' },
      { t: 'h', text: '「克蘿諾雅」之名：怪物的誕生' },
      { t: 'p', text: '小說中一段動畫沒有完整交代的關鍵：要決定勇者對外的名字時，為了不讓本名被公開、引起雷昂注意，克蘿耶接受了希娜塔取的名字「克蘿諾雅」。結果這次**命名**讓希娜塔的獨有技能「簒奪者」被剝離並統合進克蘿耶；而克蘿耶一直隔離封存的負面情感，竟然因此獲得了自我。希娜塔看著這一幕，判斷克蘿諾雅就像一頭怪物（Tensura Wiki 克蘿諾雅經歷）。' },
      { t: 'p', text: '這解釋了官方角色介紹的矛盾措辭——克蘿諾雅既是「勇者」也是「破壞的化身」；也解釋了官方用語集為何把「簒奪者」列為克蘿諾雅的技能。第 1 卷的{{naming|命名}}機制，在這裡造就了全系列最悲傷的副作用。' },
      { t: 'h', text: '面具交給靜' },
      { t: 'p', text: '之後克蘿耶的意識消失，由希娜塔掌控身體，拚命壓制暴走的克蘿諾雅。到了與魯米納斯事先約定的時刻，希娜塔把**抗魔面具交給了靜**，依依不捨地與她分別（Tensura Wiki）。第 1 卷靜戴了一輩子、最後由利姆路繼承的{{anti-magic-mask}}，原來是希娜塔從兩千年的旅程帶來的。' },
      { t: 'p', text: '在聖櫃中失去意識前，希娜塔想起了那隻悠哉的史萊姆，以輕鬆的心情決定「剩下的就交給他了」（Tensura Wiki）。' },
      { t: 'callout', kind: 'spoiler', title: '伏筆回收：第 1 卷的兩件事', text: '①封印維爾德拉的勇者＝克蘿耶與希娜塔（克蘿諾雅）；②靜的抗魔面具，是希娜塔在過去親手交給她的。兩條線都繞回了第 1 卷的洞窟與面具。' },
    ],
    timeline: ['ev11-timeleap', 'ev11-chronoa', 'ev11-seal', 'ev11-shizu'],
    sources: [GC11, WIKI, CIATR, CHR('Chloe Aubert'), CHR('Chronoa'), CHR('Hinata Sakaguchi'), KW, ep(97, 92), ep(98, 93)],
  };

  P.v11p5 = {
    id: 'v11p5', vol: 11, page: 5, title: '勇者覺醒與格蘭貝爾的希望', sub: '第 5 章後半～終章「前往約定之地」：克蘿諾雅暴走、召喚維爾德拉、紫苑對拉祖爾、魯米納斯對格蘭貝爾、進入克蘿諾雅的心（漫畫第 145～148 話）',
    blocks: [
      { t: 'fig', img: 'e99-3', caption: '被利姆路召喚的{{veldora}}（動畫第 94 話）。' },
      { t: 'h', text: '格蘭貝爾的計畫：用勇者消滅魔王' },
      { t: 'p', text: '回到現代。被優樹、拉普拉斯、弗特曼喚醒的{{chronoa}}登場——依小說，這是格蘭貝爾的安排：讓克蘿諾雅從利姆路、雷昂、魯米納斯開始，消滅所有魔王（Tensura Wiki）。格蘭貝爾知道克蘿諾雅就是克蘿耶，也知道正是她封印了維爾德拉。' },
      { t: 'p', text: '戰局分成兩邊：魯米納斯對格蘭貝爾，利姆路與雷昂對克蘿諾雅。利姆路親自與克蘿諾雅交手，見識到她的強大後，設法把她的攻擊引向優樹；中庸道化連的蒂亞也設計讓克蘿諾雅攻擊雷昂，好讓優樹一行人趁亂脫逃（Tensura Wiki 利姆路、雷昂經歷）。格蘭貝爾沒料到的是：利姆路召喚了{{veldora}}與樹妖精卡利斯加入戰場。' },
      { t: 'callout', kind: 'confuse', title: '小說 vs 動畫：克蘿諾雅是誰喚醒的？', src: 'main', text: '**小說**：格蘭貝爾欺騙優樹打開聖櫃，由優樹、拉普拉斯、弗特曼喚醒克蘿諾雅，目標是消滅魔王；優樹察覺被騙後與道化連一起逃走（Tensura Wiki 拉普拉斯經歷）。**動畫**：簡化為「封印解除的克蘿諾雅暴走」。' },
      { t: 'h', text: '紫苑對拉祖爾' },
      { t: 'fig', img: 'e100-3', caption: '大聖堂上，{{shion}}對{{razul}}（動畫第 95 話）。' },
      { t: 'p', text: '紫苑、嵐牙與迪亞布羅迎戰拉祖爾，最後由紫苑以新進化的技能擊殺了他（Tensura Wiki 紫苑經歷）。官方用語集記載，那就是由「鬥鬼化」進化而成、消除了反作用的獨有技能「{{tokishin|鬥神化}}」。' },
      { t: 'h', text: '魯米納斯對格蘭貝爾' },
      { t: 'fig', img: 'e96-4', caption: '{{granbell}}（動畫第 91 話）。' },
      { t: 'p', text: '小說插圖描繪了魯米納斯以「新取得的色欲之王（アスモデウス）」怒視格蘭貝爾的一幕。官方用語集記載，格蘭貝爾的「不屈者」在這場戰鬥中，因格蘭貝爾、瑪莉亞、拉祖爾的靈魂昇華而進化為「{{hope-king|希望之王}}」，與魯米納斯的色欲之王同樣掌管生與死。' },
      { t: 'p', text: '最終，魯米納斯殺死了格蘭貝爾。臨死前，他把**某樣東西**交給魯米納斯，託她轉交克蘿耶，好讓克蘿諾雅日後能繼續守護人類（Tensura Wiki 魯米納斯經歷）。動畫第 96 話把這一幕寫成「把自己的希望託付給魯米納斯」；第 16 卷中，費爾德威確認克蘿耶體內存在「希望之王（サリエル）」（Tensura Wiki 克蘿諾雅經歷）——格蘭貝爾留下的，正是他的究極能力。' },
      { t: 'h', text: '進入克蘿諾雅的心：與靜重逢' },
      { t: 'p', text: '利姆路從魯米納斯口中得知，克蘿諾雅體內沉睡著克蘿耶與希娜塔的靈魂。但他必須保密——迪亞布羅提醒他，{{guy}}正在監視這座城市，為了阻止命運被改變，基伊可能會直接殺掉克蘿諾雅；迪亞布羅也建議以「思念傳達」呼喚兩人（Tensura Wiki 迪亞布羅經歷）。' },
      { t: 'p', text: '小說獨有的高潮：利姆路**複製了靜的面具**戴在克蘿諾雅臉上，藉此進入她的內心世界，在那裡遇見了**靜的靈魂**。兩人見到了克蘿諾雅，她說現在也許已經救不回克蘿耶與希娜塔了；即便如此，利姆路在智慧之王的協助下喚醒了兩人的靈魂（Tensura Wiki 利姆路經歷、小說插圖「利姆路在克蘿諾雅的心象中遇見靜」）。回到現實，利姆路與魯米納斯合力喚醒克蘿耶、讓希娜塔復活。' },
      { t: 'callout', kind: 'note', title: '第 1 卷的靜，最後一次出場', text: '第 1 卷利姆路捕食了靜、繼承她的面具與心願；第 11 卷，他戴著複製的面具走進克蘿諾雅的心，與靜的靈魂並肩把她的學生們救了回來。這是靜這個角色在本篇中最動人的收尾。' },
      { t: 'h', text: '終章「前往約定之地」' },
      { t: 'fig', img: 'e101-2', caption: '動畫第 96 話「勇者覚醒」。' },
      { t: 'p', text: '平息下來的克蘿諾雅進化為「神智核（マナス）」，能更好地管理克蘿耶的能力，並隨時與她切換（Tensura Wiki 克蘿諾雅經歷）。作者在後記中透露，責任編輯的一句「克蘿耶如果不以小女孩的樣子回來，不是很寂寞嗎？」讓克蘿耶最終**以小女孩之姿歸來**；作者也說，本卷與 WEB 版幾乎是完全不同的作品，「勇者系統」的改動最大。之後，利姆路、克蘿耶、魯米納斯、維爾德拉與雷昂一起談論克蘿諾雅；雷昂對利姆路吃起醋來（Tensura Wiki）。' },
      { t: 'p', text: '作者在後記中宣告：本卷為「西方諸國篇」畫下句點，從下一卷開始，東方帝國終於要動了。第 13 卷時，克蘿耶與克蘿諾雅已在使用「時空之王（ヨグ・ソトース）」（Tensura Wiki 第 13 卷經歷）——官方用語集說明，那是利姆路的智慧之王統合克蘿諾雅的「無限牢獄」「絕對切斷」「簒奪者」並注入大量魔素進化而成的究極能力。' },
      { t: 'skills', ids: ['tokishin', 'storm-summon', 'hope-king', 'time-traveler'] },
    ],
    timeline: ['ev11-veldora', 'ev11-shion', 'ev11-awaken', 'ev11-granbell'],
    sources: [GC11, WIKI, CIATR, CHR('Rimuru Tempest'), CHR('Luminous Twilight Valentine'), CHR('Chronoa'), CHR('Diablo'), CHR('Shion'), CHR('Leon Cromwell'), KW, ep(99, 94), ep(100, 95), ep(101, 96)],
  };
  Object.values(P).forEach(p => {
    const set = new Set();
    p.blocks.forEach(b => { const t = (b.text || '') + (b.caption || '') + (b.ids ? b.ids.map(i => `{{${i}}}`).join('') : ''); for (const m of t.matchAll(/\{\{([a-z0-9\-]+)/g)) set.add(m[1]); });
    p.ents = [...set];
  });
  Object.assign(window.TS.pages, P);

  // 卷資料
  const v = window.TS.volumes.find(x => x.n === 11);
  v.pages = ['v11p1', 'v11p2', 'v11p3', 'v11p4', 'v11p5'];
  v.arc = '**勇者覺醒（盧貝利歐斯篇）**：章節＝序章「黃金的憂鬱」／視察與研究成果／新的同伴們／不穩的氣息／西方動亂／勇者覺醒／終章「前往約定之地」。漫畫第 131～148 話（第 144 話＝第 4 頁）；TV 動畫第 4 期第 84～96 話。作者後記：本卷為「西方諸國篇」完結。';

  // 時間軸（第11卷細節節點，取代概略節點）
  const T = window.TS.timeline;
  const i = T.findIndex(t => t.id === 'ev-v11'); if (i >= 0) T.splice(i, 1);
  T.push(
    { id: 'ev11-maribel', order: 109.5, vol: 10, page: null, type: 'battle', when: '古代遺跡阿姆利塔', title: '瑪麗亞貝爾敗亡（第10卷）', desc: '「強欲者」對覺醒魔王無效，擺脫支配的{{yuuki}}打倒了{{maribel}}（動畫第82～83話）。', ents: ['maribel', 'yuuki'] },
    { id: 'ev11-numbers', order: 110.1, vol: 11, page: 1, type: 'naming', when: '魔國聯邦', title: '黑色軍團：三位原初惡魔加入', desc: '{{diablo}}招攬原初之白・紫・黃，經利姆路命名進化為惡魔公。', ents: ['diablo', 'testarossa', 'ultima', 'carrera', 'black-numbers'] },
    { id: 'ev11-leon', order: 110.2, vol: 11, page: 1, type: 'meet', when: '黃金鄉', title: '雷昂得知魔國聯邦的孩子們', desc: '扮成東方商人的拉普拉斯告訴{{leon}}，魔國聯邦有被召喚的孩子。', ents: ['leon', 'chloe'] },
    { id: 'ev11-festival', order: 110.3, vol: 11, page: 2, type: 'politics', when: '盧貝利歐斯', title: '音樂交流祭', desc: '利姆路一行人造訪{{ruberios}}，參加魯米納斯構想的{{music-festival}}。', ents: ['luminus', 'ruberios', 'music-festival'] },
    { id: 'ev11-confession', order: 110.4, vol: 11, page: 2, type: 'meet', when: '盧貝利歐斯', title: '魯米納斯：格蘭貝爾是真正的勇者', desc: '{{granbell}}是勇者之卵孵化的真勇者，正在策劃某事。', ents: ['luminus', 'granbell'] },
    { id: 'ev11-attack', order: 110.5, vol: 11, page: 3, type: 'battle', when: '盧貝利歐斯', title: '格蘭貝爾的軍勢襲擊盧貝利歐斯', desc: '利姆路被迫對洗腦的異世界人進行不殺之戰；希娜塔被格蘭貝爾玩弄。', ents: ['granbell', 'hinata', 'razul'] },
    { id: 'ev11-guy', order: 110.6, vol: 11, page: 3, type: 'politics', when: '西方諸國評議會', title: '西方動亂：基伊的惡魔大軍', desc: '{{guy}}宣告惡魔將大鬧西方；外交武官{{testarossa}}在評議會應對。', ents: ['guy', 'testarossa', 'diablo', 'council'] },
    { id: 'ev11-leon-sword', order: 110.7, vol: 11, page: 3, type: 'battle', when: '盧貝利歐斯', title: '利姆路與雷昂交劍', desc: '為看清格蘭貝爾的目的，兩位魔王刀劍相交。', ents: ['leon', 'rimuru'] },
    { id: 'ev11-hinata', order: 110.8, vol: 11, page: 3, type: 'life', when: '盧貝利歐斯', title: '聖櫃被盜・希娜塔之死', desc: '格蘭貝爾騙優樹打開聖櫃；格蘭貝爾吸收瑪莉亞之屍攻擊年幼的克蘿耶，{{hinata}}重傷不治，把手環交給克蘿耶後克蘿耶消失（小說）。', ents: ['hinata', 'chloe', 'luminus', 'maria', 'holy-coffin'] },
    { id: 'ev11-timeleap', order: 110.9, vol: 11, page: 4, type: 'skill', when: '兩千年前', title: '時間旅行：回到兩千年前', desc: '希娜塔的靈魂隨克蘿耶的{{time-traveler}}回到兩千年前的夜薔薇宮。', ents: ['chloe', 'hinata', 'time-traveler'] },
    { id: 'ev11-chronoa', order: 111.0, vol: 11, page: 4, type: 'meet', when: '兩千年間', title: '勇者克蘿諾雅的旅程', desc: '見證盧貝利歐斯建國與西方諸國評議會成立。', ents: ['chronoa', 'ruberios', 'council'] },
    { id: 'ev11-seal', order: 111.1, vol: 11, page: 4, type: 'battle', when: '三百年前', title: '勇者封印暴風龍（伏筆回收）', desc: '「如傳說所述」，{{chronoa}}在朱拉大森林封印{{veldora}}。', ents: ['chronoa', 'veldora', 'hero-sealer'] },
    { id: 'ev11-shizu', order: 111.2, vol: 11, page: 4, type: 'meet', when: '過去', title: '希娜塔把面具交給靜', desc: '克蘿耶的意識消失後，希娜塔獨自壓制克蘿諾雅，並在與魯米納斯約定的時刻把{{anti-magic-mask}}交給{{shizu}}（小說）。', ents: ['hinata', 'shizu'] },
    { id: 'ev11-veldora', order: 111.3, vol: 11, page: 5, type: 'battle', when: '盧貝利歐斯', title: '召喚維爾德拉：三百年前的復仇戰', desc: '利姆路以「暴風龍召喚」召喚{{veldora}}，對抗破壞化身的{{chronoa}}；並與{{leon}}共鬥。', ents: ['veldora', 'chronoa', 'leon', 'storm-summon'] },
    { id: 'ev11-shion', order: 111.4, vol: 11, page: 5, type: 'skill', when: '大聖堂', title: '紫苑的鬥神化', desc: '{{shion}}在與{{razul}}的戰鬥中，將鬥鬼化進化為{{tokishin}}。', ents: ['shion', 'razul', 'tokishin'] },
    { id: 'ev11-awaken', order: 111.5, vol: 11, page: 5, type: 'life', when: '盧貝利歐斯', title: '進入克蘿諾雅的心・兩人歸來', desc: '利姆路戴上複製的靜之面具進入克蘿諾雅的心，與靜的靈魂一起喚醒克蘿耶與希娜塔；克蘿諾雅成為神智核（小說）。', ents: ['chronoa', 'chloe', 'hinata'] },
    { id: 'ev11-granbell', order: 111.6, vol: 11, page: 5, type: 'life', when: '盧貝利歐斯', title: '格蘭貝爾之死：託付希望', desc: '不屈者進化為{{hope-king|希望之王}}；魯米納斯殺死格蘭貝爾，他把要給克蘿耶的東西託付給她（小說）。', ents: ['granbell', 'luminus', 'hope-king', 'maria', 'razul'] },
  );

  // 技能樹：第11卷
  const ST2 = window.TS.skillTree;
  ST2.groups.push({ id: 'v11', label: '第11卷以後 技能' });
  ST2.nodes.push(
    { id: 'k-chloe', group: 'v11', col: 0, row: 0, tier: 'source', label: '克蘿耶', ja: '持有者', vol: 4, ent: 'chloe' },
    { id: 'k-tt', group: 'v11', col: 1, row: 0, tier: 'unique', label: '時間旅行', ja: '時間旅行', vol: 11, ent: 'time-traveler' },
    { id: 'k-chronoa', group: 'v11', col: 2, row: 0, tier: 'source', label: '勇者克蘿諾雅', ja: 'クロノア', vol: 11, ent: 'chronoa' },
    { id: 'k-gran', group: 'v11', col: 0, row: 1.3, tier: 'source', label: '格蘭貝爾', ja: '持有者', vol: 11, ent: 'granbell' },
    { id: 'k-fukutsu', group: 'v11', col: 1, row: 1.3, tier: 'unique', label: '不屈者', ja: 'アキラメヌモノ', vol: 11, ent: 'hope-king' },
    { id: 'k-sariel', group: 'v11', col: 2, row: 1.3, tier: 'ultimate', label: '希望之王', ja: 'サリエル', vol: 11, ent: 'hope-king' },
    { id: 'k-souls', group: 'v11', col: 1, row: 2.3, tier: 'source', label: '瑪莉亞・拉祖爾的靈魂', ja: '昇華', vol: 11, ent: 'maria' },
    { id: 'k-toki', group: 'v11', col: 0, row: 3.4, tier: 'unique', label: '鬥鬼化', ja: '固有能力', vol: 2, ent: 'shion' },
    { id: 'k-toshin', group: 'v11', col: 1, row: 3.4, tier: 'unique', label: '鬥神化', ja: '闘神化', vol: 11, ent: 'tokishin' },
  );
  ST2.edges.push(
    { from: 'k-chloe', to: 'k-tt' }, { from: 'k-tt', to: 'k-chronoa', label: '兩千年' },
    { from: 'k-gran', to: 'k-fukutsu' }, { from: 'k-fukutsu', to: 'k-sariel', label: '對魯米納斯戰' }, { from: 'k-souls', to: 'k-sariel', label: '昇華' },
    { from: 'k-toki', to: 'k-toshin', label: '對拉祖爾戰' },
  );

  // 關係圖：第11卷
  const R = window.TS.relations;
  ['luminus', 'hinata', 'chloe', 'chronoa', 'granbell', 'maria', 'razul', 'maribel', 'yuuki', 'diablo', 'testarossa', 'guy', 'shion'].forEach(id => R.nodes.push({ id, vol: 11 }));
  R.links.push(
    { s: 'granbell', t: 'maribel', k: 'family', label: '祖孫' }, { s: 'granbell', t: 'maria', k: 'family', label: '夫妻' }, { s: 'granbell', t: 'razul', k: 'master', label: '主從' },
    { s: 'granbell', t: 'luminus', k: 'hostile', label: '宿敵・盟約' }, { s: 'luminus', t: 'hinata', k: 'bond', label: '賜劍・信任' }, { s: 'shizu', t: 'hinata', k: 'bond', label: '師徒' },
    { s: 'shizu', t: 'chloe', k: 'bond', label: '師徒' }, { s: 'chloe', t: 'chronoa', k: 'bond', label: '同一存在' }, { s: 'hinata', t: 'chronoa', k: 'bond', label: '靈魂' },
    { s: 'leon', t: 'chloe', k: 'bond', label: '尋找' }, { s: 'chronoa', t: 'veldora', k: 'hostile', label: '三百年前封印' }, { s: 'maribel', t: 'yuuki', k: 'hostile', label: '支配・被打倒' },
    { s: 'rimuru', t: 'diablo', k: 'master', label: '命名・主從' }, { s: 'diablo', t: 'testarossa', k: 'master', label: '招攬' }, { s: 'guy', t: 'diablo', k: 'hostile', label: '原初之間' },
    { s: 'rimuru', t: 'shion', k: 'master', label: '命名・秘書' }, { s: 'shion', t: 'razul', k: 'hostile', label: '大聖堂之戰' }, { s: 'rimuru', t: 'leon', k: 'friend', label: '交劍→共鬥' },
  );
})();
