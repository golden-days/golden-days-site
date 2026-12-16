/**
 * Chinese text for the website, in Traditional characters (繁體中文), which is what
 * Medi-Cal and California county materials use for Chinese readers. It has the same
 * shape as `en.ts`, so TypeScript reports any string that is missing. When you
 * change wording in `en.ts`, update the matching line here too.
 *
 * Machine-assisted translation: have a fluent Chinese reader check the whole file
 * before launch. If many families read Simplified characters instead, add a
 * separate `zh-Hans` language rather than changing this one.
 */

import { phone, type Content } from "./en";

export const zh: Content = {
  site: {
    name: "Golden Days Adult Day Health Care",
    shortName: "Golden Days",
    logoAlt: "Golden Days Adult Day Health Care",
    skipToContent: "跳到主要內容",
  },

  contact: {
    phoneDisplay: phone.display,
    phoneHref: phone.href,
    phoneLabel: "電話",
    email: "info@goldendaysadhc.net",
    emailHref: "mailto:info@goldendaysadhc.net",
    emailLabel: "電子郵件",
    addressLabel: "地址",
    addressLines: ["1215 Merkley Ave", "West Sacramento, CA 95691"],
    addressOneLine: "1215 Merkley Ave, West Sacramento, CA 95691",
    hoursLabel: "開放時間",
    hours: "中心開放時間：星期一至星期五，上午 8:00 至下午 4:00",
    enrollHours: "報名及參觀：請於上午 8:00 至下午 4:00 致電",
    programHours: "活動時間：星期一至星期五，上午 8:30 至下午 2:00",
    hoursNote:
      "星期六和星期日休息。感恩節、聖誕節（12 月 25 日）、元旦（1 月 1 日）和美國獨立紀念日（7 月 4 日）也休息。",
    mapTitle: "Golden Days Adult Day Health Care 位置地圖",
    directionsLinkLabel: "取得路線",
    languagesLabel: "語言",
    languagesLine: "我們會說英語和俄語，也可提供中文口譯。",
  },

  nav: {
    menuLabel: "選單",
    closeLabel: "關閉",
    ariaLabel: "主要導覽",
    links: [
      { href: "/", label: "首頁" },
      { href: "/about", label: "關於我們" },
      { href: "/services", label: "服務項目" },
      { href: "/transportation", label: "交通接送" },
      { href: "/qualify", label: "我適合嗎？" },
      { href: "/enrollment", label: "如何報名" },
      { href: "/contact", label: "聯絡我們" },
    ],
  },

  buttons: {
    call: "打電話給我們",
    callWithNumber: `致電 ${phone.display}`,
    scheduleTour: "預約參觀",
    doIQualify: "我適合嗎？",
    learnMore: "了解更多",
  },

  footer: {
    aboutHeading: "Golden Days Adult Day Health Care",
    aboutText:
      "位於加州 West Sacramento 的成人日間健康照護中心。自 2003 年起，我們一直照顧附近的家庭。",
    contactHeading: "聯絡我們",
    hoursHeading: "開放時間",
    copyright: "Golden Days Adult Day Health Care。版權所有。",
    privacyLabel: "隱私權",
  },

  // ---------------------------------------------------------------- Home ---
  home: {
    meta: {
      title: "成人日間保健中心 (ADHC) — West Sacramento 及沙加緬度",
      description:
        "Golden Days 是位於 West Sacramento 的成人日間保健中心（ADHC／CBAS），也接送沙加緬度的長者。提供護理、治療、餐點和交通接送，接受 Medi-Cal 健康計劃，並有中文翻譯協助。歡迎致電或預約參觀。",
    },
    hero: {
      heading: "West Sacramento 成人日間健康護理中心 (ADHC / CBAS)",
      intro:
        "Golden Days 是持牌成人日間健康護理中心，服務 West Sacramento 和沙加緬度：為成年人提供護理、治療、餐點和接送，也為照顧他們的家人提供支持。",
      photo: {
        kind: "building" as const,
        label: "照片位置 — 中心外觀",
        alt: "Golden Days Adult Day Health Care 的外觀：入口上方有太陽標誌，窗上貼著 Welcome to Golden Days 的歡迎字樣。",
        src: "/images/hero-straight.jpg",
        width: 1600,
        height: 900,
      },
    },
    whoWeServe: {
      heading: "我們服務的對象",
      paragraphs: [
        "18 歲以上、希望改善或維持自身身體、認知與心理健康狀況，以提升整體福祉與生活品質的成年人。",
      ],
    },
    services: {
      heading: "我們提供的服務",
      intro: "在 Golden Days 的一天可以包括以下任何項目。",
      linkLabel: "查看所有服務",
      linkHref: "/services",
      tiles: [
        {
          icon: "nursing" as const,
          title: "護理照護",
          text: "我們的護理師在白天關注每位參加者的健康狀況。",
        },
        {
          icon: "rehabilitation" as const,
          title: "復健",
          text: "幫助保持力量、平衡和活動能力的治療與運動。",
        },
        {
          icon: "nutrition" as const,
          title: "營養",
          text: "每天提供早餐和午餐，由我們的廚師準備。",
        },
        {
          icon: "socialWork" as const,
          title: "社工服務",
          text: "評估、照護計劃、權益倡導和社區資源。",
        },
        {
          icon: "recreation" as const,
          title: "休閒活動",
          text: "音樂、遊戲、手工藝、外出活動，以及與其他人相處。",
        },
        {
          icon: "transportation" as const,
          title: "交通接送",
          text: "在活動日接送往返。",
        },
      ],
    },
    transportation: {
      heading: "路程也是照護的一部分",
      paragraphs: [
        "Golden Days 為參加者安排往返中心的接送，包括使用輪椅或助行器的人。",
        "我們會與您的家人確認接送時段，行程有變動時也會打電話通知。",
      ],
      linkLabel: "了解交通接送",
      linkHref: "/transportation",
      photo: {
        kind: "bus" as const,
        label: "照片位置 — Golden Days 巴士",
        alt: "停在中心外面的白色 Golden Days 巴士，乘客車門敞開。",
        src: "/images/bus.jpg",
        width: 1200,
        height: 900,
      },
    },
    enrollment: {
      heading: "如何報名",
      intro: "只需四個步驟，每一步我們都會協助您。",
      steps: [
        {
          title: "打電話或留言給我們",
          text: "簡單告訴我們您的家人和他目前一天的生活情況。",
        },
        {
          title: "來中心看看",
          text: "參觀中心、認識工作人員，並提出任何問題。",
        },
        {
          title: "接受評估",
          text: "我們的團隊會了解健康狀況和日常需要，以確認這個活動是否合適。評估必須先經醫生核准才能進行。",
        },
        {
          title: "開始參加",
          text: "我們會安排參加的日子和接送，並熱情迎接您的家人。",
        },
      ],
      linkLabel: "了解報名詳情",
      linkHref: "/enrollment",
    },
    cost: {
      heading: "費用方面呢？",
      text: "我們接受透過 Partnership HealthPlan（Yolo 縣）以及 Anthem Blue Cross、Health Net、Molina 和 Kaiser（沙加緬度縣）的 Medi-Cal。也可以自費。請打電話給我們，我們會說明適合您家庭的方式。",
      linkLabel: "Medi-Cal 如何支付",
      linkHref: "/medi-cal",
    },
    trustStrip: ["自 2003 年起服務 West Sacramento", "州政府執照號碼 070000633", "員工會說俄語，並提供中文翻譯", "提供門到門接送"],
    dayLink: { label: "看看在 Golden Days 的一天", href: "/services#day" },
    trust: {
      text: "自 2003 年起，我們一直照顧 West Sacramento 的家庭。自 2007 年起由家族經營。",
      licenseText: "持有加州公共衛生部核發的執照。執照號碼 070000633。",
    },
    contact: {
      heading: "與我們聯絡",
      intro:
        "請留言，我們會回覆您，或在中心開放時間內打電話給我們。",
    },
  },

  // --------------------------------------------------------------- About ---
  about: {
    meta: {
      title: "關於 Golden Days",
      description:
        "自 2003 年起，Golden Days Adult Day Health Care 一直照顧 West Sacramento 的家庭，自 2007 年起由同一批業主經營。",
    },
    heading: "關於 Golden Days",
    lead: "Golden Days Adult Day Health Care 自 2003 年起在 West Sacramento 服務。自 2007 年起由同一批業主經營。",
    photo: {
      kind: "interior" as const,
      label: "Golden Days 工作人員",
      alt: "Golden Days 全體工作人員分兩排合影，背景是盛開的粉紅色夾竹桃。",
      src: "/images/staff-team.jpg",
      width: 1600,
      height: 1232,
    },
    story: {
      heading: "我們的故事",
      paragraphs: [
        "Golden Days 於 2003 年在 West Sacramento 成立，讓成年人白天有一個受到細心照顧的地方。自 2007 年起由同一批業主經營。",
        "這些年來，我們認識了許多附近的家庭。有些人多年來每週來好幾天，他們的家人也成為中心的一份子。",
        "每天大約有 120 人在這裡度過一天，工作人員仍然花時間了解每個人的名字、習慣，以及怎樣讓他們覺得舒適。",
      ],
      photo: {
        kind: "interior" as const,
        label: "Golden Days 工作人員",
        alt: "八位 Golden Days 工作人員在晴天一起站在戶外。",
        src: "/images/staff-outdoors.jpg",
        width: 1600,
        height: 1129,
      },
    },
    values: {
      heading: "我們重視的事",
      items: [
        {
          title: "先有尊重",
          text: "來到這裡的都是成年人，我們也這樣對待他們。",
        },
        {
          title: "清楚直接的答案",
          text: "我們用簡單的語言說明費用、文件和行程。",
        },
        {
          title: "穩定的作息",
          text: "熟悉的面孔和固定的日程，讓人更容易安頓下來。",
        },
        {
          title: "讓家人隨時知情",
          text: "有變動時，我們會打電話通知您。如有疑問，歡迎在中心開放時間內來電。",
        },
      ],
    },
    team: {
      heading: "我們的團隊",
      paragraphs: [
        "我們的團隊包括護理師、復健人員、社工、活動帶領人、司機和廚房人員。",
        "其中許多人已在 Golden Days 工作多年，並且會說多種語言。",
      ],
    },
    center: {
      heading: "我們的中心",
      paragraphs: [
        "中心內有活動室、餐廳、安靜的休息室、治療區和無障礙洗手間。",
        "停車場在大樓前面，入口與地面同高，沒有台階。",
      ],
      photo: {
        kind: "interior" as const,
        label: "照片位置 — 餐廳",
        alt: "Golden Days 的餐廳：圓桌已擺好午餐餐具，桌上放著鮮花。",
        src: "/images/dining-room.jpg",
        width: 1200,
        height: 900,
      },
    },
    licensing: {
      heading: "加州執照",
      text: "Golden Days 持有加州公共衛生部（California Department of Public Health）核發的成人日間健康中心（Adult Day Health Center）執照，以及 West Sacramento 市的營業執照。",
      items: [
        "州執照：加州公共衛生部，成人日間健康中心，執照號碼 070000633",
        "West Sacramento 市營業執照，號碼 12046",
      ],
    },
    cta: {
      heading: "歡迎來親自看看",
      text: "參觀大約需要半小時。請打電話給我們，我們會安排時間。",
    },
  },

  // ------------------------------------------------------------ Services ---
  services: {
    meta: {
      title: "服務項目：護理、治療、餐點",
      description:
        "Golden Days（West Sacramento）提供護理照護、復健、營養、社工服務、休閒活動和交通接送。",
    },
    heading: "服務項目",
    lead: "Golden Days 的一天圍繞六種支持而安排。家庭可以選擇適合自己的日子。",
    items: [
      {
        icon: "nursing" as const,
        title: "護理照護",
        summary: "我們的護理團隊致力於維護健康、安全與獨立。護理師會測量生命徵象、血壓和血糖（糖尿病參加者），監測健康狀況，並提供健康教育。",
      },
      {
        icon: "rehabilitation" as const,
        title: "復健",
        summary: "每天的團體運動治療，幫助改善活動能力、力量、平衡和耐力。持有執照的治療師提供個別化指導，適合的參加者可免費接受按摩治療和石蠟療法。",
      },
      {
        icon: "nutrition" as const,
        title: "營養",
        summary: "每個活動日提供早餐、午餐和點心，由我們的廚師依輪換菜單準備，菜單符合州政府和聯邦的營養規定。我們會定期查看每個人的健康史、體重以及飲食和喝水的情況，並為參加者和家人提供一對一的營養諮詢。如有食物過敏，請告訴我們，廚師會特別留意。",
      },
      {
        icon: "socialWork" as const,
        title: "社工服務",
        summary: "社工是核心工作人員，負責心理社會評估、照護計劃、權益倡導，並協調社區資源，以支持參加者的健康、安全和福祉。",
      },
      {
        icon: "recreation" as const,
        title: "休閒活動",
        summary: "每天都有可以參加或不參加的音樂、遊戲和手工藝活動，也會慶祝節日和生日。外出活動每週最多三次，不另收費，行動不便的人也可以參加。",
      },
      {
        icon: "transportation" as const,
        title: "交通接送",
        summary: "在中心開放的日子接送往返，包括使用輪椅或助行器的參加者。",
      },
    ],
    photo: {
      kind: "interior" as const,
      label: "照片 — 運動室",
      alt: "Golden Days 的運動及治療室，有跑步機、健身單車、雙槓和練習樓梯。",
      src: "/images/activity-room.jpg",
      width: 1109,
      height: 832,
    },
    glanceHeading: "服務一覽",
    glanceIntro: "我們的目標是讓您的健康維持在最佳狀態。我們的醫護專業團隊提供的服務包括：",
    glanceItems: [
      "評估",
      "營養諮詢",
      "護理與個人照護",
      "健康狀況監測",
      "協助用藥",
      "物理治療",
      "團體運動與健走小組",
      "語言治療",
      "職能治療",
      "社工諮詢",
      "心理評估",
      "熱的早餐和午餐",
      "外出活動",
      "節日慶祝",
      "桌上遊戲與課程",
      "往返中心的交通接送",
    ],
    dayHeading: "一天的行程",
    daySchedule: [
      { time: "上午 8:30", text: "迎接與問候" },
      { time: "上午 9:00", text: "復健運動" },
      { time: "上午 9:30", text: "早餐／電視新聞" },
      { time: "上午 10:00", text: "健康講座／個別物理治療" },
      { time: "上午 10:30", text: "健走社／外出活動" },
      { time: "上午 11:00", text: "團體治療／賓果與桌上遊戲" },
      { time: "上午 11:30", text: "記憶小組／心靈小組／英語課" },
      { time: "中午 12:00", text: "訪客與特邀講者／音樂／個別物理治療" },
      { time: "下午 12:30", text: "手工藝／個別職能治療" },
      { time: "下午 1:00", text: "午餐" },
      { time: "下午 1:30", text: "電影 / 討論；第一批接送車出發送回家" },
    ],
    rotatingHeading: "輪流舉行的活動",
    rotatingIntro: "活動在一週內輪流舉行。賓果每週進行好幾次，我們也會外出到當地商店、市場和公園。",
    rotatingActivities: [
      "英語課",
      "賓果",
      "外出：商店、市場和公園",
      "生日慶祝",
    ],
    thisMonth: {
      heading: "本月活動：2026 年 12 月",
      intro: "以下是中心公告板上的外出活動和特別日子。上面時間表中的日常活動每天照常進行。",
      days: [
        { day: "週二", date: "12月1日", text: "賓果" },
        { day: "週三", date: "12月2日", text: "英文課" },
        { day: "週四", date: "12月3日", text: "去中國超市" },
        { day: "週五", date: "12月4日", text: "賓果" },
        { day: "週一", date: "12月7日", text: "賓果" },
        { day: "週二", date: "12月8日", text: "去 WinCo" },
        { day: "週三", date: "12月9日", text: "英文課" },
        { day: "週四", date: "12月10日", text: "賓果" },
        { day: "週五", date: "12月11日", text: "去 West Sacramento 的二手商店" },
        { day: "週一", date: "12月14日", text: "去 Dollar Tree" },
        { day: "週二", date: "12月15日", text: "賓果" },
        { day: "週三", date: "12月16日", text: "英文課" },
        { day: "週四", date: "12月17日", text: "去韓國超市" },
        { day: "週五", date: "12月18日", text: "賓果" },
        { day: "週一", date: "12月21日", text: "賓果" },
        { day: "週二", date: "12月22日", text: "去 Watt Ave 新開的俄羅斯商店" },
        { day: "週三", date: "12月23日", text: "聖誕節慶祝活動" },
        { day: "週四", date: "12月24日", text: "去大華超市 (99 Ranch Market)" },
        { day: "週五", date: "12月25日", text: "聖誕節休息" },
        { day: "週一", date: "12月28日", text: "去 Grocery Outlet" },
        { day: "週二", date: "12月29日", text: "去 Ross" },
        { day: "週三", date: "12月30日", text: "生日慶祝會" },
        { day: "週四", date: "12月31日", text: "新年慶祝活動" },
        { day: "週五", date: "1月1日", text: "元旦休息" },
      ],
    },
  },

  // ------------------------------------------------------ Transportation ---
  transportation: {
    meta: {
      title: "到府交通接送",
      description:
        "Golden Days（West Sacramento）的接送服務，包括可載輪椅的車輛。",
    },
    heading: "交通接送",
    lead: "前往中心不應該是件難事。Golden Days 為有需要的人安排往返活動的接送。",
    photo: {
      kind: "bus" as const,
      label: "照片位置 — Golden Days 巴士內部",
      alt: "Golden Days 巴士內部：寬闊走道兩側是成排的藍色座椅，牆上有輪椅無障礙標誌。",
      src: "/images/bus-inside.jpg",
      width: 1600,
      height: 900,
    },
    sections: [
      {
        heading: "服務範圍",
        paragraphs: [
          "我們提供 West Sacramento 及附近地區的接送。",
          "此範圍以外的部分地址也可能可以接送，要看日期和路線。如果您的地區不在名單上，請打電話告訴我們地址，我們會幫您確認。",
        ],
        list: {
          label: "我們通常服務的地區：",
          items: [
            "West Sacramento（包括 Bryte、Broderick 和 Southport）",
            "沙加緬度（包括 Natomas 和 South Sacramento）",
            "Carmichael",
            "North Highlands 和 Rio Linda",
          ],
        },
        secondList: {
          label: "有時會到，要看當天的路線（請來電確認）：",
          items: ["Antelope", "Rancho Cordova 和 Mather", "Roseville", "Elk Grove"],
        },
      },
      {
        heading: "上車與下車",
        paragraphs: [
          "在家中，由照護人員協助參加者上車；到了中心，由我們的司機協助他們下車。",
        ],
      },
      {
        heading: "輪椅與行動不便的參加者",
        paragraphs: [
          "我們的車輛可載送使用輪椅、助行器或拐杖的參加者。",
        ],
      },
    ],
    rideArea: {
      heading: "我們有到您的地區接送嗎？",
      intro: "輸入您的郵遞區號 (ZIP) 或城市，看看是否在我們平常的接送路線上。地圖顯示我們接送的郵遞區號。",
      inputLabel: "您的郵遞區號 (ZIP) 或城市",
      button: "查詢",
      invalid: "請輸入 5 位數的郵遞區號或城市名稱。",
      found: "有。我們平常會到 {town} ({zip}) 接送。",
      foundNext: "請打電話給我們安排接送：",
      maybe: "我們有時會到 {town} ({zip}) 接送，要看當天的路線，請打電話給我們確認：",
      foundTown: "有。我們平常會到 {town} 接送。",
      maybeTown: "我們有時會到 {town} 接送，要看當天的路線，請打電話給我們確認：",
      notFound: "「{zip}」不在我們平常的路線上，但我們也許還是能幫忙。請打電話告訴我們您的地址，我們會幫您確認：",
      mapLabel: "Golden Days 平常接送的郵遞區號地圖，以 West Sacramento 的中心為中心。",
      mapCaption: "每個點是郵遞區號的中心，不是住家地址。地圖：OpenStreetMap。",
      centerLabel: "Golden Days",
      legendCenter: "Golden Days（中心）",
      legendOther: "我們平常接送的地區",
      legendMaybe: "有時會到，請來電確認",
    },
    secondPhoto: {
      kind: "bus" as const,
      label: "照片位置 — Golden Days 巴士的輪椅升降台",
      alt: "Golden Days 巴士後部的輪椅升降台：平台升起在敞開的後門內。",
      src: "/images/wheelchair-lift.jpg",
      width: 1600,
      height: 900,
    },
    cta: {
      heading: "對接送有疑問？",
      text: "請打電話到辦公室，詢問接送時間表。",
    },
  },

  // ------------------------------------------------------------ Medi-Cal ---
  coverage: {
    meta: {
      title: "Medi-Cal 是否支付成人日間健康護理 (CBAS)？",
      description:
        "是的，透過 Medi-Cal 健康保險計劃支付。了解 Golden Days 在 Yolo 縣和沙加緬度縣接受哪些計劃、誰符合 CBAS 資格、費用以及如何開始。",
    },
    heading: "Medi-Cal 是否支付成人日間健康護理？",
    lead: "通常會。成人日間健康護理是 Medi-Cal 的一項福利，稱為 CBAS（社區成人服務），由您的 Medi-Cal 健康保險計劃支付。以下說明 Golden Days 的做法。",
    sections: [
      {
        heading: "什麼是成人日間健康護理 (ADHC / CBAS)？",
        paragraphs: [
          "這是一項日間計劃，服務住在家中、但白天需要護理、治療或照看的成年人。在加州，Medi-Cal 的這項服務稱為 CBAS。",
          "在 Golden Days，參加者在核准的日子來中心，由護士和治療師照顧，享用配合醫療飲食的餐點，參加活動，並由我們的巴士接送。每晚都在自己家中休息。",
        ],
      },
      {
        heading: "我們接受的健康保險計劃",
        paragraphs: [
          "Medi-Cal 須透過 Medi-Cal 健康保險計劃支付 CBAS，不能單獨使用。",
          "不確定您的計劃？請查看您的保險卡，或致電我們幫您確認。",
        ],
        list: {
          label: "我們接受：",
          items: [
            "Yolo 縣（West Sacramento）：Partnership HealthPlan",
            "沙加緬度縣：Anthem Blue Cross、Health Net、Molina Healthcare、Kaiser Permanente",
          ],
        },
      },
      {
        heading: "誰符合資格",
        paragraphs: [
          "CBAS 適合18歲或以上、有 Medi-Cal，並因健康狀況而在沒有日間照護時難以安全住在家中的成年人。例如記憶力衰退、中風後康復、糖尿病、心臟病，或日常生活需要協助。",
          "由您的健康保險計劃在面對面評估後決定資格。我們會協助您準備文件和申請。",
        ],
      },
      {
        heading: "費用是多少？",
        paragraphs: [
          "當您的 Medi-Cal 健康保險計劃核准 CBAS 後，計劃會支付核准的日數，包括往返中心的接送。",
          "Medicare 不支付成人日間健康護理。如果您沒有 Medi-Cal，也可以自費。歡迎致電了解費用。",
        ],
      },
    ],
    faq: {
      heading: "常見問題",
      items: [
        {
          question: "ADHC 是什麼意思？和 CBAS 一樣嗎？",
          answer: "ADHC 是成人日間健康護理（adult day health care）。在加州，支付這項服務的 Medi-Cal 福利稱為 CBAS（社區成人服務）。Golden Days 是提供 CBAS 的持牌 ADHC 中心。",
        },
        {
          question: "成人日間照顧和成人日間健康護理有什麼不同？",
          answer: "一般的成人日間照顧主要是活動和照看，通常由家庭自費。成人日間健康護理另有護士、治療師和社工，由州政府發牌，並可由 Medi-Cal 支付。",
        },
        {
          question: "Medicare 會支付成人日間照顧嗎？",
          answer: "不會。Medicare 不支付成人日間照顧或成人日間健康護理。Medi-Cal 可以透過 CBAS 支付。如果您同時有 Medicare 和 Medi-Cal，可以透過您的 Medi-Cal 健康保險計劃支付 CBAS。",
        },
        {
          question: "你們照顧失智或記憶力衰退的人嗎？",
          answer: "是的。我們許多參加者有記憶力衰退或失智症。員工整天照看他們，每日活動中也有記憶小組。這也讓照顧者在白天有喘息的機會。歡迎致電，談談您親人的需要。",
        },
        {
          question: "這和輔助生活或療養院有什麼不同？",
          answer: "您的親人繼續住在家中，白天來中心，下午回家。",
        },
        {
          question: "你們說中文嗎？",
          answer: "我們的員工說俄語和英語，並提供中文翻譯。",
        },
      ],
    },
    cta: {
      heading: "確認您的保險",
      text: "請準備好您的保險卡並致電我們，我們會說明適合您家庭的方式。",
    },
  },

  // ---------------------------------------------------------- Enrollment ---
  enrollment: {
    meta: {
      title: "如何報名 (Medi-Cal / CBAS)",
      description:
        "了解誰可以參加 Golden Days、費用由誰支付、需要帶什麼，以及如何在 West Sacramento 報名。",
    },
    heading: "如何報名",
    lead: "報名只需要幾次談話，不需要一大堆文件。以下是過程。",
    qualifies: {
      heading: "誰可以參加",
      purpose: "我們的目標是協助改善參加者的身心健康。我們不提供一對一照護。",
      intro: "Golden Days 通常適合年滿 18 歲、符合以下條件的成年人：",
      items: [
        "有需要醫生開立處方的治療或復健的健康狀況",
        "有身體或精神方面的障礙，但不需要持續照護",
        "有需要更多照護的風險",
        "能夠參加團體日間活動",
      ],
      note: "評估必須先經醫生核准才能進行。請打電話給我們，我們會告訴您下一步怎麼做。",
    },
    pays: {
      heading: "費用由誰支付",
      intro: "家庭通常用以下方式之一支付：",
      linkLabel: "查看我們接受的 Medi-Cal 計劃",
      linkHref: "/medi-cal",
      value: "成人日間健康照護的費用通常遠低於日後住院，因此及早報名會有幫助。",
      items: [
        {
          title: "Medi-Cal",
          text: "我們透過以下健康保險計劃接受 Medi-Cal：Partnership HealthPlan, Anthem Blue Cross, Health Net, Molina, Kaiser。歡迎致電，我們會幫您確認您的計劃。",
        },
        {
          title: "自費",
          text: "家庭也可以直接付費。",
        },
      ],
      note: "Medicare 不涵蓋這個活動。本頁的任何內容都不是給付承諾或價格。請打電話給我們，了解您目前的情況。",
    },
    bring: {
      heading: "需要帶什麼",
      intro: "請帶上您現有的東西，其他的我們會協助。",
      items: [
        "附照片的證件",
        "Medi-Cal 卡",
      ],
    },
    steps: {
      heading: "步驟",
      items: [
        {
          title: "打電話或留言給我們",
          text: "告訴我們您的家人、您希望選擇的日子，以及您的擔心。這次談話大約十分鐘。",
        },
        {
          title: "參觀中心",
          text: "請在活動時間內前來，最好在下午 1:30 之前，這樣可以看到平常的一天。如果您的家人覺得自在，請帶他一起來。",
        },
        {
          title: "接受評估",
          text: "我們的團隊會了解健康狀況和日常需要，以確認這個活動是否合適。評估必須先經醫生核准才能進行。",
        },
        {
          title: "開始參加",
          text: "我們會安排參加的日子和接送，並熱情迎接您的家人。",
        },
      ],
    },
    faq: {
      heading: "常見問題",
      items: [
        {
          question: "需要醫生轉介嗎？",
          answer: "打電話給我們或來參觀都不需要。評估必須先經醫生核准才能進行，我們會告訴您需要什麼。",
        },
        {
          question: "我的家人每週可以來幾天？",
          answer: "您的健康保險計劃會核准每週的天數，一到五天，具體日子我們會與您一起安排。",
        },
        {
          question: "報名需要多久？",
          answer: "取決於健康保險計劃和醫生的文件。第一次通話時，我們會告訴您實際的時間。",
        },
        {
          question: "可以先試試看嗎？",
          answer: "請先來參觀。您來的時候，可以問我們有沒有試參加的日子。",
        },
        {
          question: "如果我的家人不想來怎麼辦？",
          answer: "這很常見。先參觀一次，第一週先短時間參加，通常會有幫助。我們已經處理過很多次了。",
        },
      ],
    },
    qualifyPrompt: {
      heading: "不確定是否適合？",
      text: "回答四個簡短的問題，我們會告訴您下一步。大約只需要一分鐘。",
    },
    cta: {
      heading: "準備好開始了嗎？",
      text: "請打電話給我們或預約參觀。提問不收費。",
    },
  },

  // ------------------------------------------------- Do I qualify? check ---
  // Five questions, one per screen. Nothing here is stored or sent anywhere;
  // the answers only live in the browser while the page is open.
  // ------------------------------------------------------- Referrals ---
  referrals: {
    meta: {
      title: "轉介機構專頁：West Sacramento 的 CBAS",
      description:
        "醫生、個案管理員和醫院出院規劃人員如何將病人轉介到 Golden Days——位於 Yolo 縣 West Sacramento 的持牌成人日間保健（CBAS）中心。",
    },
    footerLabel: "轉介機構專頁",
    heading: "給轉介機構",
    lead: "適用於醫生、個案管理員和醫院出院規劃人員。Golden Days 是位於 Yolo 縣 West Sacramento 的持牌成人日間保健（CBAS）中心。以下說明適合的對象和轉介方式。",
    printLabel: "列印本頁",
    fitHeading: "適合的對象",
    provideHeading: "我們提供的服務",
    provideNote: "每天現做早餐和午餐。提供到府接送，輪椅和助行器使用者都可以搭乘。",
    privatePay: "也可以自費。",
    referHeading: "如何轉介",
    steps: [
      {
        title: "打電話給我們",
        text: "請告訴我們病人的 Medi-Cal 健康計劃，以及家人或照顧者的聯絡方式。",
      },
      {
        title: "我們聯絡家屬",
        text: "我們會聯絡病人或家屬，回答問題並安排參觀。",
      },
      {
        title: "醫生核准",
        text: "評估必須先經醫生核准才能進行。我們會告訴您需要什麼。",
      },
      {
        title: "健康計劃評估",
        text: "Medi-Cal 健康計劃會進行面對面評估，並決定核准的天數。我們會協助處理文件。",
      },
    ],
    privacyNote: "請不要用電子郵件傳送病人的健康資料，請直接打電話給我們。",
    contactHeading: "聯絡方式",
    faxLabel: "傳真",
  },

  qualify: {
    meta: {
      title: "我適合嗎？",
      description:
        "回答四個簡短的問題，看看 Golden Days（West Sacramento）是否適合您。",
    },
    intro: {
      heading: "看看 Golden Days 是否適合您或您的家人。",
      reassurance:
        "大約只需要一分鐘。這不是申請，也不是最終決定。我們不會詢問您的姓名或健康資料，您的答案只會留在這個頁面上。我們不會收集或儲存。",
      startLabel: "開始回答問題",
    },
    progressLabel: "第 {current} 題，共 {total} 題",
    progressBarLabel: "您的進度",
    backLabel: "返回",
    helpLabel: "這是什麼意思？",
    answers: {
      yes: "是",
      no: "否",
      notSure: "不確定",
    },
    answerGroupLabel: "請選擇一個答案",
    questions: [
      {
        text: "這個人是否年滿 18 歲？",
        help: "Golden Days 是為成年人設立的活動。如果您是在為父母或配偶回答，請以他們的情況為準。",
      },
      {
        text: "這個人是否住在 West Sacramento 或我們服務的附近地區？",
        help: "我們通常服務 West Sacramento、Sacramento（包括 Natomas）、Carmichael、North Highlands 和 Rio Linda。較遠的地區，例如 Elk Grove、Roseville、Rancho Cordova 或 Antelope，要看當天的路線。如果您不確定，請選擇「不確定」，我們會幫您確認。",
      },
      {
        text: "這個人白天能參加團體活動，而不需要一對一的協助嗎？",
        help: "團體活動包括音樂、遊戲和一起用餐。我們不提供一對一照護。每個人參加的方式不同，有些人白天也需要護理協助。如果您不確定這個人在團體中是否適應，請選擇「不確定」。",
      },
      {
        text: "這個人有 Medi-Cal 嗎？",
        help: "我們接受 Medi-Cal。也可以自費，所以如果沒有 Medi-Cal，請選擇「否」，並打電話給我們商量。如果您不確定，請選擇「不確定」。",
      },
    ],
    results: {
      announcement: "這是您的結果。",
      goodFit: {
        heading: "好消息。Golden Days 很適合您。",
        text: "請打電話給我們或預約參觀，我們會協助您完成後續步驟。",
      },
      notFit: {
        heading: "Golden Days 可能不太適合。",
        text: "謝謝您的查詢。如果您想談談，請打電話給我們，我們很樂意協助。",
      },
      unsure: {
        heading: "我們目前還不確定，這很正常。",
        text: "許多家庭一開始都不確定。請打電話給我們，我們會與您一起檢視您的情況。有些答案在備齊文件或保險後可能會改變。如果所有問題您都回答「是」，Golden Days 就很適合您。",
      },
      enrollmentLinkLabel: "了解報名過程",
      startOverLabel: "重新開始",
    },
  },

  // ------------------------------------------------------------- Contact ---
  contactPage: {
    meta: {
      title: "聯絡我們",
      description:
        "致電 West Sacramento 的 Golden Days Adult Day Health Care、留言或預約參觀。",
    },
    heading: "聯絡我們",
    lead: "請在中心開放時間內打電話給我們，或留言，我們會回覆您。",
    detailsHeading: "來訪或來電",
    directionsHeading: "如何找到我們",
    directionsText:
      "入口與地面同高，停車場在大樓前面。",
    photo: {
      kind: "building" as const,
      label: "照片位置 — 大樓入口",
      alt: "1215 Merkley Ave 的 Golden Days 入口：門上方有招牌，門前是平坦的步道。",
      src: "/images/entrance-straight.jpg",
      width: 1200,
      height: 900,
    },
    tourHeading: "預約參觀",
    tourText:
      "參觀安排在活動時間內，最好在下午 1:30 之前，這樣您可以看到平常的一天。請打電話給我們，或使用表格並告訴我們您想參觀。",
  },

  form: {
    heading: "傳送訊息給我們",
    responseTime: "我們的團隊成員會在一個工作天內打電話給您。",
    callAlternativeLead: "想直接講電話嗎？",
    callAlternativeLinkPrefix: "請打電話給我們：",
    medicalNote: "請不要在此表格中填寫醫療資料。",
    fields: {
      name: { label: "您的姓名", placeholder: "姓名" },
      phone: { label: "電話號碼", placeholder: "(916) 555-0123" },
      email: { label: "電子郵件（選填）", placeholder: "you@example.com" },
      message: {
        label: "我們可以怎樣幫助您？（選填）",
        placeholder: "簡單告訴我們需要照顧的人的情況。",
      },
      honeypot: { label: "請將此欄位留空" },
    },
    required: "必填",
    submit: "傳送訊息",
    submitting: "傳送中...",
    successHeading: "謝謝您。您的訊息已送出。",
    successText:
      "我們會在中心開放時間內回覆您。如果您需要更快得到回覆，請打電話給我們。",
    successAgain: "再傳送一則訊息",
    errorHeading: "您的訊息未能送出。",
    errorText: "請再試一次，或打電話給我們。",
    notConfiguredHeading: "訊息表格尚未連接。",
    notConfiguredText:
      "本網站尚未設定表格地址，所以沒有送出任何內容。請在 NEXT_PUBLIC_FORM_ENDPOINT 填入 Formspree 地址以啟用表格。在此之前，請打電話給我們。",
    validation: {
      name: "請輸入您的姓名。",
      phone: "請輸入我們可以打給您的電話號碼。",
    },
  },

  privacy: {
    meta: {
      title: "隱私權",
      description: "Golden Days 網站會如何使用、以及不會如何使用您的資料。",
    },
    heading: "隱私權",
    lead: "本頁用簡單的話說明，本網站會如何處理您的資料。",
    updated: "最後更新：2026 年 12 月",
    sections: [
      {
        heading: "如果您傳送訊息給我們",
        paragraphs: [
          "聯絡表格需要填寫您的姓名和電話號碼。電子郵件地址和訊息內容可填可不填。我們只會用您提供的資料回覆您，不會出售。",
          "訊息由 Formspree 傳送到我們中心的電子郵件。Formspree 是處理網站表格的服務。",
          "請不要在表格中填寫健康或醫療資料。請改為打電話給我們。",
        ],
      },
      {
        heading: "「我適合嗎？」問題",
        paragraphs: [
          "頁面開啟時，您的答案只會留在您的瀏覽器中。我們不會收集、傳送或儲存。",
        ],
      },
      {
        heading: "訪客人數統計",
        paragraphs: [
          "我們使用 Vercel Analytics 來統計訪問次數。它會記錄瀏覽了哪些頁面、訪客所在的國家、裝置和瀏覽器的類型，以及訪客是從哪個網站過來的。它不使用 cookie，不顯示廣告，也不會跟著您到其他網站。我們也使用 Vercel Speed Insights 來測量網頁在訪客裝置上的載入速度，它同樣不使用 cookie。",
        ],
      },
      {
        heading: "地圖與 cookie",
        paragraphs: [
          "首頁和聯絡頁面會顯示 Google 地圖。地圖載入時，Google 可能會取得您的 IP 位址，也可能會設定 cookie，這適用 Google 自己的隱私權政策。本網站自己不會設定任何其他 cookie。首頁和交通接送頁面也會顯示 OpenStreetMap 的地圖。地圖載入時，OpenStreetMap 會取得您的 IP 位址以傳送地圖圖片，但不會設定 cookie。您在接送查詢中輸入的郵遞區號只會留在您的瀏覽器裡，不會傳送到任何地方。",
        ],
      },
      {
        heading: "我們不會出售您的資料",
        paragraphs: [
          "我們不會出售您的資料，也不會為了廣告而與他人分享。",
        ],
      },
      {
        heading: "疑問或要求",
        paragraphs: [
          "如果您想請我們刪除您傳送的訊息，或對本頁有任何疑問，請打電話或寄電子郵件給我們。我們的電話和電子郵件在每一頁的最下方。",
          "如果本網站處理資料的方式有改變，我們會更新本頁。",
        ],
      },
    ],
  },

  language: {
    label: "語言",
  },

  a11y: {
    stepLabel: "第 {number} 步：",
  },

  notFound: {
    metaTitle: "找不到頁面",
    heading: "我們找不到這個頁面",
    text: "這個頁面可能已經移動。請使用螢幕上方的選單，或打電話給我們，我們會協助您。",
    homeLabel: "前往首頁",
  },

  photoPlaceholderNote: "暫用圖片。網站上線前請換成真正的照片。",
};
