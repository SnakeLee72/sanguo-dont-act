/* ============================================================
   三國別演了｜網站內容資料（每週更新只要改這個檔案）
   ------------------------------------------------------------
   📻 EPISODES   節目單集（新的一集加在最上面）
   👤 PEOPLE     小百科：人物
   📖 IDIOMS     小百科：成語 / 名句
   🔍 STORIES    小百科：故事史實查核（verdict: true 正史有載 / fiction 小說虛構 / adapted 史實改編）
   🗳️ CANDIDATES 點播台：下一位來賓候選人
   📋 TOPICS     點播台：題目看板（status: collecting 募集中 / recording 錄製中 / aired 已播出）
   🎭 PERSONA_QUIZ 「你是哪位三國人物」測驗
   陣營 faction：wei 魏 / shu 蜀 / wu 吳 / qun 群雄
   id 只能用英文小寫，互相引用時就填 id。
   ============================================================ */

const HOSTS = [
  { id: "caocao", name: "曹操", role: "問動機 × 招募官", line: "人才！這是人才啊！合約呢？", faction: "wei" },
  { id: "zhugeliang", name: "諸葛亮", role: "想辦法 × 還原歷史現場", line: "莫急，容亮翻一下訪綱。", faction: "shu" },
  { id: "xiaoqiao", name: "小喬", role: "問真話 × 靈魂拷問", line: "等等——這段是不是又在演？", faction: "wu" }
];

/* ---------------- 📻 節目單集 ---------------- */
const EPISODES = [
  {
    code: "EP17", type: "ep", status: "upcoming", person: "",
    title: "華佗來作客",
    question: "曹操當面問他：當年到底是不是真的想用斧頭劈開自己的腦袋？！",
    lesson: "",
    desc: "第 17 集預告！三國第一神醫華佗要來作客！曹操當面問他，當年到底是不是真的想用斧頭劈開自己的腦袋？！",
    date: "", length: "", youtube: "", spotify: "",
    related: { people: ["caocao"], idioms: ["wuqinxi"], stories: ["huatuo-mafeisan", "guagu-huatuo-timeline"] }
  },
  {
    code: "EP16", type: "ep", status: "published", person: "sunce",
    title: "孫策來作客",
    question: "「20 歲打下整個江東，卻在 26 歲遇刺身亡？」小霸王孫策親口拆解神亭嶺單挑與于吉鬼魂謎團！",
    lesson: "衝得快可以幫你搶下第一座高地，但唯有保持警覺、修好身邊的漏洞、並懂得把團隊最合適的位置交給對的夥伴，才能讓這份熱血真正走向長遠！",
    desc: "江東第一代創業者孫策來作客！從十七歲父親孫堅歿後投靠袁術、借回千餘舊部渡江打下江東、神亭嶺與太史慈單挑奪戟奪兜鍪並放他招撫舊部，到二十六歲輕騎打獵遭許貢門客刺傷、臨終託孤十九歲弟弟孫權——一起聽孫策親口說真話！",
    date: "2027-01-01", length: "23:45", youtube: "dgWIC0Mu9bs", spotify: "7vwxUH6yqByxu5jsfdOK2f",
    related: {
      people: ["sunce", "zhouyu", "sunquan", "caocao", "xiaoqiao"],
      idioms: ["juxianrenneng"],
      stories: ["sunce-xiaobawang", "sunce-shentingling", "sunce-yuji-ghost", "sunce-tuogu"]
    }
  },
  {
    code: "SP06", type: "sp", status: "published", person: "",
    title: "古人怎麼跨年？",
    question: "大儺驅疫、燒真竹子，曹操劉備的新年計畫！",
    lesson: "看清過去一年的真實足跡，像大儺一樣把焦慮送出門外；用『硯冰釋』的小步開始動手，帶著『養怡之福』的從容，穩穩走進你的新一年！",
    desc: "兩千年前沒有煙火倒數、沒有火藥鞭炮，也沒有紅紙春聯，三國人到底怎麼過跨年夜與正月初一？從東漢皇室歲末「大儺」一百二十位童子驅疫、曹魏皇帝曹叡改曆法讓全國多過一次十二月、燒真竹子「烞熚」有聲、桃符掛門辟邪、漢末正旦喝椒柏酒不是屠蘇酒，到曹操〈龜雖壽〉與劉備「髀肉復生」的新年計畫防破功三招！",
    date: "2026-12-31", length: "25:23", youtube: "2Y-G2ebmxCQ", spotify: "66JeNc6CLjJGhYaxm2Hoca",
    related: {
      people: ["caocao", "liubei", "zhugeliang", "xiaoqiao"],
      idioms: ["yangyizhifu", "laojifuli", "biroufusheng"],
      stories: ["dano-chuyi", "baozhu-bamboo", "tusu-jiaobai-wine", "caorui-calendar"]
    }
  },
  {
    code: "MV08", type: "mv", label: "趙雲主題曲", status: "published", person: "zhaoyun",
    title: "「七進七出」趙雲主題曲 MV",
    question: "一進一出、七進七出！星期一到星期天，守護在你的身邊！",
    lesson: "",
    desc: "趙雲主題曲《七進七出》！從長坂坡十萬大軍包圍，到景山曹操急喊「別放冷箭」，再到錄音室裡聊信念——真正的高手從不把功勞掛在嘴邊，而是把每個託付準時完美兌現，不管白天黑夜、使命必達！",
    date: "2026-12-30", length: "3:00",
    youtube: "GKDbIkqeu_4", spotify: "",
    related: {
      people: ["zhaoyun", "caocao", "zhugeliang", "xiaoqiao", "liushan"],
      idioms: ["yishendan"],
      stories: ["qijin", "caocao-jingshan-lengjian", "changban"]
    }
  },
  {
    code: "CY03", type: "sp", status: "published", person: "",
    title: "三國成語大追緝③",
    question: "老當益壯根本不是說黃忠？抓出國語考卷最容易連錯的三國原廠與前朝冒牌成語！",
    lesson: "真正的志氣不是年少時喊喊而已，而是永遠別妄自菲薄、不沉溺在安逸的『髀肉復生』裡，隨時都能保有一顆『志在千里』的好奇心！",
    desc: "《三國成語大追緝》第三集一次追緝六個小學考卷與作文高頻成語：「三顧茅廬」「髀肉復生」「老驥伏櫪，志在千里」「妄自菲薄」原來都是《三國志》與曹操、諸葛亮親筆原創的正品；最後現場捉拿兩個常被誤認成三國出產的「前朝大前輩成語」——東漢馬援「老當益壯」與春秋養由基「百步穿楊」！",
    date: "2026-12-29", length: "17:54",
    youtube: "fZPrTdzu9T4", spotify: "5F1tmwBOTPIaPGBY2f2dJs",
    related: {
      people: ["liubei", "zhugeliang", "caocao", "huangzhong", "zhangfei"],
      idioms: ["biroufusheng", "laojifuli", "wangzifeibo", "sangu", "laodangyizhuang", "baibuchuanyang"],
      stories: ["biroufusheng-original", "laoji-wangzi-original", "laodang-baibu-era", "sangu"]
    }
  },
  {
    code: "TK03", type: "sp", status: "published", person: "",
    title: "三國黑科技③",
    question: "戰船上竟然能蓋城樓跑馬？揭開三國時代的超級木造巨艦與水戰工程！",
    lesson: "真正的破浪本事，不是造出一艘嚇唬別人的無敵巨輪，而是懂得分工合作、善用大自然的力量去拆解攔路鐵鎖，並在每次航行中誠實補齊還不夠穩固的那一塊木板！",
    desc: "《三國黑科技》第三集由諸葛亮與黃月英把實驗桌搬到長江邊，開箱三國水上工程奇蹟！從樓船・蒙衝・鬥艦・走舸的艦隊分工、王濬「方百二十步」可馳馬的連舫巨艦與孫權「長安」樓船、草人木筏破鐵錐與麻油巨炬燒斷「鐵鎖橫江」、東漢陶船分艙到宋代成熟水密隔艙真相，到沒有羅盤時衛溫與諸葛直如何看風候星象遠航夷洲！",
    date: "2026-12-28", length: "18:17",
    youtube: "1iZlgJI2B64", spotify: "51LcAUOBxTEQ6bsqVTrN8P",
    related: {
      people: ["zhugeliang", "huangyueying", "sunquan", "zhouyu"],
      idioms: ["tiesuohengjiang"],
      stories: ["chibi-mengchong", "wangjun-tiesuo", "shuimi-gecang", "weiwen-yizhou"]
    }
  },
  {
    code: "EP15", type: "ep", status: "published", person: "guojia",
    title: "郭嘉來作客",
    question: "「他在，曹操就不會輸掉赤壁？」讓曹操懷念一輩子的 38 歲天才軍師郭嘉！",
    lesson: "看事情比大家快一步、看出對手盲點時，怎麼把難聽的真話講到老闆與團隊心坎裡。",
    desc: "三十八歲就病逝的天才軍師郭嘉來作客！從早年北見袁紹看出其「好謀無決」轉投曹操、建安二年提出「十勝十敗論」、遠征烏桓主張「留輜重、兵貴神速」奇襲柳城，到「遺計定遼東」是不是演義神秘錦囊與赤壁若郭嘉在曹操會不會輸，一起聽天才軍師郭嘉親自說真話！",
    date: "2026-12-25", length: "20:24",
    youtube: "ghxq47HLSN0", spotify: "0fXg4fWonyrg5nJ5QAc5dV",
    related: {
      people: ["guojia", "caocao"],
      idioms: ["bingguishensu", "haomouwujue"],
      stories: ["guojia-yiji-liaodong", "guojia-shisheng", "guojia-wuhuan", "guojia-chenqun", "bailangshan-yiyu"]
    }
  },
  {
    code: "QA03", type: "sp", label: "聽眾問答", status: "published", person: "",
    title: "聽眾問答番外篇③",
    question: "戰場真的有單挑 50 回合？「八十萬大軍」灌水了多少？關羽刮骨療毒不是華佗？",
    lesson: "真正的厲害，不是嘴上喊出嚇人的大數字或孤身硬撐單挑，而是看穿虛張聲勢、守住團隊暗號，在最困難的時刻依然咬牙冷靜把傷痛扛過去！",
    desc: "QA03 聽眾問答第三集！點播台被「戰場軍事好奇寶寶」攻佔，五道看三國電影與遊戲前必讀的戰場問題一次問清楚：雲梯、霹靂車與守城真的會倒熱油嗎？三國人口戶籍與赤壁「八十萬大軍」灌水了多少？正史真的有大將騎馬單挑五十回合嗎？古代夜襲怎麼分辨敵我？關羽刮骨療毒真的是一邊下棋、由華佗動刀嗎？",
    date: "2026-12-24", length: "19:17",
    youtube: "ObswJRoiiUA", spotify: "4igheBBGhGnQ841iuTlFwT",
    related: {
      people: ["guanyu", "caocao", "zhouyu", "sunquan", "lvbu", "zhugeliang"],
      idioms: ["guaguliaodu", "xianmeijizou"],
      stories: ["piliche-hot-oil", "sanguo-population-army", "guagu-huatuo-timeline", "battlefield-duel-50", "night-raid-signals", "chibi-800k", "guagu"]
    }
  },
  {
    code: "MV07", type: "mv", label: "劉備主題曲", status: "published", person: "liubei",
    title: "「三顧茅廬」劉備主題曲（聖誕爵士版）MV",
    question: "別急、翼德，我們再等一等吧！大雪紛飛，吹不冷這份真誠的心呀！",
    lesson: "",
    desc: "劉備主題曲《三顧茅廬（聖誕爵士版）》！在充滿節慶鐘聲與冬日暖光的季節，跟著劉備、關羽、張飛一起踏雪走進隆中山林——從三弟氣得直跺腳、史官考據《三國志》「凡三往，乃見」其實沒有寫大雪，到竹林爐火旁的如魚得水。真正的專家與好夥伴，靠的從來不是命令或金銀，而是真心相待的誠意！",
    date: "2026-12-23", length: "3:15",
    youtube: "MKJewD3chdk", spotify: "",
    related: {
      people: ["liubei", "zhugeliang", "guanyu", "zhangfei", "xiaoqiao"],
      idioms: ["sangu", "yushui", "longzhongdui"],
      stories: ["sangu", "yushui-original", "longzhongdui-27"]
    }
  },
  {
    code: "SP05", type: "sp", status: "published", person: "",
    title: "2026 誰最像三國人物？",
    question: "WBC 逆轉勝、徒手攀 101、台股雲霄飛車的年終盤點！",
    lesson: "看熱鬧時不追高，逆風時不認輸，面對高牆前先把準備練滿；用三國千年的冷靜智慧，去寫下屬於你自己的下一個逆轉好故事！",
    desc: "2026 年最熱血的四個大事件，到底最像三國哪一場名場面？WBC 中華隊睽違 20 年擊敗韓國對照「赤壁之戰」、霍諾德 91 分鐘徒手攀上台北 101 對照「單刀赴會」、台股五萬點雲霄飛車對照「官渡之戰」、魏哲家入選《時代》百大最具影響力人物對照「隆中對」，頒出四座三國年終大獎，再用史實小提醒驗收三國考據！",
    date: "2026-12-22", length: "22:09",
    youtube: "qgKv2IJUcUk", spotify: "0TM9zwnf5IApvT7hOeUgYC",
    related: {
      people: ["zhugeliang", "caocao", "zhouyu", "lusu", "guanyu", "liubei"],
      idioms: ["longzhongdui", "dandaofuhui"],
      stories: ["chibi-800k", "guandu-700k", "longzhongdui-27", "dandaofuhui-host"]
    }
  },
  {
    code: "TK02", type: "sp", status: "published", person: "",
    title: "三國黑科技②",
    question: "1800 年前就有全身麻醉開刀？揭開《三國志》記載的四項古代醫學黑科技！",
    lesson: "真正能救人的醫術不是靠神秘神話或仙丹偏方，而是仔細觀察每個人的真實症狀、敢於動手解決痛點，並對安全與事實永遠保持一顆清醒懷疑的心！",
    desc: "《三國黑科技》第二集由諸葛亮與黃月英開箱三國古代醫學！從神醫華佗「麻沸散」全身麻醉腹部手術與五禽戲、醫聖張仲景《傷寒雜病論》辨證論治、戰場急診室「刮骨去毒」與陳登寄生蟲急診，到魏晉流行卻讓人發熱中毒的「五石散」翻車警告區！",
    date: "2026-12-21", length: "18:52",
    youtube: "GntYkoyRAAw", spotify: "5NaZl5LiDqzsOtxI67STRX",
    related: {
      people: ["zhugeliang", "huangyueying", "guanyu", "caocao"],
      idioms: ["wuqinxi"],
      stories: ["huatuo-mafeisan", "zhangzhongjing-shanghan", "guagu", "wushisan-poison"]
    }
  },
  {
    code: "EP14", type: "ep", status: "published", person: "huangzhong",
    title: "黃忠來作客",
    question: "「定軍山一刀斬掉夏侯淵！」傳奇老將黃忠真的跟關羽搶功勞、還百步穿楊？",
    lesson: "年齡與資歷從來不會幫你決定勝負；只要基本功沒放下，關鍵時刻一出手，全場都會記住你。",
    desc: "被全天下笑「老兵」的黃忠來作客！長沙城外跟關羽打三天、百步穿楊射盔纓，哪幾段是正史、哪幾段是小說特效？從「勇毅冠三軍」、法正一句「可擊矣」定軍山斬夏侯淵，到關羽當眾喊「大丈夫終不與老兵同列」，一起聽傳奇老將黃忠親自說真話！",
    date: "2026-12-18", length: "23:31",
    youtube: "jCygNkJLWwQ", spotify: "4oIIPUH8OwQgQxOYJCfy7u",
    related: {
      people: ["huangzhong", "guanyu", "liubei", "zhugeliang"],
      idioms: ["baibuchuanyang", "laodangyizhuang"],
      stories: ["huangzhong-changsha", "dingjunshan", "guanyu-laobing", "huangzhong-age"]
    }
  },
  {
    code: "CY02", type: "sp", status: "published", person: "",
    title: "三國成語大追緝②",
    question: "「刮目相看」跟「如魚得水」竟是三國原廠成語？小心考卷這兩句冒牌貨！",
    lesson: "成語不是硬背下來的四個字，每個故事都在提醒我們：永遠保有進步的勇氣、找對並肩的夥伴、也做一個表裡如一的真誠高手！",
    desc: "《三國成語大追緝》第二集一次追緝五個國小考卷與作文超高頻成語：「吳下阿蒙・刮目相看」「如魚得水」「司馬昭之心，路人皆知」原來都是《三國志》正史原廠出品！最後現場捉拿兩個常被誤植成三國的「前朝大前輩」——戰國趙括的「紙上談兵」與春秋曹劌的「一鼓作氣」！",
    date: "2026-12-17", length: "19:47",
    youtube: "oV_JXsrBn0Y", spotify: "4gFG4paeKMx4pSQCvqbKdq",
    related: {
      people: ["sunquan", "lusu", "liubei", "zhugeliang", "guanyu", "zhangfei"],
      idioms: ["simazhaozhixin", "zhishangtanbing", "yiguzuoqi", "guamu", "yushui"],
      stories: ["guamu-original", "zhishang-yigu-era", "yushui-original", "simazhao-original"]
    }
  },
  {
    code: "MV06", type: "mv", label: "合唱曲 MV", status: "published", person: "huangyueying",
    title: "「隆中慢時光」諸葛亮・黃月英 合唱曲 MV",
    question: "不用什麼轟轟烈烈的舞台，只要兩個人並肩坐在這片竹海。",
    lesson: "",
    desc: "諸葛亮與黃月英合唱曲《隆中慢時光》！在《三顧茅廬》響起敲門聲之前，隆中竹林的清晨茶香、木牛流馬的靈感笑聲，以及那把親手送出的白羽扇，都是彼此最溫柔的日常。正史《三國志》記載黃承彥主動提親，所謂「阿醜」其實只是外人的嫉妒綽號——真正閃閃發光的頭腦與互相理解的真心，才是一輩子最可愛的默契！",
    date: "2026-12-16", length: "4:08",
    youtube: "hOnWL51i77k", spotify: "",
    related: { people: ["zhugeliang", "huangyueying"], idioms: ["sangu"], stories: ["zhugeliang-yushan", "huang-caikanpei", "muniu-liuma", "huangyueying-name", "sangu"] }
  },
  {
    code: "QA02", type: "sp", label: "聽眾問答", status: "published", person: "",
    title: "聽眾問答番外篇②",
    question: "關羽其實不用青龍偃月刀？貂蟬正史不存在？三國聽眾最想問的 5 大真相！",
    lesson: "歷史不只是課本上背起來的標準答案，當你敢多問一句『為什麼』、把正史跟故事攤開比一比，每一件生活小事都會變成打開世界的大鑰匙！",
    desc: "QA02 聽眾問答第二集！小喬從官網點播台精選五道最高人氣問題一次問清楚：三國人每天吃幾餐、怎麼刷牙？關羽青龍偃月刀與呂布方天畫戟真的存在嗎？貂蟬正史有名字嗎？羽扇綸巾寫的是周瑜還是諸葛亮？赤壁之戰功勞算誰的？",
    date: "2026-12-15", length: "22:16",
    youtube: "4j2Xpl2GuOs", spotify: "5xOGDHy8z0JugZDgLO3V3z",
    related: { people: ["guanyu", "lvbu", "zhouyu", "zhugeliang", "lusu", "xiaoqiao"], idioms: ["yushanguanjin"], stories: ["sanguo-food-brush", "guanyu-qinglongdao", "diaochan-zhenjia", "yushan-guanjin", "tongque-erqiao", "chibi"] }
  },
  {
    code: "TK01", type: "sp", status: "published", person: "",
    title: "三國黑科技①",
    question: "沒有電的年代竟然有全自動水車與連發弩？揭開《三國志》記載的四大古代黑科技！",
    lesson: "真正的發明不是為了變魔術炫耀，而是看懂生活裡最讓人卡住的地方，用簡單好用的巧思替身邊的人省下力氣！",
    desc: "全新系列《三國黑科技》第一集由諸葛亮與黃月英雙主持！開箱曹魏巧匠馬鈞改良翻車・綾機・指南車、諸葛亮損益連弩與木牛流馬、杜詩與韓暨的水排煉鐵，以及蔡侯紙與簡牘並用的過渡時代。",
    date: "2026-12-14", length: "20:52",
    youtube: "AdeYL3VvBd4", spotify: "5fSA7YorEo6qmDtCrUY7G5",
    related: { people: ["zhugeliang", "huangyueying"], idioms: [], stories: ["majun-fanche", "shuipai-hanji", "kongmingdeng-zhenjia", "muniu-liuma"] }
  },
  {
    code: "EP13", type: "ep", status: "published", person: "liushan",
    title: "劉禪來作客",
    question: "被笑扶不起的阿斗，竟然當了 41 年皇帝？",
    lesson: "外人笑你『扶不起』，往往只是還沒看懂你的節奏；不跟別人硬搶風頭，在對的時候信任夥伴、在關鍵時刻保住重要的人，就是最務實的生存智慧。",
    desc: "第十三集來賓是在亂世當了 41 年皇帝、三國在位最久的劉禪！長坂坡劉備真的摔過阿斗嗎？17 歲繼位為何能把政事全交給諸葛亮、諸葛亮走後又怎麼再撐 29 年，直到 263 年降魏後用《樂不思蜀》在洛陽平安善終？",
    date: "2026-12-11", length: "25:08",
    youtube: "RBOpJJBPpfA", spotify: "2o7jin3a0mpE3ch9ibfPfY",
    related: { people: ["liushan", "liubei", "zhugeliang", "zhaoyun"], idioms: ["fubuqideadou", "lebusishu"], stories: ["shuaidou", "liushan-41years", "liushan-lebusishu", "liushan-huanghao"] }
  },
  {
    code: "SB06", type: "sp", status: "published", person: "",
    title: "孫子兵法：火攻篇＋用間篇",
    question: "打仗絕對不能生氣？為什麼十三篇最後一章竟是『情報與間諜課』！",
    lesson: "真正的兵法不是教人愛打架，而是教我們在生氣前先停下來、在迷惘時先查證清楚；用理性和準備，保護自己也保護最重要的人！",
    desc: "《三國別演了 × 孫子兵法》大結局！一次讀懂最後兩篇：第 12 篇〈火攻篇〉的氣象科學、怒不可興師哲學，與第 13 篇〈用間篇〉的五間情報學，替《孫子兵法》十三篇畫下圓滿句點！",
    date: "2026-12-10", length: "18:30",
    youtube: "ir5e_4SZ9xo", spotify: "14FPxByixDfAYlP2kkuBpu",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao", "zhouyu", "liubei", "zhaoyun"], idioms: ["nukeyifuxi", "fanjianji"], stories: ["jiedongfeng", "zhaoyun-quanjian", "sunzi-yongjian", "moshu-hansui", "fenxin"] }
  },
  {
    code: "MV05", type: "mv", label: "魯肅主題曲", status: "published", person: "lusu",
    title: "「拜託別再演」魯肅主題曲 MV",
    question: "溫柔不代表傻瓜，退讓是為了讓整個團隊走得長大！",
    lesson: "",
    desc: "魯肅主題曲《拜託別再演》！老是被《三國演義》演成搓著雙手的老實受氣包？翻開正史《三國志》，魯肅早七年寫出《榻上策》、屋簷下勸孫權抗曹、借南郡嚇得曹操「落筆於地」、益陽單刀赴會問倒關羽——用一首歌替魯子敬平反！",
    date: "2026-12-09", length: "4:18",
    youtube: "4dGQBSzqDWM", spotify: "",
    related: { people: ["lusu", "sunquan", "zhouyu", "zhugeliang", "guanyu"], idioms: ["zhikun", "dandaofuhui"], stories: ["lusu-zhidun", "lusu-quanquan", "lusu-tashangce", "lusu-jiejingzhou", "dandaofuhui-host"] }
  },
  {
    code: "SP04", type: "sp", status: "published", person: "",
    title: "三國版 AI 假新聞與釣魚訊息",
    question: "曹操一招改圖離間馬超，連頂級高手都上當？",
    lesson: "眼睛看到的截圖可能是修出來的，耳朵聽見的謠言可能是編出來的；先冷靜、多查證、不輕易上當，才是保護自己最強的盾牌！",
    desc: "特別企劃 SP04！沒有修圖軟體的兩千年前，三國高手早就玩起假截圖、標題黨與社交工程釣魚：曹操「抹書間韓遂」、赤壁「水軍八十萬」與蔣幹盜書、陸遜謙卑信麻痺關羽「白衣渡江」、黃蓋詐降書火燒赤壁！",
    date: "2026-12-08", length: "15:55",
    youtube: "dmczHSUmRDQ", spotify: "7pXf0NilF46SyQbAy0y0N6",
    related: { people: ["caocao", "guanyu", "luxun", "zhouyu", "zhugeliang"], idioms: ["baiyidujing", "kuroju"], stories: ["moshu-hansui", "jianggan-daoshu", "luxun-xie-guanyu", "huanggai-zhaxiang"] }
  },
  {
    code: "SB05", type: "sp", status: "published", person: "",
    title: "孫子兵法：行軍篇＋地形篇＋九地篇",
    question: "看鳥飛就能抓到埋伏？還有把人逼進『死地』反而贏的心理魔法！",
    lesson: "張開眼睛看懂環境的線索、用愛與原則帶好身邊的夥伴；遇到沒退路的關卡時，勇往直前就能逼出最強大的自己！",
    desc: "《三國別演了 × 孫子兵法》第五集！一次讀懂第 9 篇〈行軍篇〉、第 10 篇〈地形篇〉與第 11 篇〈九地篇〉：從鳥飛灰塵判讀埋伏、馬謖失街亭的紮營禁忌、張遼逍遙津半渡而擊，到「視卒如愛子」與「置之死地而後生」！",
    date: "2026-12-07", length: "20:46",
    youtube: "3K425990T30", spotify: "55qftma3Sa0pI08CcAux5y",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: ["zhizhisidi", "banduerji"], stories: ["masu-jieting", "xiaoyaojin-zhangliao", "pofu-chenzhou"] }
  },
  {
    code: "EP12", type: "ep", status: "published", person: "lusu",
    title: "魯肅來作客",
    question: "被當成好欺負時，怎麼展現真正的格局？",
    lesson: "真正的善良不是沒有底線的妥協，而是看清大局後依然選擇大方，守住原則時卻比誰都堅定；格局夠大，就沒有人能欺負你。",
    desc: "第十二集來賓是諸葛亮最敬佩的東吳頂級戰略家魯肅！從「指囷相贈」三千斛米、早〈隆中對〉七年的《榻上策》、力勸孫權「借荊州」抗曹，到主動約關羽「單刀赴會」——看懂他小事看大局、底線亮劍的真功夫！",
    date: "2026-12-04", length: "17:32",
    youtube: "BqwqaoSntzU", spotify: "4kc74lCrS6Ppi7gf6pgpE4",
    related: { people: ["lusu", "sunquan", "zhouyu", "zhugeliang", "guanyu"], idioms: ["zhikun", "dandaofuhui"], stories: ["lusu-tashangce", "lusu-jiejingzhou", "dandaofuhui-host"] }
  },
  {
    code: "SB04", type: "sp", status: "published", person: "",
    title: "孫子兵法：軍爭篇＋九變篇",
    question: "故意繞遠路反而贏？還有千萬別把對手逼進死胡同！",
    lesson: "搶先一步不靠蠻衝，懂變通、留台階、提前做好準備，才是讓自己從容過關的真正底氣！",
    desc: "《三國別演了 × 孫子兵法》第四集！讀第 7 篇〈軍爭篇〉與第 8 篇〈九變篇〉：從曹操白狼山繞路破烏桓、白馬聲東擊西、張繡追曹軍先敗後勝，看懂「以迂為直」「風林火山」「窮寇勿迫」與未雨綢繆！",
    date: "2026-12-03", length: "13:45",
    youtube: "DowO-t3Ac4g", spotify: "2ARfEWCR3cdgODNYM0ksN1",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: ["yiyuweizhi", "fenglinhuoshan", "qiongkouwupo"], stories: ["bailangshan-yiyu", "fenglin-source", "zhangxiu-zhui"] }
  },
  {
    code: "MV04", type: "mv", label: "小喬主題曲", status: "published", person: "xiaoqiao",
    title: "「假戲說拜拜」小喬主題曲 MV",
    question: "清茶與合約先放一邊，今天假戲通通說拜拜！",
    lesson: "",
    desc: "小喬主題曲《假戲說拜拜》！誰說小喬只能待在江東陪喝茶？清茶與合約先放一邊，小喬拿著麥克風，微笑把歷史課本沒寫的那些秘密全部攤在陽光下！",
    date: "2026-12-02", length: "3:55",
    youtube: "8Ecc6WybNBM", spotify: "",
    related: { people: ["xiaoqiao", "zhouyu"], idioms: [], stories: ["tongque-erqiao", "chibi"] }
  },
  {
    code: "PV02", type: "mv", label: "紙上導覽", status: "published", person: "",
    title: "紙上三國：正史打假大縱走",
    question: "90 秒搭紙雕木牛小火車，環遊 11 個三國史實現場！",
    lesson: "",
    desc: "曹操舉著合約、諸葛亮翻著訪綱、小喬拿著麥克風，搭上紙雕木牛小火車從河北涿郡一路開到陝西五丈原！90 秒帶你繞完 11 站「史官打假」，一次看懂《三國演義》與正史《三國志》的差別。",
    date: "2026-12-02", length: "1:30",
    youtube: "F12B-n0enSw", spotify: "",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: [], stories: ["sanying", "wuchao-raid", "sangu", "qijin", "chibi", "dingjunshan", "muniu-liuma", "qiqin-qizong", "kongcheng"] }
  },
  {
    code: "CY01", type: "sp", status: "published", person: "",
    title: "三國成語大追緝①",
    question: "『畫餅充飢』竟然真是三國正史？抓出考卷最常寫錯的冒牌三國成語！",
    lesson: "每個成語背後都藏著古人真實的人生選擇；多問一句它從哪裡來，背書就不再只是死記四個字，而是看懂一場精彩的人生大戲！",
    desc: "全新特別連載《三國成語大追緝》第一集！一次追緝三個國語考卷與作文超高頻成語：「畫餅充飢」竟然是《三國志》原廠出品？「七步成詩」正史裡找不到？「草木皆兵」主角根本不是三國人！",
    date: "2026-12-01", length: "13:36",
    youtube: "-MmwGkpT6VY", spotify: "32Vd1nUVDTGFyqfeGItVHa",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: ["huabing", "qibuchengshi", "caomujiebing"], stories: ["huabing-zhenjia", "qibuchengshi-zhenjia", "caomujiebing-sanguo"] }
  },
  {
    code: "SB03", type: "sp", status: "published", person: "",
    title: "孫子兵法：兵勢篇＋虛實篇",
    question: "為什麼從山頂滾一顆石頭，力量比一百個大力士還可怕？",
    lesson: "真正的高手不靠蠻力硬撞，而是先練穩基本功、抓住最好的節奏，再把全力集中到最關鍵的那一點！",
    desc: "《三國別演了 × 孫子兵法》第三集！看懂第 5 篇〈兵勢篇〉「以正合，以奇勝」「如轉圓石於千仞之山」與第 6 篇〈虛實篇〉「避實擊虛」「兵形象水」，從定軍山、鄧艾偷渡陰平、夜襲烏巢與韓信背水一戰學會以小搏大！",
    date: "2026-11-30", length: "14:21",
    youtube: "0BUBtyc7y8M", spotify: "1lI3vHWUJpELRlraoarJ9q",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: ["zhengsheng", "bishijixu", "beishuiyizhan"], stories: ["wuchao-raid", "dingjunshan", "yinping-dengai", "jingxing-hanxin"] }
  },
  {
    code: "EP11", type: "ep", status: "published", person: "huangyueying",
    title: "黃月英來作客",
    question: "被貼標籤時，怎麼用實力說話？",
    lesson: "外表只是別人第一眼看到的封面，真正決定你價值的，是你親手寫出來的精彩內容；別被標籤定義，用你的實力與智慧發光。",
    desc: "三國時代最神秘的超級機械發明家黃月英來作客！從求親故事、新婚夜的魯班鎖機關考題，聊到木牛流馬與諸葛連弩；當別人用外表或刻板印象貼你標籤時，怎麼用實力漂亮反擊？",
    date: "2026-11-27", length: "17:56",
    youtube: "HGAvyqrppIk", spotify: "0c9M3PiGWIt23OOERPTeCK",
    related: { people: ["huangyueying", "zhugeliang", "caocao", "xiaoqiao"], idioms: [], stories: ["huang-caikanpei", "huangyueying-name", "muniu-liuma"] }
  },
  {
    code: "MV03", type: "mv", label: "諸葛亮主題曲", status: "published", person: "zhugeliang",
    title: "「空城計」諸葛亮主題曲 MV",
    question: "城樓煮烏龍茶、撥琴弦，冷靜拆解空城計！",
    lesson: "",
    desc: "諸葛亮主題曲《空城計》！城外十萬大軍揚起漫天塵沙，城樓上的諸葛亮卻邊煮烏龍茶邊整理三十卷訪綱，用古典搖滾唱出遇事不慌的冷靜智慧。",
    date: "2026-11-26", length: "4:04",
    youtube: "xBjGoLOFSKg", spotify: "",
    related: { people: ["zhugeliang"], idioms: [], stories: ["kongcheng"] }
  },
  {
    code: "SB02", type: "sp", status: "published", person: "",
    title: "孫子兵法：謀攻篇＋軍形篇",
    question: "不戰而屈人之兵，最高明的贏法",
    lesson: "最高明的勝利，不是把別人打趴在地上，而是讓對手心服口服、讓夥伴願意與你同行；先把自己的實力練到無懈可擊，好運自然會站在你這邊。",
    desc: "《三國別演了 × 孫子兵法》第二集！曹操帶大家看懂《謀攻篇》「上兵伐謀、不戰而屈人之兵」與《軍形篇》「先為不可勝」，從曹劌一鼓作氣與郝昭守陳倉學會先站穩實力再出手。",
    date: "2026-11-25", length: "17:22",
    youtube: "IV3hTYbxZtY", spotify: "1oy3F1bfS1QvlDZFR6QJXJ",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: ["buzhan", "baizhanbudai"], stories: ["chencang-haozhao", "qiqin-qizong", "shezhan"] }
  },
  {
    code: "SP03", type: "sp", status: "published", person: "",
    title: "黃仁勳 11 天驚奇回歸 CEO！",
    question: "古代皇帝被迫退位後，真的還能『王者歸來』嗎？",
    lesson: "真正厲害的團隊，不只要找回能扛大局的核心人物，更要把制度與信任補得比以前更牢；就算主角暫時離席，大家也能穩穩接住每一場考驗！",
    desc: "輝達執行長黃仁勳辭職 11 天後全票回歸 CEO！從明英宗奪門之變、唐中宗神龍政變、拿破崙百日王朝、溥儀 12 天復辟，到司馬懿高平陵之變，看懂「人回來了」為何還要補好規矩。",
    date: "2026-11-24", length: "15:30",
    youtube: "pao8GvnPp7E", spotify: "08JZfZFdSQX31TKstCs7jx",
    related: { people: ["simayi", "caocao", "zhugeliang"], idioms: ["dongshan"], stories: ["duomen", "shenlong", "fupi-12days", "gaopingling"] }
  },
  {
    code: "SB01", type: "sp", status: "published", person: "",
    title: "孫子兵法：始計篇＋作戰篇",
    question: "開打之前，先學會按計算機",
    lesson: "真正的贏家不是靠運氣衝鋒，而是在出發前就把條件算清楚、把時間用在刀口上；多一分準備，就多十分勝算。",
    desc: "《三國別演了 × 孫子兵法》第一集！曹操帶大家讀《始計篇》「道天地將法」與《作戰篇》時間成本，從官渡之戰和孫臏「減灶誘敵」看懂怎麼用算的贏過強敵。",
    date: "2026-11-23", length: "16:09",
    youtube: "M7B5zoL1uu4", spotify: "6BQBAwXKOXVXhwOpJZcWY5",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: ["guisheng", "chubuyi"], stories: ["sunwu-era", "guandu-odds", "sunbin-stove"] }
  },
  {
    code: "QA01", type: "sp", label: "聽眾問答", status: "published", person: "",
    title: "聽眾問答番外篇",
    question: "三國士兵上廁所、赤兔馬吃多少？",
    lesson: "歷史不只是英雄的傳說，更是無數生活智慧的累積；把眼前的每一件小事做好，就是最強大的本事。",
    desc: "QA01 聽眾問答特別企劃！五個歷史課本不寫的生活大難題：軍營廁所怎麼解決？赤兔馬一天吃多少草？沒有手機怎麼傳軍情？盔甲到底有多重？十萬大軍每天吃什麼？",
    date: "2026-11-22", length: "15:08",
    youtube: "SHmXhc9b0YI", spotify: "6XqcxUrFszBvYamOFG9qLu",
    related: { people: ["lvbu", "guanyu", "caocao", "zhugeliang"], idioms: ["liangcao", "zhengedaidan"], stories: ["chitu", "yinfu", "menzhonghuo"] }
  },
  {
    code: "MV02", type: "mv", label: "曹操主題曲", status: "published", person: "caocao",
    title: "「唯才是舉」曹操主題曲 MV",
    question: "西裝筆挺、燙金合約，Disco 節拍唱出唯才是舉！",
    lesson: "",
    desc: "曹操主題曲《唯才是舉》Disco-Funk，西裝筆挺、燙金合約，Disco 節拍唱出唯才是舉。",
    date: "2026-11-20", length: "3:52",
    youtube: "SnFuB_FvTZw", spotify: "",
    related: { people: ["caocao"], idioms: ["weicai"], stories: ["fenxin"] }
  },
  {
    code: "EP10", type: "ep", status: "published", person: "caocao",
    title: "曹操來作客",
    question: "被罵成大反派的人，到底在想什麼？",
    lesson: "每個人心裡都有光明與黑暗兩面；懂得信任別人、給人機會，你就是英雄；一旦被恐懼和多疑控制，就會變成自己最討厭的樣子。",
    desc: "第十集里程碑特別企劃！平時最愛審問別人、動不動就發招募合約的曹操，這次坐上來賓審問椅，接受諸葛亮與小喬聯手發問。",
    date: "2026-11-20", length: "18:10",
    youtube: "0yt0wnfUFz8", spotify: "64yrgZec61MQphmlTgC9GT",
    related: { people: ["caocao"], idioms: [], stories: ["tuxian", "fenxin", "lvboshe", "ningwo"] }
  },
  {
    code: "SP02", type: "sp", status: "published", person: "",
    title: "選舉季特別企劃",
    question: "古代沒有投票箱，怎麼選出好官員？",
    lesson: "真正的選才，看的是品德與實力，而不是交情與標籤；把票投給你想要的生活，你就贏了。",
    desc: "漢朝的察舉制怎麼變調？曹操為什麼喊出「唯才是舉」？九品中正制為什麼變成「上品無寒門，下品無勢族」？科舉和「名落孫山」又是什麼時候才出現的？",
    date: "2026-11-19", length: "13:22",
    youtube: "JQxtwqEa0Wo", spotify: "1NCZ0YJvZOFrGvfaeE2yF7",
    related: { people: ["caocao"], idioms: ["weicai", "shangpin", "mingluo"], stories: ["keju", "xiaolian", "qiuxian", "jiupin"] }
  },
  {
    code: "PV", type: "mv", label: "預告片", status: "published", person: "",
    title: "《三國別演了》頻道預告片",
    question: "曹操問動機，諸葛亮想辦法，小喬問真話！",
    lesson: "",
    desc: "歷史課本太無聊？《三國演義》演得太誇張？一分鐘認識三位主持人和最公正的史官提醒。",
    date: "2026-11-18", length: "1:04",
    youtube: "IdKcLJpr0XE", spotify: "3U9rsxhQf6eN2LRTXnyW7a",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: [], stories: [] }
  },
  {
    code: "EP09", type: "ep", status: "published", person: "luxun",
    title: "陸遜來作客",
    question: "被當成沒經驗的書呆子，怎麼用冷靜證明自己？",
    lesson: "真正的實力，不需要靠大嗓門證明；把委屈化為冷靜，結果自然會替你說話。",
    desc: "五萬兵馬、堅守半年、一把火燒掉劉備的七百里連營——東吳最年輕的大都督，到底憑什麼讓一群老將心服口服？",
    date: "2026-11-18", length: "17:20",
    youtube: "LHsRCTOHJlQ", spotify: "2V2EZyWyvvnTOIZ44jFuhC",
    related: { people: ["luxun", "liubei", "guanyu"], idioms: ["guamu"], stories: ["baizhentu", "huoshao", "anjian"] }
  },
  {
    code: "SP01", type: "sp", status: "published", person: "",
    title: "三國成語故事",
    question: "成語背後的故事，你都知道嗎？",
    lesson: "成語不只是課本裡的四個字，更是古人在關鍵時刻做出的真實選擇；看懂故事的細節，就能找到解決問題的智慧。",
    desc: "望梅止渴、賠了夫人又折兵、樂不思蜀——三位主持人親自下場當說書人，把當年的現場畫面演給大家聽。",
    date: "2026-11-16", length: "13:33",
    youtube: "9JTMe2Ijv40", spotify: "4Pug5nGokJ1kjobk1mWA0s",
    related: { people: ["caocao", "sunquan", "liubei"], idioms: ["wangmei", "peile", "lebusishu"], stories: ["meirenji"] }
  },
  {
    code: "EP08", type: "ep", status: "published", person: "simayi",
    title: "司馬懿來作客",
    question: "別人都在搶第一的時候，懂得沉住氣有多重要？",
    lesson: "真正的贏家，不是跑得最快的人，而是看得最遠、沉得住氣的人。",
    desc: "五丈原對峙，諸葛亮送來一套女人衣服羞辱他，他笑著收下，轉頭就問諸葛亮每天吃幾碗飯。",
    date: "2026-11-16", length: "16:37",
    youtube: "pMlcAaBMCiI", spotify: "4viZXfURQt70YTZcct0g19",
    related: { people: ["simayi", "zhugeliang"], idioms: [], stories: ["kongcheng", "jinguo"] }
  },
  {
    code: "EP07", type: "ep", status: "published", person: "liubei",
    title: "劉備來作客",
    question: "一直失敗又一直重新開始，怎麼讓大家願意陪你走下去？",
    lesson: "只要守住善良與誠信，身邊永遠會有願意陪你重新開始的夥伴。",
    desc: "沒錢、沒兵、沒地盤，把三國諸侯都投靠過一輪，為什麼關張趙諸葛還死心塌地跟著他？",
    date: "2026-11-15", length: "18:39",
    youtube: "kv_yXxfsLis", spotify: "3LEGpIAJ78i0G5FoE9E0I7",
    related: { people: ["liubei", "zhugeliang", "zhangfei"], idioms: ["sangu", "yushui"], stories: ["shuaidou", "bianduyou", "sangu"] }
  },
  {
    code: "EP06", type: "ep", status: "published", person: "sunquan",
    title: "孫權來作客",
    question: "年紀輕輕就要扛大事，別人不服氣怎麼辦？",
    lesson: "真正的領導力，不是要求每個人都畏懼你，而是懂得借重眾人的智慧，並在風浪來臨時，成為大家最安定的依靠。",
    desc: "十八歲接下整個江東，面對一群不服氣的老臣，他拔劍砍斷桌角，決定和曹操一戰。",
    date: "2026-11-15", length: "18:53",
    youtube: "UqBc-oQ9WTo", spotify: "2lF9WLr2JrthaGZmQZKywM",
    related: { people: ["sunquan", "zhouyu"], idioms: [], stories: ["kanan", "shezhan"] }
  },
  {
    code: "EP05", type: "ep", status: "published", person: "zhangfei",
    title: "張飛來作客",
    question: "脾氣一來就忍不住，怎麼學會當情緒的主人？",
    lesson: "真正的強大，不是嗓門比別人大、拳頭比別人硬，而是生氣的時候，依然管得住自己的脾氣。",
    desc: "打仗超勇猛、對大哥二哥超講義氣，但全天下都知道他脾氣超級暴躁。生氣的時候，他心裡到底在想什麼？",
    date: "2026-11-14", length: "16:08",
    youtube: "OiCcrk4KVPU", spotify: "1XcJxtZGeAQwGGsQWDvzLk",
    related: { people: ["zhangfei", "liubei"], idioms: [], stories: ["bianduyou", "duanqiao"] }
  },
  {
    code: "EP04", type: "ep", status: "published", person: "guanyu",
    title: "關羽來作客",
    question: "講信用跟太驕傲，中間的界線到底在哪裡？",
    lesson: "真正的自信，不是覺得自己永遠不會錯，而是在擁有實力的同時，依然懂得尊重別人、聽進提醒。",
    desc: "斬顏良報恩、封金掛印離去、水淹七軍威震華夏，最後卻因為太驕傲大意失荊州。",
    date: "2026-11-13", length: "14:17",
    youtube: "M6FtxI-XIYE", spotify: "1q62LQHd1dP9IMB0JWhsfW",
    related: { people: ["guanyu", "caocao", "luxun"], idioms: ["dayi", "guamu"], stories: ["wuguan", "wenjiu", "guagu"] }
  },
  {
    code: "EP03", type: "ep", status: "published", person: "zhouyu",
    title: "周瑜來作客",
    question: "遇到比自己優秀的人，除了嫉妒還能怎麼辦？",
    lesson: "真正的強大，不是希望別人變弱，而是把別人的優秀當成自己進步的標準。",
    desc: "小說說他嫉妒諸葛亮、氣到吐血，正史卻說他心胸寬廣。赤壁之戰的火，其實是誰放的？",
    date: "2026-11-13", length: "15:42",
    youtube: "4qK4ckDDqHA", spotify: "1ZwQxI52cqMZmqErWZsOGP",
    related: { people: ["zhouyu", "zhugeliang", "xiaoqiao"], idioms: ["jisheng", "gukou"], stories: ["chibi", "caochuan"] }
  },
  {
    code: "EP02", type: "ep", status: "published", person: "lvbu",
    title: "呂布來作客",
    question: "能力很強，就能讓別人重新相信你嗎？",
    lesson: "真正的實力，不只是贏過別人，而是讓人放心把背後交給你。",
    desc: "武藝天下第一，卻換過六次陣營：殺丁原、殺董卓、奪兗州、奪徐州。",
    date: "2026-11-13", length: "12:25",
    youtube: "u_3a21oadMI", spotify: "2PUEFVipU0EQQKqEfZSESp",
    related: { people: ["lvbu", "liubei", "caocao"], idioms: [], stories: ["yuanmen", "sanying"] }
  },
  {
    code: "EP01", type: "ep", status: "published", person: "zhaoyun",
    title: "趙雲來作客",
    question: "真正勇敢的人也會害怕嗎？",
    lesson: "真正的勇敢，不是什麼都不怕，而是知道害怕時，下一步該做什麼。",
    desc: "長坂坡的真實歷史：趙雲保護年幼的劉禪與甘夫人，史書只記了一句話，七進七出又是怎麼來的？",
    date: "2026-11-13", length: "14:31",
    youtube: "aFy2Ny_8ToY", spotify: "2kLcGXsVZnTqnwVrglrFvQ",
    related: { people: ["zhaoyun", "liubei"], idioms: ["yishendan"], stories: ["changban", "qijin"] }
  },
  {
    code: "MV", type: "mv", status: "published", person: "",
    title: "三國別演了｜主題曲 MV",
    question: "曹操打鼓、諸葛亮撫琴、小喬彈琵琶！",
    lesson: "演義很精彩，真相更好玩。",
    desc: "三位主持人登上戲台，一起唱出節目的主題曲。",
    date: "", length: "",
    youtube: "16Z4QY-HXtA", spotify: "",
    related: { people: ["caocao", "zhugeliang", "xiaoqiao"], idioms: [], stories: [] }
  }
];

