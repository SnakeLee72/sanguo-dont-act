/* 史官快問快答：直接吃 data.js 的 STORIES 題庫，支援 60 秒極速與 10 題認證考 */
(function () {
  "use strict";
  const { $, $$, esc, avatar, verdictBadge, VERDICT, personById, epByCode, openPlayer, Mine, toast } = SG;
  const box = $("#flBox");
  const sub = $("#flSub");
  const K_TIMED = "sgby_flash_best_timed";
  const K_TEN = "sgby_flash_best_10";
  const K_STREAK = "sgby_flash_streak";
  const getNum = k => { try { return +localStorage.getItem(k) || 0; } catch (_) { return 0; } };
  const setMax = (k, v) => { try { if (v > getNum(k)) localStorage.setItem(k, String(v)); } catch (_) {} };
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const HOST_OK = [
    ["caocao", "眼睛很利！孤最喜歡不被故事騙的人。"],
    ["zhugeliang", "洞察秋毫，連亮都想替你鼓掌。"],
    ["xiaoqiao", "哇！一秒抓包，太厲害了～"]
  ];
  const HOST_BAD = [
    ["caocao", "哈哈，連這段演義都差點騙倒你！"],
    ["zhugeliang", "差一點，不妨聽聽史官怎麼查核。"],
    ["xiaoqiao", "我也常被小說唬住耶，記起來下次就不會錯囉！"]
  ];
  const pick = a => a[Math.floor(Math.random() * a.length)];

  if (sub) sub.textContent = `直連《三國別演了》${STORIES.length} 則史實查核題庫！別被《三國演義》演到了，快判哪些才是正史真相。`;

  let st = null;
  let timerId = null;
  let autoNextId = null;

  function clearTimers() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    if (autoNextId) { clearTimeout(autoNextId); autoNextId = null; }
  }

  function buildTenDeck() {
    const t = shuffle(STORIES.filter(s => s.verdict === "true"));
    const a = shuffle(STORIES.filter(s => s.verdict === "adapted"));
    const f = shuffle(STORIES.filter(s => s.verdict === "fiction"));
    const deck = [...t.slice(0, 4), ...a.slice(0, 3), ...f.slice(0, 3)];
    return shuffle(deck.length ? deck : shuffle(STORIES).slice(0, 10));
  }

  function renderHome() {
    clearTimers();
    st = null;
    box.innerHTML = `
      <div class="fl-modes fade-in">
        <button type="button" class="card fl-mode" data-start="timed">
          <span class="m-ico" aria-hidden="true">⚡</span>
          <h2>60 秒極速打假</h2>
          <p class="muted">限時一分鐘盡可能多答！連擊越高加分越多（最高單題 +200 分），挑戰你的歷史反射神經。</p>
          <span class="m-best">🏆 最佳紀錄：${getNum(K_TIMED)} 分</span>
        </button>
        <button type="button" class="card fl-mode" data-start="ten">
          <span class="m-ico" aria-hidden="true">📜</span>
          <h2>10 題史官認證考</h2>
          <p class="muted">不限時間，均衡抽出正史、改編、虛構 10 題，每題附完整查核與單集收聽連結，最適合親子共玩。</p>
          <span class="m-best">🏅 最高答對：${getNum(K_TEN)} / 10 題</span>
        </button>
      </div>
      <div class="card card-pad" style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between">
        <div>
          <b>🔥 歷史最高連擊：${getNum(K_STREAK)} 連對</b>
          <p class="muted small" style="margin-top:2px">答題紀錄會自動同步至「三國小百科・史實查核」翻牌進度。電腦版支援鍵盤 <b>1 / 2 / 3</b> 快速作答。</p>
        </div>
        <a class="btn btn-line btn-sm" href="wiki.html#stories">📖 逛完整查核庫</a>
      </div>`;
    $$("[data-start]", box).forEach(b => b.addEventListener("click", () => start(b.dataset.start)));
  }

  function start(mode) {
    clearTimers();
    const deck = mode === "ten" ? buildTenDeck() : shuffle(STORIES);
    st = {
      mode,
      deck,
      idx: 0,
      score: 0,
      right: 0,
      combo: 0,
      maxCombo: 0,
      answered: 0,
      locked: false,
      timeLeft: 60,
      wrong: []
    };
    if (mode === "timed") {
      timerId = setInterval(() => {
        if (!st) return clearTimers();
        st.timeLeft--;
        const tEl = $("#flTime");
        const bar = $("#flBar");
        if (tEl) tEl.textContent = st.timeLeft + "s";
        if (bar) bar.style.width = Math.max(0, st.timeLeft / 60 * 100) + "%";
        if (st.timeLeft <= 0) finish();
      }, 1000);
    }
    renderQuestion();
  }

  function renderQuestion() {
    if (!st) return;
    if (st.idx >= st.deck.length) {
      if (st.mode === "timed") { st.deck = shuffle(STORIES); st.idx = 0; }
      else return finish();
    }
    const s = st.deck[st.idx];
    st.locked = false;
    const progressLabel = st.mode === "timed"
      ? `<span class="h-item">⏱ <b id="flTime">${st.timeLeft}s</b></span>`
      : `<span class="h-item">📋 第 <b>${st.idx + 1}</b> / ${st.deck.length} 題</span>`;
    box.innerHTML = `
      <div class="fl-hud">
        ${progressLabel}
        <span class="h-item">⭐ <b id="flScore">${st.score}</b> 分</span>
        <span class="h-item">🔥 <b id="flCombo">${st.combo}</b> 連擊</span>
        <button type="button" class="btn btn-sm" id="flQuit" style="background:rgba(255,255,255,.15);color:#fff;border:0">結束</button>
      </div>
      ${st.mode === "timed" ? `<div class="fl-timer-bar"><i id="flBar" style="width:${Math.max(0, st.timeLeft / 60 * 100)}%"></i></div>` : ""}
      <article class="card fl-card fade-in">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip">${esc(s.claimLabel || "經典傳聞")}</span>
          <span class="muted small">已答 ${st.answered} 題・答對 ${st.right}</span>
        </div>
        <h2 class="fl-q">${esc(s.title)}</h2>
        <div class="fl-claim">${esc(s.novel)}</div>
        <div class="fl-btns" id="flBtns">
          <button type="button" class="fl-btn" data-ans="true">📜 正史有載 <kbd>1</kbd></button>
          <button type="button" class="fl-btn" data-ans="adapted">✂️ 史實改編 <kbd>2</kbd></button>
          <button type="button" class="fl-btn" data-ans="fiction">🎭 小說虛構 <kbd>3</kbd></button>
        </div>
        <div id="flFeedback"></div>
      </article>`;
    $("#flQuit").addEventListener("click", renderHome);
    $$("#flBtns [data-ans]").forEach(b => b.addEventListener("click", () => answer(b.dataset.ans)));
  }

  function answer(choice) {
    if (!st || st.locked) return;
    st.locked = true;
    const s = st.deck[st.idx];
    const ok = choice === s.verdict;
    st.answered++;
    Mine.mark("flip:" + s.id, choice);
    let addPts = 0;
    if (ok) {
      st.right++;
      st.combo++;
      if (st.combo > st.maxCombo) st.maxCombo = st.combo;
      addPts = st.mode === "timed" ? 100 + Math.min(100, (st.combo - 1) * 20) : 10;
      st.score += addPts;
    } else {
      st.combo = 0;
      st.wrong.push({ s, choice });
    }
    const sEl = $("#flScore"), cEl = $("#flCombo");
    if (sEl) sEl.textContent = st.score;
    if (cEl) cEl.textContent = st.combo;
    $$("#flBtns [data-ans]").forEach(b => {
      b.disabled = true;
      if (b.dataset.ans === s.verdict) b.classList.add("pick-ok");
      else if (b.dataset.ans === choice && !ok) b.classList.add("pick-bad");
    });
    const [who, say] = pick(ok ? HOST_OK : HOST_BAD);
    const ep = epByCode[s.episode];
    const showEp = ep && ep.status === "published";
    $("#flFeedback").innerHTML = `
      <div class="fl-feedback ${ok ? "ok" : "bad"} fade-in">
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between">
          <b>${ok ? `✅ 答對了！+${addPts} 分` : "❌ 被演到了！"}　${verdictBadge(s.verdict, s.verdictText)}</b>
        </div>
        <p style="font-size:14.5px;line-height:1.6">${esc(s.history)}</p>
        <div class="fl-say">${avatar(personById[who], 32)}<span><b>${esc(personById[who].name)}：</b>${esc(say)}</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:2px">
          <button type="button" class="btn btn-red btn-sm" id="flNext">${st.mode === "ten" && st.idx + 1 >= st.deck.length ? "查看成績 →" : "下一題 →"}</button>
          ${showEp ? `<button type="button" class="btn btn-line btn-sm" data-play="${esc(s.episode)}">▶ 延伸收聽 ${esc(s.episode)}</button>` : ""}
        </div>
      </div>`;
    $("#flNext").addEventListener("click", nextQ);
    if (st.mode === "timed") {
      autoNextId = setTimeout(nextQ, 1800);
    }
  }

  function nextQ() {
    if (!st) return;
    if (autoNextId) { clearTimeout(autoNextId); autoNextId = null; }
    st.idx++;
    renderQuestion();
  }

  function rankOf(mode, score, right, answered) {
    const acc = answered ? right / answered : 0;
    if ((mode === "timed" && score >= 1200) || (mode === "ten" && right >= 9)) {
      return { name: "陳壽親傳大史官", desc: "太強了！《三國志》跟《三國演義》完全騙不到你！" };
    }
    if ((mode === "timed" && score >= 700) || (mode === "ten" && right >= 7)) {
      return { name: "火眼金睛小史官", desc: "眼光超準，一眼就能拆穿大部分的小說特效。" };
    }
    if (acc >= 0.45) {
      return { name: "見習史官", desc: "已經很有史學雷達囉！再多聽幾集就能升官。" };
    }
    return { name: "演義忠實觀眾", desc: "哈哈，羅貫中超愛你！聽完《三國別演了》再來雪恥吧。" };
  }

  function finish() {
    clearTimers();
    if (!st) return;
    const res = { ...st };
    const acc = res.answered ? Math.round(res.right / res.answered * 100) : 0;
    const rank = rankOf(res.mode, res.score, res.right, res.answered);
    setMax(K_STREAK, res.maxCombo);
    if (res.mode === "timed") setMax(K_TIMED, res.score);
    else setMax(K_TEN, res.right);
    st = null;
    box.innerHTML = `
      <div class="card fl-res fade-in">
        <p class="muted small">${res.mode === "timed" ? "⚡ 60 秒極速打假結算" : "📜 10 題史官認證考結算"}</p>
        <h2>${esc(rank.name)}</h2>
        <p>${esc(rank.desc)}</p>
        <div class="fl-stats">
          <div><b>${res.mode === "timed" ? res.score : `${res.right} / ${res.deck.length}`}</b><span>${res.mode === "timed" ? "總分" : "答對題數"}</span></div>
          <div><b>${acc}%</b><span>正確率（${res.right}/${res.answered}）</span></div>
          <div><b>${res.maxCombo}</b><span>最高連擊</span></div>
        </div>
        <div class="fl-actions">
          <button type="button" class="btn btn-red" id="flAgain">↺ 再挑戰一次</button>
          <button type="button" class="btn btn-gold" id="flSaveImg">🖼️ 下載成績圖卡</button>
          <button type="button" class="btn btn-line" id="flShare">📋 複製戰績</button>
          <button type="button" class="btn btn-line" id="flMenu">回模式選單</button>
        </div>
        ${res.wrong.length ? `<div class="fl-review"><h3 style="font-size:18px;margin-top:8px">🔍 錯題回顧（${res.wrong.length} 題）</h3>
          ${res.wrong.map(({ s, choice }) => `
            <div class="fl-rev-item">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between">
                <b>${esc(s.title)}</b>
                ${verdictBadge(s.verdict, s.verdictText)}
              </div>
              <p class="small muted">你猜：${esc((VERDICT[choice] || {}).label || "")}｜史官查核：${esc(s.history)}</p>
              ${epByCode[s.episode] && epByCode[s.episode].status === "published" ? `<div><button type="button" class="btn btn-line btn-sm" data-play="${esc(s.episode)}">▶ 聽 ${esc(s.episode)}</button></div>` : ""}
            </div>`).join("")}</div>` : `<p class="muted small">🎉 零失誤完美通關！</p>`}
      </div>`;
    $("#flAgain").addEventListener("click", () => start(res.mode));
    $("#flMenu").addEventListener("click", renderHome);
    $("#flSaveImg").addEventListener("click", () => downloadCard(res, rank, acc));
    $("#flShare").addEventListener("click", async () => {
      const scoreTxt = res.mode === "timed" ? `${res.score} 分` : `答對 ${res.right}/${res.deck.length} 題`;
      const text = `我在《三國別演了》史官快問快答拿下 ${scoreTxt}（正確率 ${acc}%、最高 ${res.maxCombo} 連擊），獲得稱號「${rank.name}」！快來挑戰：https://sanguo-dont-act.pages.dev/flash`;
      try { await navigator.clipboard.writeText(text); toast("📋 已複製戰績，快貼給朋友挑戰！"); } catch (_) { prompt("複製這段文字分享：", text); }
    });
  }

  async function downloadCard(res, rank, acc) {
    try { if (document.fonts) await document.fonts.load('700 40px "LXGW WenKai TC"'); } catch (_) {}
    const W = 600, H = 760, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const c = cv.getContext("2d");
    const head = '"LXGW WenKai TC", serif', body = '"Noto Sans TC", sans-serif';
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#4D1414"); g.addColorStop(1, "#2B0C0C");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#F0B23E"; c.lineWidth = 8; c.strokeRect(22, 22, W - 44, H - 44);
    c.lineWidth = 2; c.strokeRect(34, 34, W - 68, H - 68);
    c.textAlign = "center";
    c.fillStyle = "#F0B23E"; c.font = `700 28px ${body}`;
    c.fillText("《三國別演了》史官快問快答", W / 2, 108);
    c.fillStyle = "#FBF5EA"; c.font = `700 48px ${head}`;
    c.fillText(rank.name, W / 2, 210);
    c.fillStyle = "#F0B23E"; c.font = `900 88px ${head}`;
    c.fillText(res.mode === "timed" ? `${res.score} 分` : `${res.right} / ${res.deck.length}`, W / 2, 340);
    c.fillStyle = "#EFE1C6"; c.font = `700 26px ${body}`;
    c.fillText(`正確率 ${acc}%　｜　最高 ${res.maxCombo} 連擊`, W / 2, 412);
    c.fillStyle = "rgba(255,255,255,.1)"; c.fillRect(68, 466, W - 136, 130);
    c.fillStyle = "#FBF5EA"; c.font = `500 24px ${body}`;
    const line = rank.desc.length > 18 ? [rank.desc.slice(0, 18), rank.desc.slice(18)] : [rank.desc];
    line.forEach((ln, i) => c.fillText(ln, W / 2, 520 + i * 38));
    c.fillStyle = "#D8BC98"; c.font = `700 22px ${body}`;
    c.fillText("sanguo-dont-act.pages.dev/flash", W / 2, 682);
    cv.toBlob(b => {
      if (!b) return toast("這個瀏覽器不支援存圖，可以直接截圖喔");
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `三國別演了-史官快問快答-${rank.name}.png`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, "image/png");
  }

  document.addEventListener("keydown", e => {
    if (!st) return;
    if (e.target.closest && e.target.closest("input, textarea")) return;
    if (!st.locked) {
      if (e.key === "1") answer("true");
      else if (e.key === "2") answer("adapted");
      else if (e.key === "3") answer("fiction");
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      nextQ();
    }
  });

  renderHome();
})();
