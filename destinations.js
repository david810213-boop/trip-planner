// 目的地資料包：建立旅程時選目的地，App 會帶入這裡的推薦清單、退稅、刷卡、入境、緊急電話。
// 新增城市：複製 busan 整段改內容即可；沒有資料的區塊（tax、cards…）可以省略，畫面會自動隱藏。

// 自訂城市可選的幣別（rate = 1 單位外幣約等於多少台幣，建立後可在記帳頁更新）
export const CURRENCIES = [
  { code: 'KRW', symbol: '₩', name: '韓元', rate: 0.024 },
  { code: 'JPY', symbol: '¥', name: '日圓', rate: 0.21 },
  { code: 'THB', symbol: '฿', name: '泰銖', rate: 0.95 },
  { code: 'VND', symbol: '₫', name: '越南盾', rate: 0.0013 },
  { code: 'USD', symbol: 'US$', name: '美元', rate: 31.5 },
  { code: 'EUR', symbol: '€', name: '歐元', rate: 34 },
  { code: 'HKD', symbol: 'HK$', name: '港幣', rate: 4.05 },
  { code: 'SGD', symbol: 'S$', name: '新幣', rate: 24 },
  { code: 'TWD', symbol: 'NT$', name: '台幣', rate: 1 }
];

export const DESTINATIONS = {
  busan: {
    name: '釜山',
    country: '韓國',
    flag: '🇰🇷',
    lat: 35.18, lon: 129.08, tz: 'Asia/Seoul',
    currency: { code: 'KRW', symbol: '₩', name: '韓元', rate: 0.024 },
    map: 'naver',
    checkedAt: '2026/12/02',
    qrLabel: '入境卡・證件截圖',

    entry: {
      title: '入境韓國',
      items: [
        { icon: 'fa-passport', title: 'K-ETA 免申請', text: '台灣護照免申請 K-ETA、免繳費，延長到 2027/12/31；護照效期建議 6 個月以上。' },
        { icon: 'fa-file-pen', title: '入境卡', text: '入境時要填入境卡：可在飛機上填紙本，或出發前上網填電子入境卡（e-Arrival Card）。有加入 SeS 自動通關的人可免填。' },
        { icon: 'fa-suitcase', title: '海關申報', text: '攜帶超過免稅額的物品或大額現金才需要申報。' }
      ],
      links: [['電子入境卡（官方）', 'https://www.e-arrivalcard.go.kr/']]
    },

    tips: [
      { icon: 'fa-map', title: '地圖用 Naver Map', text: 'Google 地圖在韓國不能導航，搜尋店家和搭車路線用 Naver Map 或 KakaoMap；App 裡的「地圖」按鈕會直接開 Naver Map。' },
      { icon: 'fa-credit-card', title: '交通卡', text: 'T-money、WOWPASS、氣候同行卡都可以搭釜山地鐵和公車；WOWPASS 可儲值台幣換韓元，也能當簽帳卡。' },
      { icon: 'fa-won-sign', title: '換錢', text: '刷卡一律選「韓元 KRW」結帳，不要選台幣；市場、路邊攤多半只收現金。' }
    ],

    tax: {
      title: '韓國退稅',
      intro: '在標示 TAX FREE／TAX REFUND 的店，同一張收據含稅滿 ₩15,000 就能退稅（不同店、不同收據不能加總）。退稅大約是售價的 5–8%。',
      ways: [
        { icon: '⚡', title: '即時退稅（最推薦）', text: '結帳時出示護照，直接扣掉稅金。單筆 ₩15,000 以上、未滿 ₩1,000,000；整趟旅程累計 ₩5,000,000 以內。Olive Young、樂天、新世界等多數大店都有。' },
        { icon: '🏙️', title: '市區退稅', text: '在市區退稅機或櫃台先拿退款，需要用信用卡擔保（預扣退稅金額的 110%）；到機場要再掃一次單據，海關確認後才解除擔保。' },
        { icon: '✈️', title: '機場退稅', text: '報到托運前到退稅機掃護照和退稅單；過安檢後到管制區櫃台領現金或退到信用卡。' }
      ],
      airport: {
        name: '金海機場（釜山）',
        rows: [
          ['退稅機', '2 樓 GATE 4 旁'],
          ['海關蓋章櫃台', 'B24 櫃台旁'],
          ['領退稅金', '過安檢與證照查驗後，GATE 4 登機口旁人工櫃台 06:30–21:00']
        ]
      },
      steps: [
        { title: '報到前先掃退稅單', text: '到退稅機掃護照和退稅單，先不要托運退稅品。' },
        { title: '看「海關確認」欄', text: '全部是 O 可以直接托運；有 X 要帶商品和退稅單到海關櫃台查驗蓋章。' },
        { title: '托運時告知地勤', text: '退稅品放托運行李時，報到時要跟地勤說。' },
        { title: '過安檢後領錢', text: '到管制區退稅櫃台領現金，或選擇退到信用卡（約 1–2 個月入帳）。' }
      ],
      tiers: {
        head: ['含稅消費（₩）', 'Global Blue 藍標', 'Global Tax Free 橘標'],
        rows: [
          ['15,000–29,999', '依退稅單', '1,000'],
          ['30,000–49,999', '1,500', '2,000'],
          ['50,000–74,999', '3,500', '3,000'],
          ['75,000–99,999', '5,000', '5,000'],
          ['100,000–124,999', '6,000', '7,000'],
          ['150,000–174,999', '9,500', '9,000'],
          ['200,000–224,999', '12,500', '12,000'],
          ['300,000–324,999', '19,000', '19,000'],
          ['400,000–424,999', '26,000', '27,000'],
          ['475,000–499,999', '32,000', '32,000']
        ]
      },
      checklist: [
        '購物時已出示護照、拿到退稅單',
        '即時退稅的收據有「즉시／immediate」字樣',
        '退稅品還沒放進托運行李',
        '已在金海機場 2 樓退稅機掃過單據',
        '有 X 的單據已到海關櫃台蓋章',
        '過安檢後已領現金或選擇退到信用卡'
      ],
      notes: [
        '購物日起 3 個月內要帶出境。',
        '香菸不能退；外國人醫美、皮膚科療程退稅已在 2025/12/31 結束。',
        '退稅業者：Global Blue、GLOBAL TAX FREE、Easy Tax Refund、CubeRefund、eTAX FREE 等，看退稅單上的標誌。'
      ]
    },

    cards: {
      note: '刷卡選「韓元 KRW」結帳；回饋多半還沒扣海外交易手續費（約 1.5%）。加碼多需登錄、有上限，出發前到各銀行 App 確認。',
      rank: [
        { name: '第一銀行 iLEO', rate: '最高 13%', cond: '限新戶；海外基本回饋＋限時加碼，加碼上限約 NT$5,000–10,000 消費額' },
        { name: '中信 uniopen', rate: '最高 11%', cond: '在中信 Home Bank App 領韓國優惠券；指定品牌、通路加碼' },
        { name: '永豐 幣倍卡', rate: '最高 10%', cond: '限新戶，需外幣帳戶＋資產任務；既有戶約 6%' },
        { name: '星展 eco', rate: '5%', cond: '實體卡感應 1%＋加碼 4%，每月加碼上限約 600 點' },
        { name: '中信 LINE Pay 卡', rate: '最高 5%', cond: '海外 2.8%；Olive Young、Paris Baguette 等指定店加碼' },
        { name: '玉山 Unicard', rate: '4.5%', cond: '需訂閱「UP選」方案' },
        { name: '台新 Richart', rate: '3.3%', cond: '切換「玩旅刷」，無上限' },
        { name: '兆豐 利多御璽', rate: '3.1%', cond: '設定電子帳單＋自動扣繳，無上限' },
        { name: '富邦 J 卡', rate: '3–6%', cond: '基本 3% 無上限；每季限量登錄加碼；新羅、新世界免稅店有禮' },
        { name: '國泰 CUBE', rate: '3%', cond: '切「趣旅行」方案，無上限' }
      ],
      scenes: [
        ['fa-bag-shopping', 'Olive Young', '結帳出示護照可即時退稅；LINE Pay 卡、uniopen 有指定店加碼'],
        ['fa-utensils', '餐廳・咖啡', '用無上限的卡：Richart 3.3%、兆豐 3.1%、CUBE 3%'],
        ['fa-store', '市場・路邊攤', '多半只收現金，準備韓元或用 WOWPASS'],
        ['fa-building', '百貨（新世界、樂天）', '先到服務台問外國人折扣，再搭配即時退稅']
      ],
      source: ['Funliday 韓國刷卡整理（2026/11/25 更新）', 'https://www.funliday.com/posts/korea_credit_cards/']
    },

    emergency: [
      { label: '報警', num: '112' },
      { label: '救護・消防', num: '119' },
      { label: '觀光翻譯熱線（中文）', num: '1330' },
      { label: '駐釜山辦事處', num: '051-463-7965', tel: '+82514637965' },
      { label: '駐釜山辦事處 急難救助（限緊急）', num: '010-4537-7961', tel: '+821045377961' },
      { label: '外交部旅外急難救助', num: '+886-800-085-095', tel: '+886800085095' }
    ],

    // 推薦清單（全團都看得到，按 ♥ 收藏、按「排進行程」加到某一天）
    recs: [
      { id: 'bs_f01', icon: 'gukbap', cat: 'food', name: '本田豬肉湯飯', local: '본전돼지국밥', area: '釜山站', desc: '釜山站走路約 5 分鐘，經典豬肉湯飯，9:00–21:00。' },
      { id: 'bs_f02', icon: 'gukbap', cat: 'food', name: '水邊最高豬肉湯飯', local: '수변최고돼지국밥', area: '廣安里', desc: '豬頸肉湯飯，24 小時營業，看完廣安大橋夜景就近吃。' },
      { id: 'bs_f03', icon: 'gukbap', cat: 'food', name: '松亭三大湯飯', local: '송정3대국밥', area: '西面', desc: '西面站走路約 3 分鐘，白切肉套餐，24 小時。' },
      { id: 'bs_f04', icon: 'gukbap', cat: 'food', name: '嚴用白豬肉湯飯', local: '엄용백돼지국밥', area: '海雲台', desc: '可選清湯或濃湯、豬肉部位，8:00–20:00。' },
      { id: 'bs_f05', cat: 'food', name: '開琴小麥冷麵', local: '개금밀면', area: '開琴', desc: '釜山名物小麥冷麵（밀면）老店，夏天必吃、冬天也有熱麵。' },
      { id: 'bs_f06', icon: 'gukbap', cat: 'food', name: '錦繡河豚湯', local: '금수복국 해운대본점', area: '海雲台', desc: '清爽河豚湯，早餐、解酒都適合。' },
      { id: 'bs_f07', icon: 'fish', cat: 'food', name: '札嘎其市場', local: '자갈치시장', area: '南浦洞', desc: '韓國最大海鮮市場，1 樓挑海鮮、2 樓代客料理。' },
      { id: 'bs_f08', icon: 'eomuk', cat: 'food', name: '富平罐頭市場夜市', local: '부평깡통시장', area: '南浦洞', desc: '晚上的小吃夜市，魚板、辣炒年糕、韓式煎餅。' },
      { id: 'bs_f09', icon: 'hotteok', cat: 'food', name: 'BIFF 廣場 種子糖餅', local: 'BIFF광장 씨앗호떡', area: '南浦洞', desc: '現煎糖餅夾堅果，邊走邊吃。' },
      { id: 'bs_f10', icon: 'eomuk', cat: 'food', name: '三進魚糕 本店', local: '삼진어묵 영도본점', area: '影島', desc: '1953 年創立的魚糕老店，可現吃也能買伴手禮。' },
      { id: 'bs_c01', cat: 'cafe', name: 'MOMOS COFFEE 本店', local: '모모스커피 온천장 본점', area: '溫泉場', desc: '釜山代表精品咖啡，世界咖啡師冠軍的店。' },
      { id: 'bs_c02', cat: 'cafe', name: '田浦咖啡街', local: '전포카페거리', area: '西面', desc: '西面旁的咖啡巷，特色咖啡廳、甜點店集中。' },
      { id: 'bs_c03', cat: 'cafe', name: 'Waveon Coffee', local: '웨이브온 커피', area: '機張', desc: '海景咖啡廳，整面落地窗看海，離市區較遠建議搭計程車。' },
      { id: 'bs_s01', icon: 'capsule', cat: 'spot', name: '海雲台藍線公園 天空膠囊列車', local: '해운대 블루라인파크 스카이캡슐', area: '海雲台・尾浦', desc: '沿海岸線的彩色膠囊小火車，熱門時段建議先上網訂票。' },
      { id: 'bs_s02', icon: 'temple', cat: 'spot', name: '海東龍宮寺', local: '해동용궁사', area: '機張', desc: '建在海邊岩石上的寺廟，日出時最漂亮。' },
      { id: 'bs_s03', icon: 'gamcheon', cat: 'spot', name: '甘川洞文化村', local: '감천문화마을', area: '沙下區', desc: '山坡上的彩色房子，小王子雕像拍照點。' },
      { id: 'bs_s04', icon: 'bridge', cat: 'spot', name: '廣安里海水浴場・廣安大橋', local: '광안리해수욕장', area: '廣安里', desc: '晚上看廣安大橋燈光，海邊一整排咖啡廳、酒吧。' },
      { id: 'bs_s05', icon: 'gamcheon', cat: 'spot', name: '白淺灘文化村', local: '흰여울문화마을', area: '影島', desc: '海邊懸崖上的小巷村落，海景咖啡廳很多。' },
      { id: 'bs_s06', icon: 'nature', cat: 'spot', name: '太宗台', local: '태종대', area: '影島', desc: '海岸懸崖公園，搭園內小火車繞一圈。' },
      { id: 'bs_s07', icon: 'cablecar', cat: 'spot', name: '松島海上纜車', local: '송도해상케이블카', area: '松島', desc: '跨海纜車，可選透明車廂。' },
      { id: 'bs_s08', icon: 'skyline', cat: 'spot', name: 'BUSAN X the SKY', local: '부산엑스더스카이', area: '海雲台', desc: 'LCT 大樓 100 樓展望台，看海雲台全景。' },
      { id: 'bs_p01', cat: 'shop', name: '新世界百貨 Centum City', local: '신세계 센텀시티', area: '海雲台・Centum', desc: '世界最大百貨公司之一，館內有 Spa Land 汗蒸幕。' },
      { id: 'bs_p02', cat: 'shop', name: '樂天百貨 光復店', local: '롯데백화점 광복점', area: '南浦洞', desc: '頂樓有海景展望台，免稅店、超市都在附近。' },
      { id: 'bs_p03', cat: 'shop', name: '西面地下街', local: '서면지하상가', area: '西面', desc: '平價衣服、飾品、手機殼，下雨天也能逛。' },
      { id: 'bs_p04', cat: 'shop', name: 'Olive Young 西面店', local: '올리브영 서면', area: '西面', desc: '韓國美妝藥妝連鎖，結帳出示護照即時退稅。' },
      { id: 'bs_p05', cat: 'shop', name: 'Daiso 南浦店', local: '다이소 남포', area: '南浦洞', desc: '多層樓大型 Daiso，零食、生活小物、伴手禮。' }
    ]
  }
};

export const REC_CATS = {
  food: { label: '美食', icon: 'fa-bowl-food' },
  cafe: { label: '咖啡甜點', icon: 'fa-mug-hot' },
  spot: { label: '景點', icon: 'fa-camera' },
  shop: { label: '購物', icon: 'fa-bag-shopping' }
};