/* ---------------- 👤 人物 ---------------- */
const PEOPLE = [
  {
    id: "zhaoyun", name: "趙雲", zi: "子龍", faction: "shu", life: "？－229", role: "guest", episode: "EP01",
    tags: ["常山趙子龍", "一身是膽"],
    oneLine: "劉備身邊最可靠的護衛將軍，長坂坡亂軍中保護了年幼的劉禪。",
    history: [
      "長坂坡之戰，劉備拋下妻兒逃走，趙雲抱著年幼的劉禪、保護甘夫人脫險。",
      "漢水之戰，他大開營門、偃旗息鼓，曹軍懷疑有埋伏而退兵，劉備讚他「子龍一身都是膽也」（見《趙雲別傳》）。",
      "個性謹慎，曾勸劉備不要因私怨攻打東吳。"
    ],
    myths: [
      { novel: "長坂坡「七進七出」，斬曹營名將五十餘員。", truth: "史書只記了他保護劉禪的一句話，七進七出是小說加油添醋。" }
    ],
    quizBlurb: "你平常不搶鋒頭，但關鍵時刻最靠得住。你知道害怕，但更知道下一步該做什麼。"
  },
  {
    id: "lvbu", name: "呂布", zi: "奉先", faction: "qun", life: "？－198", role: "guest", episode: "EP02",
    tags: ["人中呂布", "飛將"],
    oneLine: "武藝天下第一，卻因反覆換陣營而失去所有人信任。",
    history: [
      "先殺義父丁原投靠董卓，又和王允合謀殺了董卓。",
      "曾奪取兗州、徐州，最後在下邳被曹操擒住處死。",
      "「轅門射戟」是真的：他一箭射中遠處的戟，化解了劉備與袁術的衝突。",
      "有名馬赤兔，時人說「人中有呂布，馬中有赤兔」。"
    ],
    myths: [
      { novel: "虎牢關「三英戰呂布」，劉關張聯手大戰呂布。", truth: "正史沒有這場戰鬥，是小說創作。" },
      { novel: "張飛罵他「三姓家奴」，還有貂蟬「連環計」。", truth: "這些都出自小說；正史只記載他和董卓的侍女私下往來。" }
    ],
    quizBlurb: "你實力超強、反應超快，但要記得：讓人放心把背後交給你，比贏過別人更重要。"
  },
  {
    id: "zhouyu", name: "周瑜", zi: "公瑾", faction: "wu", life: "175－210", role: "guest", episode: "EP03",
    tags: ["美周郎", "赤壁主帥"],
    oneLine: "赤壁之戰的真正主帥，正史形容他心胸寬大、氣度恢弘。",
    history: [
      "《三國志》說他「性度恢廓」，很能團結人心。",
      "赤壁之戰由他和程普統軍，採納黃蓋的詐降火攻之計，大敗曹操。",
      "精通音樂，演奏有錯一定會回頭看，有「曲有誤，周郎顧」之說。",
      "妻子是小喬；36 歲時在準備攻打益州的途中病逝。"
    ],
    myths: [
      { novel: "嫉妒諸葛亮，被「三氣」後吐血而死，臨終喊「既生瑜，何生亮」。", truth: "全是小說虛構，他是病逝的。" },
      { novel: "草船借箭、借東風都是諸葛亮的功勞。", truth: "火攻是周瑜和黃蓋策劃的；草船借箭的原型是孫權的船。" }
    ],
    quizBlurb: "你很有才華，也懂得欣賞別人的優秀。別人越強，你越想變得更好。"
  },
  {
    id: "guanyu", name: "關羽", zi: "雲長", faction: "shu", life: "？－220", role: "guest", episode: "EP04",
    tags: ["武聖", "萬人敵"],
    oneLine: "重義氣、守信用，卻也因太驕傲而大意失荊州。",
    history: [
      "被曹操俘虜後，在白馬斬顏良報恩，然後「盡封其所賜，拜書告辭」回到劉備身邊。",
      "水淹七軍、擒于禁，威震華夏。",
      "手臂中箭後「刮骨療毒」是真的，還一邊喝酒吃肉談笑。",
      "看不起盟友孫權、與後方守將不和，最後被呂蒙、陸遜偷襲失去荊州。"
    ],
    myths: [
      { novel: "過五關斬六將。", truth: "那六位守關將領在正史中查無此人。" },
      { novel: "溫酒斬華雄、華容道義釋曹操。", truth: "華雄是孫堅斬的；華容道放曹操也是小說創作。" },
      { novel: "幫他刮骨療毒的是華佗。", truth: "史書只說是「醫」，沒寫是誰，華佗當時可能已經過世。" }
    ],
    quizBlurb: "你超講信用、說到做到。要小心的是：再強的人，也要聽得進別人的提醒。"
  },
  {
    id: "zhangfei", name: "張飛", zi: "益德", faction: "shu", life: "？－221", role: "guest", episode: "EP05",
    tags: ["萬人敵", "長坂橋"],
    oneLine: "勇猛過人又講義氣，但脾氣暴躁、對部下缺乏體諒。",
    history: [
      "長坂坡斷後，他據水斷橋，瞪眼橫矛大喊：「身是張益德也，可來共決死！」曹軍沒人敢靠近。",
      "義釋嚴顏：敬佩對方的骨氣而放了他，還待為賓客。",
      "陳壽評他「暴而無恩」，最後被部下范彊、張達殺害。",
      "正史寫作「益德」，小說才寫成「翼德」。"
    ],
    myths: [
      { novel: "張飛怒鞭督郵。", truth: "正史裡動手打督郵的其實是劉備！" }
    ],
    quizBlurb: "你熱血、講義氣、超有行動力！練習在生氣時先深呼吸，你會變得更強大。"
  },
  {
    id: "sunquan", name: "孫權", zi: "仲謀", faction: "wu", life: "182－252", role: "guest", episode: "EP06",
    tags: ["吳大帝", "碧眼兒"],
    oneLine: "十八歲接掌江東，懂得用人，後來成為東吳的開國皇帝。",
    history: [
      "兄長孫策遇刺，臨終交代「內事不決問張昭，外事不決問周瑜」。",
      "赤壁戰前拔刀砍斷桌角：「再有人說要投降，就跟這張桌子一樣！」（《江表傳》）",
      "曹操看到他的軍容讚嘆：「生子當如孫仲謀。」",
      "重用周瑜、魯肅、呂蒙、陸遜，229 年稱帝。"
    ],
    myths: [
      { novel: "諸葛亮「舌戰群儒」「智激孫權」，孫權才決定抗曹。", truth: "是周瑜、魯肅的分析讓孫權下定決心，舌戰群儒是小說加工。" }
    ],
    quizBlurb: "你很年輕就扛起責任，懂得聽大家意見，在關鍵時刻勇敢做決定。"
  },
  {
    id: "liubei", name: "劉備", zi: "玄德", faction: "shu", life: "161－223", role: "guest", episode: "EP07",
    tags: ["蜀漢昭烈帝", "弘毅寬厚"],
    oneLine: "前半生一直打敗仗，卻總能讓頂尖人才死心塌地跟隨。",
    history: [
      "投靠過公孫瓚、陶謙、呂布、曹操、袁紹、劉表，屢敗屢戰。",
      "三顧茅廬是真的：「凡三往，乃見」，終於請到諸葛亮。",
      "陳壽評他「弘毅寬厚，知人待士」；他也會親自上陣，還親手鞭打過督郵。",
      "夷陵之戰被陸遜火燒連營，退回白帝城，臨終託孤給諸葛亮。"
    ],
    myths: [
      { novel: "趙雲救回阿斗，劉備把孩子摔在地上收買人心。", truth: "「摔阿斗」是小說加工。" },
      { novel: "劉關張「桃園三結義」。", truth: "正史說三人「恩若兄弟」，但沒有結拜儀式的記載。" }
    ],
    quizBlurb: "你可能不是最厲害的那個，但你真誠、守信用，大家都願意陪你重新開始。"
  },
  {
    id: "simayi", name: "司馬懿", zi: "仲達", faction: "wei", life: "179－251", role: "guest", episode: "EP08",
    tags: ["沉得住氣", "晉朝奠基者"],
    oneLine: "三國最會沉住氣的人，靠耐心熬過所有對手。",
    history: [
      "五丈原和諸葛亮對峙，堅守不戰，拖垮蜀軍的糧草。",
      "諸葛亮送來女人衣服羞辱他，他照樣冷靜，還問使者諸葛亮吃多少、睡多少。",
      "晚年裝病裝糊塗騙過曹爽，再發動高平陵之變掌握大權。",
      "孫子司馬炎後來建立晉朝，結束三國。"
    ],
    myths: [
      { novel: "被諸葛亮的「空城計」嚇退十五萬大軍。", truth: "當時司馬懿正在千里外討伐孟達，根本不在現場。" }
    ],
    quizBlurb: "你很有耐心、看得很遠。別人急著搶第一，你懂得等待最好的時機。"
  },
  {
    id: "luxun", name: "陸遜", zi: "伯言", faction: "wu", life: "183－245", role: "guest", episode: "EP09",
    tags: ["書生大都督", "火燒連營"],
    oneLine: "被老將看不起的年輕書生，用冷靜和耐心打贏夷陵之戰。",
    history: [
      "寫信給關羽，故意把自己說得很謙卑，讓關羽放鬆戒備，為呂蒙奪荊州鋪路。",
      "夷陵之戰堅守半年不出，等蜀軍疲憊，再用火攻攻破四十多座營寨。",
      "老將們不服，他按著劍說：「僕雖書生，受命主上。」——「書生」是他的自稱。"
    ],
    myths: [
      { novel: "追擊劉備時被諸葛亮的「八陣圖」困住。", truth: "小說虛構；正史是陸遜擔心曹魏偷襲，主動收兵。" }
    ],
    quizBlurb: "就算被看輕，你也不急著辯解，而是冷靜把事情做好，讓結果替你說話。"
  },
  {
    id: "huangyueying", name: "黃月英", zi: "", faction: "shu", life: "生卒不詳", role: "guest", episode: "EP11",
    tags: ["黃夫人", "才堪配", "傳說巧匠"],
    oneLine: "諸葛亮之妻，正史僅稱「黃夫人」，留下一段不看外貌、只重才華的佳話。",
    history: [
      "正史《三國志》未記載她的本名，只稱「黃夫人」或「黃氏」；「黃月英」是後世民間傳說與戲曲賦予她的名字。",
      "《三國志・諸葛亮傳》裴松之注引東晉《襄陽記》記載：名士黃承彥主動對諸葛亮說女兒「黃頭黑色，而才堪配」，諸葛亮欣然迎娶。",
      "當時鄉里編了一首順口溜笑稱「莫作孔明擇婦，正得阿承醜女」，兩人依然成為三國知名的賢伉儷。"
    ],
    myths: [
      { novel: "木牛流馬與連弩的靈感來自她發明的木人推磨、木狗木虎、木牛舌頭防盜鎖。", truth: "正史《三國志》記載木牛流馬與改良「損益連弩」是諸葛亮北伐時主持製造；木人推磨、防盜舌鎖等細節屬於民間傳說與《三國演義》情節。" },
      { novel: "《三國演義》寫她「上通天文，下察地理，凡韜略遁甲諸書，無所不曉」。", truth: "正史對她的才學只用「才堪配」概括，天文地理與兵法細節都是後世小說與民間傳說的延伸。" }
    ],
    quizBlurb: "你不在意別人怎麼貼標籤，習慣用真正的實力與好奇心把難題一一拆解！"
  },
  {
    id: "lusu", name: "魯肅", zi: "子敬", faction: "wu", life: "172－217", role: "guest", episode: "EP12",
    tags: ["指囷相贈", "榻上策", "戰略家"],
    oneLine: "東吳頂級戰略家，看似溫厚大方卻比誰都看清大局，提出「聯劉抗曹」的關鍵藍圖。",
    history: [
      "《三國志・吳書・魯肅傳》記載他「家富於財，性好施與」「思度弘遠，有過人之明」，周瑜缺糧時他曾直接指著三千斛糧倉「指囷相贈」。",
      "西元 200 年與剛接掌江東的孫權「合榻對飲」密談《榻上策》，畫出鼎足江東的戰略藍圖，比諸葛亮〈隆中對〉還早七年。",
      "赤壁戰前力促孫劉結盟，赤壁後又力勸孫權把南郡借給劉備共同抗曹，曹操聽聞時驚得「方作書，落筆於地」。",
      "武藝精湛，早年被袁術追趕時能「引弓射之，矢皆洞貫」追兵盾牌，並非只會搓手的書生；周瑜臨終上書推薦「可以代瑜」（魯肅從未任大都督）。"
    ],
    myths: [
      { novel: "在《三國演義》裡老實受氣，草船借箭與三氣周瑜時常被諸葛亮和周瑜兩頭瞞。", truth: "這是小說為了襯托周瑜急躁與諸葛亮神機妙算的戲劇設計；正史魯肅極有戰略定見，深受孫權敬重。" },
      { novel: "「單刀赴會」是關羽單槍匹馬去東吳虎穴反客為主，挾持魯肅脫身。", truth: "《三國志》記載西元 215 年是魯肅主動約關羽「各駐兵馬百步上，但諸將軍單刀俱會」，還當面責問到關羽無言以對！" }
    ],
    quizBlurb: "你看事情總是看得比別人更遠一步。平時溫和好相處，遇到原則問題卻比誰都堅定！"
  },
  {
    id: "liushan", name: "劉禪", zi: "公嗣", faction: "shu", life: "207－271", role: "guest", episode: "EP13",
    tags: ["小名阿斗", "樂不思蜀", "在位41年"],
    oneLine: "蜀漢後主，在位 41 年是三國在位最久的皇帝，最後以《樂不思蜀》在洛陽平安善終。",
    history: [
      "小名阿斗，17 歲在 223 年登基成為蜀漢皇帝，把政事交給諸葛亮全權處理（「政事無巨細，咸決於亮」）；諸葛亮過世後又獨自撐了 29 年，在位共 41 年，是三國在位最久的皇帝（《三國志・後主傳》）。",
      "263 年曹魏大軍兵臨成都時開城投降（兒子劉諶哭昭烈廟後自盡）；到洛陽後在司馬昭宴會上說出「此間樂，不思蜀也」與「誠如尊命」，受封安樂縣公，271 年善終，享年 65 歲（《三國志・後主傳》裴注引《漢晉春秋》）。",
      "正史也誠實記錄他的缺點：晚年寵信宦官黃皓，導致朝政失序，是蜀漢後期的一大問題（《三國志・後主傳》）。"
    ],
    myths: [
      { novel: "長坂坡趙雲救回阿斗時，劉備氣得把嬰兒摔在地上說「為汝這孺子，幾損我一員大將」。", truth: "《三國志・趙雲傳》只寫趙雲「身抱弱子，保護甘夫人，皆得免難」，摔孩子情節是《三國演義》加上去的。" },
      { novel: "劉禪被後世當成什麼都不懂、只想吃喝玩樂的「扶不起的阿斗」。", truth: "他晚年寵信黃皓確實有過失，但能信任諸葛亮、諸葛亮過世後又穩住政局 29 年、並在亡國後保住性命善終，其實有務實的生存智慧。" }
    ],
    quizBlurb: "你不愛跟人硬搶風頭，但比誰都看清自己的節奏；懂得信任可靠的夥伴，關鍵時刻也能用低調與冷靜保住重要的人。"
  },
  {
    id: "huangzhong", name: "黃忠", zi: "漢升", faction: "shu", life: "？－220", role: "guest", episode: "EP14",
    tags: ["定軍山", "勇毅冠三軍", "剛侯"],
    oneLine: "蜀漢傳奇老將，在定軍山一戰親手斬下曹魏名將夏侯淵，從不讓年齡限制自己。",
    history: [
      "《三國志・黃忠傳》記載，原本韓玄舉郡歸降後黃忠隨劉備入蜀，「忠常先登陷陣，勇毅冠三軍」。",
      "建安二十四年（219 年）正月定軍山之戰，法正見夏侯淵分兵修鹿角喊「可擊矣」，黃忠「推鋒必進，勸率士卒，金鼓振天，歡聲動谷，一戰斬淵」（夏侯淵官職為征西將軍，非大都督）。",
      "劉備封關羽為前將軍、黃忠為後將軍時，關羽曾說「大丈夫終不與老兵同列」，經費詩勸說後才接受（《三國志・費詩傳》）。",
      "正史並未記載黃忠確切出生年與「七十歲」；西元 220 年病逝，追諡剛侯。"
    ],
    myths: [
      { novel: "長沙城外與關羽大戰三天不分勝負、弓箭「百步穿楊」只射落關羽盔纓，魏延還殺了韓玄。", truth: "正史《三國志・黃忠傳》完全沒有長沙戰關羽、射盔纓或魏延殺韓玄的記載；「百步穿楊」典出春秋神箭手養由基，比三國早七百多年。" },
      { novel: "黃忠常自稱「老當益壯」或被寫成七十歲老將軍。", truth: "正史沒寫黃忠確切幾歲；「老當益壯」出自東漢馬援（《後漢書・馬援傳》），不是黃忠的原話。" }
    ],
    quizBlurb: "你不靠虛名或嘴上功夫搶鋒頭，而是默默把基本功練到最好；只要關鍵時刻到來，一出手就能讓全場驚嘆！"
  },
  {
    id: "guojia", name: "郭嘉", zi: "奉孝", faction: "wei", life: "170－207", role: "guest", episode: "EP15",
    tags: ["軍祭酒", "十勝十敗", "兵貴神速"],
    oneLine: "曹操最信任的天才軍師，官至軍祭酒、受封洧陽亭侯，主張「兵貴神速」奇襲烏桓，可惜 38 歲英年早逝。",
    history: [
      "早年北見袁紹，看出其「好謀無決」而離開；後經荀彧舉薦入仕曹操，官至軍祭酒，受封洧陽亭侯（《三國志・郭嘉傳》）。",
      "建安二年（197 年）提出「十勝十敗」說分析曹袁優劣，比官渡之戰早了三年（《三國志・郭嘉傳》裴松之注引《傅子》）。",
      "建安十二年（207 年）遠征烏桓時，斷言劉表不敢讓劉備襲許都，並主張「留輜重、兵貴神速」奇襲柳城，在嚮導田疇帶領下鑿山開路（《三國志・郭嘉傳》）。",
      "陳群曾「數廷訴嘉」（出自《郭嘉傳》，非《陳群傳》），曹操卻依然賞識他；郭嘉建安十二年還師途中病逝，年三十八歲（《三國志・郭嘉傳》）。"
    ],
    myths: [
      { novel: "郭嘉病逝前留下神秘錦囊「遺計定遼東」，讓公孫康自動斬下袁尚、袁熙首級。", truth: "遼東沒有「遺計」！「緩之使自相圖」是曹操自己的判斷——「吾方使康斬送尚、熙首，不煩兵矣」，九月引兵自柳城還，當月公孫康就斬尚、熙送首（《三國志・郭嘉傳》《武帝紀》）。" },
      { novel: "官渡之戰前夕才提出「十勝十敗論」，且遠征烏桓時一路都缺水忍飢。", truth: "「十勝十敗」說見於《郭嘉傳》裴注引《傅子》，實際提出於建安二年（197 年），比官渡之戰早了三年；「沙地缺水忍飢」則是遠征烏桓還師途中的事。" }
    ],
    quizBlurb: "你看事情總是比大家快一步，總能在關鍵時刻指出團隊沒注意到的盲點；你不拘小節卻洞察人心，總能把直率的建議說進別人心坎裡！"
  },
  {
    id: "sunce", name: "孫策", zi: "伯符", faction: "wu", life: "175－200", role: "guest", episode: "EP16",
    tags: ["孫郎", "平定江東", "神亭嶺"],
    oneLine: "東吳第一代創業者，二十出頭靠父兄舊部渡江打下江東基業，26 歲遇刺英年早逝，臨終託孤弟弟孫權。",
    history: [
      "父親孫堅歿後投靠袁術，後領父舊部千餘人及舅父吳景、從兄孫賁兵力渡江，與周瑜協力數年間平定江東數郡，獲曹操嘆「猘兒難與爭鋒也」（《三國志・吳書・孫破虜討逆傳》）。",
      "《三國志・太史慈傳》載神亭嶺孫策率十三從騎突遇太史慈，孫策奪得太史慈手戟、太史慈奪得孫策兜鍪；後於勇里俘獲太史慈，親解其縛並放他一人去招撫舊部，太史慈隔日中午準時歸營。",
      "建安五年（200 年）輕騎出獵甩開護衛，遭前吳郡太守許貢門客刺傷面頰，創劇不治逝世，年僅二十六歲（《三國志・孫破虜討逆傳》）。",
      "臨終傳位於十八歲（虛歲十九）之弟孫權，留下「舉賢任能，各盡其心，以保江東，我不如卿」及「公等善相吾弟」的託孤之言（《三國志・孫破虜討逆傳》）。"
    ],
    myths: [
      { novel: "《三國演義》稱他「小霸王」，並寫他殺道士于吉後，鏡中出現于吉鬼魂索命而被嚇死。", truth: "正史稱他「孫郎」，「小霸王」是演義讚詩的叫法；「鏡中鬼魂」出自志怪小說《搜神記》，《江表傳》僅寫策殺于吉、縣首於市，陳壽《三國志》正文未載于吉一事，孫策實為遭許貢門客暗箭重傷不治而逝。" },
      { novel: "臨終交代弟弟孫權「內事不決問張昭，外事不決問周瑜」。", truth: "這句名言出自《三國演義》第二十九回；正史《三國志》記載的託孤原文是「舉賢任能，各盡其心，以保江東，我不如卿」與「公等善相吾弟」。" }
    ],
    quizBlurb: "你衝勁十足、敢在大家猶豫時先跨出第一步，而且懂得用人不疑、收服人才的心！記得衝得快時也要留神身邊的提醒，把背後的團隊守穩，熱情就能走得更長遠。"
  },
  {
    id: "caocao", name: "曹操", zi: "孟德", faction: "wei", life: "155－220", role: "host", episode: "EP10",
    tags: ["主持人", "唯才是舉", "詩人"],
    oneLine: "節目主持人之一。統一北方的政治家、軍事家，也是傑出的詩人。",
    history: [
      "二十歲時被推舉為「孝廉」，開始當官（《三國志・武帝紀》）。",
      "多次下《求賢令》，主張「唯才是舉」，不看出身只看能力。",
      "官渡之戰以少勝多打敗袁紹，統一北方。",
      "赤壁之戰敗給孫劉聯軍。",
      "寫下〈短歌行〉〈觀滄海〉等名作，「對酒當歌，人生幾何」就是他的句子。"
    ],
    myths: [
      { novel: "說出「寧教我負天下人，休教天下人負我」。", truth: "史料原句是「寧我負人，毋人負我」，而且只見於注引的野史，小說把它放大改寫了。" }
    ],
    quizBlurb: "你眼光精準、愛才惜才，看到有能力的人就想拉進團隊！"
  },
  {
    id: "zhugeliang", name: "諸葛亮", zi: "孔明", faction: "shu", life: "181－234", role: "host", episode: "",
    tags: ["主持人", "臥龍", "蜀漢丞相"],
    oneLine: "節目主持人之一。蜀漢丞相，以〈隆中對〉和〈出師表〉聞名。",
    history: [
      "劉備三顧茅廬，他提出〈隆中對〉，規劃天下三分。",
      "劉備說：「孤之有孔明，猶魚之有水也。」",
      "治理蜀漢賞罰分明，多次北伐，最後病逝於五丈原。"
    ],
    myths: [
      { novel: "草船借箭、借東風、空城計、七星燈續命。", truth: "這些都是小說為了突顯他的神機妙算而創作的。" }
    ],
    quizBlurb: "你喜歡把事情想清楚、規劃周全，是大家最信任的軍師。"
  },
  {
    id: "xiaoqiao", name: "小喬", zi: "", faction: "wu", life: "生卒不詳", role: "host", episode: "",
    tags: ["主持人", "周瑜之妻"],
    oneLine: "節目主持人之一。正史只留下一句「瑜納小橋」，連本名都不知道。",
    history: [
      "《三國志・周瑜傳》記載：孫策娶大喬，周瑜娶小喬。",
      "史書原本寫作「橋」，後人才寫成「喬」。",
      "唐朝杜牧寫「銅雀春深鎖二喬」，宋朝蘇軾寫「遙想公瑾當年，小喬初嫁了」。"
    ],
    myths: [
      { novel: "曹操發動赤壁之戰，是為了搶二喬。", truth: "這是小說和詩人的想像，正史沒有這種說法。" }
    ],
    quizBlurb: ""
  }
];

