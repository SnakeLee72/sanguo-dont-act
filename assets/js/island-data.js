/* 《三國別演了》官網互動群島正式版資料層
 * 直接讀取官網單一資料源：assets/js/config.js (SITE) 與 assets/js/data.js (EPISODES, PEOPLE)
 * 只要更新 data.js 並檢查 check_data.js 通過，群島頁集數與最新旗幟即自動同步，無需手動改寫兩份清單。
 */
(function () {
  "use strict";

  var siteCfg = typeof SITE !== "undefined" ? SITE : {};
  var rawEpisodes = typeof EPISODES !== "undefined" && Array.isArray(EPISODES) ? EPISODES : [];
  var rawPeople = typeof PEOPLE !== "undefined" && Array.isArray(PEOPLE) ? PEOPLE : [];

  var peopleById = {};
  rawPeople.forEach(function (p) {
    if (p && p.id) peopleById[p.id] = p;
  });

  var PLATFORMS = {
    youtube: siteCfg.youtube || "https://www.youtube.com/@sanguo-dont-act/videos",
    spotify: siteCfg.spotify || "https://open.spotify.com/show/3x36G48NufkZM1Er2Mvp2b",
    apple: siteCfg.applePodcast || "https://podcasts.apple.com/tw/podcast/%E4%B8%89%E5%9C%8B%E5%88%A5%E6%BC%94%E4%BA%86/id6843295213"
  };

  var HOSTS = [
    {
      name: "曹操",
      role: "問動機",
      avatar: "assets/img/cards/caocao.webp",
      robe: "黑盔紅披風＋大黑鬍"
    },
    {
      name: "諸葛亮",
      role: "想辦法",
      avatar: "assets/img/cards/zhugeliang.webp",
      robe: "高黑官帽＋綠玉橫簪＋羽扇"
    },
    {
      name: "小喬",
      role: "問真話",
      avatar: "assets/img/cards/xiaoqiao.webp",
      robe: "粉色袍＋粉色花簪＋綠玉耳墜"
    }
  ];

  // 依 episode 物件判斷所屬島嶼（優先讀取 ep.island，否則依 code 前綴對應）
  var VALID_ISLANDS = { EP: true, SB: true, CY: true, TK: true, QA_SP: true, SS: true, MV: true };
  function resolveIslandId(ep) {
    if (!ep || !ep.code) return null;
    if (ep.island && VALID_ISLANDS[ep.island]) return ep.island;
    var code = String(ep.code).toUpperCase();
    if (/^EP\d+$/.test(code)) return "EP";
    if (/^SB\d+$/.test(code)) return "SB";
    if (/^CY\d+$/.test(code)) return "CY";
    if (/^TK\d+$/.test(code)) return "TK";
    if (/^(QA|SP)\d+$/.test(code)) return "QA_SP";
    if (/^SS\d+$/.test(code)) return "SS";
    if (/^MV\d*$/.test(code)) return "MV";
    return null;
  }

  function codeSortKey(code) {
    var c = String(code || "").toUpperCase();
    if (c === "MV") return "MV001";
    var m = c.match(/^([A-Z]+)(\d*)$/);
    if (!m) return c;
    var prefixRank = m[1] === "QA" ? "A_QA" : m[1] === "SP" ? "B_SP" : m[1];
    var num = m[2] ? m[2].padStart(4, "0") : "0000";
    return prefixRank + num;
  }

  var episodesByIsland = { EP: [], SB: [], CY: [], TK: [], QA_SP: [], SS: [], MV: [] };
  var latestPick = null;

  rawEpisodes.forEach(function (ep) {
    if (!ep || ep.status !== "published") return;
    var islandId = resolveIslandId(ep);
    if (!islandId || !episodesByIsland[islandId]) return;

    if (!latestPick) {
      latestPick = { islandId: islandId, code: ep.code };
    }

    var guestPerson = ep.person ? peopleById[ep.person] : null;
    var mapped = {
      code: ep.code,
      title: ep.title,
      yt: ep.youtube || null,
      spotify: ep.spotify || null,
      fallbackUrl: ep.spotify
        ? "https://open.spotify.com/episode/" + ep.spotify
        : PLATFORMS.youtube,
      fallbackLabel: ep.youtube
        ? "前往 YouTube 收看"
        : ep.spotify
          ? "前往 Spotify 收聽"
          : "前往 YouTube 頻道",
      avatar: ep.person ? "assets/img/cards/" + ep.person + ".webp" : null,
      guest: guestPerson ? guestPerson.name : ""
    };

    episodesByIsland[islandId].push(mapped);
  });

  Object.keys(episodesByIsland).forEach(function (id) {
    episodesByIsland[id].sort(function (a, b) {
      var ka = codeSortKey(a.code);
      var kb = codeSortKey(b.code);
      return ka < kb ? -1 : ka > kb ? 1 : 0;
    });
  });

  if (!latestPick) {
    latestPick = { islandId: "EP", code: "EP13" };
  }

  var ISLANDS = [
    {
      id: "STUDIO",
      name: "錄音室主島",
      seriesLabel: "中樞書齋",
      status: "studio",
      x: 0,
      z: 0,
      radius: 4.3,
      elevation: 0.72,
      seed: 1.3,
      accent: "#8A2323",
      palette: {
        sand: "#E7C992",
        rock: "#6D5C50",
        grassMain: "#4B8642",
        grassHigh: "#5F9C50",
        accent: "#8A2323"
      },
      description: "曹操問動機、諸葛亮想辦法、小喬問真話，三國親子 Podcast 從這座暖燈書齋出發。",
      landmarks: [
        "墨綠牆暖燈書齋",
        "金色復古麥克風木桌",
        "曹操、諸葛亮、小喬立牌",
        "中央噴泉廣場",
        "櫻花樹與燈籠碼頭"
      ],
      residents: [
        {
          name: "書齋小書僮",
          role: "錄音室整理員",
          lines: [
            "書齋裡的曹操、諸葛亮與小喬正準備開麥，桌上擺滿竹簡和金色復古麥克風！",
            "想知道下一位來賓是誰嗎？點開主島面板就能前往投票區許願喔。"
          ]
        },
        {
          name: "碼頭船夫",
          role: "航線領港",
          lines: [
            "從中央書齋出發，小船和木橋連通周圍七座主題島嶼，每座島都有不同風景。",
            "試著切換左下角的白天、黃昏與夜晚，書齋的串燈和檯燈會在天黑後亮起！"
          ]
        }
      ],
      cta: {
        label: "下一位來賓投票",
        href: "request.html",
        external: false
      },
      episodes: []
    },
    {
      id: "EP",
      name: "人物島",
      seriesLabel: "EP 人物訪談",
      status: episodesByIsland.EP.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "EP",
      x: -8.6,
      z: -6.6,
      radius: 3.55,
      elevation: 0.62,
      seed: 2.7,
      accent: "#9E2A2B",
      palette: {
        sand: "#E7CA94",
        rock: "#745D4E",
        grassMain: "#518B44",
        grassHigh: "#68A357",
        accent: "#9E2A2B"
      },
      description: "每位三國角色親自登島作客，聽他們聊聊當年為什麼做出那個選擇。",
      landmarks: [
        "趙雲長槍架",
        "關羽青龍偃月刀碑",
        "黃月英圖紙木工桌",
        "魯肅渡船碼頭",
        "劉禪弈棋石桌",
        "最新上架高旗亮燈塔"
      ],
      residents: [
        {
          name: "人物站位嚮導",
          role: "來賓接待",
          lines: [
            "人物島已同步官網最新已上架的人物訪談集數，來看看是哪位武將或謀士來作客！",
            "找找趙雲的長槍、關羽的青龍刀、黃月英的圖紙桌和魯肅的小船吧。"
          ]
        },
        {
          name: "彩繪畫師",
          role: "貼紙立牌工匠",
          lines: [
            "每位來賓都有專屬人物小站位，點開面板就能看到角色大頭貼紙牆。",
            "聽完一集別忘了順手蓋章，幫人物島點亮所有燈光！"
          ]
        }
      ],
      cta: {
        label: "投票許願下一位來賓",
        href: "request.html",
        external: false
      },
      episodes: episodesByIsland.EP
    },
    {
      id: "SB",
      name: "兵法島",
      seriesLabel: "SB 孫子兵法",
      status: episodesByIsland.SB.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "SB",
      completed: true,
      completedBadge: "完結",
      x: 8.8,
      z: -6.0,
      radius: 3.3,
      elevation: 0.78,
      seed: 4.1,
      accent: "#B45309",
      palette: {
        sand: "#DBBC84",
        rock: "#625247",
        grassMain: "#5B7B3C",
        grassHigh: "#72944B",
        accent: "#B45309"
      },
      description: "從始計作戰到火攻用間，全六集完結帶孩子讀懂《孫子兵法》全書智慧。",
      landmarks: [
        "中軍白帳軍營",
        "烈焰火攻台",
        "間諜偵查木屋",
        "四面風林火山戰旗",
        "石砌瞭望箭樓",
        "圍石營火"
      ],
      residents: [
        {
          name: "中軍小校尉",
          role: "兵法演練官",
          lines: [
            "《孫子兵法》全 6 集已經光榮完結囉！從 SB01 始計作戰一路講到 SB06 火攻用間。",
            "看到那四面風林火山旗嗎？夜晚時旁邊的火攻台和營火會特別明亮。"
          ]
        },
        {
          name: "探馬斥候",
          role: "用間觀察員",
          lines: [
            "用間不是電影裡的神秘特務而已，重點在於事先蒐集情報、減少盲目開戰。",
            "點開面板還可以順道逛逛三國兵法小百科喔！"
          ]
        }
      ],
      cta: {
        label: "前往三國兵法小百科",
        href: "wiki.html",
        external: false
      },
      episodes: episodesByIsland.SB
    },
    {
      id: "CY",
      name: "成語島",
      seriesLabel: "CY 三國成語",
      status: episodesByIsland.CY.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "CY",
      x: 10.6,
      z: 2.8,
      radius: 2.95,
      elevation: 0.65,
      seed: 5.9,
      accent: "#2D6A4F",
      palette: {
        sand: "#E7CC98",
        rock: "#6C5E52",
        grassMain: "#45814C",
        grassHigh: "#5B9A5F",
        accent: "#2D6A4F"
      },
      description: "拆穿課本與作文裡的成語誤會，找出真正來自三國正史的典故。",
      landmarks: [
        "畫餅充飢攤棚",
        "草木皆兵密林",
        "茅草讀書亭",
        "青翠竹叢",
        "石砌古水井"
      ],
      residents: [
        {
          name: "畫餅攤老闆",
          role: "正史成語考據",
          lines: [
            "「畫餅充飢」是真的三國正史成語！來自魏明帝曹叡對盧毓說的名言。",
            "至於「草木皆兵」則是淝水之戰的故事，比三國晚了一百多年，別寫錯朝代啦！"
          ]
        }
      ],
      cta: {
        label: "查看小百科成語分頁",
        href: "wiki.html#idioms",
        external: false
      },
      episodes: episodesByIsland.CY
    },
    {
      id: "TK",
      name: "黑科技島",
      seriesLabel: "TK 三國黑科技",
      status: episodesByIsland.TK.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "TK",
      x: 6.2,
      z: 10.2,
      radius: 2.95,
      elevation: 0.6,
      seed: 7.4,
      accent: "#2A7A6F",
      palette: {
        sand: "#E6C792",
        rock: "#68594E",
        grassMain: "#4C8560",
        grassHigh: "#639E76",
        accent: "#2A7A6F"
      },
      description: "由諸葛亮與黃月英雙主持開箱三國時代的機械與醫學黑科技！從馬鈞翻車水輪、水排煉鐵、損益連弩，到華佗麻沸散與《傷寒雜病論》。",
      fogMessage: "施工中，敬請期待",
      landmarks: [
        "青銅翻車水輪",
        "水排煉鐵工坊與火星",
        "損益連弩實驗架",
        "木牛流馬原型台",
        "華佗草藥陶爐"
      ],
      residents: [
        {
          name: "巧匠馬鈞小徒弟",
          role: "機械工坊助手",
          lines: [
            "這座會轉動的翻車水輪可以自動把水抽上田埂！曹魏巧匠馬鈞還改良過織絲的綾機跟指南車呢。",
            "快點點看島上的水排工坊金色菱標，裡面藏著古代黑科技的正史秘密！"
          ]
        },
        {
          name: "水排工坊學徒",
          role: "煉鐵與本草研究員",
          lines: [
            "三國不只會打仗，還有水力鼓風的「水排」煉鐵，以及華佗麻沸散、張仲景《傷寒雜病論》這些超厲害的古代醫學！",
            "提醒大家，魏晉流行的「五石散」可是有毒的翻車偏方，千萬不能亂吃喔。"
          ]
        }
      ],
      cta: {
        label: "查看三國史實查核",
        href: "wiki.html#stories",
        external: false
      },
      episodes: episodesByIsland.TK
    },
    {
      id: "QA_SP",
      name: "問答特輯島",
      seriesLabel: "QA / SP 特輯",
      status: episodesByIsland.QA_SP.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "QA_SP",
      x: -0.8,
      z: 11.2,
      radius: 3.15,
      elevation: 0.64,
      seed: 8.8,
      accent: "#A63A24",
      palette: {
        sand: "#E8CA94",
        rock: "#715A4E",
        grassMain: "#558C45",
        grassHigh: "#6CA35A",
        accent: "#A63A24"
      },
      description: "聽眾來信大解答，還有用三國視角看懂現代生活與時事的特別企劃。",
      landmarks: [
        "紅金信箱鐘樓塔",
        "假新聞佈告欄",
        "跨年紅燈籠拱門",
        "旋轉木風車",
        "彩色花田與彩旗"
      ],
      residents: [
        {
          name: "信箱管理員",
          role: "聽眾來信整理",
          lines: [
            "聽眾在信箱裡問的所有好奇問題，都在 QA01 與 SP 特別企劃裡一一拆解！",
            "假新聞佈告欄旁邊還有會轉動的木風車和熱鬧花田喔。"
          ]
        }
      ],
      cta: {
        label: "前往官網點播與投票信箱",
        href: "request.html",
        external: false
      },
      episodes: episodesByIsland.QA_SP
    },
    {
      id: "SS",
      name: "世說新語島",
      seriesLabel: "SS 世說新語",
      status: episodesByIsland.SS.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "SS",
      x: -8.3,
      z: 8.8,
      radius: 2.9,
      elevation: 0.62,
      seed: 10.2,
      accent: "#5A6570",
      palette: {
        sand: "#BEC7CD",
        rock: "#606E77",
        grassMain: "#768E92",
        grassHigh: "#89A0A4",
        accent: "#5A6570"
      },
      description: "名士與故事的涼亭目前被海霧籠罩，正等待開島。",
      fogMessage: "敬請期待",
      landmarks: [
        "八卦涼亭（霧中剪影）",
        "梅子樹林（霧中剪影）",
        "雞肋餐桌（霧中剪影）",
        "郭嘉立姿（霧中剪影）"
      ],
      residents: [],
      cta: null,
      episodes: episodesByIsland.SS
    },
    {
      id: "MV",
      name: "音樂島",
      seriesLabel: "MV 角色主題曲",
      status: episodesByIsland.MV.length > 0 ? "published" : "fog",
      isLatest: latestPick.islandId === "MV",
      x: -10.8,
      z: 1.0,
      radius: 3.25,
      elevation: 0.66,
      seed: 12.1,
      accent: "#8A2323",
      palette: {
        sand: "#E6C994",
        rock: "#6A564D",
        grassMain: "#4E884B",
        grassHigh: "#639E5E",
        accent: "#8A2323"
      },
      description: "每首角色主題曲唱出一位三國人物的心聲，搭配動畫 MV 邊聽邊唱。",
      landmarks: [
        "紅金主舞台",
        "空城古城門樓",
        "金色巨型麥克風塔",
        "旋轉光束燈塔",
        "觀演木長椅與櫻花"
      ],
      residents: [
        {
          name: "舞台音控師",
          role: "MV 燈光音效",
          lines: [
            "音樂島已收錄所有節目主題曲與角色 MV，搭配動畫邊聽邊唱最過癮！",
            "晚上時海邊的紅白燈塔光束會亮起來旋轉，跟舞台一起閃閃發光。"
          ]
        }
      ],
      cta: {
        label: "前往 YouTube 頻道看全部 MV",
        href: PLATFORMS.youtube,
        external: true
      },
      episodes: episodesByIsland.MV
    }
  ];

  var ANIMAL_SPEECH = {
    squirrel: {
      name: "島上小松鼠",
      role: "草地鄰居",
      lines: [
        "吱吱！我在花田旁邊撿橡實，你有聽過這一島的節目嗎？",
        "白天跑來跑去最開心，到了晚上我就會回到大樹下睡覺囉。"
      ]
    },
    rabbit: {
      name: "長耳小白兔",
      role: "花圃常客",
      lines: [
        "蹦蹦！花田跟石板小路旁邊的紅蘿蔔最甜了！",
        "點開旁邊的島名標籤，就能一邊聽《三國別演了》一邊收集集章喔。"
      ]
    },
    duck: {
      name: "岸邊小黃鴨",
      role: "沙灘散步員",
      lines: [
        "呱呱！我在白白的浪花邊緣排隊散步，風好涼爽。",
        "有看見小船沿著金黃色的虛線航道來來回回嗎？"
      ]
    },
    butterfly: {
      name: "彩翼小蝴蝶",
      role: "花田舞者",
      lines: [
        "我在花叢和櫻花樹之間飛來飛去！",
        "夜晚時我會先躲起來休息，換成亮晶晶的螢火蟲出來飛喔。"
      ]
    }
  };

  window.SANGUO_ISLAND_DATA = {
    platforms: PLATFORMS,
    hosts: HOSTS,
    latest: latestPick,
    guidedTourOrder: ["STUDIO", "EP", "SB", "CY", "QA_SP", "MV", "TK", "SS"],
    animalSpeech: ANIMAL_SPEECH,
    islands: ISLANDS
  };
})();
