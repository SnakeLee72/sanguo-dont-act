/* 三國小百科：人物 / 成語 / 史實查核 */
(function () {
  const { $, $$, esc, avatar, factionChip, verdictBadge, FACTION, VERDICT, SOURCE_TYPE, personById, idiomById, storyById, epByCode, links, openModal, Mine } = SG;

  const state = { tab: "people", sub: "all", q: "", relFocus: null };
  const SUBS = {
    people: [["all", "全部"], ["guest", "節目來賓"], ["host", "主持人"], ["wei", "魏"], ["shu", "蜀"], ["wu", "吳"], ["qun", "群雄"]],
    relations: [["all", "全部關係"], ["lord", "君臣・主從"], ["ally", "盟友・情誼"], ["family", "家人・夫妻"], ["rival", "宿敵・交鋒"]],
    idioms: [["all", "全部"], ["history", "正史典故"], ["trap", "⚠️ 考卷防雷"], ["novel", "出自演義"], ["other", "其他古籍 / 俗語"]],
    stories: [["all", "全部"], ["unflipped", "還沒翻牌"], ["true", "正史有載"], ["fiction", "小說虛構"], ["adapted", "史實改編"]]
  };
  const PH = {
    people: "🔍 搜尋人物（例如：趙雲、勇敢）",
    relations: "🔍 搜尋人物或關係（例如：夫妻、赤壁）",
    idioms: "🔍 搜尋成語（例如：曹操、梅）",
    stories: "🔍 搜尋故事（例如：空城計）"
  };

  /* 三國 17 位核心人物關係網（id 皆嚴格對應 PEOPLE） */
  const REL_POS = {
    caocao: [165, 95], guojia: [78, 178], simayi: [228, 198], lvbu: [410, 72],
    liubei: [410, 210], guanyu: [318, 295], zhangfei: [405, 326], zhaoyun: [498, 295],
    huangzhong: [322, 398], liushan: [410, 444], zhugeliang: [508, 392], huangyueying: [596, 448],
    sunquan: [656, 176], zhouyu: [600, 96], xiaoqiao: [722, 92], lusu: [736, 250], luxun: [678, 326]
  };
  const REL_KIND = { lord: "君臣・主從", ally: "盟友・情誼", family: "家人・夫妻", rival: "宿敵・交鋒" };
  const RELATIONS = [
    { a: "caocao", b: "guojia", label: "君臣知己", kind: "lord", note: "曹操最倚重的謀士，官渡與北征烏桓都靠郭嘉精準判斷。" },
    { a: "caocao", b: "simayi", label: "徵辟忌憚", kind: "lord", note: "曹操召司馬懿入府輔政，後來司馬氏在曹魏逐步掌權。" },
    { a: "caocao", b: "lvbu", label: "白門樓交鋒", kind: "rival", note: "曹操在徐州擒殺呂布，終結這位猛將的亂世征戰。" },
    { a: "caocao", b: "liubei", label: "煮酒論英雄", kind: "rival", note: "兩人在許昌同席論天下，後來成為一生最大的對手。" },
    { a: "caocao", b: "zhouyu", label: "赤壁決戰", kind: "rival", note: "西元 208 年赤壁之戰，周瑜火攻大破曹操水軍。" },
    { a: "caocao", b: "sunquan", label: "南北對峙", kind: "rival", note: "曹操曾嘆「生子當如孫仲謀」，雙方屢戰於江淮。" },
    { a: "liubei", b: "guanyu", label: "恩若兄弟", kind: "ally", note: "《三國志》寫劉關張「寢則同床，恩若兄弟」，情比手足。" },
    { a: "liubei", b: "zhangfei", label: "恩若兄弟", kind: "ally", note: "張飛從涿郡起兵追隨劉備，長坂橋阻追立下大功。" },
    { a: "guanyu", b: "zhangfei", label: "並肩猛將", kind: "ally", note: "二人皆稱「萬人敵」，感情深厚但並無正史結拜儀式。" },
    { a: "liubei", b: "zhaoyun", label: "信任托孤", kind: "lord", note: "趙雲長坂救主護幼主劉禪，一生忠義謹慎。" },
    { a: "liubei", b: "huangzhong", label: "後將軍", kind: "lord", note: "定軍山大破夏侯淵後，劉備破格封黃忠為後將軍。" },
    { a: "liubei", b: "liushan", label: "父子託孤", kind: "family", note: "劉備白帝城臨終託孤，囑咐諸葛亮輔佐十七歲的劉禪。" },
    { a: "liubei", b: "zhugeliang", label: "如魚得水", kind: "lord", note: "三顧茅廬後劉備說「孤之有孔明，猶魚之有水也」。" },
    { a: "zhugeliang", b: "liushan", label: "相父輔政", kind: "lord", note: "諸葛亮總理蜀漢朝政，寫下《出師表》教誨後主。" },
    { a: "zhugeliang", b: "huangyueying", label: "志趣相投夫妻", kind: "family", note: "黃承彥主動提親，兩人因才學與默契結為連理。" },
    { a: "zhugeliang", b: "simayi", label: "五丈原對決", kind: "rival", note: "北伐期間司馬懿採堅守策略，與諸葛亮長期對峙。" },
    { a: "zhugeliang", b: "lusu", label: "促成孫劉盟", kind: "ally", note: "正史中魯肅與諸葛亮共同促成赤壁前的孫劉聯盟。" },
    { a: "sunquan", b: "zhouyu", label: "君臣同心", kind: "lord", note: "周瑜力排眾議勸孫權聯劉抗曹，奠定赤壁勝局。" },
    { a: "zhouyu", b: "xiaoqiao", label: "江東夫妻", kind: "family", note: "周瑜迎娶小喬，成為流傳千古的佳話。" },
    { a: "sunquan", b: "lusu", label: "戰略定見", kind: "lord", note: "魯肅提出「榻上策」與借荊州策略，深受孫權敬重。" },
    { a: "sunquan", b: "luxun", label: "託付大都督", kind: "lord", note: "孫權力排老將反對，重用年輕陸遜指揮夷陵之戰。" },
    { a: "luxun", b: "liubei", label: "夷陵火攻", kind: "rival", note: "陸遜忍耐半年後火燒劉備連營，逆轉東吳危機。" },
    { a: "guanyu", b: "lusu", label: "單刀赴會", kind: "rival", note: "正史中是魯肅邀請關羽赴會，當面談判荊州歸屬。" },
    { a: "lvbu", b: "liubei", label: "反覆交爭", kind: "rival", note: "呂布曾奪徐州，後來也曾在轅門射戟替劉備解圍。" }
  ];

  const peopleChips = (ids) => (ids || []).map(id => personById[id]).filter(Boolean)
    .map(p => `<a class="chip chip-link" href="${links.person(p.id)}">${esc(p.name)}</a>`).join("");
  const epButton = (code, label) => {
    const ep = epByCode[code]; if (!ep) return "";
    if (ep.status === "upcoming") return `<span class="chip">🔜 ${esc(ep.code)} 即將上架</span>`;
    return `<button class="btn btn-red btn-sm" data-play="${esc(code)}">▶ ${label || "收聽"} ${esc(ep.code)}</button>`;
  };
  const match = (text) => !state.q || text.toLowerCase().includes(state.q.toLowerCase());

  /* ---------- 人物 ---------- */
  function renderPeople() {
    const list = PEOPLE.filter(p => {
      const s = state.sub;
      if (s === "guest" || s === "host") { if (p.role !== s) return false; }
      else if (s !== "all" && p.faction !== s) return false;
      return match([p.name, p.zi, p.tags.join(" "), p.oneLine, p.history.join(" ")].join(" "));
    });
    $("#panel").innerHTML = `<div class="grid g3">${list.map(p => `
      <button class="card p-card f-${p.faction} fade-in" data-person="${p.id}">
        <div style="display:flex;gap:14px;align-items:center">
          ${avatar(p, 60)}
          <div>
            <b style="font-family:var(--head);font-size:26px">${esc(p.name)}</b>
            <div class="tagrow" style="margin-top:2px">${factionChip(p.faction)}${p.zi ? `<span class="chip">字${esc(p.zi)}</span>` : ""}${p.role === "host" ? `<span class="chip" style="background:var(--lantern)">🎙️ 主持人</span>` : ""}</div>
          </div>
        </div>
        <p>${esc(p.oneLine)}</p>
        <div class="tagrow">${p.tags.filter(t => t !== "主持人").map(t => `<span class="chip">#${esc(t)}</span>`).join("")}</div>
        <span style="color:var(--curtain);font-weight:700;margin-top:auto">打開人物檔案 →</span>
      </button>`).join("")}</div>`;
    return list.length;
  }

  function openPerson(id) {
    const p = personById[id]; if (!p) return;
    SG.Cards.mark("profile:" + id);
    const ep = epByCode[p.episode];
    const relIdioms = IDIOMS.filter(i => i.people.includes(id));
    const relStories = STORIES.filter(s => s.people.includes(id));
    openModal(`
      <div class="p-head f-${p.faction}">
        ${avatar(p, 76)}
        <div>
          <h2 style="font-size:34px">${esc(p.name)}</h2>
          <p style="opacity:.9">${p.zi ? `字${esc(p.zi)}｜` : ""}${FACTION[p.faction]}｜${esc(p.life)}</p>
          <div class="tagrow" style="margin-top:6px">${p.tags.map(t => `<span class="chip" style="background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.35)">#${esc(t)}</span>`).join("")}</div>
        </div>
      </div>
      <div class="card-pad" style="display:grid;gap:22px">
        <p style="font-size:19px;font-weight:700">${esc(p.oneLine)}</p>
        ${ep && ep.lesson ? `<div class="ep-lesson">💡 節目裡學到的：${esc(ep.lesson)}</div>` : ""}
        <div><h3 style="font-size:22px">📜 正史這樣記載</h3><ul class="h-list">${p.history.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>
        ${p.myths.length ? `<div><h3 style="font-size:22px;margin-bottom:10px">🎭 小說 vs 正史</h3><div class="vs">${p.myths.map(m => `
          <div class="vs-row"><div class="vs-novel"><b style="color:var(--bad)">小說這樣演</b>${esc(m.novel)}</div><div class="vs-truth"><b style="color:var(--ok)">史官查核</b>${esc(m.truth)}</div></div>`).join("")}</div></div>` : ""}
        ${relIdioms.length ? `<div><h3 style="font-size:20px">📖 相關成語</h3><div class="tagrow" style="margin-top:8px">${relIdioms.map(i => `<a class="chip chip-link" href="${links.idiom(i.id)}">${esc(i.word)}</a>`).join("")}</div></div>` : ""}
        ${relStories.length ? `<div><h3 style="font-size:20px">🔍 相關史實查核</h3><div class="tagrow" style="margin-top:8px">${relStories.map(s => `<a class="chip chip-link" href="${links.story(s.id)}">${VERDICT[s.verdict].icon} ${esc(s.title)}</a>`).join("")}</div></div>` : ""}
        <div style="display:flex;flex-wrap:wrap;gap:10px">${ep ? epButton(ep.code, "聽他的那一集") : ""}<a class="btn btn-line btn-sm" href="request.html#wish">✍️ 我有問題想問${esc(p.name)}</a></div>
      </div>`, { onClose: () => { if (/^#p=/.test(location.hash)) history.replaceState(null, "", "#people"); } });
  }

  /* ---------- 人物關係圖 ---------- */
  function renderRelations() {
    const f = state.relFocus;
    const list = RELATIONS.filter(r => {
      if (state.sub !== "all" && r.kind !== state.sub) return false;
      if (f && r.a !== f && r.b !== f) return false;
      const pa = personById[r.a], pb = personById[r.b];
      return match([pa && pa.name, pb && pb.name, r.label, r.note, REL_KIND[r.kind]].join(" "));
    });
    const relSet = new Set();
    if (f) {
      relSet.add(f);
      list.forEach(r => { relSet.add(r.a); relSet.add(r.b); });
    }
    const edgeHtml = RELATIONS.map(r => {
      const p1 = REL_POS[r.a], p2 = REL_POS[r.b];
      if (!p1 || !p2) return "";
      const active = (state.sub === "all" || r.kind === state.sub) && (!f || r.a === f || r.b === f);
      return `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" class="rel-line k-${r.kind} ${active ? "" : "rel-dim"}" />`;
    }).join("");
    const edgeLabelHtml = f ? RELATIONS.map(r => {
      const p1 = REL_POS[r.a], p2 = REL_POS[r.b];
      if (!p1 || !p2) return "";
      const active = (state.sub === "all" || r.kind === state.sub) && (r.a === f || r.b === f);
      if (!active) return "";
      const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      const w = r.label.length * 12.5 + 14;
      return `<g pointer-events="none"><rect x="${mx - w / 2}" y="${my - 9}" width="${w}" height="18" rx="6" fill="rgba(255,251,242,.96)" stroke="rgba(138,35,35,.22)" stroke-width="1" /><text x="${mx}" y="${my + 4}" text-anchor="middle" class="rel-lbl">${esc(r.label)}</text></g>`;
    }).join("") : "";
    const nodeHtml = PEOPLE.map(p => {
      const pos = REL_POS[p.id];
      if (!pos) return "";
      const active = !f || relSet.has(p.id);
      const isFocus = f === p.id;
      const col = `var(--${p.faction})`;
      return `<g class="rel-node ${active ? "" : "rel-dim"}" data-rel-node="${esc(p.id)}" transform="translate(${pos[0]} ${pos[1]})">
        <circle r="${isFocus ? 28 : 23}" fill="${isFocus ? "#FFF2CC" : "#FFFBF2"}" stroke="${col}" stroke-width="${isFocus ? 5 : 3.5}" />
        <text y="5" text-anchor="middle" style="font-size:${p.name.length >= 3 ? 12 : 14}px">${esc(p.name)}</text>
      </g>`;
    }).join("");
    $("#panel").innerHTML = `<div class="rel-wrap fade-in">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
        <span class="small muted">${f ? `目前聚焦：<b>${esc((personById[f] || {}).name)}</b>（點同一個人可取消聚焦）` : "點擊任一人物圓點，高亮他的人際網路與關係解說！"}</span>
        ${f ? `<button type="button" class="btn btn-line btn-sm" id="relClear">顯示全部人物</button>` : ""}
      </div>
      <div class="card rel-board">
        <svg viewBox="0 0 820 495" role="img" aria-label="三國人物關係圖">
          ${edgeHtml}
          ${nodeHtml}
          ${edgeLabelHtml}
        </svg>
        <div class="rel-legend">
          <span><i class="lord"></i>君臣・主從</span>
          <span><i class="ally"></i>盟友・情誼</span>
          <span><i class="family"></i>家人・夫妻</span>
          <span><i class="rival"></i>宿敵・交鋒</span>
        </div>
      </div>
      <div class="grid g2">${list.map(r => {
        const pa = personById[r.a], pb = personById[r.b];
        if (!pa || !pb) return "";
        return `<article class="card rel-card">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between">
            <b style="font-size:17px">${esc(pa.name)} ↔ ${esc(pb.name)}｜${esc(r.label)}</b>
            <span class="chip">${esc(REL_KIND[r.kind])}</span>
          </div>
          <p class="small" style="line-height:1.6">${esc(r.note)}</p>
          <div class="tagrow">${peopleChips([r.a, r.b])}</div>
        </article>`;
      }).join("")}</div>
    </div>`;
    const clr = $("#relClear");
    if (clr) clr.addEventListener("click", () => { state.relFocus = null; render(); });
    return list.length;
  }

  /* ---------- 成語 ---------- */
  function openIdiomQuiz(prevId) {
    const pool = IDIOMS.filter(i => i.id !== prevId);
    const it = pool[Math.floor(Math.random() * pool.length)] || IDIOMS[0];
    if (!it) return;
    const isTrap = it.sourceType !== "history";
    openModal(`<div class="card-pad" style="display:grid;gap:14px;text-align:center">
      <p class="muted small">🎴 成語防雷抽考卡（答完再翻牌！）</p>
      <div style="font-family:var(--head);font-size:clamp(34px,7vw,50px);letter-spacing:.12em;color:var(--curtain-dark)">${esc(it.word)}</div>
      <p class="muted">這句成語是<b>三國正史原廠出品</b>，還是出自演義／其他朝代？</p>
      <div id="iqAns" style="display:grid;gap:10px">
        <button type="button" class="btn btn-red" id="iqReveal">揭曉意思與真偽 ↓</button>
      </div>
    </div>`);
    $("#iqReveal").addEventListener("click", () => {
      $("#iqAns").innerHTML = `
        <div style="text-align:left;background:var(--paper-2);border-radius:14px;padding:14px;display:grid;gap:8px">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
            <span class="chip" style="${it.sourceType === "novel" ? "background:#FFE3DD;border-color:#F3B4A8" : it.sourceType === "history" ? "background:#E2F2E8;border-color:#A9D3B8" : "background:#FFF3D6;border-color:#E8C66D"}">${SOURCE_TYPE[it.sourceType]}</span>
            ${isTrap ? `<span class="trap-note">⚠️ 考卷提醒：非正史三國，三國作文別誤用！</span>` : ""}
          </div>
          <p><b>意思：</b>${esc(it.meaning)}</p>
          <p>${esc(it.story)}</p>
          <p class="small muted">出處：${esc(it.source)}</p>
          <p style="background:#FFF6E2;border-radius:10px;padding:8px 12px">✏️ 造句：${esc(it.example)}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
          ${epButton(it.episode)}
          <button type="button" class="btn btn-gold btn-sm" id="iqNext">🎴 再抽一張</button>
        </div>`;
      const nx = $("#iqNext");
      if (nx) nx.addEventListener("click", () => openIdiomQuiz(it.id));
    });
  }

  function renderIdioms(focus) {
    const list = IDIOMS.filter(i => {
      if (state.sub === "trap") return i.sourceType !== "history";
      return state.sub === "all" || i.sourceType === state.sub;
    }).filter(i => match([i.word, i.meaning, i.story, i.example, i.people.map(id => personById[id]?.name).join(" ")].join(" ")));
    $("#panel").innerHTML = `
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:16px">
        <button type="button" class="btn btn-gold btn-sm" id="idiomQuizBtn">🎴 隨機抽一張成語卡</button>
        <span class="small muted">正史三國 ${IDIOMS.filter(i => i.sourceType === "history").length} 則・考卷防雷（演義／其他朝代）${IDIOMS.filter(i => i.sourceType !== "history").length} 則</span>
      </div>
      <div class="grid g2">${list.map(i => `
      <article class="card idiom fade-in" id="idiom-${i.id}">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:start;flex-wrap:wrap">
          <span class="word">${esc(i.word)}</span>
          <span class="chip" style="${i.sourceType === "novel" ? "background:#FFE3DD;border-color:#F3B4A8" : i.sourceType === "history" ? "background:#E2F2E8;border-color:#A9D3B8" : ""}">${SOURCE_TYPE[i.sourceType]}</span>
        </div>
        ${i.sourceType !== "history" ? `<div class="trap-note">⚠️ 注意：出自演義或非三國時代，作文別寫成三國正史！</div>` : ""}
        <p><b>意思：</b>${esc(i.meaning)}</p>
        <details ${focus === i.id ? "open" : ""}>
          <summary>📖 看典故與造句 ▾</summary>
          <p>${esc(i.story)}</p>
          <p class="small muted" style="margin-top:6px">出處：${esc(i.source)}</p>
          <p style="margin-top:8px;background:#FFF6E2;border-radius:10px;padding:8px 12px">✏️ 造句：${esc(i.example)}</p>
          <div class="tagrow" style="margin-top:10px;align-items:center">${peopleChips(i.people)}<span style="flex:1"></span>${epButton(i.episode)}</div>
        </details>
      </article>`).join("")}</div>`;
    const qb = $("#idiomQuizBtn");
    if (qb) qb.addEventListener("click", () => openIdiomQuiz(null));
    if (focus) { const el = $("#idiom-" + focus); if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); } }
    return list.length;
  }

  /* ---------- 史實查核（先猜再翻牌） ---------- */
  const flipKey = (id) => "flip:" + id;
  function renderStories(focus) {
    const list = STORIES.filter(s => {
      if (state.sub === "unflipped") { if (Mine.value(flipKey(s.id))) return false; }
      else if (state.sub !== "all" && s.verdict !== state.sub) return false;
      return match([s.title, s.novel, s.history, s.people.map(id => personById[id]?.name).join(" ")].join(" "));
    });
    const flipped = STORIES.filter(s => Mine.value(flipKey(s.id)));
    const right = flipped.filter(s => Mine.value(flipKey(s.id)) === s.verdict).length;
    $("#panel").innerHTML = `
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:18px">
        <span class="progress">🃏 已翻牌 ${flipped.length} / ${STORIES.length}　✅ 猜對 ${right}</span>
        <span class="small muted">先猜猜看，再看史官怎麼說！</span>
        ${flipped.length ? `<button class="btn btn-line btn-sm" id="resetFlip">重新玩一次</button>` : ""}
      </div>
      <div class="grid g3">${list.map(storyCard).join("")}</div>`;
    const reset = $("#resetFlip");
    if (reset) reset.addEventListener("click", () => { STORIES.forEach(s => Mine.mark(flipKey(s.id), false)); render(); });
    if (focus) { const el = $("#story-" + focus); if (el) { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); } }
    return list.length;
  }
  function storyCard(s) {
    const mine = Mine.value(flipKey(s.id));
    return `<article class="card story fade-in" id="story-${s.id}">
      <h3>${esc(s.title)}</h3>
      <div class="tagrow">${peopleChips(s.people)}</div>
      <p><b style="color:var(--bad)">${s.claimLabel ? "💬 " + esc(s.claimLabel) : "🎭 小說這樣演"}：</b>${esc(s.novel)}</p>
      ${mine ? `
        <div class="reveal fade-in">
          <p style="font-weight:700">${mine === s.verdict ? "✅ 猜對了！" : "❌ 被演到了！"}　${verdictBadge(s.verdict, s.verdictText)}</p>
          <p style="margin-top:6px"><b style="color:var(--ok)">📜 史官查核：</b>${esc(s.history)}</p>
        </div>
        <div style="margin-top:auto">${epButton(s.episode, "延伸收聽")}</div>`
      : `<p class="small muted" style="margin-top:auto">你覺得呢？</p>
        <div class="guess">
          <button data-guess="true" data-id="${s.id}">📜 是真的</button>
          <button data-guess="adapted" data-id="${s.id}">✂️ 半真半假</button>
          <button data-guess="fiction" data-id="${s.id}">🎭 別演了</button>
        </div>`}
    </article>`;
  }

  /* ---------- 切換與網址 ---------- */
  function render(focus) {
    $$(".tabs [data-tab]").forEach(a => a.setAttribute("aria-selected", a.dataset.tab === state.tab));
    $("#subFilter").innerHTML = SUBS[state.tab].map(([k, l]) => `<button data-sub="${k}" aria-pressed="${k === state.sub}">${l}</button>`).join("");
    $("#q").placeholder = PH[state.tab];
    const n = state.tab === "people" ? renderPeople()
      : state.tab === "relations" ? renderRelations()
      : state.tab === "idioms" ? renderIdioms(focus)
      : renderStories(focus);
    $("#empty").classList.toggle("hidden", n > 0);
  }
  function fromHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    const [k, v] = h.split("=");
    const tabOf = { p: "people", i: "idioms", s: "stories" };
    if (tabOf[k]) {
      const tab = tabOf[k];
      if (state.tab !== tab) { state.tab = tab; state.sub = "all"; state.q = ""; $("#q").value = ""; }
      else if (state.sub !== "all" || state.q) { state.sub = "all"; state.q = ""; $("#q").value = ""; }
      render(v);
      if (k === "p") openPerson(v);
    } else if (SUBS[h]) {
      if (state.tab !== h) { state.tab = h; state.sub = "all"; state.q = ""; $("#q").value = ""; }
      render();
    } else render();
  }

  $("#subFilter").addEventListener("click", e => { const b = e.target.closest("[data-sub]"); if (b) { state.sub = b.dataset.sub; render(); } });
  $("#q").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });
  $("#panel").addEventListener("click", e => {
    const rn = e.target.closest("[data-rel-node]");
    if (rn) {
      const id = rn.dataset.relNode;
      state.relFocus = state.relFocus === id ? null : id;
      render();
      return;
    }
    const pc = e.target.closest("[data-person]");
    if (pc) { history.replaceState(null, "", "#p=" + pc.dataset.person); openPerson(pc.dataset.person); return; }
    const g = e.target.closest("[data-guess]");
    if (g) {
      Mine.mark(flipKey(g.dataset.id), g.dataset.guess);
      const card = $("#story-" + g.dataset.id);
      const s = storyById[g.dataset.id];
      card.outerHTML = storyCard(s);
      const flipped = STORIES.filter(x => Mine.value(flipKey(x.id)));
      const right = flipped.filter(x => Mine.value(flipKey(x.id)) === x.verdict).length;
      const prog = $(".progress"); if (prog) prog.textContent = `🃏 已翻牌 ${flipped.length} / ${STORIES.length}　✅ 猜對 ${right}`;
      if (flipped.length === STORIES.length) SG.toast(`全部翻完！你猜對了 ${right} 題 🎉`);
    }
  });
  // 在同一頁點人物 / 成語連結（例如對話框裡）時
  window.addEventListener("hashchange", () => {
    const h = location.hash;
    SG.closeModal();
    if (location.hash !== h) history.replaceState(null, "", h);
    fromHash();
  });
  // 動態補齊史實查核 FAQ 與成語彙整結構化資料（供搜尋引擎索引長尾關鍵字）
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "mainEntity": STORIES.map(s => ({
          "@type": "Question",
          "name": `「${s.title}」是真的嗎？`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `${(VERDICT[s.verdict] || {}).label || ""}：${s.history}`
          }
        }))
      },
      {
        "@type": "DefinedTermSet",
        "name": "三國別演了 成語與名句典故",
        "hasDefinedTerm": IDIOMS.map(i => ({
          "@type": "DefinedTerm",
          "name": i.word,
          "description": `${i.meaning}（出處：${i.source}）`,
          "url": `https://sanguo-dont-act.pages.dev/wiki#i=${i.id}`
        }))
      }
    ]
  });
  document.head.appendChild(ld);

  fromHash();
})();