/* ---------------- 📖 成語 / 名句 ---------------- */
const IDIOMS = [
  {
    id: "wangmei", word: "望梅止渴", sourceType: "other", source: "《世說新語》",
    meaning: "用空想來安慰自己，暫時滿足願望。",
    story: "曹操行軍時找不到水，士兵口渴得走不動。曹操說：「前面有一大片梅林，梅子又酸又甜！」士兵一聽口水直流，撐到了有水源的地方。",
    example: "考試前一直想著放假要去哪裡玩，簡直是望梅止渴。",
    people: ["caocao"], episode: "SP01"
  },
  {
    id: "peile", word: "賠了夫人又折兵", sourceType: "novel", source: "《三國演義》",
    meaning: "想占便宜，結果不但沒得到，反而損失更多。",
    story: "孫權想用妹妹當誘餌把劉備騙來扣留，換回荊州，沒想到劉備娶了孫夫人還平安脫身，追兵也被打敗。正史中孫劉聯姻是真的，但美人計、錦囊、甘露寺相親都是小說虛構。",
    example: "他想偷懶抄作業，結果被老師抓到還要重寫兩次，真是賠了夫人又折兵。",
    people: ["sunquan", "liubei"], episode: "SP01"
  },
  {
    id: "lebusishu", word: "樂不思蜀", sourceType: "history", source: "《三國志》注引《漢晉春秋》",
    meaning: "形容快樂得忘了回家，或忘了根本。",
    story: "蜀漢滅亡後，劉禪被帶到洛陽。司馬昭問他：「很想念蜀國吧？」劉禪說：「此間樂，不思蜀。」",
    example: "表弟到遊樂園玩得樂不思蜀，叫了好幾次都不肯回家。",
    people: ["liushan", "liubei"], episode: "SP01"
  },
  {
    id: "sangu", word: "三顧茅廬", sourceType: "history", source: "《三國志・諸葛亮傳》、〈出師表〉",
    meaning: "誠心誠意地一再邀請。",
    story: "劉備想請諸葛亮出山，前後去了三次才見到他。諸葛亮在〈出師表〉也寫：「先帝……三顧臣於草廬之中。」",
    example: "社長三顧茅廬，終於請到學姐回來指導社團。",
    people: ["liubei", "zhugeliang"], episode: "EP07"
  },
  {
    id: "yushui", word: "如魚得水", sourceType: "history", source: "《三國志・諸葛亮傳》",
    meaning: "遇到和自己非常投合的人或環境。",
    story: "劉備和諸葛亮越來越親近，關羽張飛不太高興。劉備說：「孤之有孔明，猶魚之有水也。」",
    example: "他轉到美術班後如魚得水，每天都很開心。",
    people: ["liubei", "zhugeliang"], episode: "EP07"
  },
  {
    id: "yishendan", word: "一身是膽", sourceType: "history", source: "《三國志》注引《趙雲別傳》",
    meaning: "形容膽量極大、非常勇敢。",
    story: "漢水之戰，趙雲大開營門、偃旗息鼓，曹軍以為有埋伏而退。劉備隔天去看，讚嘆：「子龍一身都是膽也。」",
    example: "消防員衝進火場救人，真是一身是膽。",
    people: ["zhaoyun"], episode: "EP01"
  },
  {
    id: "guamu", word: "刮目相看", sourceType: "history", source: "《三國志》注引《江表傳》",
    meaning: "別人已經進步了，要用新的眼光看待他。",
    story: "呂蒙原本不愛讀書，在孫權勸說下發憤苦讀。魯肅和他聊天後大吃一驚，呂蒙說：「士別三日，即更刮目相待。」後來呂蒙和陸遜聯手奪下荊州。",
    example: "他暑假每天練琴，開學後的表演讓大家刮目相看。",
    people: ["sunquan", "guanyu", "luxun"], episode: "EP04"
  },
  {
    id: "dayi", word: "大意失荊州", sourceType: "other", source: "俗語（由史實而來）",
    meaning: "因為粗心大意而造成重大失敗。",
    story: "關羽北上攻打樊城，看不起東吳，後方防備鬆懈，被呂蒙「白衣渡江」偷襲，丟了荊州。",
    example: "最後一題以為很簡單沒檢查，結果大意失荊州。",
    people: ["guanyu", "luxun"], episode: "EP04"
  },
  {
    id: "jisheng", word: "既生瑜，何生亮", sourceType: "novel", source: "《三國演義》第五十七回",
    meaning: "感嘆有了自己，為什麼還要有一個比自己更強的對手。",
    story: "小說寫周瑜被諸葛亮三次氣到，臨死仰天長嘆這句話。但正史中周瑜心胸寬廣，是在準備出兵時病逝的。",
    example: "（使用時要知道：這句話是小說幫周瑜「加的台詞」喔！）",
    people: ["zhouyu", "zhugeliang"], episode: "EP03"
  },
  {
    id: "gukou", word: "周郎顧曲", sourceType: "history", source: "《三國志・周瑜傳》",
    meaning: "形容精通音樂、懂得欣賞。",
    story: "周瑜年輕時就精通音樂，就算喝了酒，聽到演奏有錯也一定會回頭看，當時人說：「曲有誤，周郎顧。」",
    example: "音樂老師一聽就知道哪裡彈錯，真有周郎顧曲的本事。",
    people: ["zhouyu"], episode: "EP03"
  },
  {
    id: "weicai", word: "唯才是舉", sourceType: "history", source: "曹操〈求賢令〉（《三國志・武帝紀》）",
    meaning: "只要有才能，就推舉任用，不看出身和名聲。",
    story: "西元 210 年，曹操發布〈求賢令〉，說「唯才是舉，吾得而用之」。後來他又多次下令：就算名聲不完美，只要有真本事，都歡迎來魏國做事。在重視家世的漢末，這是很大膽的人才政策。",
    example: "選班級幹部應該唯才是舉，而不是只投給好朋友。",
    people: ["caocao"], episode: "SP02"
  },
  {
    id: "shangpin", word: "上品無寒門，下品無勢族", sourceType: "history", source: "《晉書・劉毅傳》",
    meaning: "好評價全給了名門世家，出身平凡的人再優秀也很難出頭。",
    story: "曹丕當上皇帝時，採用陳群的建議設立「九品中正制」，由中正官把人才評成九個等級。本來是想公平選才，後來評等越來越看家世。西晉大臣劉毅批評：「上品無寒門，下品無勢族。」",
    example: "如果比賽只看你爸媽是誰，那就變成「上品無寒門，下品無勢族」了。",
    people: ["caocao"], episode: "SP02"
  },
  {
    id: "mingluo", word: "名落孫山", sourceType: "other", source: "宋・范公偁《過庭錄》",
    meaning: "考試或選拔沒有被錄取。",
    story: "宋朝有個叫孫山的人去考試，排在錄取榜的最後一名。同鄉託他帶兒子一起去考，回來問結果，孫山說：「解名盡處是孫山，賢郎更在孫山外。」意思是：榜單最後一名是我，你兒子在我後面——沒考上。這是宋朝的故事，跟三國沒有關係喔！",
    example: "他這次科展名落孫山，但決定明年再挑戰。",
    people: [], episode: "SP02"
  },
  {
    id: "liangcao", word: "兵馬未動，糧草先行", sourceType: "other", source: "俗語（古代兵法常理）",
    meaning: "出兵打仗前必須先準備並運送糧食與物資；做事前先把後勤和準備工作做好。",
    story: "軍隊行軍前要由輜重部隊押運糧草。漢末士兵隨身攜帶的乾糧叫「糗糧（炒麵）」，是把小麥或小米炒熟磨粉，加冷水攪成糊就能吞下；大軍駐紮、糧車趕到時，火頭軍才煮小米飯、燉豆子或醃肉。官渡之戰曹操燒掉袁紹在烏巢的糧草，袁軍還沒被正面打垮就潰散了。",
    example: "舉辦校外教學前要先確認便當、飲水和路線，「兵馬未動，糧草先行」才不會手忙腳亂。",
    people: ["caocao"], episode: "QA01"
  },
  {
    id: "zhengedaidan", word: "枕戈待旦", sourceType: "other", source: "《晉書・劉琨傳》",
    meaning: "枕著兵器等待天亮，形容時刻保持戒備、不敢鬆懈。",
    story: "漢末三國士兵的鐵製札甲重達二十多公斤，在後方安全時可以脫下休息；但進入前線交戰區隨時可能被夜襲，就必須穿戴全套盔甲、抱著武器坐著打盹，連鞋子都不能脫。後來《晉書》記錄劉琨寫信說自己「枕戈待旦」，成為形容戰備警戒的成語。",
    example: "明天就是決賽了，我們今晚把資料檢查好、枕戈待旦，全力以赴！",
    people: ["zhaoyun", "zhugeliang"], episode: "QA01"
  },
  {
    id: "guisheng", word: "兵貴勝，不貴久", sourceType: "other", source: "《孫子兵法・作戰篇》",
    meaning: "打仗與做事重點在迅速達成目標、解決問題，最忌拖延過久消耗資源與士氣。",
    story: "《孫子兵法・作戰篇》幫軍隊算了一筆帳：十萬大軍每天糧草、車馬維修消耗龐大，戰事拖久了士兵疲憊、物價大漲，再強的國家也會被拖垮，因此強調「兵貴勝，不貴久」。",
    example: "複習功課最怕拖延，專心把題目一次弄懂，「兵貴勝，不貴久」，就能早點去休息。",
    people: ["caocao"], episode: "SB01"
  },
  {
    id: "chubuyi", word: "攻其無備，出其不意", sourceType: "other", source: "《孫子兵法・始計篇》",
    meaning: "趁對手還沒防備、沒有預料到的時候行動，就能掌握主動權（也常說「出其不意，攻其不備」）。",
    story: "孫武在《始計篇》提醒「兵者，詭道也」，打仗要先「計算」對手的弱點，強的時候假裝弱、近的時候讓對方以為還遠，「攻其無備，出其不意」才不會跟人硬碰硬。",
    example: "我們隊伍調整了傳球戰術，趁對手還在觀察時攻其無備，一下子就先馳得點。",
    people: ["caocao", "zhugeliang"], episode: "SB01"
  },
  {
    id: "dongshan", word: "東山再起", sourceType: "history", source: "《晉書・謝安傳》",
    meaning: "原本退隱或失勢的人，經過沉潛等待後，再次回到重要職位、重新站上舞台。",
    story: "東晉名相謝安年輕時辭官隱居在會稽東山，大家都在等他出山幫忙。後來國家面臨危機，他重新擔任宰相，並在淝水之戰帶領東晉以少勝多，留下「東山再起」這句成語。",
    example: "他在這次比賽失利後沒有放棄，花半年重新調整節奏，明年果然東山再起拿下冠軍！",
    people: ["simayi"], episode: "SP03"
  },
  {
    id: "buzhan", word: "不戰而屈人之兵", sourceType: "history", source: "《孫子兵法・謀攻篇》",
    meaning: "不用真的動手開打，就能靠溝通、智慧或策略讓對手心服口服、化解衝突。",
    story: "孫武在〈謀攻篇〉寫道「上兵伐謀，其次伐交，其次伐兵，其下攻城」，最高明的贏法是「不戰而屈人之兵，善之善者也」，因為硬碰硬攻城最浪費時間和力氣，贏了也是兩敗俱傷。",
    example: "兩組為了搶教室白板差點吵起來，班長協調輪流使用，真正做到了不戰而屈人之兵。",
    people: ["caocao", "zhugeliang"], episode: "SB02"
  },
  {
    id: "baizhanbudai", word: "知彼知己，百戰不殆", sourceType: "history", source: "《孫子兵法・謀攻篇》",
    meaning: "既了解對手也了解自己，就算經歷一百場考驗也不會陷入危險或失敗（「殆」是危險、失敗，常被誤說成「百戰百勝」）。",
    story: "《孫子兵法・謀攻篇》原文不是「百戰百勝」，而是「知彼知己，百戰不殆」。孫武很務實，知道沒有人能保證次次全贏，但做足功課就能保證自己立於不敗之地。",
    example: "比賽前先把隊友強項和對手打法摸清楚，做到知彼知己，百戰不殆。",
    people: ["caocao", "zhugeliang"], episode: "SB02"
  },
  {
    id: "zhengsheng", word: "以正合，以奇勝", sourceType: "other", source: "《孫子兵法・兵勢篇》",
    meaning: "正面靠紮實的基本功穩住陣腳，再用出其不意的巧招贏得勝利。",
    story: "孫武在〈兵勢篇〉比喻：就像音樂只有五個音階、顏色只有五種原色，卻能變化出聽不完、看不盡的組合。先把「正」的基本功練穩，再變化出「奇」的驚喜，就能在關鍵時刻勝出。",
    example: "籃球比賽先把傳球和防守練穩（「以正合」），關鍵時刻再跑出戰術空檔（「以奇勝」），就能拿下勝利。",
    people: ["caocao", "zhugeliang"], episode: "SB03"
  },
  {
    id: "bishijixu", word: "避實擊虛", sourceType: "other", source: "《孫子兵法・虛實篇》",
    meaning: "避開對手最強硬、防備最嚴密的地方，把力量集中在對方空虛薄弱的關鍵點。",
    story: "《孫子兵法・虛實篇》把用兵比喻成水流：「水之行，避高而趨下；兵之形，避實而擊虛。」水遇到大石頭不會硬撞，而是繞往低窪處流；官渡之戰曹操不去硬攻袁紹主力大營，而是奇襲沒有防備的烏巢糧倉，就是最好的示範。",
    example: "寫考卷不要卡在一道難題上硬耗時間，先把會寫的題目穩穩拿分，再回來專心攻克難題，就是避實擊虛。",
    people: ["caocao", "zhugeliang"], episode: "SB03"
  },
  {
    id: "beishuiyizhan", word: "背水一戰", sourceType: "history", source: "《史記・淮陰侯列傳》",
    meaning: "背後就是河水、沒有退路，比喻在無路可退的絕境中全力拚搏，反敗為勝。",
    story: "西元前 205 年井陘之戰，漢將韓信以少敵多對抗二十萬趙軍，故意把主力部隊排在河岸邊背水列陣，讓士兵因退無可退而拚死迎戰，同時另派兩千輕騎兵繞去拔掉趙軍旗幟，一舉大敗趙軍。戰後韓信引《孫子兵法》「陷之死地而後生，置之亡地而後存」解釋原因。",
    example: "最後一場比賽輸了就淘汰，全隊拿出背水一戰的氣勢互相補位，終於逆轉晉級！",
    people: [], episode: "SB03"
  },
  {
    id: "huabing", word: "畫餅充飢", sourceType: "history", source: "《三國志・魏書・盧毓傳》",
    meaning: "用空想或虛名安慰自己，無法解決實際問題（也提醒大家真才實學比虛名重要）。",
    story: "魏明帝曹叡囑咐吏部尚書盧毓：「選舉莫取有名，名如畫地作餅，不可啖也。」意思是選才別只看虛名，名氣就像地上畫的餅，看得到吃不到。「畫大餅」看似現代職場俗語，源頭正是這句三國正史，提醒我們真才實學比虛名重要。",
    example: "只光說要每天讀書卻不翻開課本，就像畫餅充飢一樣，成績不會自己變好。",
    people: ["caocao"], episode: "CY01"
  },
  {
    id: "qibuchengshi", word: "七步成詩", sourceType: "other", source: "南朝・劉義慶《世說新語・文學》（亦見《三國演義》第七十九回）",
    meaning: "形容文思敏捷、才華出眾，能在極短時間內完成好文章或好詩。",
    story: "曹丕即位後猜忌弟弟曹植、屢遭貶削，《三國志・陳思王植傳》確有記載；但「限七步作詩」在正文與裴注裡都找不到，最早見於南朝《世說新語・文學》，再經《三國演義》渲染。《世說新語》是六句版，與後來流傳的四句版有別：這是後世筆記與小說的名場面，非正史記載。",
    example: "小華寫作速度飛快，題目一出來就文思泉湧，大家都佩服他有七步成詩的本事。",
    people: ["caocao"], episode: "CY01"
  },
  {
    id: "caomujiebing", word: "草木皆兵", sourceType: "other", source: "《晉書・苻堅載記》",
    meaning: "把風吹草動都當成敵兵，形容極度驚慌、疑神疑鬼。",
    story: "西元 383 年淝水之戰，前秦苻堅登壽陽城，望見八公山草木被風吹動，都看成人形士兵，心裡發慌。常被誤以為是《空城計》或赤壁的場面，其實三國在西元 280 年晉滅吳就結束了，淝水之戰晚了一百多年，寫三國主題作文時可別用錯時代喔！",
    example: "看恐怖片看到一半，他連窗簾被風吹動都草木皆兵，嚇得跳起來。",
    people: [], episode: "CY01"
  },
  {
    id: "yiyuweizhi", word: "以迂為直", sourceType: "other", source: "《孫子兵法・軍爭篇》",
    meaning: "有時候故意繞一條比較遠、但沒人防備的路，反而比直衝擁擠的主線更快達成目標。",
    story: "《孫子兵法・軍爭篇》指出「軍爭之難者，以迂為直，以患為利」。西元 207 年曹操北征烏桓，正面大路被大雨淹斷，他採納田疇帶路改走兩百多年無人行走的盧龍塞小路、並依郭嘉建議丟下笨重糧車輕裝急行，繞遠路反而奇襲白狼山成功。",
    example: "假日高速公路大塞車，改走省道雖然距離長一點，卻能「以迂為直」準時抵達外婆家！",
    people: ["caocao"], episode: "SB04"
  },
  {
    id: "fenglinhuoshan", word: "風林火山（其疾如風，其徐如林）", sourceType: "other", source: "《孫子兵法・軍爭篇》",
    meaning: "行動快速像狂風、列陣整齊安靜像森林、進攻猛烈像大火、防守穩固像大山。",
    story: "「風林火山」最早出自《孫子兵法・軍爭篇》原文：「其疾如風，其徐如林，侵掠如火，不動如山，難知如陰，動如雷震。」意思是軍隊該快時要像風、該靜時要像林，每種節奏都收放自如，後來也被日本戰國武將武田信玄借用為軍旗。",
    example: "大隊接力交棒衝刺時要「其疾如風」，站上起跑線等鳴槍時則要「不動如山」。",
    people: ["caocao", "zhugeliang"], episode: "SB04"
  },
  {
    id: "qiongkouwupo", word: "窮寇勿追（窮寇勿迫）", sourceType: "other", source: "《孫子兵法・軍爭篇》",
    meaning: "不要把走投無路的對手逼進絕境，以免對方拚死反撲造成兩敗俱傷。",
    story: "《孫子兵法・軍爭篇》寫「歸師勿遏，圍師必闕，窮寇勿迫」，孫子原文用「迫」字（逼得太緊），後來常說成「窮寇勿追」。包圍或追擊時留一點缺口與台階，對方才有退路、不會死戰到底。",
    example: "同學已經承認錯誤想道歉了，就留個台階給他下，「窮寇勿追」，大家才能和好。",
    people: ["caocao"], episode: "SB04"
  },
  {
    id: "zhikun", word: "指囷相贈", sourceType: "history", source: "《三國志・吳書・魯肅傳》",
    meaning: "指著糧倉相送，形容大方豪爽地幫助真正需要幫忙、值得託付的朋友。",
    story: "周瑜擔任居巢長時帶了幾百人路過向魯肅求糧，魯肅家有兩座各裝三千斛米的大圓倉，他二話不說指著其中一座就全部送給周瑜！兩人從此成為生死之交。",
    example: "朋友為了趕校刊作品缺器材，他立刻把自己整套工具借出，非常有指囷相贈的義氣。",
    people: ["lusu", "zhouyu"], episode: "EP12"
  },
  {
    id: "dandaofuhui", word: "單刀赴會", sourceType: "history", source: "《三國志・吳書・魯肅傳》",
    meaning: "原本指將領各帶一把隨身佩刀就親自前往談判，後來常比喻有膽識地單獨面對困難或強敵。",
    story: "西元 215 年孫權與劉備在益陽對峙，魯肅主動邀關羽各把軍隊停在一百步外，「但諸將軍單刀俱會」面對面談判，當場嚴厲指責關羽失信、讓關羽無言以對。《三國演義》把這段改成關羽赴東吳鴻門宴反客為主，跟正史剛好相反喔！",
    example: "雖然只有他一個人代表班上去跟評審老師說明，卻能條理分明、鎮定應對，頗有單刀赴會的氣勢。",
    people: ["lusu", "guanyu"], episode: "EP12"
  },
  {
    id: "zhizhisidi", word: "置之死地而後生", sourceType: "other", source: "《孫子兵法・九地篇》",
    meaning: "在沒有退路的關鍵時刻放下猶豫、全力以赴，反而能逼出最強大的潛力而獲勝。",
    story: "出自《孫子兵法・九地篇》：「投之亡地然後存，陷之死地然後生。」井陘之戰韓信故意背水列陣、鉅鹿之戰項羽砸鍋沉船，都是讓大家知道沒有退路、齊心向前拚搏；不過孫子也提醒要有準備與出口，不是像馬謖佔無水孤山那樣坐著等死。",
    example: "考前只剩兩天時我把手機收進抽屜，「置之死地而後生」，專心把錯題全部複習完！",
    people: ["caocao", "zhugeliang"], episode: "SB05"
  },
  {
    id: "banduerji", word: "半渡而擊", sourceType: "other", source: "《孫子兵法・行軍篇》",
    meaning: "趁對手正在過河、隊形分開而還沒站穩的時機出擊，能用最小力氣打出最大優勢。",
    story: "《孫子兵法・行軍篇》寫道：「客絕水而來，勿迎之於水內，令半濟而擊之，利。」建安二十年（215 年）合肥逍遙津之戰，張遼趁孫權撤軍剛過橋一半、前後脫節時殺出，險些生擒孫權，就是抓準交界時機的示範。",
    example: "羽球雙打時趁對方剛接完球、還沒回位站穩時「半渡而擊」殺一記空檔，最容易得分！",
    people: ["caocao"], episode: "SB05"
  },
  {
    id: "baiyidujing", word: "白衣渡江", sourceType: "history", source: "《三國志・吳書・呂蒙傳》",
    meaning: "偽裝成普通人或商人悄悄行動，出其不意達成任務。",
    story: "西元 219 年關羽重兵守備荊州沿江哨站，呂蒙先裝病回建業、由看似無害的新將領陸遜寫信麻痺關羽；等關羽放鬆戒備調兵北上，呂蒙立刻把精銳士兵藏進商船艙底，讓搖槳的士兵都穿白色平民服裝（「白衣」）偽裝商旅渡過長江，一夜偷襲奪下荊州。",
    example: "他平時低調練習、不張揚，比賽時一鳴驚人，簡直像呂蒙白衣渡江一樣讓大家嚇一跳。",
    people: ["luxun", "guanyu"], episode: "SP04"
  },
  {
    id: "kuroju", word: "苦肉計", sourceType: "novel", source: "《三國演義》第四十六回",
    meaning: "故意讓自己或自己人吃苦受傷，好騙過對手獲得信任的計策。",
    story: "《三國演義》寫赤壁前黃蓋故意和周瑜吵架被重打五十大板，讓曹操相信他是真心想投降。正史《三國志・周瑜傳》確實記載黃蓋寫信給曹操詐降並火燒曹船，但並沒有周瑜拷打黃蓋的情節，「苦肉計」是小說精彩加工！",
    example: "他為了讓妹妹答應一起去圖書館，故意假裝找不到漫畫書請她幫忙，結果被一眼看穿這招苦肉計。",
    people: ["zhouyu", "caocao"], episode: "SP04"
  },
  {
    id: "nukeyifuxi", word: "主不可以怒而興師", sourceType: "other", source: "《孫子兵法・火攻篇》",
    meaning: "做決定的人千萬不能因為生氣就衝動發起衝突，情緒過去了可以再開心，但傷害一旦造成就無法挽回。",
    story: "《孫子兵法・火攻篇》提醒：「主不可以怒而興師，將不可以慍而致戰；怒可以復喜，慍可以復悅，亡國不可以復存，死者不可以復生。」生氣的情緒會過去，但衝動鑄成的後果卻收不回來。三國時劉備執意為關羽報仇東征，趙雲苦勸卻沒被採納，最後在夷陵之戰大敗就是最痛的例子。",
    example: "和同學吵架時先深呼吸冷靜一下，記住「主不可以怒而興師」，才不會在氣頭上說出讓彼此後悔的話。",
    people: ["liubei", "zhaoyun", "caocao"], episode: "SB06"
  },
  {
    id: "fanjianji", word: "反間計", sourceType: "other", source: "《孫子兵法・用間篇》",
    meaning: "利用對手的情報人員或親信，或刻意製造線索讓對手誤以為自己人背叛，藉此從內部瓦解對方。",
    story: "《孫子兵法・用間篇》將情報人員分為「五間」（因間、內間、反間、死間、生間），其中「反間」是利用敵方的間諜為我方所用，也是五間的關鍵。東漢末年賈詡建議曹操塗改寄給韓遂的書信，成功離間馬超與韓遂；不過《三國演義》裡周瑜用反間計讓蔣幹偷信害死蔡瑁、張允，則是小說虛構喔！",
    example: "這場猜謎比賽千萬別中了對手的反間計，聽到小道消息一定要先向老師查證清楚。",
    people: ["caocao", "zhouyu"], episode: "SB06"
  },
  {
    id: "fubuqideadou", word: "扶不起的阿斗", sourceType: "other", source: "民間俗語（由蜀漢後主劉禪小名而來）",
    meaning: "原本比喻怎麼幫忙都站不起來、能力太差的人；但重新看正史，阿斗其實穩住蜀漢多年並善終。",
    story: "「阿斗」是劉禪的小名。後世常把他說成只會吃喝玩樂的亡國之君，但其實他 17 歲繼位後全心信任諸葛亮，諸葛亮過世後又獨自撐了 29 年，合計在位 41 年，是三國在位最久的皇帝，最後還在洛陽平安善終。",
    example: "別還沒試過就把人叫成「扶不起的阿斗」，每個人都有自己適合的節奏。",
    people: ["liushan", "zhugeliang"], episode: "EP13"
  },
  {
    id: "yushanguanjin", word: "羽扇綸巾", sourceType: "other", source: "北宋蘇軾〈念奴嬌・赤壁懷古〉",
    meaning: "手拿羽毛扇、頭戴青絲帶頭巾，形容從容瀟灑、胸有成竹的儒將風度。",
    story: "很多人一看到羽毛扇就以為在寫諸葛亮，但蘇軾〈念奴嬌・赤壁懷古〉寫的是「遙想公瑾當年，小喬初嫁了，雄姿英發。羽扇綸巾，談笑間、檣櫓灰飛煙滅」，主詞從頭到尾都是赤壁主帥周瑜！後來戲曲把羽扇綸巾借成諸葛亮的招牌造型，才常讓人認錯。",
    example: "面對突發狀況時，他依然像羽扇綸巾的軍師一樣冷靜，很快幫大家穩住陣腳。",
    people: ["zhouyu", "zhugeliang"], episode: "QA02"
  },
  {
    id: "simazhaozhixin", word: "司馬昭之心，路人皆知", sourceType: "history", source: "《三國志・魏書・高貴鄉公紀》裴注引《漢晉春秋》",
    meaning: "比喻某人的野心或壞主意已經非常明顯，連路上的行人都看得一清二楚。",
    story: "西元 260 年，曹魏年僅二十歲的皇帝曹髦不甘被司馬昭架空大權，拔劍衝出皇宮前喊出：「司馬昭之心，路人所知也！」後來流傳成「司馬昭之心，路人皆知」，確確實實是三國末期正史記載的名句。",
    example: "他嘴上說不想搶主角，卻天天把台詞背得滾瓜爛熟，簡直是司馬昭之心，路人皆知。",
    people: [], episode: "CY02"
  },
  {
    id: "zhishangtanbing", word: "紙上談兵", sourceType: "other", source: "《史記・廉頗藺相如列傳》",
    meaning: "只會在紙面或口頭上空談理論，卻沒有實際解決問題的能力（這是戰國成語，不是三國成語）。",
    story: "戰國長平之戰時，趙國年輕將領趙括從小熟讀兵書，講起兵法連爸爸趙奢都辯不過他；但他只會照本宣科、不懂得看戰場真實變化，最後中了秦軍計謀慘敗。這個典故發生在戰國時代，比三國早了好幾百年，寫考卷千萬別誤植成三國喔！",
    example: "光背下游泳口訣卻從來不下水練習，就只是紙上談兵而已。",
    people: [], episode: "CY02"
  },
  {
    id: "yiguzuoqi", word: "一鼓作氣", sourceType: "other", source: "《左傳・莊公十年》",
    meaning: "趁著剛開始鼓足幹勁、士氣最旺的時候一口氣完成事情（這是春秋成語，不是三國成語）。",
    story: "春秋時代魯國與齊國發生「長勺之戰」，魯國謀士曹劌請魯莊公先不急著擊鼓衝鋒，等齊軍擊了三次戰鼓、士氣疲軟時才下令反攻大勝。戰後他解釋：「夫戰，勇氣也。一鼓作氣，再而衰，三而竭。」這出自春秋《左傳》，比三國早了數百年喔！",
    example: "趁現在剛複習完精神最好，我們一鼓作氣把這張數學練習卷寫完！",
    people: [], episode: "CY02"
  },
  {
    id: "baibuchuanyang", word: "百步穿楊", sourceType: "other", source: "《戰國策・西周策》《史記・周本紀》",
    meaning: "在很遠的地方就能精準射中目標，形容射箭技術或專業本領極為高超（主角是春秋養由基，不是黃忠喔）。",
    story: "春秋時期楚國神箭手養由基，站在距離楊柳樹一百步遠的地方射箭，每一箭都能射穿指定的那一片葉子！這比三國時代早了七百多年；後世小說借來形容黃忠在長沙城外一箭射中關羽頭盔紅纓，但正史《三國志》完全沒有這段記載。",
    example: "射箭隊學長每天苦練基本動作，才能在比賽時展現百步穿楊的準度。",
    people: ["huangzhong"], episode: "EP14"
  },
  {
    id: "laodangyizhuang", word: "老當益壯", sourceType: "history", source: "《後漢書・馬援傳》",
    meaning: "年紀雖然大了，但志氣與行動力卻更加旺盛堅定（典出東漢馬援，並非黃忠原話）。",
    story: "東漢名將馬援年紀很大時仍主動請纓帶兵出征，豪邁說出「丈夫為志，窮當益堅，老當益壯」。後人常拿這句成語形容在定軍山建功的蜀漢老將黃忠；不過正史《三國志》沒有寫黃忠幾歲，這句名言其實是比黃忠更早一百多年的馬援說的。",
    example: "爺爺每天清晨去公園打太極拳、還學會用平板視訊，真是老當益壯！",
    people: ["huangzhong"], episode: "EP14"
  },
  {
    id: "wuqinxi", word: "五禽戲", sourceType: "history", source: "《三國志・魏書・華佗傳》",
    meaning: "東漢神醫華佗模仿虎、鹿、熊、猿、鳥（鴟）五種動物動作所編創的養生健身操。",
    story: "《三國志・華佗傳》記載，華佗告訴弟子吳普：「人體欲得勞動，但不當使極耳。」適度活動能促進氣血流通、預防生病，於是他編出模仿虎、鹿、熊、猿、鳥五種動物伸展跳躍的「五禽之戲」；吳普照著天天練習，活到九十多歲依然耳聰目明、牙齒堅固。",
    example: "寫功課坐久了站起來做五分鐘體操伸展，就像古代華佗教的五禽戲一樣能幫身體充電！",
    people: [], episode: "TK02"
  },
  {
    id: "longzhongdui", word: "隆中對", sourceType: "history", source: "《三國志・蜀書・諸葛亮傳》",
    meaning: "諸葛亮在隆中草廬為劉備分析天下局勢、規劃「先取荊州與益州、外結孫權、內修政理」三分天下藍圖的經典戰略對話。",
    story: "建安十二年（207 年），劉備三顧茅廬拜訪隱居在鄧縣隆中的諸葛亮。當時諸葛亮依生卒年推算正值虛歲 27 歲，冷靜指出曹操已擁百萬之眾不可與爭鋒、孫權據有江東已歷三世可與為援，建議劉備先奪取荊、益二州建立根據地，再等待時機兩路北伐，成為流傳千古的戰略名篇。",
    example: "辦園遊會前我們先一起討論出分工與攤位策略，就像諸葛亮和劉備的隆中對一樣先把大方向看清楚！",
    people: ["zhugeliang", "liubei", "sunquan", "caocao"], episode: "SP05"
  },
  {
    id: "guaguliaodu", word: "刮骨療毒", sourceType: "history", source: "《三國志・蜀書・關羽傳》",
    meaning: "把深入骨頭的毒傷刮除醫治，比喻從根本上徹底消除隱患，或讚嘆忍受劇痛時依然沉著冷靜的勇氣。",
    story: "《三國志・關羽傳》記載，關羽曾被毒箭射中貫穿左臂，每逢陰雨骨頭就隱隱作痛；軍醫說毒已入骨，必須劃開手臂刮骨去毒。關羽立刻伸出手臂讓軍醫動刀，當時他正和將領們「割炙引酒」（吃烤肉喝酒），鮮血直流滿盤器卻照樣言笑自若！但正史沒有寫動刀醫生是誰，並不是已於 208 年過世的華佗，關羽也沒有一邊下圍棋。",
    example: "面對球隊長期配合不良的舊毛病，教練決定徹底調整訓練方式，就像刮骨療毒一樣一次解決根本問題。",
    people: ["guanyu"], episode: "QA03"
  },
  {
    id: "xianmeijizou", word: "銜枚疾走", sourceType: "other", source: "《周禮・夏官・大司馬》等古代兵制",
    meaning: "士兵口裡銜著木片不發出聲音快速行軍，形容軍隊紀律嚴明、行動秘密迅速。",
    story: "古代夜襲沒有無線電或夜視鏡，最怕隊伍講話暴露行蹤！《周禮》等古籍記載古代軍隊夜行突襲會下令「銜枚」——讓士兵嘴裡咬著兩端綁繩繞過腦後的木片（「枚」），再用布包住馬蹄防聲響，搭配約定好的暗號口令、臂標旗幟與熟路嚮導，才能在黑夜裡靜悄悄摸進敵營。",
    example: "半夜大家都睡著時，我們躡手躡腳去廚房倒水，簡直就像古代夜襲士兵銜枚疾走一樣安靜！",
    people: ["caocao"], episode: "QA03"
  },
  {
    id: "bingguishensu", word: "兵貴神速", sourceType: "history", source: "《三國志・魏書・郭嘉傳》",
    meaning: "用兵貴在行動迅速、搶在對手還沒準備好之前出擊（原文作「兵貴神速」）。",
    story: "建安十二年（207 年）曹操準備遠征北方烏桓，不少將領擔心後方劉表、劉備偷襲許都；郭嘉精準判斷劉表不敢重用劉備，並主張「兵貴神速」，建議留下笨重的糧草輜重、輕裝急行掩其不意，成功奇襲柳城。",
    example: "收到校外教學臨時改期通知後，班長兵貴神速地重新通知每位同學，半小時就完成確認。",
    people: ["guojia", "caocao"], episode: "EP15"
  },
  {
    id: "haomouwujue", word: "好謀無決", sourceType: "history", source: "《三國志・魏書・郭嘉傳》裴注引《傅子》",
    meaning: "很喜歡思考各種計畫與方案，但真正該做決定時卻猶豫不決、錯失良機。",
    story: "郭嘉二十多歲曾北上拜見當時勢力最龐大的袁紹，觀察數十天後，他看出袁紹雖然表面禮賢下士，實際上卻「多端寡要，好謀無決」，很難成就大事，於是果斷離開，後來經荀彧推薦成為曹操最信任的軍師。",
    example: "討論園遊會攤位時如果只是好謀無決、遲遲不拍板定案，等到活動快開始就會來不及準備。",
    people: ["guojia"], episode: "EP15"
  },
  {
    id: "tiesuohengjiang", word: "鐵鎖橫江", sourceType: "history", source: "《晉書・王濬傳》、唐・劉禹錫〈西塞山懷古〉",
    meaning: "用粗大鐵鍊橫拉江面封鎖航道，比喻重重阻礙或看似無法突破的難關。",
    story: "西元 280 年西晉滅吳之戰，東吳在長江險要處的水底暗置一丈多長的尖頭大鐵錐、水面橫拉大鐵鎖封鎖江面。晉將王濬先派善水者撐著綁滿草人的大木筏引走鐵錐，再用灌滿麻油的十餘丈巨型火炬高溫猛燒鐵鎖，史書記載「須臾，融液斷絕」，順利突破防線！",
    example: "就算眼前的困難看起來像鐵鎖橫江一樣難以跨越，只要冷靜找出關鍵弱點、一步步拆解，就能找到突破口。",
    people: [], episode: "TK03"
  },
  {
    id: "biroufusheng", word: "髀肉復生", sourceType: "history", source: "《三國志・蜀書・先主傳》裴注引《九州春秋》",
    meaning: "因為長期安逸、少有行動而讓大腿重新長出肥肉，比喻荒廢時光、沒有建樹而感到感嘆。",
    story: "劉備曾寄居荊州劉表帳下數年沒有用武之地。某次上完廁所低頭看見大腿又長出贅肉（「髀裡肉生」），忍不住流淚嘆息自己過去常年在馬背上奔波從沒長肉，如今太久沒騎馬卻老之將至、功業還沒建立。這句成語是正史注引記錄的三國典故喔！",
    example: "放完長假發現體能退步不少，他決定每天早起去操場慢跑，不讓自己陷入「髀肉復生」的安逸裡。",
    people: ["liubei"], episode: "CY03"
  },
  {
    id: "laojifuli", word: "老驥伏櫪，志在千里", sourceType: "history", source: "曹操〈步出夏門行・龜雖壽〉（《樂府詩集》《文選》）",
    meaning: "年老的駿馬雖然趴在馬槽邊休息，心裡依然想著奔馳千里，比喻年紀雖大（或身處平淡）仍有遠大志向。",
    story: "建安十二年（207 年）曹操五十三歲北征烏桓凱旋歸來，親筆寫下〈步出夏門行・龜雖壽〉：「老驥伏櫪，志在千里；烈士暮年，壯心不已。」這不是後人替他編的話，而是曹操親自創作的原詩名句！",
    example: "外公退休後反而報名社區大學學畫畫、練英文，真是「老驥伏櫪，志在千里」的最佳寫照。",
    people: ["caocao"], episode: "CY03"
  },
  {
    id: "wangzifeibo", word: "妄自菲薄", sourceType: "history", source: "諸葛亮〈前出師表〉（《三國志・蜀書・諸葛亮傳》）",
    meaning: "毫無根據地看輕自己、小看自己的能力，提醒大家別因為沒自信而放棄努力。",
    story: "建興五年（227 年）諸葛亮準備北伐前，寫給後主劉禪的〈前出師表〉中特別勸勉：「誠宜開張聖聽……不宜妄自菲薄，引喻失義，以塞忠諫之路也。」意思是不要自己看輕自己，這是諸葛亮親筆留下的經典成語！",
    example: "雖然這次數學小考只錯了兩題，但已經比上次進步很多，千萬不要妄自菲薄。",
    people: ["zhugeliang"], episode: "CY03"
  },
  {
    id: "yangyizhifu", word: "養怡之福，可得永年", sourceType: "history", source: "曹操〈步出夏門行・龜雖壽〉（《樂府詩集》《文選》）",
    meaning: "懂得調養身心、保持心情平靜從容，就能獲得長久安康的福氣。",
    story: "建安十二年（207 年）曹操在〈龜雖壽〉寫下「老驥伏櫪，志在千里」的同時，最後也溫柔提醒自己與讀者：「盈縮之期，不但在天；養怡之福，可得永年。」——壽命與成果不只是老天決定，把自己照顧好、帶著平穩節奏往前走，才走得長遠！",
    example: "安排新年讀書計畫時別把自己逼太緊，保持「養怡之福」的規律作息，才能穩定進步一整年。",
    people: ["caocao"], episode: "SP06"
  },
  {
    id: "juxianrenneng", word: "舉賢任能", sourceType: "history", source: "《三國志・吳書・孫破虜討逆傳》",
    meaning: "推舉有才德的人並信任地交給他們發揮的機會，是團隊能長久守成的重要力量。",
    story: "西元 200 年孫策重傷臨終前，坦率對十九歲弟弟孫權說出自己的判斷：「舉江東之眾，決機於兩陣之間，與天下爭衡，卿不如我；舉賢任能，各盡其心，以保江東，我不如卿。」——自己擅長衝鋒搶高地，而孫權更擅長把對的人才放在對的位置，這份清醒讓東吳穩穩傳承下去。",
    example: "班長懂得「舉賢任能」，把海報設計交給會畫畫的同學、報告交給口條好的夥伴，全組合作得超順利！",
    people: ["sunce", "sunquan"], episode: "EP16"
  }
];

/* ---------------- 🔍 故事史實查核 ---------------- */
const STORIES = [
  { id: "changban", title: "趙雲長坂坡救阿斗", verdict: "true", people: ["zhaoyun"], episode: "EP01",
    novel: "趙雲單騎在曹軍中殺進殺出，懷抱阿斗突圍。", history: "《趙雲傳》記載他「身抱弱子」，保護劉禪與甘夫人脫險。只有一句話，但是真的！" },
  { id: "qijin", title: "趙雲七進七出、斬將五十餘員", verdict: "fiction", people: ["zhaoyun"], episode: "EP01",
    novel: "趙雲在長坂坡七進七出，砍倒曹營名將五十多人。", history: "正史完全沒有這些細節，是小說為了讓場面更熱血而加的。" },
  { id: "yuanmen", title: "呂布轅門射戟", verdict: "true", people: ["lvbu", "liubei"], episode: "EP02",
    novel: "呂布說若一箭射中遠處的戟，雙方就罷兵，結果真的射中。", history: "《呂布傳》確實有記載，他用這招化解了袁術攻打劉備的危機。" },
  { id: "sanying", title: "三英戰呂布", verdict: "fiction", people: ["lvbu", "liubei", "guanyu", "zhangfei"], episode: "EP02",
    novel: "虎牢關前，劉備、關羽、張飛三兄弟聯手大戰呂布。", history: "正史沒有這場戰鬥，是小說創作。" },
  { id: "chibi", title: "赤壁之戰用火攻打敗曹操", verdict: "true", people: ["zhouyu", "caocao"], episode: "EP03",
    novel: "諸葛亮借東風，周瑜火燒赤壁。", history: "火攻是真的，由周瑜統軍、黃蓋詐降放火。但「借東風」是小說讓諸葛亮搶戲。" },
  { id: "caochuan", title: "諸葛亮草船借箭", verdict: "adapted", people: ["zhugeliang", "zhouyu", "sunquan"], episode: "EP03",
    novel: "諸葛亮在大霧中派草船靠近曹營，騙到十萬支箭。", history: "原型是孫權：他坐大船去看曹軍，船一邊中箭太多快翻了，就調頭讓另一邊也中箭（《魏略》）。是孫權的事，也不是故意借箭。" },
  { id: "wuguan", title: "關羽過五關斬六將", verdict: "fiction", people: ["guanyu", "caocao"], episode: "EP04",
    novel: "關羽離開曹營時一路闖關，殺了六名守將。", history: "正史中曹操說「彼各為其主，勿追也」，讓關羽平安離開。" },
  { id: "wenjiu", title: "關羽溫酒斬華雄", verdict: "fiction", people: ["guanyu"], episode: "EP04",
    novel: "關羽出戰前曹操倒了杯熱酒，酒還沒涼就斬了華雄。", history: "正史中斬華雄的是孫堅（孫權的爸爸）。" },
  { id: "guagu", title: "關羽刮骨療毒", verdict: "true", people: ["guanyu"], episode: "EP04",
    novel: "華佗為關羽刮骨，關羽一邊下棋一邊忍痛。", history: "刮骨療毒是真的，關羽還一邊喝酒吃肉談笑；但醫生沒寫名字，不是華佗。" },
  { id: "bianduyou", title: "張飛怒鞭督郵", verdict: "adapted", people: ["zhangfei", "liubei"], episode: "EP05",
    novel: "督郵勒索劉備，張飛氣得把他綁在樹上鞭打。", history: "鞭打督郵是真的，但動手的是劉備本人！小說改到張飛頭上。" },
  { id: "duanqiao", title: "張飛據水斷橋喝退曹軍", verdict: "true", people: ["zhangfei"], episode: "EP05",
    novel: "張飛站在長坂橋上一聲大吼，嚇死曹將夏侯傑。", history: "據水斷橋、大喊「可來共決死」是真的；嚇死人則是小說加的。" },
  { id: "kanan", title: "孫權拔刀砍桌決定抗曹", verdict: "true", people: ["sunquan"], episode: "EP06",
    novel: "孫權拔劍砍下桌角，宣布要和曹操決戰。", history: "記載在《江表傳》中，是真實的史料記錄。" },
  { id: "shezhan", title: "諸葛亮舌戰群儒", verdict: "fiction", people: ["zhugeliang", "sunquan"], episode: "EP06",
    novel: "諸葛亮到東吳，把一群主張投降的文臣一一辯倒。", history: "諸葛亮確實出使東吳，但舌戰群儒的場面是小說創作。" },
  { id: "shuaidou", title: "劉備摔阿斗", verdict: "fiction", people: ["liubei", "zhaoyun", "liushan"], episode: "EP07",
    novel: "劉備把趙雲救回的阿斗摔在地上：「為了你這孩子，差點損我一員大將！」", history: "正史沒有這件事，是小說的藝術加工。" },
  { id: "sangu", title: "劉備三顧茅廬", verdict: "true", people: ["liubei", "zhugeliang"], episode: "EP07",
    novel: "劉備冒著風雪去了三次，終於見到諸葛亮。", history: "「凡三往，乃見」——去三次是真的；風雪等細節是小說加的。" },
  { id: "kongcheng", title: "諸葛亮空城計", verdict: "fiction", people: ["zhugeliang", "simayi"], episode: "EP08",
    novel: "諸葛亮大開城門在城樓彈琴，嚇退司馬懿十五萬大軍。", history: "當時司馬懿在千里外的新城討伐孟達，兩人根本沒碰面。" },
  { id: "jinguo", title: "諸葛亮送女裝羞辱司馬懿", verdict: "true", people: ["simayi", "zhugeliang"], episode: "EP08",
    novel: "諸葛亮送來女人的衣服，罵司馬懿不敢出戰。", history: "正史有載！司馬懿照樣堅守不戰，拖垮蜀軍。" },
  { id: "baizhentu", title: "陸遜被困八陣圖", verdict: "fiction", people: ["luxun", "zhugeliang"], episode: "EP09",
    novel: "陸遜追擊劉備，誤入石頭陣出不來，靠黃承彥帶路脫困。", history: "小說虛構。陸遜是擔心曹魏偷襲而主動收兵。" },
  { id: "huoshao", title: "陸遜火燒連營", verdict: "true", people: ["luxun", "liubei"], episode: "EP09",
    novel: "陸遜放火燒毀劉備七百里連營。", history: "正史記載他命士兵「各持一把茅」火攻，攻破四十多座營寨。" },
  { id: "anjian", title: "陸遜按劍訓諸將", verdict: "true", people: ["luxun"], episode: "EP09",
    novel: "老將們不服年輕的陸遜。", history: "陸遜按劍說「僕雖書生，受命主上」，要大家服從軍令。是真的！" },
  { id: "meirenji", title: "孫權美人計、甘露寺相親", verdict: "adapted", people: ["sunquan", "liubei"], episode: "SP01",
    novel: "孫權假裝嫁妹，想騙劉備來扣留，結果被諸葛亮的錦囊破解。", history: "孫權把妹妹嫁給劉備是真的政治聯姻；美人計、錦囊、甘露寺都是小說虛構。" },
  /* claimLabel：這則說法不是出自小說時，用來取代「小說這樣演」的標題 */
  { id: "xiaolian", title: "曹操是靠『舉孝廉』當上官的", verdict: "true", people: ["caocao"], episode: "SP02", claimLabel: "常見說法",
    novel: "漢朝沒有考試，是由地方官推薦「孝順又清廉」的人去當官。", history: "《三國志・武帝紀》：「年二十，舉孝廉為郎。」是真的！不過到了東漢末年，推薦常變成看關係、看家世，當時還有順口溜諷刺「察孝廉，父別居」。" },
  { id: "qiuxian", title: "曹操公開徵才：品德有缺點也沒關係", verdict: "true", people: ["caocao"], episode: "SP02", claimLabel: "常見說法",
    novel: "曹操下令：只要有本事，就算名聲不好也可以來應徵。", history: "是真的！曹操從 210 年起多次下〈求賢令〉，甚至說就算「不仁不孝」，只要有治國用兵的本事都要推薦上來。" },
  { id: "jiupin", title: "曹丕用『九品中正制』選人才", verdict: "true", people: ["caocao"], episode: "SP02", claimLabel: "常見說法",
    novel: "曹操的兒子曹丕把人才評成九個等級來選官。", history: "是真的！220 年曹丕採用陳群的建議設立九品中正制。但後來越來越看家世，變成「上品無寒門，下品無勢族」。" },
  { id: "keju", title: "三國時代用『科舉考試』選官員", verdict: "fiction", verdictText: "沒這回事", people: [], episode: "SP02", claimLabel: "常見誤會",
    novel: "古裝劇裡三國的人也要進京趕考、考狀元。", history: "別演了！科舉是隋朝才開始、唐朝才發揚光大的，三國時代完全沒有科舉考試。「名落孫山」更是宋朝的故事。" },
  { id: "tuxian", title: "許攸來投降，曹操光著腳跑出去迎接", verdict: "adapted", verdictText: "有出處，但不是正史正文", people: ["caocao"], episode: "EP10", claimLabel: "常見說法",
    novel: "官渡之戰打到最緊張的時候，袁紹的謀士許攸半夜跑來投降，曹操高興到連鞋子都來不及穿，光著腳衝出帳篷迎接。", history: "這段出自裴松之注引的《曹瞞傳》，不是《三國志》正文。《曹瞞傳》是吳國人寫的，常常專挑曹操的糗事來寫，所以聽聽就好，記得它的出處。" },
  { id: "fenxin", title: "曹操燒掉部下寫給袁紹的信", verdict: "true", people: ["caocao"], episode: "EP10", claimLabel: "常見說法",
    novel: "官渡之戰打贏後，士兵搜出一大箱部下偷偷寫給袁紹的信，曹操看都沒看就一把火燒掉。", history: "是真的！《三國志・武帝紀》記載曹操在袁紹的文書裡找到許都和軍中的人寫的信，全部燒掉。裴松之注引《魏氏春秋》還記下他說的話：「當紹之強，孤猶不能自保，而況眾人乎！」——袁紹那麼強的時候，連我都不確定能不能撐住，何況是大家呢？" },
  { id: "lvboshe", title: "曹操誤殺呂伯奢一家", verdict: "adapted", people: ["caocao"], episode: "EP10",
    novel: "曹操逃難時借住呂伯奢家，聽見磨刀聲以為要害他，殺了全家，才發現人家是要殺豬請他吃飯；離開時在路上遇見買酒回來的呂伯奢，也把他殺了。", history: "《三國志》正文沒有記載這件事，只有裴松之注引了三種說法，而且說法不一：《魏書》說是呂家的人想搶曹操的東西，《世語》和孫盛《雜記》說是曹操起疑心才動手。路上殺掉呂伯奢本人，是《三國演義》第 4 回加上去的。" },
  { id: "ningwo", title: "曹操說『寧教我負天下人，休教天下人負我』", verdict: "adapted", people: ["caocao"], episode: "EP10",
    novel: "曹操殺錯人以後說：「寧教我負天下人，休教天下人負我！」", history: "這句話出自裴松之注引的孫盛《雜記》，原句是「寧我負人，毋人負我」，意思是寧可我對不起別人，也不要讓別人對不起我。《三國演義》把「人」放大成「天下人」，讓曹操看起來更壞。" },
  { id: "chitu", title: "赤兔馬被曹操送給關羽，最後絕食而死", verdict: "adapted", people: ["lvbu", "guanyu", "caocao"], episode: "QA01",
    novel: "《三國演義》寫呂布死後，曹操為了拉攏關羽把赤兔馬送給他；後來關羽過世、馬被東吳奪走，竟不吃草料絕食而死。", history: "赤兔馬是真的！《三國志・呂布傳》記載「布有良馬曰赤兔」，裴松之注引《曹瞞傳》也記下時人流傳「人中有呂布，馬中有赤兔」。不過正史沒有記載曹操把赤兔馬送給關羽，也沒有絕食而死的故事，那是《三國演義》為了襯托英雄忠義所做的經典改編。" },
  { id: "yinfu", title: "三國時代用『一首詩當密碼本』傳軍情", verdict: "fiction", verdictText: "時代不對喔", people: ["zhugeliang"], episode: "QA01", claimLabel: "常見誤會",
    novel: "古代打仗怕密信被偷看，諸葛亮會用一首四十個字的詩當密碼本，每個字代表不同的戰況。", history: "用一首四十個字的五言詩當成軍用密碼表的「字驗」，是北宋兵書《武經總要》才記載的方法，三國時期還沒有！《六韜》記載的古代軍用密信「陰符」，是用八種不同長短的竹條或符節代表大勝、請兵等軍情，連信使自己都看不懂。" },
  { id: "menzhonghuo", title: "曹操在花園大門寫『活』字，嫌門蓋太大", verdict: "adapted", verdictText: "出自《世說新語》", people: ["caocao"], episode: "QA01", claimLabel: "民間故事",
    novel: "工匠幫曹操蓋好花園大門請他驗收，曹操沒說話，只在門上寫了個「活」字就走。楊修一看就懂：門裡面加個活就是「闊」字，意思是嫌門蓋得太寬了！", history: "這個機智猜謎出自南朝《世說新語・捷悟》篇（《三國演義》也有採用），屬於後人流傳的筆記趣聞，並不是陳壽《三國志》正史的記載。" },
  { id: "sunwu-era", title: "孫武是三國時代的軍師嗎？", verdict: "fiction", verdictText: "早了七百年", people: ["caocao"], episode: "SB01", claimLabel: "常見誤會",
    novel: "三國人物常常引用《孫子兵法》，有人因此以為孫武也是三國時期的軍事家。", history: "不是喔！孫武是春秋末期的人，比三國早了約七百年。曹操非常喜歡讀《孫子兵法》，還親自替它寫了現存最早的註釋本《孫子略解》。" },
  { id: "guandu-odds", title: "官渡之戰時，袁紹的兵力約是曹操的五倍", verdict: "true", people: ["caocao"], episode: "SB01", claimLabel: "史實提醒",
    novel: "袁紹兵強馬壯南下攻打曹操，許多人都以為曹操兵力太少撐不住。", history: "是真的！官渡之戰時袁紹擁有四州兵馬，兵力約是曹操的五倍，但曹操先用計算與判斷分散敵軍、再奇襲烏巢糧倉，成功以少勝多。" },
  { id: "sunbin-stove", title: "孫臏『減灶誘敵』，故意少砌爐灶把龐涓引進埋伏圈", verdict: "true", people: [], episode: "SB01", claimLabel: "兵法典故",
    novel: "齊國軍師孫臏與魏將龐涓交戰時，每天刻意減少軍營裡煮飯用的爐灶數量，裝作士兵大量逃亡。", history: "《史記・孫子吳起列傳》確實有記載！第一天十萬灶、第二天五萬灶、第三天三萬灶，龐涓果然上當只帶輕騎兵追擊，最後中伏大敗，正是《孫子兵法》「能而示之不能」的經典運用。" },
  { id: "duomen", title: "明英宗被弟弟關了七年，後來撞門搶回皇位、當了兩次皇帝", verdict: "true", people: [], episode: "SP03", claimLabel: "正史記載",
    novel: "皇帝在打仗時被抓走，回國後反而被繼位的弟弟關進南宮鎖了七年，最後趁夜撞門重新坐回龍椅！", history: "這是《明史・英宗本紀》記載的真實歷史！1449 年明英宗在土木堡之變被俘，弟弟景泰帝繼位；隔年放回後卻被軟禁南宮近七年，直到 1457 年景泰帝重病，大臣趁夜撞門扶他復辟（「奪門之變」），改元天順，成為明朝唯一兩度登基的皇帝。" },
  { id: "shenlong", title: "唐中宗當皇帝才五十幾天就被母親武則天廢掉，二十多年後又被大臣請回來", verdict: "true", people: [], episode: "SP03", claimLabel: "正史記載",
    novel: "剛繼位的皇帝被自己媽媽廢掉流放十幾年，直到二十多年後大臣發動政變，才又迎回長安恢復大唐國號。", history: "《舊唐書・中宗本紀》與《資治通鑑》都有記載！684 年唐中宗李顯剛即位約五十餘日便被武則天廢為廬陵王；直到 705 年武則天病重，宰相張柬之等發動「神龍政變」迎回李顯復位。可惜他回來後仍沒管好內部亂象，數年後再度出事。" },
  { id: "fupi-12days", title: "清朝最後一位皇帝溥儀退位五年後曾經復辟，但只撐了十二天", verdict: "true", people: [], episode: "SP03", claimLabel: "近代史實",
    novel: "民國建立好幾年之後，突然有人帶兵把已經退位的溥儀重新推上龍椅，結果不到半個月就垮台。", history: "是真的！1917 年 7 月 1 日軍閥張勳衝進北京擁立溥儀復辟，因全國反彈與各路軍隊討伐，到 7 月 12 日便宣告失敗，前後僅僅十二天（史稱「張勳復辟」）。" },
  { id: "gaopingling", title: "三國時代有皇帝被廢又復位？其實是司馬懿被架空後一夜奪回實權", verdict: "adapted", verdictText: "三國沒有皇帝復辟", people: ["simayi", "caocao"], episode: "SP03", claimLabel: "常見誤會",
    novel: "聽完歷代皇帝復辟，有人好奇《三國志》裡是不是也有皇帝下台後又重登大寶。", history: "正史《三國志》裡沒有皇帝二度登基喔！漢獻帝、曹芳、劉禪、孫亮等退位或被廢後都沒有再復位。不過西元 249 年，70 歲的司馬懿被曹爽架空成沒有兵權的「太傅」，最後趁對方出城掃墓發動「高平陵之變」，一天之內奪回曹魏軍政大權（見《三國志・齊王紀》《晉書・宣帝紀》）。" },
  { id: "chencang-haozhao", title: "諸葛亮圍攻陳倉城，曹魏守將郝昭只帶一千多人就守住二十多天", verdict: "true", people: ["zhugeliang", "caocao"], episode: "SB02", claimLabel: "正史記載",
    novel: "第二次北伐時諸葛亮帶數萬大軍圍攻陳倉，曹魏守將郝昭兵力很少，卻硬是撐過二十多天直到糧盡撤軍。", history: "是真的！《三國志・明帝紀》裴松之注引《魏略》記載，郝昭僅率千餘人固守陳倉，面對雲梯、衝車、地道與連續進攻仍見招拆招，相持二十餘日迫使蜀軍糧盡退兵，正是《孫子兵法》「其下攻城」的經典印證。" },
  { id: "qiqin-qizong", title: "諸葛亮在南中『七擒七縱』孟獲，還碰上藤甲兵與驅使野獸的木鹿大王", verdict: "adapted", verdictText: "七擒見於裴注，奇幻兵種為演義創作", people: ["zhugeliang"], episode: "SB02", claimLabel: "常見說法",
    novel: "諸葛亮南征時把孟獲抓了又放、放了又抓整整七次，還打敗身穿刀槍不入藤甲的部隊和能召來野獸的木鹿大王。", history: "《三國志・諸葛亮傳》裴松之注引《漢晉春秋》確實記載「七縱七擒」以攻心服人（陳壽正文僅簡記平定南中四郡）；但《三國演義》裡噴火燒毀的藤甲兵與木鹿大王驅獸等場面，則屬於小說家增添的奇幻情節。" },
  { id: "huang-caikanpei", title: "黃承彥主動把『黃頭黑色，而才堪配』的女兒嫁給諸葛亮", verdict: "true", people: ["huangyueying", "zhugeliang"], episode: "EP11", claimLabel: "史實佳話",
    novel: "名士黃承彥主動向諸葛亮提親，還老實說自己的女兒皮膚偏黑、頭髮偏黃，但才華足以相配。", history: "是真的！南朝宋裴松之注《三國志》引東晉《襄陽記》，明確記載黃承彥主動將「黃頭黑色，而才堪配」的女兒嫁給諸葛亮；鄉里雖然編順口溜「莫作孔明擇婦，正得阿承醜女」當笑談，諸葛亮仍不看外貌、只重才華。" },
  { id: "huangyueying-name", title: "諸葛亮的妻子在正史裡就叫『黃月英』", verdict: "adapted", verdictText: "確有其人，但正史未記本名", people: ["huangyueying", "zhugeliang"], episode: "EP11", claimLabel: "常見說法",
    novel: "大家都知道諸葛亮的妻子名叫「黃月英」，在歷史書上也是這樣寫的。", history: "歷史上確有其人，但正史《三國志》並未記載黃夫人的本名，「黃月英」是後世民間傳說與戲曲賦予她的名字。" },
  { id: "muniu-liuma", title: "木牛流馬、木人推磨與連弩都是黃月英發明的", verdict: "adapted", verdictText: "正史歸功諸葛亮，機關細節為傳說", people: ["huangyueying", "zhugeliang"], episode: "EP11", claimLabel: "民間傳說",
    novel: "黃月英做出自動磨麵粉的木人、守護庭院的木狗木虎，還把木牛舌頭設計成防盜鎖，木牛流馬和連弩都是她的發明。", history: "正史《三國志》記載「木牛流馬」與改良「損益連弩」是諸葛亮在北伐期間主持製造的軍工發明，只寫到木牛流馬的尺寸作法與連弩「一弩十矢」；木人推磨、木狗木虎與舌頭防盜鎖都是民間傳說與《三國演義》的情節。" },
  { id: "wuchao-raid", title: "官渡之戰曹操親率五千步騎夜襲烏巢燒糧", verdict: "true", people: ["caocao"], episode: "SB03", claimLabel: "正史記載",
    novel: "官渡之戰相持不下時，曹操趁夜親自帶一支精銳部隊繞過袁紹大營，直撲守備空虛的烏巢糧倉放火燒糧。", history: "是真的！《三國志・魏書・武帝紀》記載建安五年（200 年），許攸來投並指出袁紹糧草屯於烏巢且「無嚴備」，曹操遂親率步騎五千連夜偽裝襲擊，燒毀袁軍糧穀，成為〈虛實篇〉「避實擊虛」的經典戰例。" },
  { id: "dingjunshan", title: "定軍山之戰黃忠居高臨下大破夏侯淵", verdict: "true", people: [], episode: "SB03", claimLabel: "正史記載",
    novel: "漢中之戰時，老將黃忠佔據定軍山高處，抓準時機居高鼓譟衝鋒，一舉擊敗曹魏名將夏侯淵。", history: "是真的！《三國志・蜀書・先主傳》與《法正傳》記載建安二十四年（219 年），黃忠於定軍山「乘高鼓譟攻之」大破夏侯淵，正是〈兵勢篇〉「如轉圓石於千仞之山」借重地勢出擊的寫照。" },
  { id: "yinping-dengai", title: "魏國大將鄧艾真的裹著毛氈從山崖滾下偷渡陰平", verdict: "true", people: [], episode: "SB03", claimLabel: "正史記載",
    novel: "鍾會在劍閣正面拖住蜀軍主力時，鄧艾帶軍走無人小道翻越七百里險峻高山，自己拿毛氈包住身體滾下山坡，奇襲成都！", history: "是真的！《三國志・魏書・鄧艾傳》記載景元四年（263 年），鄧艾自陰平走無人之地七百餘里，鑿山通道、將士攀木緣崖前進，鄧艾更「以氈自裹，推轉而下」，逼近成都，正是〈兵勢篇〉「以正合，以奇勝」的實戰。" },
  { id: "jingxing-hanxin", title: "韓信背水一戰只靠正面死拚就打垮二十萬趙軍", verdict: "adapted", verdictText: "背水列陣為真，還靠奇兵奪旗配合", people: [], episode: "SB03", claimLabel: "常見誤會",
    novel: "有人以為韓信在井陘之戰只是把軍隊擺在河邊沒有退路，靠士兵硬衝就把二十萬趙軍正面擊潰。", history: "《史記・淮陰侯列傳》確實記載韓信（西元前 205 年）背水列陣並引兵法「陷之死地而後生」；但這不是盲目硬拚，他同時早已暗派兩千輕騎兵埋伏在趙軍營外，趁趙軍傾巢而出時衝進空營換上漢軍旗幟，讓趙軍以為後方失守而潰敗，是「奇正並用」的經典配合。" },
  { id: "huabing-zhenjia", title: "『畫餅充飢』竟然真是三國正史，還是曹操的孫子說的", verdict: "true", people: ["caocao"], episode: "CY01", claimLabel: "常見誤會",
    novel: "「畫大餅」「畫餅充飢」聽起來很像現代職場流行語，有人以為它跟三國沒關係。", history: "是真的！出自《三國志・魏書・盧毓傳》：魏明帝曹叡囑咐吏部尚書盧毓「選舉莫取有名，名如畫地作餅，不可啖也」，意思是選才別只看虛名，名氣就像地上畫的餅看得到吃不到。「畫大餅」的源頭就是這句三國正史成語！" },
  { id: "qibuchengshi-zhenjia", title: "曹植在哥哥曹丕面前『七步成詩』，寫在正史《三國志》裡", verdict: "adapted", verdictText: "兄弟猜忌為真，限七步作詩非正史", people: ["caocao"], episode: "CY01", claimLabel: "常見說法",
    novel: "曹丕當上皇帝後逼弟弟曹植在七步之內寫出詩，不然就處死，曹植當場吟出「煮豆燃豆萁」。", history: "曹丕即位後猜忌弟弟曹植、曹植屢遭貶削，《三國志・陳思王植傳》確有記載；但「限七步作詩」在正文與裴注裡都找不到，最早見於南朝《世說新語・文學》，再經《三國演義》第七十九回渲染。《世說新語》是六句版，與四句版有別，屬於後世筆記與小說的場面，並非正史。" },
  { id: "caomujiebing-sanguo", title: "『草木皆兵』是三國時代赤壁或空城計的成語", verdict: "fiction", verdictText: "晚了一百多年，不是三國", people: [], episode: "CY01", claimLabel: "常見誤會",
    novel: "打仗嚇到把風吹草動都看成伏兵，「草木皆兵」一定是三國時期曹軍或司馬懿的故事。", history: "別演了！這出自《晉書・苻堅載記》：西元 383 年淝水之戰，前秦苻堅登壽陽城，望見八公山草木被風吹動，都看成人形士兵，心裡發慌。三國在西元 280 年晉滅吳就結束了，淝水之戰晚了一百多年，千萬別寫進三國作文裡！" },
  { id: "tongque-erqiao", title: "曹操打赤壁之戰，是為了把大喬、小喬搶進銅雀台", verdict: "fiction", verdictText: "詩人與小說的想像", people: ["xiaoqiao", "caocao", "zhouyu"], episode: "MV04",
    novel: "曹操在〈銅雀台賦〉裡寫要搶江東的大喬、小喬放進銅雀台，諸葛亮唸這段賦激怒周瑜，才促成赤壁之戰。", history: "這出自唐朝杜牧詩句「銅雀春深鎖二喬」，以及《三國演義》第四十四回諸葛亮改寫賦文的橋段。正史《三國志・武帝紀》記載赤壁之戰發生在西元 208 年，而曹操直到 210 年才在鄴城蓋銅雀台、曹植 212 年才寫〈登臺賦〉，時間晚了好幾年，賦裡更沒有提到二喬！" },
  { id: "bailangshan-yiyu", title: "曹操北征烏桓遇到大路淹水，改走荒廢兩百年小路奇襲白狼山", verdict: "true", people: ["caocao"], episode: "SB04", claimLabel: "正史記載",
    novel: "曹操攻打烏桓時正面道路積水難行，竟然改走兩百多年沒人走的盧龍塞小路，還丟下糧車輕裝急行。", history: "是真的！《三國志・魏書・武帝紀》與〈郭嘉傳〉記載建安十二年（西元 207 年），曹操聽從田疇帶路走盧龍塞無人故道，並依郭嘉建議「留輜重，輕兵兼道以出」，成功在白狼山打得烏桓措手不及，正是〈軍爭篇〉「以迂為直」的實戰。" },
  { id: "fenglin-source", title: "『風林火山』是日本戰國武將武田信玄發明的兵法口號", verdict: "fiction", verdictText: "出自《孫子兵法・軍爭篇》", people: [], episode: "SB04", claimLabel: "常見誤會",
    novel: "在遊戲和戲劇裡常看到日本戰國大名武田信玄的「風林火山」軍旗，有人以為這四個字是他原創的。", history: "不是喔！武田信玄確實用「風林火山」當軍旗，但這四個字源自兩千多年前的《孫子兵法・軍爭篇》：「其疾如風，其徐如林，侵掠如火，不動如山。」武田信玄也是在引用孫武的話！" },
  { id: "zhangxiu-zhui", title: "張繡第一次追擊撤退的曹操慘敗，聽賈詡的話馬上再追一次反而打贏", verdict: "true", people: ["caocao"], episode: "SB04", claimLabel: "正史記載",
    novel: "曹操撤軍時，張繡不聽勸去追擊結果打輸；軍師賈詡這時卻叫他立刻再追一次，張繡竟然反敗為勝！", history: "是真的！《三國志・魏書・張繡傳》與〈賈詡傳〉記載建安三年（198 年）曹操撤軍時親自斷後、戰力正強，賈詡斷言「追必敗」；等張繡敗歸，曹操急著回許都沒再嚴加防備，賈詡便改說「促更追之，更戰必勝」，張繡聽從果然大勝！正好印證〈軍爭篇〉看準節奏與變通的智慧。" },
  { id: "lusu-tashangce", title: "魯肅提出的『榻上策』戰略藍圖，比諸葛亮〈隆中對〉還早七年", verdict: "true", people: ["lusu", "sunquan", "zhugeliang"], episode: "EP12", claimLabel: "正史記載",
    novel: "大家都以為諸葛亮的〈隆中對〉最早規劃出三分天下的藍圖，其實東吳魯肅早在好幾年前就提出類似戰略！", history: "是真的！《三國志・吳書・魯肅傳》記載西元 200 年孫權剛接手江東，魯肅與他「合榻對飲」分析曹操一時難除，不如鼎足江東、進取荊州以圖天下，比西元 207 年的〈隆中對〉還早整整七年！" },
  { id: "lusu-jiejingzhou", title: "魯肅力勸孫權『借荊州』給劉備，氣得曹操寫信寫到筆掉在地上", verdict: "true", people: ["lusu", "sunquan", "caocao", "liubei"], episode: "EP12", claimLabel: "正史記載",
    novel: "演義把東吳借荊州演成周瑜和魯肅被諸葛亮騙了，其實借出南郡反而是魯肅主動勸孫權的妙計！", history: "是真的！《三國志・吳書・魯肅傳》記載赤壁之後魯肅主動「勸權以荊州借備，與共拒曹公」，好讓劉備替東吳分擔北邊曹操的壓力；曹操正在寫信時聽說孫權把土地借給劉備，嚇得「方作書，落筆於地」！" },
  { id: "dandaofuhui-host", title: "『單刀赴會』是關羽單槍匹馬去東吳赴宴，把魯肅嚇得不敢動", verdict: "adapted", verdictText: "是魯肅主動約關羽，還把關羽問倒", people: ["lusu", "guanyu"], episode: "EP12",
    novel: "《三國演義》寫魯肅設鴻門宴想討回荊州，關羽卻只帶一把青龍偃月刀赴宴，抓著魯肅的手大笑脫身。", history: "小說顛倒了主客！《三國志・吳書・魯肅傳》記載西元 215 年益陽對峙時，是魯肅主動邀關羽「各駐兵馬百步上，但諸將軍單刀俱會」，當面嚴詞責備關羽失信、把關羽講到無言以對，最後雙方才畫湘水為界講和。" },
  { id: "masu-jieting", title: "馬謖守街亭真的因為『捨水上山』紮營在沒水的山頂而慘敗", verdict: "true", people: ["zhugeliang"], episode: "SB05", claimLabel: "正史記載",
    novel: "228 年諸葛亮派馬謖去守街亭要道，馬謖卻把大軍帶上沒有水源的南山頂，副將王平勸都勸不住。", history: "是真的！《三國志・蜀書・王平傳》及〈諸葛亮傳〉明載馬謖「捨水上山」，王平數諫不聽，結果曹魏名將張郃「絕其汲道」（切斷山下水源），蜀軍大亂潰敗，正好犯了《孫子兵法・行軍篇》「絕山依谷」的大忌。" },
  { id: "xiaoyaojin-zhangliao", title: "張遼在逍遙津趁孫權過河到一半殺出，真的差點把孫權抓走", verdict: "true", people: ["sunquan", "caocao"], episode: "SB05", claimLabel: "正史記載",
    novel: "孫權帶十萬大軍攻打合肥撤退時，張遼趁吳軍已經過橋大半、只剩少數人留在北岸時突然衝殺出來。", history: "是真的！《三國志・魏書・張遼傳》與〈吳書・凌統傳〉記載建安二十年（215 年）孫權撤軍未盡渡，張遼趁機衝陣，凌統率親近三百人拚死護衛才讓孫權策馬躍過斷橋脫險，正是〈行軍篇〉「半濟而擊之」的實戰。" },
  { id: "pofu-chenzhou", title: "韓信背水一戰和項羽破釜沉舟，都是兵法『置之死地而後生』的實戰", verdict: "true", people: [], episode: "SB05", claimLabel: "史書記載",
    novel: "項羽打鉅鹿砸破飯鍋沉掉船隻、韓信打井陘背靠河水列陣，都是切斷退路、逼自己全力贏下來。", history: "是真的！《史記・項羽本紀》記西元前 207 年項羽鉅鹿破釜沉舟九戰破秦；《史記・淮陰侯列傳》記西元前 205 年韓信井陘之戰後更親口引用兵法「陷之死地而後生，置之亡地而後存」解釋戰術，與《孫子兵法・九地篇》完全呼應。" },
  { id: "moshu-hansui", title: "曹操在信上故意塗改字跡，讓馬超以為韓遂偷偷改約投降（抹書間韓遂）", verdict: "true", people: ["caocao"], episode: "SP04", claimLabel: "正史記載",
    novel: "沒有修圖軟體的三國時代，曹操竟親手把寄給韓遂的信多處塗改，讓馬超看了大怒、聯軍信任當場瓦解。", history: "百分之百正史！《三國志・武帝紀》與〈賈詡傳〉明載建安十六年（211 年）潼關之戰，曹操先單馬與韓遂敘舊引起馬超猜疑，再於書信「多所點竄，如遂改定者」，成功離間馬超與韓遂。不過「許褚裸衣戰馬超」為小說創作，「割鬚棄袍」則僅見於野史《曹瞞傳》。" },
  { id: "jianggan-daoshu", title: "蔣幹去東吳偷走周瑜桌上的假信，害曹操斬殺水軍大將蔡瑁、張允", verdict: "fiction", verdictText: "演義虛構，蔣幹沒偷信", people: ["zhouyu", "caocao"], episode: "SP04",
    novel: "《三國演義》寫周瑜裝醉設局，讓老同學蔣幹偷回蔡瑁、張允通敵的假信，曹操上當把兩員水軍大將砍了。", history: "完全是《三國演義》編出來的假新聞！《三國志・周瑜傳》裴松之注引《江表傳》記載，蔣幹確實去拜訪過周瑜想勸降，但周瑜盛大款待並帶他參觀軍營倉庫，全程不讓他開口；蔣幹回去只回報曹操「瑜雅量高致，非言辭所間」，既沒偷信也沒害死蔡瑁、張允。" },
  { id: "luxun-xie-guanyu", title: "陸遜寫信把關羽捧上天、呂蒙裝病回家，兩人聯手用『社交工程』騙走荊州", verdict: "true", people: ["luxun", "guanyu"], episode: "SP04", claimLabel: "正史記載",
    novel: "呂蒙假裝生病卸任，換剛上任的年輕書生陸遜寫信狂誇關羽，關羽一開心撤掉防線，荊州就被呂蒙白衣渡江端走。", history: "是真的！《三國志・呂蒙傳》與〈陸遜傳〉正史完整記載：219 年呂蒙稱病回建業、陸遜刻意寫一封極度謙卑崇拜的信給關羽，讓關羽「意大安，無復所嫌」而抽調後方兵力北上，呂蒙隨即偽裝商船「白衣渡江」偷襲公安與江陵。" },
  { id: "huanggai-zhaxiang", title: "黃蓋寫信給曹操詐降並放火燒船，還先演了一場『周瑜打黃蓋』苦肉計", verdict: "adapted", verdictText: "寫信詐降為真，苦肉計是演義創作", people: ["zhouyu", "caocao"], episode: "SP04",
    novel: "周瑜把老將黃蓋打得皮開肉綻，黃蓋再寫密信向曹操投降，曹操信以為真開門迎接火船。", history: "半真半假！《三國志・周瑜傳》明載黃蓋「先書報曹公」詐降並帶蒙衝鬥艦點火衝向曹軍，曹操沒有查證就中計；但「周瑜打黃蓋」的苦肉計是《三國演義》增添的戲劇橋段，正史並沒有周瑜杖責黃蓋的記載。" },
  { id: "lusu-zhidun", title: "魯肅其實是個文武雙全的高手，曾拉弓一箭射穿盾牌退敵", verdict: "true", people: ["lusu"], episode: "MV05", claimLabel: "常見誤會",
    novel: "很多人看了《三國演義》都以為魯肅只是會搓著雙手說好話的文弱書生，完全不會武藝。", history: "《三國志・吳書・魯肅傳》裴松之注引《吳書》記載，魯肅早年帶著三百多人南下江東時遇上追兵，他一面穩住隊形，一面「自植盾，引弓射之，矢皆洞貫」——親自插好盾牌、拉弓射箭，箭箭穿透盾牌！追兵見他言辭大義又武藝高強，便主動退兵。" },
  { id: "lusu-quanquan", title: "赤壁戰前群臣都喊投降，魯肅在屋簷下攔住孫權說『只有您不能投降』", verdict: "true", people: ["lusu", "sunquan"], episode: "MV05", claimLabel: "正史記載",
    novel: "小說常演諸葛亮「舌戰群儒」「智激孫權」才促成東吳抗曹，魯肅只是在旁邊幫忙穿針引線。", history: "《三國志・吳書・魯肅傳》明載：曹操大軍南下時，張昭等大臣大多勸孫權投降，唯獨魯肅不說話。孫權起身更衣時，魯肅追到屋簷下（「追於宇下」）直言分析：「今日肅可迎操耳，如將軍，不可也。」其他人投降還能回去當官，唯有孫權身為江東之主無路可退。孫權讚嘆「此天以卿賜我也」，隨即召回周瑜決定抗曹！" },
  { id: "jiedongfeng", title: "諸葛亮在七星壇作法『借東風』，才燒掉曹操連環船", verdict: "adapted", verdictText: "東南風為真，作法借風是演義創作", people: ["zhugeliang", "zhouyu"], episode: "SB06",
    novel: "《三國演義》寫諸葛亮登上七星壇披髮仗劍作法，成功借來三天三夜東南風幫周瑜火燒赤壁。", history: "半真半假！《三國志・吳書・周瑜傳》裴松之注引《江表傳》確實記載黃蓋火攻時「時東南風急」，並備妥「燥荻枯柴」等引火物，把握了長江冬季偶爾出現東南風的氣象時機；但「諸葛亮登壇作法借東風」是《三國演義》小說情節，正史完全沒有這一段。" },
  { id: "zhaoyun-quanjian", title: "劉備執意東征報仇時，趙雲曾苦勸『國賊是曹操，非孫權也』", verdict: "true", people: ["zhaoyun", "liubei"], episode: "SB06", claimLabel: "正史記載",
    novel: "關羽過世後，劉備在氣頭上堅持起兵攻打東吳，身邊好像只有文臣敢攔他，常勝將軍趙雲只管帶兵打仗。", history: "是真的！《三國志・蜀書・趙雲傳》裴松之注引《雲別傳》明確記載，趙雲當時冒著觸怒劉備的風險進諫：「國賊是曹操，非孫權也」，建議先滅曹魏、東吳自會服從。可惜劉備在怒氣下沒聽進去，最終在西元 221–222 年夷陵之戰大敗，正是《孫子兵法・火攻篇》「主不可以怒而興師」的歷史印證！" },
  { id: "sunzi-yongjian", title: "強調『不戰而屈人之兵』的《孫子兵法》，最後一章竟然專門教派間諜", verdict: "true", people: ["caocao"], episode: "SB06", claimLabel: "兵法原典",
    novel: "許多人以為正派的兵法書只講堂堂正正的排兵布陣，不會在最關鍵的結局篇幅大談間諜情報戰。", history: "是真的！《孫子兵法》共十三篇，壓軸的第 13 篇就是〈用間篇〉，把間諜分為因間、內間、反間、死間、生間「五間」。孫武甚至寫出「不知敵之情者，不仁之至也」——不願花成本查明敵情就讓士兵去冒險，才是真正的不仁慈；而且「先知者，不可取於鬼神……必取於人」，情報不能靠求神占卜，一定要靠真實查證。" },
  { id: "liushan-41years", title: "被笑『扶不起』的劉禪，其實是三國在位最久的皇帝", verdict: "true", people: ["liushan", "zhugeliang"], episode: "EP13", claimLabel: "正史記載",
    novel: "大家常以為劉禪沒多久就把蜀漢搞垮了，比曹操、孫權在位時間短得多。", history: "是真的！《三國志・後主傳》記載劉禪西元 223 年登基、263 年降魏，當了整整 41 年皇帝——比曹操、孫權、諸葛亮在位時間都久，確實是三國在位最久的皇帝；他在諸葛亮過世後還獨自穩住了蜀漢政局 29 年。" },
  { id: "liushan-lebusishu", title: "劉禪在洛陽宴會說出『此間樂，不思蜀也』與『誠如尊命』，最後善終", verdict: "true", people: ["liushan"], episode: "EP13", claimLabel: "史料記載",
    novel: "亡國皇帝被帶到敵國首都後，在宴會上故意裝傻說「這裡很快樂，不想回蜀國」，居然真的保住性命？", history: "都有史料記載！開城投降、兒子劉諶哭昭烈廟後自盡、洛陽宴會上那句「此間樂，不思蜀也」與「誠如尊命」，都記載於《三國志・後主傳》裴松之注引《漢晉春秋》；劉禪受封安樂縣公，西元 271 年在洛陽善終，享年 65 歲。" },
  { id: "liushan-huanghao", title: "正史批評劉禪晚年寵信宦官黃皓，導致蜀漢後期政治失序", verdict: "true", people: ["liushan"], episode: "EP13", claimLabel: "正史記載",
    novel: "有人幫劉禪平反說他只是大智若愚、裝傻保命，在位時其實一點問題都沒有。", history: "正史誠實保留對劉禪的批評！《三國志・後主傳》與《董允傳》記載，早期有諸葛亮、董允等人約束朝政，晚年劉禪寵信宦官黃皓、聽信鬼神之說，確實是蜀漢後期的一大問題，這也是為什麼不能把他說成完美無缺的皇帝。" },
  { id: "majun-fanche", title: "沒有電的三國時代，馬鈞真的做出小孩一轉就能灌溉的『翻車』與指南車", verdict: "true", people: [], episode: "TK01", claimLabel: "正史記載",
    novel: "很多人以為全自動抽水車、五十餘綜簡化成十二綜的織布綾機與指南車只是現代人的想像或傳說。", history: "正史有載！《三國志・魏書・杜夔傳》裴松之注引傅玄《馬鈞傳》明確記載，曹魏巧匠馬鈞改良翻車（龍骨水車）讓兒童轉動即可引水灌溉，並改良綾機、復原指南車與水轉百戲；不過指南車內部是否採用差速齒輪則屬後世工程學推測。" },
  { id: "shuipai-hanji", title: "三國時代已經有水力驅動風箱的高效煉鐵法『水排』，效益增為三倍", verdict: "true", people: [], episode: "TK01", claimLabel: "正史記載",
    novel: "古人打鐵只能靠人工一推一拉打風箱，三國時代不可能已經大量使用水力工業機械。", history: "是真的！《後漢書・杜詩傳》記載東漢杜詩始創水排鼓風冶鐵，《三國志・魏書・韓暨傳》更記載曹魏韓暨改以水排冶鐵，使效率「三倍於前」；至於其內部具體的曲軸連桿機構設計，則為後世工程推測。" },
  { id: "kongmingdeng-zhenjia", title: "諸葛亮發明『孔明燈』用來傳遞戰場軍情，正史《三國志》有明確記載", verdict: "fiction", verdictText: "正史未載", people: ["zhugeliang"], episode: "TK01", claimLabel: "民間傳說",
    novel: "大家都聽說諸葛亮（孔明）被困時製作熱氣球天燈「孔明燈」求援或傳遞軍事訊號。", history: "《三國志・諸葛亮傳》等正史完全沒有記載「孔明燈」，這屬於後世民間傳說附會；不過三國時期確實已使用蔡倫改良後的紙張，從長沙走馬樓吳簡與敦煌漢晉紙張實物可見當時正處於竹簡、木牘、絲帛與紙張並用的過渡時代。" },
  { id: "sanguo-food-brush", title: "三國老百姓一天只吃兩餐，沒有辣椒番茄，還會用楊枝和鹽茶漱口潔牙", verdict: "true", people: [], episode: "QA02", claimLabel: "生活史實",
    novel: "古裝劇裡三國英雄常常大口吃辣火鍋、番茄炒蛋，一天吃三餐，大家也好奇那時候沒有牙刷怎麼清潔牙齒。", history: "漢末三國百姓多是一日兩餐（上午「朝食」與下午「餔食」），主食為粟、麥餅、稻米與豆蔬魚肉；辣椒、番茄、馬鈴薯、地瓜、玉米、花生都要到明朝才從美洲傳入。潔牙方面，古禮記載「盥漱」，當時會用淡鹽水、溫茶湯漱口並以小楊枝剔牙（東吳古墓也出土過金牙籤）；把楊枝咬軟當牙刷的「楊枝揩齒法」則是唐朝以後才流行。" },
  { id: "guanyu-qinglongdao", title: "關羽拿八十二斤『青龍偃月刀』、呂布使雙耳『方天畫戟』上戰場", verdict: "fiction", verdictText: "宋元明才定型", people: ["guanyu", "lvbu", "zhangfei"], episode: "QA02",
    novel: "《三國演義》裡關羽揮舞八十二斤青龍偃月刀、呂布手持雙耳方天畫戟、張飛挺著丈八蛇矛，威風凜凜。", history: "正史《三國志・關羽傳》寫關羽白馬斬顏良是「策馬刺良於萬眾之中」，關鍵動詞是「刺」而非「劈」。漢末三國騎兵實戰主流兵器是長矛（矟）、戟、弓弩與筆直單刃的環首鐵刀；重柄青龍偃月刀與繁複的雙耳方天畫戟，都是宋元明以降兵器演變與小說戲曲融合後的藝術形象。" },
  { id: "diaochan-zhenjia", title: "四大美女『貂蟬』在正史《三國志》裡其實沒有名字", verdict: "adapted", verdictText: "原型為無名侍婢，貂蟬原指帽飾", people: ["lvbu"], episode: "QA02", claimLabel: "常見說法",
    novel: "司徒王允派義女「貂蟬」施展美人連環計，成功挑撥董卓與呂布反目成仇。", history: "《三國志・呂布傳》只記載呂布「與卓侍婢私通」，擔心被董卓發現而心生不安，全文沒有寫這位女子的姓名。「貂蟬」原本是漢代高官帽子上的貂尾與蟬形裝飾，後來才被戲曲與《三國演義》借來替這位侍婢取名並編出連環計。" },
  { id: "yushan-guanjin", title: "蘇軾名句『羽扇綸巾』寫的是諸葛亮拿著羽毛扇指揮赤壁之戰", verdict: "fiction", verdictText: "主詞是周瑜喔", people: ["zhouyu", "zhugeliang", "xiaoqiao"], episode: "QA02", claimLabel: "課本常見誤會",
    novel: "看到「羽扇綸巾，談笑間、檣櫓灰飛煙滅」，很多人因為戲劇印象，以為拿羽毛扇的一定是諸葛亮。", history: "蘇軾〈念奴嬌・赤壁懷古〉前一句寫的是「遙想公瑾當年，小喬初嫁了，雄姿英發。羽扇綸巾……」，主詞從頭到尾都是周瑜（字公瑾）！後世戲曲把羽扇綸巾變成諸葛亮的招牌造型，才常讓大家在考卷上把主角認錯。" },
  { id: "zhugeliang-yushan", title: "諸葛亮手搖白羽扇，其實是妻子黃月英親手送的定情禮物", verdict: "adapted", verdictText: "羽扇見於《語林》，贈扇為民間傳說", people: ["zhugeliang", "huangyueying"], episode: "MV06", claimLabel: "民間傳說",
    novel: "民間傳說黃月英嫁給諸葛亮時親手送他一把鵝毛白羽扇，讓他提醒自己冷靜思考、也藏著彼此的默契。", history: "黃月英贈扇屬於後世民間傳說；陳壽《三國志》正文並沒有提到諸葛亮拿羽扇。最早把諸葛亮和扇子寫在一起的文獻，是東晉裴啟筆記《語林》（見北宋《太平御覽》引），描寫他在渭濱對陣司馬懿時「素輿、葛巾、白毛扇」，展現魏晉名士從容不迫的風度。" },
  { id: "guamu-original", title: "『吳下阿蒙』與『刮目相看』是《三國志》正史記載，還是孫權勸學促成的", verdict: "true", people: ["sunquan", "lusu"], episode: "CY02", claimLabel: "成語出處",
    novel: "有人以為「吳下阿蒙」和「士別三日，刮目相看」只是後人編出來的讀書勵志故事。", history: "是真的！出自《三國志・吳書・呂蒙傳》裴松之注引《江表傳》：孫權勸呂蒙多讀書後，魯肅前去拜訪，驚嘆呂蒙學識大進、不再是昔日的「吳下阿蒙」，呂蒙回說：「士別三日，即更刮目相待！」這是真實正史對話。" },
  { id: "yushui-original", title: "『如魚得水』原本是劉備用來安撫關羽、張飛吃醋的三國正史名句", verdict: "true", people: ["liubei", "zhugeliang", "guanyu", "zhangfei"], episode: "CY02", claimLabel: "成語出處",
    novel: "「如魚得水」聽起來像一般的自然比喻，有人不知道它其實和劉備、諸葛亮、關羽、張飛有關。", history: "是真的！出自《三國志・蜀書・諸葛亮傳》：劉備和諸葛亮感情越來越融洽，關羽、張飛心裡不太高興，劉備便向兩人解釋「孤之有孔明，猶魚之有水也」，請他們別再多說，成為「如魚得水」的正史出處。" },
  { id: "simazhao-original", title: "『司馬昭之心，路人皆知』真的是三國末期曹魏皇帝曹髦說過的話", verdict: "true", people: [], episode: "CY02", claimLabel: "成語出處",
    novel: "這句成語太像現代人罵人的話了，讓人好奇三國時代真的有人當眾這樣點破司馬昭嗎？", history: "確係三國末期正史！出自《三國志・魏書・高貴鄉公紀》裴松之注引《漢晉春秋》：西元 260 年，年僅二十歲的魏帝曹髦拔劍衝出皇宮前喊出「司馬昭之心，路人所知也」，後來流傳成「司馬昭之心，路人皆知」。" },
  { id: "zhishang-yigu-era", title: "『紙上談兵』跟『一鼓作氣』也是三國時代打仗留下來的成語", verdict: "fiction", verdictText: "早了數百年，不是三國", people: [], episode: "CY02", claimLabel: "常見誤會",
    novel: "考卷常考三國成語，「紙上談兵」聽起來很像諸葛亮或馬謖，「一鼓作氣」也很像三國打仗的口號。", history: "都不是三國成語！《史記・廉頗藺相如列傳》記載「紙上談兵」是戰國長平之戰趙括的典故；《左傳・莊公十年》記載「一鼓作氣」是春秋長勺之戰曹劌的典故，兩者都比三國早了數百年，寫考卷千萬別誤植成三國喔！" },
  { id: "huangzhong-changsha", title: "黃忠在長沙城外和關羽大戰三天，還一箭射掉關羽頭盔上的紅纓", verdict: "fiction", verdictText: "正史未載", people: ["huangzhong", "guanyu"], episode: "EP14",
    novel: "《三國演義》寫黃忠與關羽在長沙交戰三天，兩人惺惺相惜，黃忠「百步穿楊」只射中關羽盔纓報答不殺之恩，魏延隨後斬殺韓玄獻城。", history: "正史完全沒有這些情節！《三國志・黃忠傳》只寫劉備攻佔長沙時，太守韓玄舉郡歸降，黃忠便「委質」跟隨劉備入蜀；「百步穿楊」的主角則是春秋神箭手養由基，比三國早七百多年。" },
  { id: "guanyu-laobing", title: "關羽聽說黃忠一起封將時，當眾說出『大丈夫終不與老兵同列』", verdict: "true", people: ["huangzhong", "guanyu"], episode: "EP14", claimLabel: "正史記載",
    novel: "劉備稱漢中王後封關羽為前將軍、黃忠為後將軍，關羽氣得不肯接受印綬，當場罵黃忠是老兵。", history: "這是正史記載！《三國志・蜀書・費詩傳》明載關羽聽聞黃忠為後將軍時怒說「大丈夫終不與老兵同列」，不肯拜受；直到前部司馬費詩提醒他蕭何、曹參也不會跟韓信爭位次，關羽才感悟受印。" },
  { id: "huangzhong-age", title: "黃忠在定軍山斬夏侯淵那年已經整整七十歲，正史有寫出他的年齡", verdict: "adapted", verdictText: "年長為真，但沒寫七十歲", people: ["huangzhong"], episode: "EP14", claimLabel: "常見說法",
    novel: "戲曲與《三國演義》總說黃忠七十歲還老當益壯，定軍山一戰斬殺「曹魏大都督」夏侯淵。", history: "半真半假！黃忠確實是當時蜀漢最年長的將領，並在建安二十四年（219 年）於定軍山聽從法正「可擊矣」一戰斬殺夏侯淵（見《三國志・先主傳》《法正傳》《黃忠傳》）；但正史沒有記載黃忠確切出生年與「七十歲」，「老當益壯」出自東漢馬援，夏侯淵的官職則是征西將軍而非大都督。" },
  { id: "huatuo-mafeisan", title: "神醫華佗用『麻沸散』幫病人全身麻醉開刀，還差點拿斧頭劈開曹操腦袋治頭痛", verdict: "adapted", verdictText: "麻沸散開腹為真，斧頭開腦是小說", people: ["caocao"], episode: "TK02", claimLabel: "常見說法",
    novel: "曹操犯頭風病時找華佗來看診，華佗說要喝麻沸散後拿利斧劈開腦殼取出風涎，曹操懷疑他想謀害自己而下令處死。", history: "半真半假！《三國志・魏書・華佗傳》確實記載華佗讓病人以酒服「麻沸散」（《後漢書》補充以酒服），麻醉無痛後剖腹割除病灶、洗滌腸胃並縫合敷藥，一個月即康復，只是藥方未見諸史書；但正史華佗只用針灸替曹操緩解頭風，後來因請假回家照顧妻子卻逾期不歸、數次推託才惹怒曹操遇害，「斧頭開腦」是《三國演義》戲劇化情節。" },
  { id: "zhangzhongjing-shanghan", title: "張仲景寫出《傷寒雜病論》確立『辨證論治』，桂枝湯、麻黃湯很多藥方沿用至今", verdict: "true", people: [], episode: "TK02", claimLabel: "正史醫書",
    novel: "東漢末年大瘟疫讓無數家庭失去親人，有位叫張仲景的醫生整理出六經辨證規則，寫成沿用一千八百年的經典藥方書。", history: "是真的！東漢末年建安大瘟疫期間，張機（字仲景）親歷宗族不到十年死去三分之二，潛心收集醫案寫成《傷寒雜病論》（後世分傳為《傷寒論》與《金匱要略》），確立中醫「辨證論治」系統與桂枝湯、麻黃湯、小柴胡湯等經典方劑；至於「醫聖」尊稱與當長沙太守「坐堂行醫」則是後世尊崇與民間故事。" },
  { id: "wushisan-poison", title: "魏晉名士愛穿寬大衣服到處散步，其實很多是吃了會中毒發熱的『五石散』", verdict: "true", people: [], episode: "TK02", claimLabel: "史書記載",
    novel: "古裝畫裡的魏晉名士常常穿得寬寬鬆鬆、甚至大冷天光腳散步，大家以為那只是追求瀟灑時尚。", history: "是真的！曹魏末年何晏等人推崇服用鐘乳石、紫石英、白石英、石硫磺、赤石脂五種礦物研粉的「五石散（寒食散）」，服後體內燥熱、皮膚敏感發燙，只能吃冷食、穿寬大舊衣在屋外急走散熱（「行散」），不散熱甚至會皮膚潰爛中毒喪命，確見於史書與《世說新語》記載。" },
  { id: "chibi-800k", title: "赤壁之戰曹操帶了『水軍八十萬眾』南下，和孫劉聯軍決戰", verdict: "adapted", verdictText: "信中號稱八十萬，實計約二十餘萬", people: ["caocao", "zhouyu", "sunquan"], episode: "SP05", claimLabel: "常見說法",
    novel: "曹操寫信給孫權放話「今治水軍八十萬眾，方與將軍會獵於吳」，大家都以為赤壁曹軍真的帶了八十幾萬大軍。", history: "「八十萬」是曹操寫信給東吳的心理戰號稱（《三國志・周瑜傳》裴松之注引《江表傳》）。依周瑜在《三國志・周瑜傳》的分析，曹操從北方帶來的兵約十五六萬，加上劉表投降的部隊約七八萬，實計約二十餘萬，對上孫劉聯軍約五萬；《三國演義》則進一步寫成八十三萬。" },
  { id: "guandu-700k", title: "官渡之戰袁紹出動七十萬大軍、曹操只有七萬，差了整整十倍", verdict: "adapted", verdictText: "正史為十萬對『兵不滿萬』", people: ["caocao"], episode: "SP05", claimLabel: "常見說法",
    novel: "《三國演義》寫官渡之戰袁紹率領七十萬大軍南下，曹操只靠七萬兵力硬撐。", history: "《三國志・武帝紀》記載袁紹挑選精兵十萬、騎兵一萬，而曹操前線則記載「兵不滿萬」（裴松之注認為曹軍實際總兵力應不只一萬，但確實遠少於袁軍）；「七十萬對七萬」是《三國演義》誇大後的數字。" },
  { id: "longzhongdui-27", title: "諸葛亮二十七歲在草廬提出『隆中對』，為劉備畫出三分天下藍圖", verdict: "true", people: ["zhugeliang", "liubei"], episode: "SP05", claimLabel: "正史記載",
    novel: "二十七歲的年輕軍師諸葛亮還沒出門打過一場仗，就在草廬裡替劉備算好北拒曹操、東和孫權的天下大計。", history: "是真的！《三國志・蜀書・諸葛亮傳》完整記載了建安十二年（207 年）劉備「凡三往，乃見」後諸葛亮發表的〈隆中對〉；依史書所記西元 234 年「年五十四」推算，諸葛亮當時正值虛歲 27 歲。" },
  { id: "piliche-hot-oil", title: "三國攻城會用『霹靂車』發石機，守城時也會往下倒滾燙的熱油", verdict: "adapted", verdictText: "霹靂車為真，守城極少倒熱油", people: ["caocao", "zhugeliang"], episode: "QA03", claimLabel: "常見說法",
    novel: "電影與遊戲裡的攻城戰總有好幾層樓高的雲梯、大型拋石車，守城士兵還會抱起大鍋往城下倒滾燙熱油。", history: "半真半假！《三國志・袁紹傳》與〈明帝紀〉裴注引《魏略》確實記載官渡之戰曹操採納劉曄建議造發石車（聲如雷、袁軍號「霹靂車」），以及陳倉之戰蜀軍動用雲梯、衝車、井闌與地道；但古代油脂昂貴珍稀，守城禦敵多用火箭燒雲梯、檑木、滾石與沸湯，極少浪費大量熱油傾潑。" },
  { id: "sanguo-population-army", title: "三國後期魏蜀吳總人口各僅數百萬，『八十萬大軍』根本湊不出來", verdict: "true", people: ["caocao", "zhouyu", "sunquan", "liushan"], episode: "QA03", claimLabel: "正史戶籍",
    novel: "歷史故事動輒寫「起兵十萬」「曹操八十萬大軍」，讓人以為三國時代每次打仗隨便都有幾十萬人在場。", history: "拿戶籍帳冊一算就知道灌水多少！東漢末大亂前全國約五千六百餘萬人，到三國後期蜀漢亡時（263 年）僅約九十四萬人、兵十萬二千（《三國志・後主傳》注引《蜀記》），東吳亡時（280 年）約兩百三十萬人、兵二十三萬（《孫皓傳》注引《晉陽秋》），曹魏亦僅四百四十餘萬人；《周瑜傳》拆解赤壁曹軍實約二十餘萬眾，糧草後勤才是兵力真正上限。" },
  { id: "battlefield-duel-50", title: "三國兩軍開打前，雙方大將都會騎馬到場中央報全名單挑五十回合", verdict: "fiction", verdictText: "說書與演義創作", people: ["guanyu", "lvbu"], episode: "QA03",
    novel: "兩軍陣前戰鼓一響，兩邊大將單騎出陣大喊姓名，大戰五十、三百回合不分勝負，明天再戰。", history: "這是後世說書與《三國演義》的戲劇設計！正史戰場靠團體陣型、長矛牆、弓弩齊射與騎兵包抄；翻遍《三國志》，極少數近身交鋒（如關羽白馬「策馬刺良於萬眾之中」、孫策神亭嶺遇太史慈互奪手戟與頭盔、呂布長安城外與郭汜獨戰）全是高速突襲或遭遇戰，幾秒內分勝負。" },
  { id: "night-raid-signals", title: "古代夜襲沒有對講機，士兵要咬木片『銜枚禁聲』、用暗號與偽裝旗幟辨敵我", verdict: "true", people: ["caocao"], episode: "QA03", claimLabel: "戰場史實",
    novel: "黑漆漆的半夜沒有通訊設備與夜視鏡，軍隊偷襲時不怕隊友走散或誤傷自己人嗎？", history: "是真的！古人夜襲靠三關紀律：銜枚禁聲（口咬木片、馬蹄包布）、事先約定暗號口令與臂標燈火訊號，以及熟路嚮導；建安五年（200 年）曹操奇襲烏巢時由許攸帶路，全軍更「皆用袁軍旗幟」偽裝（《武帝紀》注引《曹瞞傳》），遇盤問便稱是袁公派來增援。" },
  { id: "guagu-huatuo-timeline", title: "關羽刮骨療毒約在 219 年，而華佗早在 208 年就已過世，不可能穿越去動刀", verdict: "true", people: ["guanyu"], episode: "QA03", claimLabel: "史實時間線",
    novel: "大家都看過華佗幫關羽刮骨療毒，關羽還一邊和馬良下圍棋轉移注意力。", history: "時間線一對就穿幫！《三國志・關羽傳》確有軍醫為關羽「破臂刮骨去毒」，當時他正「割炙引酒，言笑自若」（吃烤肉喝酒），並沒有下圍棋；且華佗約於建安十三年（208 年）遭曹操處死，關羽樊城中矢刮骨約在 219 年前後，相差十一年以上，動刀軍醫並非華佗。" },
  { id: "guojia-yiji-liaodong", title: "郭嘉死前留下神秘錦囊『遺計定遼東』，讓曹操不戰收服公孫康、拿下袁尚袁熙", verdict: "fiction", verdictText: "正史沒有遺計", people: ["guojia", "caocao"], episode: "EP15",
    novel: "《三國演義》寫郭嘉病逝前交給曹操一封錦囊遺計，預言只要按兵不動，遼東公孫康就會斬殺袁尚、袁熙獻上首級。", history: "遼東沒有「遺計」！《三國志・郭嘉傳》與〈武帝紀〉記載，郭嘉在建安十二年（207 年）遠征烏桓還師途中病逝、年三十八歲；「緩之使自相圖」是曹操自己的判斷——曹操說「吾方使康斬送尚、熙首，不煩兵矣」，九月引兵自柳城還，當月公孫康果然斬下袁尚、袁熙首級送來。" },
  { id: "guojia-shisheng", title: "郭嘉在官渡之戰前才臨時獻上『十勝十敗論』，把袁紹的十個弱點分析給曹操", verdict: "adapted", verdictText: "確有此說，但早了三年", people: ["guojia", "caocao"], episode: "EP15", claimLabel: "常見說法",
    novel: "官渡之戰開打前夕，郭嘉拿著「十勝十敗論」把袁紹的十個弱點一條條算給曹操聽，替曹軍注入強心針。", history: "《三國志・郭嘉傳》裴松之注引《傅子》確實記載郭嘉提出「十勝十敗」說，但時間點其實在建安二年（197 年）討伐呂布前不久，比建安五年（200 年）的官渡之戰足足早了三年！" },
  { id: "guojia-wuhuan", title: "遠征烏桓時，郭嘉斷言劉表不敢襲許都並主張『留輜重、兵貴神速』奇襲柳城", verdict: "true", people: ["guojia", "caocao"], episode: "EP15", claimLabel: "正史記載",
    novel: "遠征烏桓路途遙遠，郭嘉說服曹操不必擔心後方，丟下笨重糧車輕裝狂衝奇襲柳城，沿途還忍飢挨餓。", history: "《三國志・郭嘉傳》明確記載郭嘉斷言劉表不敢讓劉備襲擊許都，並主張「留輜重、兵貴神速」奇襲柳城，原文「輕任之則備不為用」與「掩其不意」都是正史原文；當時盧龍古道是在嚮導田疇帶領下鑿山開路，而「沙地缺水忍飢」則是還師途中的事。" },
  { id: "guojia-chenqun", title: "陳群屢次當廷檢舉郭嘉『數廷訴嘉』，這段史料其實出自《郭嘉傳》而非《陳群傳》", verdict: "true", people: ["guojia", "caocao"], episode: "EP15", claimLabel: "史料出處",
    novel: "常聽說以剛正出名的陳群屢次檢舉郭嘉行為不檢點，很多人以為這段一定寫在陳群自己的傳記裡。", history: "陳群「數廷訴嘉」確有其事，但這段記載其實出自《三國志・郭嘉傳》，而不是《陳群傳》！面對陳群一再彈劾，郭嘉坦然自若，曹操不但沒有疏遠郭嘉，反而更加看重他不拘小節的遠見與才能，同時也敬重陳群堅守法紀的態度。" },
  { id: "chibi-mengchong", title: "黃蓋火燒赤壁到底用幾艘戰船？『數十艘蒙衝鬥艦』與『輕利艦十舫』不能混在一起", verdict: "adapted", verdictText: "兩條史料版本不同", people: ["zhouyu", "caocao"], episode: "TK03", claimLabel: "史料對照",
    novel: "故事和影片有時說黃蓋帶了幾十艘重裝蒙衝鬥艦衝向曹營，有時又說只帶了十艘輕快戰船。", history: "兩條出處不同、千萬別混用！陳壽《三國志・周瑜傳》正文寫的是「黃蓋……乃取蒙衝鬥艦數十艘，實以薪草，膏油灌其中」；而裴松之注引的《江表傳》則記為「輕利艦十舫」（十艘輕快戰船）。兩條史料對船型與船數記載有別，考據時需分開標明出處。" },
  { id: "wangjun-tiesuo", title: "晉將王濬用草人木筏拔鐵錐、麻油巨炬燒斷長江鐵鎖，連舫巨艦上還能跑馬", verdict: "true", people: [], episode: "TK03", claimLabel: "正史記載",
    novel: "戰船甲板上能蓋木頭城樓讓騎兵在船面跑馬，還能用綁著草人的木筏拔除江底鐵錐、灌麻油大火炬燒斷攔江大鐵鎖！", history: "都載於《晉書・王濬傳》！王濬在益州監造的連舫巨艦「方百二十步，受二千餘人。以木為城，起樓櫓，開四出門，其上皆得馳馬來往」；孫權也曾造載三千宿衛的巨型樓船「長安」（見《江表傳》《水經注》）。西元 280 年滅吳之戰中，王濬確以大筏綁草人、善水者先行破鐵錐，再用十餘丈灌麻油巨炬燒鎖「須臾，融液斷絕」；但鐵錐鐵鎖的根數、長度與重量原文未載，「高溫燒紅軟化＋船衝張力拉斷」則為現代學者推測。" },
  { id: "shuimi-gecang", title: "三國戰船就已經發明『一艙進水也不會沉』的成熟水密隔艙", verdict: "adapted", verdictText: "已有分艙雛形，宋代才成熟", people: [], episode: "TK03", claimLabel: "常見說法",
    novel: "網路文章常說三國時代的戰船早就發明完善的現代「水密隔艙」，就算一個船艙破洞，整艘船也不會沉沒。", history: "半真半假！廣州出土的東漢陶器船模型確實已見將船艙分隔成前中後數格的橫向隔艙壁雛形，證明漢代到三國工匠已懂得用隔板強化船體；但真正把隔板縫隙用桐油灰等材料徹底填封防水、達到抗沉功能的成熟水密隔艙海船技術，唐代多見於文獻，實物證據要到宋代泉州灣古沉船才完整出現。" },
  { id: "weiwen-yizhou", title: "西元 230 年孫權派萬人船隊渡海找夷洲，當時還沒有指南針羅盤導航", verdict: "true", people: ["sunquan"], episode: "TK03", claimLabel: "正史記載",
    novel: "三國東吳船隊跨越海洋遠航時，還沒有現代羅盤可用，只能看季節風向、夜裡觀星，並放長繩下鉤撈海底泥沙判斷位置。", history: "是真的！《三國志・吳書・孫權傳》明載黃龍二年（230 年）孫權遣衛溫、諸葛直率「甲士萬人」浮海求夷洲及亶洲，惜因欠缺精準羅盤與海圖，一年餘返航時士卒疾疫死者十之八九、兩人亦遭下獄問罪。當時航海尚未運用指南針羅盤（指南針用於航海的明確文獻始見於北宋《萍洲可談》），主要仰賴候風、觀星與測深繩辨位。" },
  { id: "biroufusheng-original", title: "劉備感嘆自己太久沒騎馬打仗而說出的『髀肉復生』，確有《三國志》注引史料記載", verdict: "true", people: ["liubei"], episode: "CY03", claimLabel: "成語出處",
    novel: "劉備寄居荊州時上完廁所摸到大腿長出肥肉，忍不住感嘆時光流逝，很多人以為這只是演義編出來的誇張橋段。", history: "確有史料記載！《三國志・蜀書・先主傳》裴松之注引《九州春秋》載，劉備寄居荊州數年，某日如廁見大腿長肉（「髀裡肉生」）而流淚，向劉表感嘆昔日天天騎馬征戰從不長肉，如今久不騎馬卻老之將至、功業未建。" },
  { id: "laoji-wangzi-original", title: "『老驥伏櫪，志在千里』跟『妄自菲薄』，都是曹操與諸葛亮親筆寫下的原創名句", verdict: "true", people: ["caocao", "zhugeliang"], episode: "CY03", claimLabel: "成語出處",
    novel: "寫作文常把「老驥伏櫪，志在千里」和「妄自菲薄」當成一般古詩或四字成語背下來，卻不確定是不是三國人物親手寫的。", history: "兩句都是貨真價實的三國親筆原創！建安十二年（207 年）曹操五十三歲北征烏桓凱旋時，寫下〈步出夏門行・龜雖壽〉名句「老驥伏櫪，志在千里」（收錄於《樂府詩集》《文選》）；「妄自菲薄」則是諸葛亮建興五年（227 年）親筆寫進〈前出師表〉（「不宜妄自菲薄，引喻失義」）的原文！" },
  { id: "laodang-baibu-era", title: "『老當益壯』是黃忠說的、跟『百步穿楊』一樣都是三國時代出產的成語", verdict: "fiction", verdictText: "前朝典故，不是三國", people: ["huangzhong"], episode: "CY03", claimLabel: "考卷常見誤會",
    novel: "大家常在國語考卷看到黃忠就被聯想到「老當益壯」和「百步穿楊」，以為這兩個成語都誕生在三國時代。", history: "考卷連連看千萬別塞進三國這一欄！「老當益壯」出自東漢初期名將馬援（《後漢書・馬援傳》），比三國早了百餘年，並非黃忠所創；「百步穿楊」更早到春秋楚國神射手養由基（《戰國策・西周策》），原文只寫「百發百中」，早於三國七百餘年，兩者都是「前朝大前輩成語」喔！" },
  { id: "caocao-jingshan-lengjian", title: "曹操在景山頂上看趙雲長坂坡突圍，因愛才下令『不許放冷箭』", verdict: "fiction", verdictText: "演義情節", people: ["zhaoyun", "caocao"], episode: "MV08",
    novel: "《三國演義》寫曹操站在景山頂上看見趙雲威武突圍，問清姓名後愛才心切，急忙傳令「不許放冷箭，只要捉活的」，趙雲才得以衝出包圍。", history: "這段也是《三國演義》的戲劇創作！陳壽《三國志・蜀書・趙雲傳》關於長坂坡只記載「雲身抱弱子，即後主也，保護甘夫人，即後主母也，皆得免難」，裴松之注引《趙雲別傳》也沒有曹操在景山觀戰或下令「不許放冷箭」的記載。" },
  { id: "dano-chuyi", title: "東漢皇室歲末用『大儺』驅鬼，還找來一百二十位童子追著瘟疫跑", verdict: "true", people: [], episode: "SP06", claimLabel: "正史記載",
    novel: "兩千年前沒有煙火倒數，聽說東漢皇宮在過年前最後一天會辦一場「驅鬼大遊行」，由披熊皮的面具人領軍、一百二十個小孩拿著鼓在宮裡追趕惡鬼？", history: "是真的！《後漢書・禮儀志》詳細記載東漢歲末「大儺」（先臘一日）驅疫儀式：宮中選拔一百二十位十至十二歲少年擔任「侲子」，戴紅頭巾、穿黑衣並手持大鼓，跟著黃金四目、披熊皮執戈的「方相氏」在皇宮裡吶喊追逐，把代表疾病與厄運的瘟疫送出門外。" },
  { id: "baozhu-bamboo", title: "三國時代沒有火藥鞭炮，古人過年『爆竹』真的是拿真竹子丟進火裡燒", verdict: "true", people: [], episode: "SP06", claimLabel: "古籍記載",
    novel: "過年放鞭炮劈里啪啦響，很多人以為從漢朝、三國起大家過年就是點燃紙捲火藥鞭炮。", history: "當時還沒發明火藥！南北朝《荊楚歲時記》記載正旦「爆竹」是在庭院生火燒真竹子，竹節裡的空氣受熱膨脹爆裂、「烞熚有聲」，古人相信能嚇走瘟疫；門口掛的也不是紅紙春聯，而是寫著門神名字的兩塊「桃符」。一直到宋代火藥普及後，才演變成火藥爆竹。" },
  { id: "tusu-jiaobai-wine", title: "漢末三國正月初一全家喝『屠蘇酒』迎新年，而且是華佗發明的", verdict: "fiction", verdictText: "時代較晚，漢末喝椒柏酒", people: [], episode: "SP06", claimLabel: "常見誤會",
    novel: "古詩常寫「爆竹聲中一歲除，春風送暖入屠蘇」，有人以為三國人正旦也喝屠蘇酒，配方還是神醫華佗留下的。", history: "《荊楚歲時記》記載漢末魏晉正旦喝的是加入花椒與柏葉的「椒柏酒」，用來敬老祈福；「屠蘇酒」則是更後來才流傳的藥酒配方，傳說將發明人歸給華佗或孫思邈都屬於民間傳說，並非三國正史記載。" },
  { id: "caorui-calendar", title: "三國曹魏皇帝真的曾把曆法改來改去，讓全國多過了一次十二月", verdict: "true", people: [], episode: "SP06", claimLabel: "正史記載",
    novel: "曆法看起來固定不變，但曹魏皇帝曹叡當政時真的把曆法與過年月份改了又改，最後還被臣子勸回來？", history: "是真的！《三國志・魏書・明帝紀》與《宋書・禮志》記載，魏明帝曹叡時期推動改行「景初曆」並一度更動歲首正朔，使全國曆法月份銜接出現調整、彷彿多過了一次十二月，後來在臣子勸諫與後續調整下恢復常軌。" },
  { id: "sunce-xiaobawang", title: "孫策在正史就叫『小霸王』，僅靠千餘舊部渡江打下江東還讓曹操忌憚", verdict: "adapted", verdictText: "平定江東為真，小霸王是演義稱號", people: ["sunce", "zhouyu", "caocao"], episode: "EP16", claimLabel: "常見說法",
    novel: "大家常叫孫策「小霸王」，說他年紀輕輕靠著一千多名老部下渡江打下整個江東，連曹操都感嘆很難跟他爭鋒。", history: "打下江東與曹操嘆「猘兒難與爭鋒」都是正史！《三國志・孫破虜討逆傳》記載孫策（175－200 年，字伯符）父孫堅歿後投袁術，後領父舊部千餘人及舅父吳景、從兄孫賁兵力渡江，與周瑜協力數年間平定江東數郡；不過正史稱他「孫郎」，「小霸王」是《三國演義》讚詩中的叫法。" },
  { id: "sunce-shentingling", title: "孫策與太史慈在神亭嶺單挑奪戟奪頭盔，當場就把太史慈收服回營", verdict: "adapted", verdictText: "神亭嶺單挑為真，收服是在後來的勇里", people: ["sunce"], episode: "EP16", claimLabel: "常見說法",
    novel: "神亭嶺上孫策與太史慈在馬上單挑、互奪手戟與頭盔後，太史慈立刻投降歸順並幫忙招撫舊部。", history: "半真半假！《三國志・太史慈傳》確有神亭嶺孫策率十三從騎突遇太史慈，孫策奪得太史慈手戟、太史慈奪得孫策兜鍪；但神亭一戰雙方軍馬趕到便各自罷手分開，太史慈遁蕪湖、進住涇縣，是後來孫策進討並於「勇里」俘獲後才親解其縛、放他一人招撫舊部，隔日中午準時歸營！" },
  { id: "sunce-yuji-ghost", title: "孫策二十六歲突然過世，是因為殺了道士于吉，在鏡子裡被鬼魂嚇死的", verdict: "fiction", verdictText: "志怪傳說，正史為刺傷創劇逝世", people: ["sunce"], episode: "EP16", claimLabel: "民間傳說",
    novel: "《三國演義》寫孫策殺掉道士于吉後，鏡子裡不斷出現于吉鬼魂索命，最後驚嚇過度吐血而死。", history: "「鏡中鬼魂」是志怪小說《搜神記》的神怪傳說！《三國志・孫破虜討逆傳》記載建安五年（200 年）孫策輕騎出獵甩開護衛，遭前吳郡太守許貢門客刺傷面頰、創劇不治逝世，年僅二十六歲；許貢先前是上表漢獻帝稱孫策「驍雄，與項籍相似」（演義改為密信曹操）。《江表傳》僅寫殺于吉縣首於市，陳壽正史正文甚至未載于吉一事。" },
  { id: "sunce-tuogu", title: "孫策臨終傳位給孫權時，說出名言『內事不決問張昭，外事不決問周瑜』", verdict: "adapted", verdictText: "託孤傳位為真，這句台詞出自《三國演義》", people: ["sunce", "sunquan", "zhouyu"], episode: "EP16", claimLabel: "常見誤會",
    novel: "《三國演義》寫孫策臨終交代十九歲的弟弟孫權：「內事不決問張昭，外事不決問周瑜！」", history: "臨終傳位給十八歲（虛歲十九）的弟弟孫權是真的，但這句台詞出自《三國演義》第二十九回！《三國志・孫破虜討逆傳》記載的託孤原文是「舉賢任能，各盡其心，以保江東，我不如卿」與「公等善相吾弟」，並呼孫權佩上印綬。" }
];

/* ---------------- 🗳️ 下一位來賓候選人 ---------------- */
const CANDIDATES = [
  { id: "machao", name: "馬超", faction: "shu", teaser: "錦馬超真的把曹操追到割鬚棄袍嗎？" },
  { id: "dianwei", name: "典韋", faction: "wei", teaser: "用生命守護曹操的貼身保鑣。" },
  { id: "huatuo", name: "華佗", faction: "qun", teaser: "神醫真的想幫曹操開腦嗎？" },
  { id: "diaochan", name: "貂蟬", faction: "qun", teaser: "四大美女之一……但她真的存在嗎？" },
  { id: "taishici", name: "太史慈", faction: "wu", teaser: "神亭嶺跟孫策單挑奪走頭盔，第二天又一個人準時回營的好漢！" },
  { id: "lvmeng", name: "呂蒙", faction: "wu", teaser: "從不讀書到讓人刮目相看，白衣渡江的主角。" },
  { id: "jiangwei", name: "姜維", faction: "shu", teaser: "諸葛亮的接班人，一個人扛起北伐。" },
  { id: "dongzhuo", name: "董卓", faction: "qun", teaser: "大反派也有話要說？" },
  { id: "xunyu", name: "荀彧", faction: "wei", teaser: "被曹操稱為「吾之子房」的王佐之才，為什麼最後卻分道揚鑣？" },
  { id: "zhangliao", name: "張遼", faction: "wei", teaser: "逍遙津八百破十萬，連孫權都差點被他抓走！" }
];

/* ---------------- 📋 題目看板 ---------------- */
const TOPICS = [
  { id: "t-zhangliao", type: "人物", title: "張遼來作客：逍遙津八百破十萬，人數懸殊時怎麼穩住全軍的心？", status: "collecting" },
  { id: "t-caochong", type: "故事", title: "曹沖稱象是真的嗎？東漢末年的神童與大象從哪裡來？", status: "collecting" },
  { id: "t-travel", type: "生活", title: "三國人出遠門沒有導航與飯店，怎麼看地圖、住驛站、過城門？", status: "collecting" },
  { id: "t-idiom4", type: "成語", title: "三國成語大追緝④：鞠躬盡瘁、才高八斗、如嚼雞肋背後的真實故事", status: "collecting" },
  { id: "t-tk04", type: "故事", title: "三國黑科技④：沒有衛星怎麼畫比例尺地圖？不用爬山怎麼量出山多高？", status: "collecting" },
  { id: "t-school", type: "生活", title: "三國小朋友要寫作業嗎？竹簡寫錯字沒有橡皮擦怎麼改？", status: "collecting" },
  { id: "t-huatuo", type: "人物", title: "華佗來作客：神醫當年到底是不是真的想用斧頭劈開曹操的腦袋？", status: "recording", episode: "EP17" },
  { id: "t-sunce", type: "人物", title: "孫策來作客：20 歲打下整個江東、神亭嶺單挑與 26 歲遇刺的真相", status: "aired", episode: "EP16" },
  { id: "t-sp06", type: "生活", title: "跨年特輯 SP06：古人怎麼跨年？大儺驅疫、燒真竹子、椒柏酒與曹操劉備的新年計畫", status: "aired", episode: "SP06" },
  { id: "t-idiom3", type: "成語", title: "三國成語大追緝 CY03：三顧茅廬、髀肉復生、老驥伏櫪、妄自菲薄與冒牌貨老當益壯・百步穿楊", status: "aired", episode: "CY03" },
  { id: "t-tk03", type: "故事", title: "三國黑科技 TK03：樓船跑馬、大火炬燒斷鐵鎖橫江、水密隔艙真相與無羅盤遠航夷洲", status: "aired", episode: "TK03" },
  { id: "t-guojia", type: "人物", title: "郭嘉來作客：看問題比別人快一步時，怎麼說真話又不怕被討厭？", status: "aired", episode: "EP15" },
  { id: "t-qa03", type: "生活", title: "聽眾問答 QA03：雲梯霹靂車與倒熱油、八十萬大軍灌水、單挑 50 回合、夜襲暗號與關羽刮骨時間線", status: "aired", episode: "QA03" },
  { id: "t-sp05", type: "故事", title: "年終特輯 SP05：2026 誰最像三國人物？WBC 逆轉勝、徒手攀 101、台股雲霄飛車與 AI 軍師", status: "aired", episode: "SP05" },
  { id: "t-tk02", type: "故事", title: "三國黑科技 TK02：華佗麻沸散、張仲景《傷寒雜病論》、刮骨去毒與五石散", status: "aired", episode: "TK02" },
  { id: "t-tk01", type: "故事", title: "三國黑科技 TK01：馬鈞翻車、損益連弩、水排與蔡侯紙", status: "aired", episode: "TK01" },
  { id: "t-huangzhong", type: "人物", title: "黃忠來作客：七十歲照樣在定軍山斬夏侯淵的老當益壯傳奇", status: "aired", episode: "EP14" },
  { id: "t-sb06", type: "故事", title: "孫子兵法 SB06：火攻篇與用間篇，最終回看懂風向科學與情報哲學", status: "aired", episode: "SB06" },
  { id: "t-liushan", type: "人物", title: "劉禪來作客：被叫「扶不起」的阿斗，其實當了 41 年皇帝", status: "aired", episode: "EP13" },
  { id: "t-sp04", type: "故事", title: "時事特輯 SP04：三國版 AI 假新聞與釣魚訊息，抹書間韓遂與假訊息防詐", status: "aired", episode: "SP04" },
  { id: "t-sb05", type: "故事", title: "孫子兵法 SB05：行軍篇、地形篇與九地篇，看懂自然線索與置之死地而後生", status: "aired", episode: "SB05" },
  { id: "t-sb04", type: "故事", title: "孫子兵法 SB04：軍爭篇與九變篇，為什麼故意繞遠路反而更快", status: "aired", episode: "SB04" },
  { id: "t-lusu", type: "人物", title: "魯肅來作客：被演成老好人的頂級戰略家", status: "aired", episode: "EP12" },
  { id: "t-cy01", type: "成語", title: "三國成語大追緝 CY01：畫餅充飢、七步成詩、草木皆兵哪個才是正史？", status: "aired", episode: "CY01" },
  { id: "t-sb03", type: "故事", title: "孫子兵法 SB03：兵勢篇與虛實篇，怎麼靠位置與節奏借力使力", status: "aired", episode: "SB03" },
  { id: "t-yueying", type: "人物", title: "黃月英來作客：打破刻板印象、用實力說話", status: "aired", episode: "EP11" },
  { id: "t-sb02", type: "故事", title: "孫子兵法 SB02：謀攻篇與軍形篇，不戰而屈人之兵與百戰不殆", status: "aired", episode: "SB02" },
  { id: "t-sp03", type: "故事", title: "時事特輯 SP03：黃仁勳 11 天回歸 CEO vs 歷史上的皇帝歸位", status: "aired", episode: "SP03" },
  { id: "t-sb01", type: "故事", title: "孫子兵法 SB01：始計篇與作戰篇，開打前先學會按計算機", status: "aired", episode: "SB01" },
  { id: "t-qa01", type: "生活", title: "聽眾問答 QA01：軍營廁所、赤兔馬食量、盔甲多重", status: "aired", episode: "QA01" },
  { id: "t-caocao", type: "人物", title: "曹操坐上來賓椅：主持人反轉大審問", status: "aired", episode: "EP10" },
  { id: "t-food", type: "生活", title: "三國人每天吃什麼？有沒有刷牙？", status: "aired", episode: "QA02" },
  { id: "t-diaochan", type: "故事", title: "貂蟬到底存不存在？", status: "aired", episode: "QA02" },
  { id: "t-chibi-who", type: "故事", title: "赤壁之戰到底誰的功勞最大？", status: "aired", episode: "QA02" },
  { id: "t-poem", type: "詩詞", title: "課本裡的三國詩詞：杜牧、蘇軾寫的是真的嗎？", status: "aired", episode: "QA02" },
  { id: "t-idiom2", type: "成語", title: "成語第二彈：刮目相看、如魚得水、司馬昭之心", status: "aired", episode: "CY02" },
  { id: "t-weapon", type: "生活", title: "青龍偃月刀、方天畫戟，三國真的有這些兵器嗎？", status: "aired", episode: "QA02" },
  { id: "t-kongcheng", type: "故事", title: "空城計到底有沒有發生？", status: "aired", episode: "EP08" },
  { id: "t-caochuan", type: "故事", title: "草船借箭是誰的點子？", status: "aired", episode: "EP03" },
  { id: "t-sp01", type: "成語", title: "望梅止渴、樂不思蜀背後的故事", status: "aired", episode: "SP01" },
  { id: "t-sp02", type: "生活", title: "古代沒有投票箱，怎麼選出好官員？", status: "aired", episode: "SP02" }
];

/* ---------------- 🎭 你是哪位三國人物 ---------------- */
const PERSONA_QUIZ = [
  { q: "分組報告，大家都不想當組長，你會……", options: [
    { t: "我來！先幫大家分工。", p: ["sunquan", "liubei", "lusu", "sunce"] },
    { t: "我負責最難的部分，交給我。", p: ["zhaoyun", "guanyu", "huangyueying", "huangzhong"] },
    { t: "先觀察一下，等最好的時機再出手。", p: ["simayi", "luxun", "liushan", "guojia"] },
    { t: "誰的組最強，我就去哪一組！", p: ["lvbu"] } ] },
  { q: "朋友考得比你好，你心裡想……", options: [
    { t: "好厲害！我要問他怎麼讀的。", p: ["zhouyu", "liubei"] },
    { t: "哼，下次我一定贏回來！", p: ["lvbu", "zhangfei", "sunce"] },
    { t: "沒關係，我照自己的步調慢慢來。", p: ["simayi", "liushan"] },
    { t: "我會默默努力，讓大家刮目相看。", p: ["luxun", "sunquan", "huangyueying", "huangzhong"] } ] },
  { q: "被別人誤會的時候，你通常……", options: [
    { t: "當場大聲說清楚！", p: ["zhangfei", "guanyu"] },
    { t: "先冷靜，用行動證明自己。", p: ["luxun", "zhaoyun", "huangyueying", "guojia"] },
    { t: "笑笑不生氣，時間會證明一切。", p: ["simayi", "zhouyu", "liushan"] },
    { t: "找大家一起聊聊，把話講開。", p: ["liubei", "sunquan", "lusu"] } ] },
  { q: "你最喜歡的下課活動是……", options: [
    { t: "打球、跑步，動起來最開心！", p: ["zhangfei", "lvbu", "huangzhong", "sunce"] },
    { t: "彈琴、畫畫，做點有美感的事。", p: ["zhouyu"] },
    { t: "下棋、玩策略遊戲。", p: ["simayi", "luxun", "huangyueying", "guojia"] },
    { t: "和一大群朋友聊天。", p: ["liubei", "sunquan"] },
    { t: "幫老師或同學的忙。", p: ["zhaoyun", "guanyu"] } ] },
  { q: "朋友跟你借了東西一直沒還，你會……", options: [
    { t: "直接去要回來！", p: ["zhangfei", "lvbu"] },
    { t: "提醒一次，相信他會還。", p: ["guanyu", "liubei", "huangzhong"] },
    { t: "先不說，看看他什麼時候想起來。", p: ["simayi", "liushan"] },
    { t: "想一個不傷感情的方法提醒他。", p: ["zhouyu", "luxun", "sunquan", "lusu"] } ] },
  { q: "如果你有一個超能力，你想要……", options: [
    { t: "永遠不會害怕。", p: ["zhaoyun", "huangzhong"] },
    { t: "天下無敵的力量。", p: ["lvbu", "guanyu"] },
    { t: "看穿每個人在想什麼。", p: ["simayi", "zhouyu", "guojia"] },
    { t: "讓大家都願意跟我一起努力。", p: ["liubei", "sunquan", "lusu", "liushan", "sunce"] },
    { t: "生氣時能瞬間冷靜。", p: ["zhangfei", "luxun"] } ] },
  { q: "你最想聽到別人怎麼稱讚你？", options: [
    { t: "「有你在，我就放心了。」", p: ["zhaoyun", "liubei", "guojia"] },
    { t: "「你說到做到，超有信用！」", p: ["guanyu"] },
    { t: "「你好有耐心，好沉得住氣。」", p: ["simayi", "luxun"] },
    { t: "「你好有才華，又很大方！」", p: ["zhouyu", "huangyueying", "lusu"] },
    { t: "「你超勇敢、超講義氣！」", p: ["zhangfei", "lvbu", "sunquan", "huangzhong", "sunce"] } ] }
];

/* ---------------- ⚔️ 你來當軍師（戰役抉擇） ----------------
   每場戰役 5 個左右的關鍵時刻；real: true 是當年真正的選擇。
   投票鍵：poll:<戰役id>-<步驟id>:<選項k>（例如 poll:guandu-1:b），不可改 id。
   places 座標用 400×300 的示意圖，不按比例；icon: city|capital|camp|grain|ford。
   map.arrows 第三格填 sides 的 key 或 "feint"（佯攻）；map.fx: [地點 id 或 [x, y], clash|fire|flag, 陣營]。 */
const BATTLES = [
  {
    id: "guandu", title: "官渡之戰", year: "西元 200 年（建安五年）",
    role: "caocao", foe: "袁紹", seal: "官渡之戰",
    sides: { cao: { name: "曹操軍", flag: "曹", color: "var(--wei)" }, yuan: { name: "袁紹軍", flag: "袁", color: "var(--qun)" } },
    status: "published",
    teaser: "兵比對手少很多、糧食快吃完了——換你當曹操，五個關鍵決定，你能以少勝多嗎？",
    introSay: { who: "caocao", say: "這一場我最有經驗了……不過這次換你來決定，我不劇透！" },
    intro: "東漢末年，北方最強的是袁紹，他擁有四個州、兵多糧足。曹操控制皇帝所在的許都，地盤小、兵也少。西元 200 年，袁紹大軍南下，雙方在黃河南岸的官渡決戰。現在，你就是曹操。",
    people: ["caocao", "guanyu"], episodes: ["EP04"],
    terrain: [
      { type: "mountains", at: [[44, 40, 12], [64, 36, 15], [86, 42, 11], [36, 214, 11], [54, 224, 15], [72, 232, 10]] },
      { type: "grass", at: [[112, 128], [262, 196], [300, 168], [96, 262], [282, 244], [244, 84], [372, 158]] },
      { type: "river", name: "黃河", label: 27, d: "M10 62 C 80 50, 140 78, 210 72 S 330 92, 392 118" }
    ],
    places: {
      liyang: { x: 318, y: 46, name: "黎陽", side: "yuan", icon: "city" },
      baima: { x: 312, y: 126, name: "白馬", side: "cao", icon: "city" },
      yanjin: { x: 170, y: 92, name: "延津", side: "", icon: "ford" },
      wuchao: { x: 236, y: 128, name: "烏巢", side: "yuan", icon: "grain" },
      yuanying: { x: 176, y: 150, name: "袁紹大營", side: "yuan", icon: "camp" },
      guandu: { x: 150, y: 190, name: "官渡", side: "cao", icon: "camp" },
      xu: { x: 196, y: 268, name: "許都", side: "cao", icon: "capital" }
    },
    steps: [
      {
        id: "1", place: "白馬", map: { focus: ["baima", "yanjin"], arrows: [["guandu", "yanjin", "feint"], ["yanjin", "baima", "cao"], ["liyang", "baima", "yuan"]], fx: [["baima", "clash"]] },
        scene: "袁紹派大將顏良包圍白馬城，守城的東郡太守劉延快撐不住了。你的兵比袁紹少很多，如果正面硬拚，很可能被袁紹的主力包圍。",
        q: "白馬快被攻破了，你要怎麼救？",
        options: [
          { k: "a", t: "全軍立刻衝去白馬，跟顏良正面對決！", who: "zhugeliang", say: "兵少還正面對撞，袁紹的主力一到，就變成以卵擊石了。" },
          { k: "b", t: "先假裝要從延津渡河、偷襲袁紹後方，等他分兵，再快速回頭救白馬。", who: "caocao", say: "嘿嘿，這招我熟。聲東擊西，讓對手自己把兵分散。", real: true },
          { k: "c", t: "白馬守不住了，乾脆放棄，保存實力。", who: "xiaoqiao", say: "那城裡的人怎麼辦？他們還在等主公來救耶。" }
        ],
        reveal: "曹操採用謀士荀攸的計策：先帶兵到延津，裝作要渡河繞到袁紹背後。袁紹果然分兵往西去攔。曹操趁機急行軍趕到白馬，派張遼、關羽打先鋒。關羽望見顏良的旗幟，騎馬衝進大軍之中擊敗顏良，白馬之圍就此解除。（那時關羽暫時在曹操陣營。）",
        source: "《三國志・武帝紀》《三國志・關羽傳》",
        lesson: "打不過全部，就想辦法讓對手分散。"
      },
      {
        id: "2", place: "延津", map: { focus: ["yanjin"], arrows: [["baima", "yanjin", "cao"], ["liyang", "yanjin", "yuan"]], fx: [["yanjin", "clash"]] },
        scene: "救下白馬後，你帶著白馬的百姓和物資車隊沿著黃河往西撤。袁紹派大將文醜，和當時投靠袁紹的劉備，帶著五六千名騎兵追上來。你身邊的騎兵還不到六百。",
        q: "追兵越來越近，你要怎麼辦？",
        options: [
          { k: "a", t: "大家快逃回營地，能跑多快就跑多快！", who: "xiaoqiao", say: "帶著一大串車子，跑得過騎兵嗎？我看很懸。" },
          { k: "b", t: "叫騎兵卸下馬鞍休息，把物資車隊留在路上當誘餌。", who: "caocao", say: "敵人看到滿地好東西，你猜他們會先打仗，還是先搶東西？", real: true },
          { k: "c", t: "原地排好陣形，跟他們拚了！", who: "zhugeliang", say: "六百對五六千……勇氣可嘉，但算術不太及格。" }
        ],
        reveal: "將領們都主張退回營地，荀攸卻說：這些物資正是用來引誘敵人的，怎麼能撤走！曹操讓騎兵解下馬鞍、放馬休息。袁紹的騎兵趕到後，看到物資就分散去搶。曹操等到時機成熟，一聲令下全體上馬，以不到六百騎打敗對方，文醜在這一戰中陣亡。",
        source: "《三國志・武帝紀》",
        lesson: "看穿對手想要什麼，就能讓他自己亂掉。"
      },
      {
        id: "3", place: "官渡", map: { focus: ["guandu", "yuanying"], arrows: [["yuanying", "guandu", "yuan"]], fx: [["guandu", "clash"]] },
        scene: "雙方在官渡對峙好幾個月。袁紹堆起土山、搭高樓往你的營裡射箭，大家走路都要頂著盾牌；你造出能拋石頭的「霹靂車」把高樓打垮。袁紹改挖地道，你就挖長溝擋住。可是——你的糧食快吃完了，士兵也累壞了。",
        q: "快撐不下去了，你要怎麼辦？",
        options: [
          { k: "a", t: "撤回許都，先保住根據地再說。", who: "xiaoqiao", say: "退回去是安全了，可是袁紹會乖乖放過你嗎？" },
          { k: "b", t: "先別慌，寫信和留守許都的荀彧商量，再咬牙撐一下。", who: "caocao", say: "我當年真的寫了這封信。最難的時候，要找對的人商量。", real: true },
          { k: "c", t: "孤注一擲，全軍衝出營地跟袁紹決戰！", who: "zhugeliang", say: "對方兵多糧足，最希望的就是你沉不住氣。" }
        ],
        reveal: "曹操真的動過撤退的念頭，寫信給荀彧商量。荀彧回信說：現在糧食雖然少，但還不像當年楚漢在滎陽、成皋相持那麼慘；雙方都撐到極限時，局面一定會出現變化，「此用奇之時，不可失也」——現在正是出奇制勝的時機，千萬不能錯過。曹操決定堅持下去。",
        source: "《三國志・荀彧傳》《三國志・武帝紀》",
        lesson: "最難熬的時候，往往也是轉機快來的時候。"
      },
      {
        id: "4", place: "烏巢", map: { focus: ["wuchao"], arrows: [["guandu", "wuchao", "cao"], ["yuanying", "guandu", "yuan"]], fx: [["wuchao", "fire"]] },
        scene: "就在這時，袁紹的謀士許攸跑來投靠你。他說：袁紹的糧車都屯在烏巢，由淳于瓊帶兵看守，只要派兵偷襲、燒掉糧草，袁軍很快就會自己垮掉。可是身邊的人都懷疑：這會不會是陷阱？",
        q: "要不要相信許攸？",
        options: [
          { k: "a", t: "太可疑了，不理他，繼續守營。", who: "zhugeliang", say: "謹慎是好事，但千載難逢的機會，也可能就這樣溜走了。" },
          { k: "b", t: "相信他！留人守營，自己親自帶五千人連夜偷襲烏巢。", who: "caocao", say: "這種關鍵時刻，老闆一定要親自上場。", real: true },
          { k: "c", t: "半信半疑，派一小隊人去試試看就好。", who: "xiaoqiao", say: "如果是真的，兵太少打不下來；如果是假的，還是白白損失。一半相信，兩邊都顧不好喔。" }
        ],
        reveal: "曹操身邊很多人懷疑，只有荀攸和賈詡勸他出兵。曹操留曹洪守大營，親自帶步兵和騎兵五千人連夜出發，天亮時趕到烏巢，擊敗淳于瓊，燒掉袁軍的糧草。袁紹派去攻打曹營的張郃、高覽，聽說烏巢失守，乾脆投降曹操。袁軍全面潰散，袁紹只帶著八百名騎兵渡過黃河逃走。",
        source: "《三國志・武帝紀》《三國志・袁紹傳》",
        lesson: "看準機會，就要全力出手。"
      },
      {
        id: "5", place: "官渡", map: { focus: ["guandu"], arrows: [["guandu", "liyang", "cao"]], fx: [["guandu", "flag", "cao"]] },
        scene: "打贏了！清點袁紹留下的東西時，士兵搬來一大疊信。打開一看，竟然有不少是你的部下和許都的官員，偷偷寫給袁紹的信——當時大家都以為你會輸。",
        q: "這些信，你要怎麼處理？",
        options: [
          { k: "a", t: "一封一封查清楚，把寫信的人都找出來處罰！", who: "xiaoqiao", say: "這樣一來，營裡每個人都會睡不著覺吧……" },
          { k: "b", t: "看都不看，全部燒掉。", who: "caocao", say: "袁紹那麼強的時候，連我都不知道能不能撐住，何況是大家呢？", real: true },
          { k: "c", t: "偷偷留起來，以後誰不聽話就拿出來。", who: "zhugeliang", say: "用把柄管人，大家只會怕你，不會真心跟著你。" }
        ],
        reveal: "根據《三國志》裴松之注引《魏氏春秋》，曹操把這些信全部燒掉，說：「當紹之強，孤猶不能自保，而況眾人乎！」意思是：袁紹那麼強的時候，連我都不確定能不能保住自己，何況是大家呢？原本心裡不安的人都放下心來，更願意跟著他。",
        source: "《三國志・武帝紀》裴松之注引《魏氏春秋》",
        lesson: "體諒別人一時的害怕，能換來真心的跟隨。"
      }
    ],
    myths: [
      { verdict: "adapted", claim: "《三國演義》這樣演", text: "關羽先斬顏良、再誅文醜，一個人包辦袁紹的兩員大將。",
        truth: "擊敗顏良的確實是關羽，《三國志・關羽傳》有記載；但文醜是在延津之戰中陣亡，史書沒有說是關羽殺的。" },
      { verdict: "adapted", claim: "常見說法", text: "袁紹七十萬大軍，曹操只有七萬，差了整整十倍。",
        truth: "《三國志・武帝紀》說袁紹挑選精兵十萬、騎兵一萬，曹操這邊「兵不滿萬」。不過裴松之認為曹軍不可能這麼少，這個數字可能寫得偏小。可以確定的是：曹操的兵比較少，但雙方實際差多少，史書沒有精確答案。" },
      { verdict: "adapted", verdictText: "有出處，但不是正史正文", claim: "常見說法", text: "許攸來投靠時，曹操高興到光著腳跑出去迎接。",
        truth: "這段出自裴松之注引的《曹瞞傳》，不是《三國志》正文。《曹瞞傳》是吳國人寫的，常常專挑曹操的糗事來寫，所以聽聽就好，記得它的出處。" }
    ],
    endings: [
      { min: 5, title: "你就是曹操本人吧？！", text: "五個決定都和曹操當年一模一樣。曹操：人才！這是人才啊！合約呢？" },
      { min: 3, title: "官渡名軍師", text: "大部分關鍵都被你抓到了，再差一點點，就能把袁紹的糧草燒個精光。" },
      { min: 0, title: "另類奇謀家", text: "你走了一條和曹操不一樣的路。歷史沒辦法重來，但想想看：如果照你的選法，結局會變成怎樣？" }
    ]
  },
  {
    id: "chibi", title: "赤壁之戰", year: "西元 208 年（建安十三年）",
    role: "zhouyu", foe: "曹操", seal: "赤壁之戰",
    sides: {
      cao: { name: "曹操軍", flag: "曹", color: "var(--wei)" },
      wu: { name: "孫權軍", flag: "吳", color: "var(--wu)" },
      liu: { name: "劉備軍", flag: "劉", color: "var(--shu)" }
    },
    status: "published",
    teaser: "曹操號稱八十萬大軍順江而下——換你當周瑜，五個關鍵決定，你能以少勝多、火燒赤壁嗎？",
    introSay: { who: "xiaoqiao", say: "夫君……啊不是，這位軍師，這一場就交給你了！" },
    intro: "曹操統一北方後，大軍南下。西元 208 年，他拿下荊州，準備順著長江往東，消滅江東的孫權。江東上上下下人心惶惶。這一次，你是孫權手下的將領——周瑜。",
    people: ["zhouyu", "zhugeliang", "caocao"], episodes: ["EP03"], stories: ["chibi", "caochuan"],
    terrain: [
      { type: "mountains", at: [[258, 266, 11], [278, 258, 15], [298, 268, 10], [140, 40, 11], [160, 34, 14]] },
      { type: "lake", name: "洞庭湖", x: 128, y: 246, rx: 38, ry: 18 },
      { type: "grass", at: [[118, 150], [132, 160], [150, 146], [104, 162], [250, 228], [200, 40], [372, 70]] },
      { type: "river", name: "長江", label: 24, below: true, d: "M10 112 C 70 118, 110 196, 170 196 S 240 160, 270 138 S 320 92, 340 118 S 372 180, 392 196" }
    ],
    places: {
      changban: { x: 66, y: 64, name: "長坂", side: "", icon: "ford" },
      jiangling: { x: 44, y: 98, name: "江陵", side: "cao", icon: "city" },
      huarong: { x: 136, y: 136, name: "華容", side: "", icon: "city" },
      wulin: { x: 214, y: 150, name: "烏林", side: "cao", icon: "camp" },
      chibi: { x: 236, y: 200, name: "赤壁", side: "wu", icon: "camp" },
      xiakou: { x: 300, y: 82, name: "夏口", side: "liu", icon: "city" },
      chaisang: { x: 352, y: 214, name: "柴桑", side: "wu", icon: "capital" }
    },
    steps: [
      {
        id: "1", place: "柴桑", map: { focus: ["chaisang"], arrows: [["jiangling", "wulin", "cao"]] },
        scene: "曹操寫信給孫權：「今治水軍八十萬眾，方與將軍會獵於吳。」意思是要帶八十萬水軍來東吳「打獵」。孫權的大臣們嚇壞了，張昭等人都勸孫權投降。魯肅建議孫權把你從鄱陽找回來商量。",
        q: "孫權問你：打，還是降？",
        options: [
          { k: "a", t: "曹軍太強了，投降比較安全。", who: "caocao", say: "好好好！周郎果然是人才，合約我已經準備好了！" },
          { k: "b", t: "分析曹軍的弱點，勸孫權開戰。", who: "xiaoqiao", say: "我就知道夫君會這樣說！", real: true },
          { k: "c", t: "先拖著不回答，看曹操會不會自己退兵。", who: "zhugeliang", say: "拖下去，等曹操把荊州的兵和船整頓好，就更難打了。" }
        ],
        reveal: "周瑜對孫權說，曹操這次犯了好幾個兵家大忌：北方的馬超、韓遂還沒平定，曹操有後顧之憂；北方士兵不習慣坐船打仗；天氣寒冷，戰馬沒有草料；遠道而來水土不服，一定會生病。孫權聽完，據說拔刀砍斷面前的桌子：「誰再說要投降，就跟這張桌子一樣！」",
        source: "《三國志・周瑜傳》；曹操的信與孫權砍桌子出自裴松之注引《江表傳》",
        lesson: "對手看起來很強時，先冷靜找出他的弱點。"
      },
      {
        id: "2", place: "夏口", map: { focus: ["xiakou", "chaisang"], arrows: [["changban", "xiakou", "liu"], ["chaisang", "xiakou", "wu"]] },
        scene: "曹操大軍南下時，劉備在長坂被追上，一路逃到夏口，和劉表的長子劉琦會合。諸葛亮親自來到柴桑，想說服孫權聯手。可是劉備剛打了敗仗，兵力不多……",
        q: "要不要和劉備聯手抗曹？",
        options: [
          { k: "a", t: "不用！東吳自己打就好，免得功勞被分走。", who: "xiaoqiao", say: "夫君，打架的時候多一個朋友，總比多一個敵人好吧？" },
          { k: "b", t: "聯手！一起對付共同的敵人。", who: "zhugeliang", say: "亮千里迢迢跑這一趟，等的就是這句話。", real: true },
          { k: "c", t: "叫劉備先去前線擋曹軍，我們在後面看情況。", who: "caocao", say: "讓別人去擋刀？這招我欣賞……不過劉備可沒那麼好騙。" }
        ],
        reveal: "諸葛亮到柴桑見孫權，分析局勢：劉備雖然在長坂吃了敗仗，但關羽的水軍和劉琦的士兵加起來還有兩萬人左右；曹軍遠道而來，就像「強弩之末」——射了很遠的箭，到最後連薄薄的絲綢都穿不透；北方人不習慣水戰，荊州百姓也不是真心歸順曹操。孫權聽了很高興，派周瑜、程普、魯肅帶水軍三萬人，跟著諸葛亮去和劉備會合。",
        source: "《三國志・諸葛亮傳》",
        lesson: "面對強大的對手，找到同伴一起面對。"
      },
      {
        id: "3", place: "赤壁", map: { focus: ["chibi", "wulin"], arrows: [["xiakou", "chibi", "wu"], ["wulin", "chibi", "cao"]], fx: [["chibi", "clash"]] },
        scene: "聯軍在赤壁和曹軍相遇。曹軍裡已經有很多人生病，第一次交手就被打退，退到長江北岸的烏林紮營，雙方隔著長江對峙。你的部將黃蓋觀察到：曹軍的戰船一艘接一艘，船頭船尾都連在一起。",
        q: "敵人比我們多，對峙下去怎麼辦？",
        options: [
          { k: "a", t: "全軍划船衝過去，正面決戰！", who: "zhugeliang", say: "人家比我們多好幾倍，正面硬碰，算盤怎麼打都不划算。" },
          { k: "b", t: "曹軍的船連在一起——用火攻！", who: "caocao", say: "……這一題可以跳過嗎？", real: true },
          { k: "c", t: "繼續等，等曹軍病到自己撤退。", who: "xiaoqiao", say: "等是可以等，可是萬一曹軍適應了這裡，病都好了呢？" }
        ],
        reveal: "黃蓋向周瑜建議：「今寇眾我寡，難與持久。然觀操軍船艦首尾相接，可燒而走也。」——敵人多、我們少，拖久了對我們不利；但曹軍的船首尾相連，可以用火燒，讓他們逃走！周瑜採納了這個計策。",
        source: "《三國志・周瑜傳》",
        lesson: "仔細觀察，對手最大的特點，也可能是他最大的弱點。"
      },
      {
        id: "4", place: "烏林", map: { focus: ["wulin"], arrows: [["chibi", "wulin", "wu"]], fx: [["wulin", "fire"]] },
        scene: "火攻的計畫定了，可是問題來了：火船要怎麼靠近曹營，又不被發現？",
        q: "要怎麼把火船送到曹營旁邊？",
        options: [
          { k: "a", t: "趁半夜偷偷划過去點火。", who: "zhugeliang", say: "曹營一定有人站崗，船隊一靠近就會被發現。" },
          { k: "b", t: "讓黃蓋寫信假裝投降，再帶著裝滿柴草的船「來投降」。", who: "caocao", say: "……這招我當年真的信了。不准笑。", real: true },
          { k: "c", t: "從南岸往北岸射火箭。", who: "xiaoqiao", say: "長江那麼寬，火箭射得到對岸嗎？" }
        ],
        reveal: "黃蓋準備了幾十艘戰船，裝滿柴草、澆上油，用布幕蓋住、插上旗子，先寫信給曹操說要投降，船後面還綁著逃生用的小船。船隊靠近時，曹軍士兵都伸長脖子看，指著說：「黃蓋來投降了！」黃蓋一聲令下，所有船同時點火。當時風勢很強，大火一路燒到岸上的營寨，曹軍大敗。",
        source: "《三國志・周瑜傳》",
        lesson: "讓對手放下戒心，比硬闖更有效。"
      },
      {
        id: "5", place: "華容", map: { focus: ["huarong", "jiangling"], arrows: [["wulin", "huarong", "cao"], ["huarong", "jiangling", "cao"], ["chibi", "jiangling", "wu"]], fx: [["wulin", "flag", "wu"]] },
        scene: "曹軍大敗，曹操帶著剩下的兵馬從陸路往江陵撤退。",
        q: "曹操逃走了，你要怎麼做？",
        options: [
          { k: "a", t: "乘勝追擊！水路、陸路一起追。", who: "caocao", say: "喂喂，給我留點面子好不好……", real: true },
          { k: "b", t: "見好就收，回柴桑慶功。", who: "zhugeliang", say: "曹操還留著江陵這個大據點，這時候收手，等於讓他喘口氣。" },
          { k: "c", t: "派人去華容道埋伏，等曹操經過時再放他走。", who: "xiaoqiao", say: "等等——華容道放走曹操那段，是《三國演義》寫的吧？" }
        ],
        reveal: "劉備和周瑜水陸並進，一路追到南郡。曹操走的華容道又濕又泥濘，只好讓體弱的士兵背草鋪路，人馬才勉強通過。曹操留下曹仁守江陵，自己回到北方。周瑜接著和曹仁在江陵相持一年多，曹仁才撤走。赤壁之戰後，曹操再也沒能南下統一天下，三國鼎立的局面慢慢形成。",
        source: "《三國志・周瑜傳》《三國志・武帝紀》；華容道的路況出自裴松之注引《山陽公載記》",
        lesson: "勝利之後也要把握機會，別讓對手喘過氣。"
      }
    ],
    myths: [
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "諸葛亮趁大霧派草船靠近曹營，「借」到十萬支箭。",
        truth: "赤壁之戰的史書沒有這件事。裴松之注引《魏略》記載，幾年後孫權坐大船去看曹軍，船的一邊中了太多箭快翻了，孫權就讓船掉頭，另一邊也中箭，船才恢復平衡。小說把類似的故事搬到諸葛亮身上。" },
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "諸葛亮登上七星壇作法，「借」來東南風。",
        truth: "《三國志・周瑜傳》只說放火時「時風盛猛」，裴注引《江表傳》說「時東南風急」。風是自然吹來的，周瑜他們把握住了時機，史書沒有提到任何人作法。" },
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "周瑜當眾痛打黃蓋，演一齣「苦肉計」騙曹操。",
        truth: "正史只記載黃蓋寫信假裝投降，沒有挨打這一段。「周瑜打黃蓋，一個願打一個願挨」這句俗語，是從小說來的。" },
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "關羽在華容道攔住曹操，念在舊情放他一馬。",
        truth: "裴注引《山陽公載記》寫了曹操在華容道的狼狽，但完全沒有關羽。這是小說為了表現關羽重義氣而創作的情節。" },
      { verdict: "adapted", claim: "常見說法", text: "曹操有八十三萬大軍。",
        truth: "曹操自己在信裡說「八十萬」（《江表傳》），但周瑜估計：曹操從北方帶來的不過十五六萬，加上劉表投降的部隊七八萬；北方兵走了很遠的路已經很疲憊，降兵也還在觀望。「八十萬」比較像是嚇人用的數字。" }
    ],
    endings: [
      { min: 5, title: "你就是周公瑾本人吧？！", text: "五個決定都和周瑜一樣。小喬：夫君，是你嗎？" },
      { min: 3, title: "赤壁名將", text: "大部分關鍵都被你抓到了，曹操的戰船已經開始冒煙了！" },
      { min: 0, title: "另類奇謀家", text: "你走了一條和周瑜不一樣的路。歷史沒辦法重來，但想想看：如果照你的選法，結局會變成怎樣？" }
    ]
  },
  {
    id: "yiling", title: "夷陵之戰", year: "西元 221–222 年（章武元年至二年）",
    role: "luxun", foe: "劉備", seal: "夷陵之戰",
    sides: {
      wu: { name: "吳軍", flag: "吳", color: "var(--wu)" },
      liu: { name: "劉備軍", flag: "漢", color: "var(--shu)" }
    },
    status: "published",
    teaser: "劉備親率大軍為關羽報仇，吳國老將都不服你這個年輕書生——換你當陸遜，五個關鍵決定，你沉得住氣嗎？",
    introSay: { who: "xiaoqiao", say: "東吳的未來，就交給你了，陸都督！" },
    intro: "西元 219 年，關羽丟了荊州、兵敗身亡，劉備和孫權從盟友變成仇人。221 年，劉備稱帝後，親自率領大軍順著長江東下，要為關羽報仇。孫權任命年輕的陸遜為大都督，帶領五萬吳軍迎戰。這一次，你就是陸遜。",
    people: ["luxun", "liubei", "zhugeliang"], episodes: ["EP09", "EP07"], stories: ["huoshao", "anjian", "baizhentu"],
    terrain: [
      { type: "mountains", at: [[22, 50, 12], [44, 40, 16], [70, 52, 12], [100, 42, 14], [128, 54, 11], [36, 150, 13], [64, 160, 16], [96, 152, 11], [150, 186, 13], [178, 196, 10], [190, 64, 15], [214, 58, 11]] },
      { type: "camps", side: "liu", at: [[128, 112], [150, 122], [170, 130], [188, 140], [206, 150]] },
      { type: "grass", at: [[300, 228], [340, 92], [360, 236], [276, 96], [236, 250]] },
      { type: "river", name: "長江", label: 86, below: true, d: "M10 96 C 50 100, 80 116, 120 112 S 190 134, 240 168 S 320 186, 392 172" }
    ],
    places: {
      baidi: { x: 30, y: 82, name: "白帝城", side: "liu", icon: "city" },
      zigui: { x: 98, y: 122, name: "秭歸", side: "liu", icon: "camp" },
      maan: { x: 200, y: 92, name: "馬鞍山", side: "", icon: "camp" },
      xiaoting: { x: 226, y: 150, name: "猇亭", side: "liu", icon: "camp" },
      yidao: { x: 262, y: 214, name: "夷道", side: "wu", icon: "city" },
      luxun: { x: 314, y: 140, name: "陸遜大營", side: "wu", icon: "camp" }
    },
    steps: [
      {
        id: "1", place: "夷陵", map: { focus: ["luxun"], arrows: [["baidi", "zigui", "liu"], ["zigui", "xiaoting", "liu"]] },
        scene: "劉備大軍順著長江東下，一路攻進吳國，士氣正旺。吳軍將領有的是孫策時代的老將，有的是孫家的親戚，看你這個年輕書生當主帥，都不太服氣，個個吵著要馬上出戰。",
        q: "劉備來勢洶洶，你要怎麼應戰？",
        options: [
          { k: "a", t: "立刻迎戰，讓大家看看我的本事！", who: "caocao", say: "年輕人想證明自己，可以理解……但對手正在氣頭上，硬碰最吃虧。" },
          { k: "b", t: "先退一步，把山路讓給劉備，等他累了再說。", who: "xiaoqiao", say: "以退為進，陸都督好沉得住氣！", real: true },
          { k: "c", t: "再派人向劉備求和。", who: "zhugeliang", say: "孫權其實派人求和過，連亮的哥哥諸葛瑾都寫了信……主公還是沒答應。" }
        ],
        reveal: "陸遜對將領們說：劉備大軍剛東下，銳氣正盛，又佔據高處和險要，很難一下子攻破；萬一失利，損失就大了。這裡不是平原，而是山路，劉備的大軍施展不開，在山林之間只會越來越疲憊，等他露出破綻再出手。將領們還是不服，陸遜按著劍說：自己雖然是個書生，但受了主公的命令，大家要各守本分、聽從指揮。",
        source: "《三國志・陸遜傳》；求和信見《三國志・諸葛瑾傳》",
        lesson: "對手氣勢最旺的時候，不一定要正面接招。"
      },
      {
        id: "2", place: "夷道", map: { focus: ["yidao"], arrows: [["xiaoting", "yidao", "liu"]], fx: [["yidao", "clash"]] },
        scene: "劉備的先頭部隊包圍了夷道城，守城的是孫家宗室孫桓。孫桓派人來求救，將領們都說：「孫桓是主公的家族，被圍得這麼緊，怎麼可以不救？」",
        q: "要不要派兵去救孫桓？",
        options: [
          { k: "a", t: "馬上救！自己人不能不管。", who: "xiaoqiao", say: "講義氣是好事，可是一出兵，就正好落入劉備的節奏了。" },
          { k: "b", t: "先不救，相信孫桓守得住。", who: "caocao", say: "敢對主公的親戚說「你先撐著」……這小子膽子不小，我喜歡。", real: true },
          { k: "c", t: "叫孫桓先投降，保住性命。", who: "zhugeliang", say: "城還守得住就投降，也太可惜了吧？" }
        ],
        reveal: "陸遜說：孫桓很得士兵的心，城牆堅固、糧食充足，不用擔心；等我的計策一施展，就算不去救，夷道之圍也會自己解除。後來陸遜大破劉備，夷道果然解圍。孫桓見到陸遜時說：「之前我真的怪你不來救我，到今天才知道，你的調度自有道理。」",
        source: "《三國志・陸遜傳》",
        lesson: "看清全局，不被一時的情緒帶著走。"
      },
      {
        id: "3", place: "猇亭", map: { focus: ["xiaoting"], arrows: [["xiaoting", "luxun", "liu"]] },
        scene: "劉備派將領吳班帶著幾千人，在平地上紮營，天天來叫陣挑戰。吳軍將領看到對方人不多，都摩拳擦掌想出擊。",
        q: "對方只有幾千人，要不要出擊？",
        options: [
          { k: "a", t: "人這麼少，全軍出擊一口氣吃掉！", who: "xiaoqiao", say: "太好打的仗，常常不是真的好打喔。" },
          { k: "b", t: "按兵不動，這裡面一定有詐。", who: "zhugeliang", say: "……被看穿了。這一招，本來是主公的妙計。", real: true },
          { k: "c", t: "派一小隊人去試試看。", who: "caocao", say: "小隊出去萬一中埋伏，正好送對方一場勝利，幫他們鼓舞士氣。" }
        ],
        reveal: "將領們都想出擊，陸遜卻說：「此必有譎，且觀之。」——這裡面一定有詐，先看看再說。果然，劉備知道計策不成，只好讓埋伏在山谷裡的八千名士兵走出來。原來吳班只是誘餌！",
        source: "《三國志・陸遜傳》",
        lesson: "看起來太容易的機會，先想想背後有沒有陷阱。"
      },
      {
        id: "4", place: "猇亭", map: { focus: ["xiaoting"], arrows: [["luxun", "xiaoting", "wu"]], fx: [[[150, 122], "fire"], [[188, 140], "fire"], ["xiaoting", "fire"]] },
        scene: "從正月一直對峙到夏天，劉備的軍隊在山林間連紮了幾十座營寨。天氣炎熱，士兵越來越疲憊、士氣也低落了。你先派兵試著攻打一座營寨，卻沒有成功，將領們抱怨：「白白損失兵力！」",
        q: "時機到了嗎？你要怎麼決戰？",
        options: [
          { k: "a", t: "再等等，還不是時候。", who: "xiaoqiao", say: "已經等了半年，現在正是對方最累的時候，再等下去，機會可能就溜走了。" },
          { k: "b", t: "叫每個士兵帶一把茅草，放火燒營！", who: "caocao", say: "營寨連在樹林裡，又是大熱天……這把火，我在赤壁看過。", real: true },
          { k: "c", t: "集中全軍，從正面一座一座硬攻。", who: "zhugeliang", say: "剛剛試攻一座都不順利了，幾十座要攻到什麼時候？" }
        ],
        reveal: "陸遜說：「吾已曉破之之術。」——我已經知道怎麼打敗他了。他下令每個士兵拿一把茅草，用火攻營寨。火勢一起，各路吳軍同時進攻，一口氣攻破劉備四十多座營寨。劉備退到馬鞍山，連夜突圍，靠著驛站的人把丟下的盔甲堆在山路上燒起來擋住追兵，才逃回白帝城。諸葛亮後來嘆氣說：要是法正還在，一定能勸住主公不要東征。",
        source: "《三國志・陸遜傳》；諸葛亮的話見《三國志・法正傳》",
        lesson: "耐心等待，是為了在最好的時機出手。"
      },
      {
        id: "5", place: "白帝城", map: { focus: ["baidi"], arrows: [["maan", "baidi", "liu"], ["xiaoting", "maan", "liu"]], fx: [["luxun", "flag", "wu"]] },
        scene: "劉備逃進白帝城。吳軍大獲全勝，徐盛、潘璋等將領紛紛上書：「劉備一定抓得到，請讓我們繼續進攻！」",
        q: "要不要追進白帝城？",
        options: [
          { k: "a", t: "追！活捉劉備，一舉滅掉蜀漢！", who: "zhugeliang", say: "……這一題，亮選擇不回答。" },
          { k: "b", t: "見好就收，撤兵防備北方的魏國。", who: "caocao", say: "我兒子曹丕正在北邊等著撿便宜呢……這小子看得懂。", real: true },
          { k: "c", t: "派人去白帝城勸劉備投降。", who: "xiaoqiao", say: "劉備那麼倔強的人，會投降嗎？我看很難喔。" }
        ],
        reveal: "陸遜和朱然、駱統認為：魏國的曹丕正在集結大軍，表面上說要幫吳國打劉備，心裡其實別有打算，於是決定撤兵。沒多久，魏軍果然分三路攻打吳國。如果吳軍深入追擊，就會兩面受敵。後來孫權派人向劉備求和，劉備答應了。第二年，劉備在白帝城病逝，臨終前把兒子劉禪託付給諸葛亮。",
        source: "《三國志・陸遜傳》《三國志・先主傳》",
        lesson: "贏的時候，更要看清楚下一個危險在哪裡。"
      }
    ],
    myths: [
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "陸遜追到魚腹浦，誤闖諸葛亮用石頭擺的「八陣圖」，差點被困在裡面出不來。",
        truth: "正史沒有這件事。陸遜是自己判斷魏國可能偷襲，主動撤兵。魚腹浦一帶確實有傳說是諸葛亮留下的八陣圖遺跡，但陸遜被困是小說創作。" },
      { verdict: "adapted", claim: "常見說法", text: "劉備「連營七百里」，被陸遜一把火燒光。",
        truth: "「七百里營」出自魏國皇帝曹丕的評論（《三國志・文帝紀》）：他一聽說劉備這樣紮營，就斷定劉備不懂打仗。《陸遜傳》記載的是劉備從巫峽一路紮了幾十座營寨，陸遜火攻攻破四十多座。距離可能被說得誇張，但連營被火攻是真的。" },
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "關羽的兒子關興在亂軍中打敗潘璋，奪回父親的青龍偃月刀。",
        truth: "正史裡潘璋一直活到 234 年才過世，並沒有在夷陵之戰被關興打敗。「青龍偃月刀」也是小說的設定，史書沒有記載關羽用的是什麼兵器。" }
    ],
    endings: [
      { min: 5, title: "你就是陸伯言本人吧？！", text: "五個決定都和陸遜一樣。誰說書生不能當大將？" },
      { min: 3, title: "夷陵名都督", text: "大部分關鍵時刻你都沉住氣了，再多一點耐心，就是完美的陸遜！" },
      { min: 0, title: "另類奇謀家", text: "你走了一條和陸遜不一樣的路。歷史沒辦法重來，但想想看：如果照你的選法，結局會變成怎樣？" }
    ]
  },
  {
    id: "dingjunshan", title: "定軍山之戰", year: "西元 219 年（建安二十四年）",
    role: "huangzhong", foe: "夏侯淵", seal: "定軍山",
    sides: {
      shu: { name: "劉備軍", flag: "漢", color: "var(--shu)" },
      wei: { name: "曹魏軍", flag: "魏", color: "var(--wei)" }
    },
    status: "published",
    teaser: "全軍都說你是老將，對手是急行軍名將夏侯淵！換你當黃忠，配合謀士法正搶佔高地，五個決定你抓得住「可擊矣」的瞬間嗎？",
    introSay: { who: "zhugeliang", say: "漢中之戰關鍵一役，就看黃老將軍怎麼一戰成名！" },
    intro: "西元 219 年，劉備與曹操爭奪入蜀門戶「漢中」。曹魏主帥夏侯淵擅長閃電突襲，把守陽平關與走馬谷。劉備聽從法正建議渡過漢水，在南岸定軍山安營。這一次，你就是被稱為「勇毅冠三軍」的黃忠。",
    people: ["huangzhong", "liubei", "zhugeliang", "caocao"], episodes: ["EP14", "SB03"], stories: ["dingjunshan", "huangzhong-age"],
    terrain: [
      { type: "mountains", at: [[44, 52, 13], [134, 48, 15], [244, 58, 12], [68, 224, 15], [108, 232, 11], [188, 226, 16], [238, 222, 12], [322, 236, 14]] },
      { type: "camps", side: "wei", at: [[118, 92], [154, 102], [248, 96]] },
      { type: "grass", at: [[40, 148], [150, 162], [272, 168], [356, 160]] },
      { type: "river", name: "漢水", label: 74, below: false, d: "M12 142 C 92 152, 156 128, 230 144 S 328 158, 392 138" }
    ],
    places: {
      yangping: { x: 78, y: 78, name: "陽平關", side: "wei", icon: "city" },
      zouma: { x: 192, y: 112, name: "走馬谷", side: "wei", icon: "camp" },
      tiandang: { x: 86, y: 204, name: "天蕩山", side: "shu", icon: "camp" },
      dingjun: { x: 212, y: 196, name: "定軍山", side: "shu", icon: "camp" },
      hanzhong: { x: 322, y: 106, name: "漢中", side: "wei", icon: "capital" },
      miancang: { x: 310, y: 218, name: "米倉山", side: "shu", icon: "camp" }
    },
    steps: [
      {
        id: "1", place: "定軍山", map: { focus: ["dingjun"], arrows: [["tiandang", "dingjun", "shu"], ["dingjun", "zouma", "shu"]] },
        scene: "劉備在陽平關正面跟夏侯淵僵持了將近一年，硬攻怎麼樣都打不下來。軍師法正指著漢水南岸的山脈說：「別只在關下耗了！」",
        q: "正面攻關卡住了，你要先往哪裡搶先落腳？",
        options: [
          { k: "a", t: "繼續在陽平關下硬衝，靠氣勢撞開大門。", who: "caocao", say: "陽平關守得像鐵桶一樣，硬撞只會幫我兒子曹魏省力氣。" },
          { k: "b", t: "趁夜搶佔漢水南岸的定軍山高地，居高臨下！", who: "zhugeliang", say: "得高地者得主動，法孝直這一手正合《孫子兵法》！", real: true },
          { k: "c", t: "全部撤回成都，改天再來。", who: "xiaoqiao", say: "打了一年就回家，前功盡棄太可惜囉。" }
        ],
        reveal: "劉備採納法正策略，率軍南渡漢水，一路沿山脊前進，搶先在定軍山紮營俯視走馬谷！夏侯淵立刻被迫離開堅固防線，帶兵過來爭奪高地。",
        source: "《三國志・法正傳》《三國志・先主傳》",
        lesson: "正面卡關時，換個角度搶佔製高點。"
      },
      {
        id: "2", place: "走馬谷", map: { focus: ["zouma"], arrows: [["dingjun", "zouma", "shu"]], fx: [["zouma", "fire"]] },
        scene: "夏侯淵率軍進到走馬谷，把外圍的木頭防線「鹿角」架得滿滿的，自己躲在裡面修築工事，暫時不出來決戰。",
        q: "夏侯淵龜縮在鹿角防線後面，怎麼逼他現身？",
        options: [
          { k: "a", t: "半夜放火燒掉敵軍鹿角，逼夏侯淵自己跑出來補防線！", who: "caocao", say: "……可惡，夏侯淵急躁愛親自動手，這一招真的打中他的軟肋。", real: true },
          { k: "b", t: "派使者在谷口天天大聲罵陣。", who: "xiaoqiao", say: "罵太久對手習慣了，可不一定會上當喔。" },
          { k: "c", t: "在山上蓋一座更大的營帳比氣派。", who: "zhugeliang", say: "營帳再大也燒不壞夏侯淵的鹿角呀。" }
        ],
        reveal: "法正與劉備夜間派兵火燒走馬谷南圍鹿角！夏侯淵急忙派張郃守東圍，自己則親率親兵去南圍補防線，結果把主將暴露在劉備軍眼皮底下。",
        source: "《三國志・夏侯淵傳》",
        lesson: "真正的機會，常常是用計謀「創造」出來的。"
      },
      {
        id: "3", place: "定軍山", map: { focus: ["dingjun", "zouma"], arrows: [["zouma", "miancang", "wei"]] },
        scene: "東圍的張郃被劉備軍打得快撐不住了！你從定軍山山頂往下看，發現夏侯淵居然把身邊一半精兵都派去救張郃，自己只剩約四百人忙著修補鹿角。",
        q: "看到對手兵力一分為二，你要怎麼做？",
        options: [
          { k: "a", t: "也派一半人去幫打張郃。", who: "xiaoqiao", say: "這樣就錯過了夏侯淵防備最空的黃金時刻囉。" },
          { k: "b", t: "按兵不動、死盯夏侯淵中軍，等他露出最大破綻。", who: "zhugeliang", say: "這就是「避實擊虛」！盯緊最虛弱的頭目。", real: true },
          { k: "c", t: "派人去陽平關後面偷搬糧草。", who: "caocao", say: "搬糧太慢了，戰場上的瞬間戰機不等人！" }
        ],
        reveal: "《三國志》記載夏侯淵「分兵半數救張郃」，自己親率少數士兵修補鹿角。法正站在高處把整個局面看得一清二楚，就等一個最完美的信號！",
        source: "《三國志・夏侯淵傳》《三國志・黃忠傳》",
        lesson: "觀察敵人把力氣分散到哪裡，就能看見真正的破綻。"
      },
      {
        id: "4", place: "定軍山", map: { focus: ["zouma", "dingjun"], arrows: [["dingjun", "zouma", "shu"]], fx: [["zouma", "clash"]] },
        scene: "法正突然興奮舉旗大喊：「可擊矣！」山下魏軍剛打完一陣、正在忙著搬木頭補防線，完全沒注意到山頂這支蓄勢待發的精兵。",
        q: "法正喊出「可擊矣」！你這個黃老將軍要怎麼出手？",
        options: [
          { k: "a", t: "先吃頓飽飯、明天太陽升起再慢慢下山。", who: "xiaoqiao", say: "明天夏侯淵都修完防線啦！" },
          { k: "b", t: "趁勢擂鼓吶喊，從山頂一口氣衝下去直取夏侯淵！", who: "caocao", say: "兵貴神速……夏侯淵一輩子急行軍，沒想到輸在更快的老將手裡。", real: true },
          { k: "c", t: "只在山頂射箭示威，不衝下去。", who: "zhugeliang", say: "放箭嚇嚇人，錯過這次就很難一舉定勝敗了。" }
        ],
        reveal: "黃忠推鋒必進，勸率士卒，金鼓振天、歡聲動谷！劉備軍從山頂勢如破竹衝下來，當場擊斬曹魏西線主帥夏侯淵。劉備拿下漢中，封黃忠為「後將軍」，並稱讚他「勇毅冠三軍」！（正史沒有寫黃忠這年剛好七十歲，只知道他確實年長但依然能戰！）",
        source: "《三國志・黃忠傳》《三國志・法正傳》",
        lesson: "平日基本功沒放下，關鍵時刻一出手就能改寫歷史。"
      },
      {
        id: "5", place: "漢中", map: { focus: ["hanzhong"], arrows: [["hanzhong", "yangping", "wei"], ["dingjun", "hanzhong", "shu"]], fx: [["hanzhong", "flag", "shu"]] },
        scene: "夏侯淵戰死後，曹操親自率領大軍從斜谷趕來漢中決戰，曹軍士氣高昂、兵力也不少。",
        q: "曹操本尊親征來了！你要建議劉備怎麼守住漢中？",
        options: [
          { k: "a", t: "把主力拉到平地跟曹操正面單挑一場！", who: "xiaoqiao", say: "跟曹操在平原對決，風險太大囉。" },
          { k: "b", t: "依託山險堅守不輕戰，拖垮曹軍糧草與士氣！", who: "zhugeliang", say: "正中要害！漢中易守難攻，曹操遠來最怕耗糧。", real: true },
          { k: "c", t: "把漢中城讓給曹操，說聲「不好意思」。", who: "caocao", say: "哈哈，那孤就不客氣收下了——才沒這麼好康呢！" }
        ],
        reveal: "劉備聽從守險策略，對曹操喊出「就算你親來也拿不到漢中」！雙方對峙數月，曹軍糧運困難、士卒逃亡增多，曹操最後感嘆「雞肋」，在西元 219 年五月退出漢中。劉備正式取得漢中、進位漢中王，奠定蜀漢最強盛的關鍵時刻！",
        source: "《三國志・武帝紀》《三國志・先主傳》",
        lesson: "打贏關鍵一戰後，用耐心守住成果才算真正贏得全局。"
      }
    ],
    myths: [
      { verdict: "fiction", claim: "《三國演義》這樣演", text: "黃忠在長沙城外跟關羽大戰三天，還一箭射掉關羽頭盔上的紅纓。",
        truth: "正史《三國志》沒有這段長沙大戰與射盔纓，只寫黃忠隨長沙太守韓玄歸降劉備。" },
      { verdict: "adapted", claim: "常見說法", text: "黃忠在定軍山斬夏侯淵那年已經整整七十歲。",
        truth: "正史確實寫關羽不滿與「老兵」同列，代表黃忠年紀偏長；但《三國志》並未寫出他確切的出生年與歲數，「七十歲」是後世說法。" },
      { verdict: "true", claim: "正史記載", text: "黃忠在定軍山配合法正「可擊矣」信號，居高臨下大破夏侯淵。",
        truth: "完全有據！《三國志・黃忠傳》與《法正傳》都明確記載黃忠推鋒必進、一戰斬夏侯淵，獲封後將軍。" }
    ],
    endings: [
      { min: 5, title: "勇毅冠三軍！黃老將軍本人！", text: "五個關鍵決定全中，你把定軍山打成了教科書等級的經典！" },
      { min: 3, title: "漢中功臣小將軍", text: "大部分時機都抓得超準，再細看一眼法正的信號旗就能拿滿分！" },
      { min: 0, title: "漢中實習軍師", text: "山谷地形不容易判斷！聽聽 EP14 黃忠來作客與 SB03 兵勢篇，再來挑戰一次吧！" }
    ]
  }
];

/* ---------------- 🗺️ 三國地圖時間軸 ----------------
   每個關鍵年份一筆；regions 依「州」劃分（荊州、揚州、益州再分南北），值為 [勢力, 地圖上的名字]。
   勢力：han 東漢｜cao 曹操・魏｜sun 孫氏・吳｜liu 劉備・蜀漢｜qun 其他群雄｜jin 晉
   地區 id：liang 涼州 sili 司隸 bing 并州 you 幽州 ji 冀州 qing 青州 yan 兗州 xu 徐州 yu 豫州
            huainan 淮南 jiangdong 江東 jingbei 荊北 jingnan 荊南 hanzhong 漢中 yi 益州 jiao 交州
   城市 id：luoyang changan xu ye chengdu jianye xiangyang jiangling wuchang
   era 是當年的年號；疆界是示意，只標出每一區「主要」由誰控制。 */
const TIMELINE = [
  {
    year: 184, era: "中平元年（東漢）", title: "黃巾之亂",
    text: "張角帶領「黃巾軍」起事，天下大亂。朝廷讓各地自己招兵平亂，曹操、劉備、孫堅都在這時候登場，各地的州牧、太守也慢慢掌握了兵權。",
    source: "《後漢書・靈帝紀》《三國志・武帝紀》《三國志・先主傳》",
    regions: {
      liang: ["han", ""], sili: ["han", "東漢"], bing: ["han", ""], you: ["han", ""], ji: ["han", ""], qing: ["han", ""],
      yan: ["han", ""], xu: ["han", ""], yu: ["han", ""], huainan: ["han", ""], jiangdong: ["han", ""],
      jingbei: ["han", ""], jingnan: ["han", ""], hanzhong: ["han", ""], yi: ["han", ""], jiao: ["han", ""]
    },
    capitals: ["luoyang"],
    marks: [{ x: 423, y: 104, label: "張角起事" }],
    guests: ["caocao", "liubei", "guanyu", "zhangfei"]
  },
  {
    year: 196, era: "建安元年（東漢）", title: "群雄割據・曹操迎獻帝",
    text: "東漢朝廷名存實亡，各地軍閥互相爭地盤。196 年，曹操把漢獻帝迎到許縣，從此可以用皇帝的名義號令天下。呂布搶下了徐州，孫策在江東打下自己的地盤。",
    source: "《三國志・武帝紀》《三國志・呂布傳》《三國志・孫破虜討逆傳》",
    regions: {
      liang: ["qun", "馬騰・韓遂"], sili: ["qun", "李傕・郭汜"], bing: ["qun", ""], you: ["qun", "公孫瓚"], ji: ["qun", "袁紹"], qing: ["qun", "袁紹"],
      yan: ["cao", "曹操"], xu: ["qun", "呂布"], yu: ["cao", "曹操"], huainan: ["qun", "袁術"], jiangdong: ["sun", "孫策"],
      jingbei: ["qun", "劉表"], jingnan: ["qun", "劉表"], hanzhong: ["qun", "張魯"], yi: ["qun", "劉璋"], jiao: ["qun", "士燮"]
    },
    labelAt: { 曹操: "yan", 劉表: "jingnan" },
    capitals: ["xu"],
    marks: [],
    guests: ["caocao", "lvbu", "liubei", "sunce"]
  },
  {
    year: 200, era: "建安五年（東漢）", title: "官渡之戰",
    text: "北方兩強對決：袁紹擁有冀、青、幽、并四州，曹操控制皇帝所在的許都。曹操以少勝多，從此成為北方霸主。同一年，孫策過世，弟弟孫權接手江東。",
    source: "《三國志・武帝紀》《三國志・袁紹傳》《三國志・吳主傳》",
    regions: {
      liang: ["qun", "馬騰・韓遂"], sili: ["cao", ""], bing: ["qun", "袁紹"], you: ["qun", "袁紹"], ji: ["qun", "袁紹"], qing: ["qun", "袁紹"],
      yan: ["cao", "曹操"], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "孫權"],
      jingbei: ["qun", "劉表"], jingnan: ["qun", "劉表"], hanzhong: ["qun", "張魯"], yi: ["qun", "劉璋"], jiao: ["qun", "士燮"]
    },
    labelAt: { 劉表: "jingnan" },
    capitals: ["xu", "ye"],
    battle: "guandu",
    marks: [],
    guests: ["caocao", "guojia", "guanyu", "liubei", "sunquan"]
  },
  {
    year: 208, era: "建安十三年（東漢）", title: "赤壁之戰",
    text: "曹操統一北方後南下，劉表的兒子劉琮投降，荊州落入曹操手中。孫權和劉備聯手，在赤壁用火攻打敗曹軍，天下三分的局面開始成形。",
    source: "《三國志・武帝紀》《三國志・周瑜傳》《三國志・先主傳》",
    regions: {
      liang: ["qun", "馬超・韓遂"], sili: ["cao", ""], bing: ["cao", ""], you: ["cao", ""], ji: ["cao", "曹操"], qing: ["cao", ""],
      yan: ["cao", ""], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "孫權"],
      jingbei: ["cao", ""], jingnan: ["cao", ""], hanzhong: ["qun", "張魯"], yi: ["qun", "劉璋"], jiao: ["qun", "士燮"]
    },
    capitals: ["xu", "ye"],
    battle: "chibi",
    marks: [],
    guests: ["zhouyu", "lusu", "zhugeliang", "sunquan", "liubei", "zhaoyun", "caocao", "xiaoqiao"]
  },
  {
    year: 214, era: "建安十九年（東漢）", title: "劉備取益州",
    text: "赤壁之後，劉備先拿下荊州南部，再在 214 年取得益州，讓關羽留守荊州。曹操平定了西北的關中和涼州，孫權則收服交州，把根據地搬到建業。",
    source: "《三國志・先主傳》《三國志・武帝紀》《三國志・吳主傳》《三國志・步騭傳》",
    regions: {
      liang: ["cao", ""], sili: ["cao", ""], bing: ["cao", ""], you: ["cao", ""], ji: ["cao", "曹操"], qing: ["cao", ""],
      yan: ["cao", ""], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "孫權"],
      jingbei: ["cao", ""], jingnan: ["liu", "關羽"], hanzhong: ["qun", "張魯"], yi: ["liu", "劉備"], jiao: ["sun", ""]
    },
    capitals: ["xu", "ye", "chengdu", "jianye"],
    marks: [],
    guests: ["liubei", "zhugeliang", "guanyu", "zhangfei", "zhaoyun"]
  },
  {
    year: 219, era: "建安二十四年（東漢）", title: "定軍山之戰・關羽失荊州",
    text: "老將黃忠在漢中定軍山趁高衝鋒、斬殺曹軍主帥夏侯淵，助劉備奪取漢中、自稱漢中王。同年關羽北上圍攻樊城，大雨讓漢水氾濫，曹軍七支部隊被大水淹沒，關羽「威震華夏」；但孫權派呂蒙、陸遜偷襲荊州，關羽兵敗身亡。",
    source: "《三國志・先主傳》《三國志・黃忠傳》《三國志・關羽傳》《三國志・呂蒙傳》《三國志・陸遜傳》",
    regions: {
      liang: ["cao", ""], sili: ["cao", ""], bing: ["cao", ""], you: ["cao", ""], ji: ["cao", "曹操"], qing: ["cao", ""],
      yan: ["cao", ""], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "孫權"],
      jingbei: ["cao", ""], jingnan: ["sun", ""], hanzhong: ["liu", ""], yi: ["liu", "劉備"], jiao: ["sun", ""]
    },
    capitals: ["xu", "ye", "chengdu", "jianye"],
    battle: "dingjunshan",
    marks: [{ x: 352, y: 192, label: "樊城" }],
    guests: ["huangzhong", "guanyu", "luxun", "liubei", "sunquan", "caocao"]
  },
  {
    year: 222, era: "魏 黃初三年・蜀漢 章武二年・吳 黃武元年", title: "三國鼎立・夷陵之戰",
    text: "220 年曹操過世，兒子曹丕取代漢朝建立魏國；劉備在成都稱帝，國號仍是「漢」，後人稱為蜀漢；孫權被封為吳王，229 年也稱帝。劉備為關羽報仇東征，卻在夷陵被陸遜打敗。",
    source: "《三國志・文帝紀》《三國志・先主傳》《三國志・吳主傳》",
    regions: {
      liang: ["cao", ""], sili: ["cao", ""], bing: ["cao", ""], you: ["cao", ""], ji: ["cao", "魏"], qing: ["cao", ""],
      yan: ["cao", ""], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "吳"],
      jingbei: ["cao", ""], jingnan: ["sun", ""], hanzhong: ["liu", ""], yi: ["liu", "蜀漢"], jiao: ["sun", ""]
    },
    capitals: ["luoyang", "chengdu", "wuchang"],
    battle: "yiling",
    marks: [],
    guests: ["luxun", "liubei", "sunquan"]
  },
  {
    year: 234, era: "魏 青龍二年・蜀漢 建興十二年・吳 嘉禾三年", title: "諸葛亮北伐・五丈原",
    text: "劉備過世後，諸葛亮輔佐劉禪，從 228 年起多次北伐魏國，對手正是司馬懿。234 年，諸葛亮在五丈原病逝，北伐就此告一段落。",
    source: "《三國志・諸葛亮傳》《晉書・宣帝紀》",
    regions: {
      liang: ["cao", ""], sili: ["cao", ""], bing: ["cao", ""], you: ["cao", ""], ji: ["cao", "魏"], qing: ["cao", ""],
      yan: ["cao", ""], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "吳"],
      jingbei: ["cao", ""], jingnan: ["sun", ""], hanzhong: ["liu", ""], yi: ["liu", "蜀漢"], jiao: ["sun", ""]
    },
    capitals: ["luoyang", "chengdu", "jianye"],
    marks: [{ x: 257, y: 158, label: "五丈原" }],
    guests: ["zhugeliang", "huangyueying", "liushan", "simayi"]
  },
  {
    year: 263, era: "魏 景元四年・蜀漢 炎興元年・吳 永安六年", title: "魏滅蜀",
    text: "魏國大將鄧艾、鍾會攻入蜀地，劉禪投降，蜀漢滅亡。這時魏國真正掌權的，已經是司馬懿的兒子司馬昭。",
    source: "《三國志・後主傳》《三國志・鄧艾傳》",
    regions: {
      liang: ["cao", ""], sili: ["cao", ""], bing: ["cao", ""], you: ["cao", ""], ji: ["cao", "魏"], qing: ["cao", ""],
      yan: ["cao", ""], xu: ["cao", ""], yu: ["cao", ""], huainan: ["cao", ""], jiangdong: ["sun", "吳"],
      jingbei: ["cao", ""], jingnan: ["sun", ""], hanzhong: ["cao", ""], yi: ["cao", "魏"], jiao: ["sun", ""]
    },
    capitals: ["luoyang", "jianye"],
    marks: [],
    guests: ["liushan", "simayi"]
  },
  {
    year: 280, era: "晉 太康元年", title: "晉統一天下",
    text: "265 年，司馬懿的孫子司馬炎取代魏國，建立晉朝。280 年，晉軍順著長江而下，吳國末代皇帝孫皓投降。三國時代正式結束，天下重新統一。",
    source: "《晉書・武帝紀》《三國志・三嗣主傳》",
    regions: {
      liang: ["jin", ""], sili: ["jin", ""], bing: ["jin", ""], you: ["jin", ""], ji: ["jin", "晉"], qing: ["jin", ""],
      yan: ["jin", ""], xu: ["jin", ""], yu: ["jin", ""], huainan: ["jin", ""], jiangdong: ["jin", ""],
      jingbei: ["jin", ""], jingnan: ["jin", ""], hanzhong: ["jin", ""], yi: ["jin", ""], jiao: ["jin", ""]
    },
    capitals: ["luoyang"],
    marks: [{ x: 508, y: 216, label: "孫皓投降" }],
    guests: ["simayi"]
  }
];

/* ---------------- 🏯 走進三國城池（2.5D 示意城） ----------------
   city.html 地圖上的 11 個探索點。id 對應 city.js 裡的位置，不可改；文字可以改。
   link 選填：{ href, text } 延伸連結。 */
const CITY_SPOTS = [
  { id: "chengchi", name: "城牆與護城河", sub: "「城池」兩個字的由來",
    text: "「城池」這個詞，「城」是城牆，「池」是城外一圈的護城河。漢代的城牆大多用泥土一層一層夯打結實，叫做「夯土」，又高又厚；外面再挖一條河，敵人要攻城，得先想辦法過河。",
    fact: "成語「城門失火，殃及池魚」：城門著火了，大家從護城河舀水救火，河水被舀乾，河裡的魚就遭殃了。比喻被不相干的事情連累。",
    source: "成語出自北齊杜弼〈檄梁文〉；夯土城牆見漢代城址考古", link: { href: "episodes.html#QA03", text: "🎧 聽 QA03 攻城雲梯與守城真相" } },
  { id: "chengmen", name: "城門與門樓", sub: "天亮開門，天黑關門",
    text: "城門是進出城的通道，門上蓋著高高的「門樓」，可以瞭望，也可以從上面防守。白天開門讓人進出，天黑就關起來。按上面的「夜晚」看看城門的樣子！",
    fact: "三國時攻城很辛苦：要搭雲梯爬城牆、推衝車撞城門。官渡之戰時，袁紹還堆起土山、蓋高樓往曹營裡射箭，曹操就造了能拋石頭的「霹靂車」反擊。",
    source: "《三國志・武帝紀》", link: { href: "battle.html#guandu", text: "⚔️ 換你當曹操：官渡之戰" } },
  { id: "jiaolou", name: "角樓", sub: "城牆四個角的瞭望台",
    text: "城牆的四個角最容易被敵人兩面包夾，所以會蓋上高高的角樓。士兵站在樓上站崗，四面八方都看得清楚。",
    fact: "東漢的墓裡常常挖出陶土做的「陶樓」模型，有的好幾層高，樓上還站著拿弓箭的小陶人，讓我們知道當時的樓長什麼樣子。",
    source: "東漢陶樓明器（各地漢墓出土）", link: { href: "wiki.html#s=kongcheng", text: "🔍 查核：城樓彈琴的空城計是真的嗎？" } },
  { id: "taishou", name: "太守府", sub: "一郡的官府",
    text: "三國時，一個「郡」最大的地方官是「太守」（封國裡叫「相」）。太守府就是他辦公的地方：處理政事、審案子、收稅、維持治安。",
    fact: "曹操年輕時當過濟南相。濟南國十幾個縣的官員，很多都巴結權貴、貪污收賄，曹操一上任，就上奏免掉了其中八個。",
    source: "《三國志・武帝紀》", link: { href: "wiki.html#p=caocao", text: "📜 曹操的人物檔案" } },
  { id: "shi", name: "市集", sub: "城裡做生意的地方",
    text: "漢代的城裡有專門做生意的「市」，四周圍著牆、開著市門，在固定時間開市。賣菜、賣布、賣陶器的攤子一排一排，中間的「市樓」是管理市場的官員辦公和瞭望的地方。",
    fact: "四川出土過東漢的「市井」畫像磚，上面刻著四面開門的市場、一排排店鋪，正中間就是一座市樓。",
    source: "東漢市井畫像磚（四川出土）", link: { href: "wiki.html#i=huabing", text: "📖 看三國正史成語「畫餅充飢」" } },
  { id: "li", name: "里", sub: "一格一格的住宅區",
    text: "城裡的住家被劃分成一個個「里」，每個里四周有牆，只能從里門進出。鄰居們住在同一個里，互相認識、互相照應。",
    fact: "劉備小時候，家旁邊有一棵五丈多高的大桑樹，遠遠看去像馬車的頂蓋。劉備和小朋友在樹下玩，說：「我將來一定要坐這樣的車！」",
    source: "《三國志・先主傳》", link: { href: "wiki.html#p=liubei", text: "📜 劉備的人物檔案" } },
  { id: "cang", name: "糧倉", sub: "打仗最重要的東西",
    text: "官府的糧倉存放收來的稅糧和軍糧，有圓圓的「囷」，也有長方形的「倉」，地板通常會墊高，防潮又防老鼠。打仗的時候，「糧草」往往決定勝負。",
    fact: "官渡之戰的關鍵，就是曹操親自帶兵偷襲烏巢，燒掉了袁紹的糧草，袁軍因此大亂。",
    source: "《三國志・武帝紀》", link: { href: "battle.html#guandu", text: "⚔️ 換你當曹操：官渡之戰" } },
  { id: "wuku", name: "武庫", sub: "存放兵器的倉庫",
    text: "武庫是存放兵器的倉庫，刀、劍、戟、弓箭、盔甲都收在這裡，平時有人看守，要打仗時才發給士兵。",
    fact: "考古學家在西漢長安城挖到一座很大的武庫遺址，出土了鐵刀、鐵劍、戟和大量箭頭。",
    source: "漢長安城武庫遺址（考古發掘）", link: { href: "episodes.html#TK01", text: "⚙️ 聽 TK01 諸葛亮損益連弩與黑科技" } },
  { id: "ting", name: "亭", sub: "大路旁的治安站",
    text: "城外的大路上，大約每十里設一個「亭」，有亭長負責抓盜賊、維持治安，也讓趕路的人停下來休息。",
    fact: "漢朝的開國皇帝劉邦，年輕時就當過「泗水亭長」。西漢名將李廣有一次晚上經過霸陵亭，被喝醉的霸陵尉攔下：「現在的將軍都不能在晚上通行，何況是以前的將軍！」只好在亭下過了一夜。",
    source: "《漢書・百官公卿表》《史記・高祖本紀》《史記・李將軍列傳》", link: { href: "episodes.html#SP04", text: "🎧 聽 SP04 古代情報傳遞與防詐" } },
  { id: "tuntian", name: "屯田", sub: "曹操讓大軍吃飽的辦法",
    text: "東漢末年到處打仗，很多田地都荒廢了，軍隊常常沒飯吃。曹操在許都附近招募百姓開墾荒地、種植糧食，這就是「屯田」。",
    fact: "屯田的第一年，就收成了上百萬斛的糧食，曹操的軍隊從此比較不愁軍糧，這是他能在北方站穩腳步的原因之一。",
    source: "《三國志・武帝紀》及裴松之注引《魏書》", link: { href: "map.html#196", text: "🗺️ 看 196 年的天下" } },
  { id: "wubao", name: "塢堡", sub: "大家族的小城堡",
    text: "東漢末年天下大亂，有錢有勢的大家族把自己的莊園圍上高牆、蓋起望樓，變成一座小城堡，叫做「塢堡」，用來保護家人和鄉親。",
    fact: "曹操的猛將許褚，年輕時就聚集了宗族幾千戶人家，築起堅固的營壘，抵抗來搶劫的賊寇。",
    source: "《三國志・許褚傳》", link: { href: "flash.html", text: "⚡ 挑戰史官快問快答" } }
];
