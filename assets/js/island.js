/* 《三國別演了》互動群島 v2 應用控制層
 * 負責：集章狀態、集數面板、關鍵字搜尋、隨機推薦、日夜／減少動態／自動導覽、
 *       居民動物對話泡泡，以及 2D 清單備案切換。
 */
(function () {
  "use strict";

  var DATA = window.SANGUO_ISLAND_DATA;
  if (!DATA || !Array.isArray(DATA.islands)) {
    return;
  }

  var STAMP_STORAGE_KEY = "sgby_island_stamps_v1";

  var els = {
    body: document.body,
    sceneWrap: document.getElementById("scene-wrap"),
    canvas: document.getElementById("island-canvas"),
    pinLayer: document.getElementById("pin-layer"),
    listView: document.getElementById("list-view"),
    islandGrid2d: document.getElementById("island-grid-2d"),
    fallbackBanner: document.getElementById("fallback-banner"),
    fallbackText: document.getElementById("fallback-text"),
    globalStampText: document.getElementById("global-stamp-text"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    searchResults: document.getElementById("search-results"),
    btnRandom: document.getElementById("btn-random"),
    btnTour: document.getElementById("btn-tour"),
    btnModeToggle: document.getElementById("btn-mode-toggle"),
    btnOverview: document.getElementById("btn-overview"),
    btnMotion: document.getElementById("btn-motion"),
    btnBgm: document.getElementById("btn-bgm"),
    bgmLabel: document.getElementById("bgm-label"),
    bgmAudio: document.getElementById("island-bgm"),
    timeButtons: document.querySelectorAll("[data-time-mode]"),
    weatherButtons: document.querySelectorAll("[data-weather-mode]"),
    speechBubble: document.getElementById("speech-bubble"),
    speechWho: document.getElementById("speech-who"),
    speechPlace: document.getElementById("speech-place"),
    speechText: document.getElementById("speech-text"),
    speechNext: document.getElementById("speech-next"),
    speechClose: document.getElementById("speech-close"),
    tourBar: document.getElementById("tour-bar"),
    tourStep: document.getElementById("tour-step"),
    tourTitle: document.getElementById("tour-title"),
    tourDesc: document.getElementById("tour-desc"),
    tourPrev: document.getElementById("tour-prev"),
    tourPause: document.getElementById("tour-pause"),
    tourNext: document.getElementById("tour-next"),
    tourStop: document.getElementById("tour-stop"),
    panel: document.getElementById("island-panel"),
    panelClose: document.getElementById("panel-close"),
    panelEyebrow: document.getElementById("panel-eyebrow"),
    panelTitle: document.getElementById("panel-title"),
    panelBody: document.getElementById("panel-body"),
    linkSpotify: document.getElementById("link-spotify"),
    linkApple: document.getElementById("link-apple")
  };

  var islandsById = {};
  var publishedEpisodes = [];
  var episodeToIsland = {};

  DATA.islands.forEach(function (island) {
    islandsById[island.id] = island;
    if (island.status === "published" && Array.isArray(island.episodes)) {
      island.episodes.forEach(function (ep) {
        publishedEpisodes.push({ islandId: island.id, islandName: island.name, ep: ep });
        episodeToIsland[ep.code] = island.id;
      });
    }
  });

  var totalPublishedCount = publishedEpisodes.length;

  var state = {
    stamps: loadStamps(),
    selectedIslandId: null,
    highlightedCode: null,
    is2DMode: false,
    webGLReady: false,
    timeMode: "day",
    weatherMode: "clear",
    bgmPlaying: false,
    reducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    activeSpeech: null,
    speechLineIdx: 0,
    tourActive: false,
    tourPaused: false,
    tourIndex: 0,
    tourTimer: null
  };

  var ICONS = {
    check:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    play:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    stamp:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
    fog:
      '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10a4 4 0 0 1 7.6-1.7A3.5 3.5 0 0 1 19 10.5"/><path d="M3 15h18"/><path d="M5 19h14"/></svg>',
    arrow:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadStamps() {
    var set = {};
    try {
      var raw = window.localStorage.getItem(STAMP_STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach(function (code) {
            if (typeof code === "string" && episodeToIsland[code]) {
              set[code] = true;
            }
          });
        }
      }
    } catch (e) {}
    return set;
  }

  function saveStamps() {
    try {
      window.localStorage.setItem(STAMP_STORAGE_KEY, JSON.stringify(Object.keys(state.stamps)));
    } catch (e) {}
  }

  function getGlobalStampedCount() {
    return Object.keys(state.stamps).length;
  }

  function getIslandStampedCount(island) {
    if (!island || !Array.isArray(island.episodes)) return 0;
    var count = 0;
    island.episodes.forEach(function (ep) {
      if (state.stamps[ep.code]) count += 1;
    });
    return count;
  }

  function markStamped(code) {
    if (!code || !episodeToIsland[code]) return;
    if (!state.stamps[code]) {
      state.stamps[code] = true;
      saveStamps();
      syncAllViewsAfterStamp();
    }
  }

  function toggleStamp(code) {
    if (!code || !episodeToIsland[code]) return;
    if (state.stamps[code]) {
      delete state.stamps[code];
    } else {
      state.stamps[code] = true;
    }
    saveStamps();
    syncAllViewsAfterStamp();
  }

  function updateGlobalStampUI() {
    if (els.globalStampText) {
      els.globalStampText.textContent = "已收集 " + getGlobalStampedCount() + "／" + totalPublishedCount;
    }
  }

  function getEpisodeWatchUrl(ep) {
    if (ep.yt) return "https://www.youtube.com/watch?v=" + encodeURIComponent(ep.yt);
    return ep.fallbackUrl || DATA.platforms.youtube;
  }

  function getEpisodeButtonLabel(ep) {
    if (ep.yt) return "前往 YouTube 收看";
    return ep.fallbackLabel || "前往 YouTube 頻道";
  }

  function renderEpisodeCardHtml(ep, isHighlighted) {
    var stamped = !!state.stamps[ep.code];
    var url = getEpisodeWatchUrl(ep);
    var btnLabel = getEpisodeButtonLabel(ep);
    var classes = ["ep-card"];
    if (stamped) classes.push("is-stamped");
    if (isHighlighted) classes.push("is-highlighted");

    var avatarHtml = ep.avatar
      ? '<img class="ep-sticker" src="' + escapeHtml(ep.avatar) + '" alt="' + escapeHtml(ep.guest || ep.title) + '插畫" loading="lazy">'
      : "";
    var stampText = stamped ? ICONS.check + " 已集章" : "未集章";

    return (
      '<article class="' + classes.join(" ") + '" data-code="' + escapeHtml(ep.code) + '">' +
        '<div class="ep-card-top">' +
          avatarHtml +
          '<div class="ep-info">' +
            '<div class="ep-code-row">' +
              '<span class="ep-code">' + escapeHtml(ep.code) + "</span>" +
              '<span class="ep-stamp-status">' + stampText + "</span>" +
            "</div>" +
            '<h3 class="ep-title">' + escapeHtml(ep.title) + "</h3>" +
          "</div>" +
        "</div>" +
        '<div class="ep-actions">' +
          '<a class="btn-yt" href="' + escapeHtml(url) + '" target="_blank" rel="noopener" data-stamp-code="' + escapeHtml(ep.code) + '">' +
            ICONS.play +
            "<span>" + escapeHtml(btnLabel) + "</span>" +
          "</a>" +
          '<button type="button" class="btn-stamp-toggle" data-toggle-stamp="' + escapeHtml(ep.code) + '" aria-pressed="' + (stamped ? "true" : "false") + '">' +
            ICONS.stamp +
            "<span>" + (stamped ? "已收集" : "蓋章") + "</span>" +
          "</button>" +
        "</div>" +
      "</article>"
    );
  }

  function renderPanelContent(island) {
    var eyebrowParts = ["<span>" + escapeHtml(island.seriesLabel) + "</span>"];
    if (island.isLatest) eyebrowParts.push('<span class="badge-latest">最新上架</span>');
    if (island.completed) eyebrowParts.push('<span class="badge-gold">' + escapeHtml(island.completedBadge || "完結") + "</span>");
    if (island.status === "fog") eyebrowParts.push('<span class="badge-fog">霧島</span>');

    els.panelEyebrow.innerHTML = eyebrowParts.join("");
    els.panelTitle.textContent = island.name;

    var parts = ['<p class="panel-desc">' + escapeHtml(island.description) + "</p>"];

    if (Array.isArray(island.landmarks) && island.landmarks.length > 0 && island.status !== "fog") {
      parts.push(
        '<ul class="panel-landmarks" aria-label="島上地標">' +
          island.landmarks.map(function (lm) { return "<li>" + escapeHtml(lm) + "</li>"; }).join("") +
        "</ul>"
      );
    }

    if (island.status === "studio") {
      parts.push('<div class="hosts-grid" aria-label="節目主持人">');
      DATA.hosts.forEach(function (host) {
        parts.push(
          '<div class="host-card">' +
            '<img class="sticker-avatar" src="' + escapeHtml(host.avatar) + '" alt="' + escapeHtml(host.name) + '">' +
            '<p class="host-name">' + escapeHtml(host.name) + "</p>" +
            '<p class="host-role">' + escapeHtml(host.role) + "</p>" +
            '<p class="host-look">' + escapeHtml(host.robe) + "</p>" +
          "</div>"
        );
      });
      parts.push("</div>");
      parts.push(
        '<div class="panel-stats-row"><span>全群島進度</span><span>已收集 ' +
          getGlobalStampedCount() + "／" + totalPublishedCount + "</span></div>"
      );

      var latestIsland = islandsById[DATA.latest.islandId];
      var latestEp = latestIsland && latestIsland.episodes.filter(function (e) { return e.code === DATA.latest.code; })[0];
      if (latestEp) {
        parts.push('<div class="panel-stats-row"><span>最新一集</span><span>' + escapeHtml(latestEp.code) + "</span></div>");
        parts.push('<div class="ep-list">' + renderEpisodeCardHtml(latestEp, state.highlightedCode === latestEp.code) + "</div>");
      }
    } else if (island.status === "fog") {
      parts.push(
        '<div class="fog-notice">' +
          ICONS.fog +
          '<p class="fog-notice-title">' + escapeHtml(island.fogMessage || "敬請期待") + "</p>" +
          '<p class="fog-notice-sub">待第一集正式上架後，海霧就會散去並點亮島上地標。</p>' +
        "</div>"
      );
    } else {
      var islandTotal = island.episodes.length;
      parts.push(
        '<div class="panel-stats-row">' +
          "<span>本島集數：" + islandTotal + " 集</span>" +
          "<span>已收集 " + getIslandStampedCount(island) + "／" + islandTotal + "</span>" +
        "</div>"
      );
      parts.push('<div class="ep-list">');
      island.episodes.forEach(function (ep) {
        parts.push(renderEpisodeCardHtml(ep, state.highlightedCode === ep.code));
      });
      parts.push("</div>");
    }

    if (island.cta && island.cta.href) {
      var targetAttr = island.cta.external ? ' target="_blank" rel="noopener"' : "";
      parts.push(
        '<div class="panel-cta-wrap">' +
          '<a class="btn-panel-cta" href="' + escapeHtml(island.cta.href) + '"' + targetAttr + ">" +
            "<span>" + escapeHtml(island.cta.label) + "</span>" + ICONS.arrow +
          "</a>" +
        "</div>"
      );
    }

    els.panelBody.innerHTML = parts.join("");
  }

  function openIslandPanel(islandId, options) {
    var island = islandsById[islandId];
    if (!island) return;
    options = options || {};

    hideSpeechBubble();
    state.selectedIslandId = islandId;
    if (!options.keepHighlight) {
      state.highlightedCode = null;
    }

    renderPanelContent(island);
    els.panel.hidden = false;
    void els.panel.offsetWidth;
    els.panel.classList.add("is-open");

    if (els.btnOverview) els.btnOverview.hidden = false;
    updateActivePinState();

    if (worldCtrl && !state.is2DMode) {
      worldCtrl.focusIsland(island);
    }

    if (options.scrollToCode) {
      var targetCard = els.panelBody.querySelector('.ep-card[data-code="' + options.scrollToCode + '"]');
      if (targetCard) {
        setTimeout(function () {
          targetCard.scrollIntoView({ behavior: state.reducedMotion ? "auto" : "smooth", block: "center" });
        }, 140);
      }
    } else {
      els.panelBody.scrollTop = 0;
    }
  }

  function closeIslandPanel() {
    state.selectedIslandId = null;
    state.highlightedCode = null;
    els.panel.classList.remove("is-open");
    if (els.btnOverview) els.btnOverview.hidden = true;
    updateActivePinState();

    if (worldCtrl && !state.is2DMode && !state.tourActive) {
      worldCtrl.resetOverview();
    }

    setTimeout(function () {
      if (!state.selectedIslandId) els.panel.hidden = true;
    }, 260);
  }

  function render2DGrid() {
    if (!els.islandGrid2d) return;
    els.islandGrid2d.innerHTML = DATA.islands
      .map(function (island) {
        var cls = ["island-card-2d"];
        if (island.status === "studio") cls.push("is-studio");
        if (island.status === "fog") cls.push("is-fog");

        var badges = [];
        if (island.isLatest) badges.push('<span class="badge-latest">最新上架</span>');
        if (island.completed) badges.push('<span class="badge-gold">' + escapeHtml(island.completedBadge || "完結") + "</span>");
        if (island.status === "fog") badges.push('<span class="badge-fog">敬請期待</span>');

        var metaText = "";
        if (island.status === "studio") {
          metaText = "主持群書齋・總進度 " + getGlobalStampedCount() + "／" + totalPublishedCount;
        } else if (island.status === "fog") {
          metaText = island.fogMessage || "敬請期待";
        } else {
          metaText = "共 " + island.episodes.length + " 集・已收集 " + getIslandStampedCount(island) + "／" + island.episodes.length;
        }

        return (
          '<button type="button" class="' + cls.join(" ") + '" data-island-id="' + escapeHtml(island.id) + '">' +
            '<div class="island-card-2d-head">' +
              "<div>" +
                '<div class="island-card-2d-series">' + escapeHtml(island.seriesLabel) + "</div>" +
                '<h3 class="island-card-2d-title">' + escapeHtml(island.name) + "</h3>" +
              "</div>" +
              "<div>" + badges.join(" ") + "</div>" +
            "</div>" +
            '<p class="island-card-2d-desc">' + escapeHtml(island.description) + "</p>" +
            '<div class="island-card-2d-meta">' + escapeHtml(metaText) + "</div>" +
          "</button>"
        );
      })
      .join("");
  }

  function updatePinCounts() {
    if (!els.pinLayer) return;
    els.pinLayer.querySelectorAll(".island-pin").forEach(function (pin) {
      var id = pin.getAttribute("data-island-id");
      var island = islandsById[id];
      var countEl = pin.querySelector(".pin-count");
      if (!island || !countEl) return;
      if (island.status === "published") {
        countEl.textContent = getIslandStampedCount(island) + "/" + island.episodes.length;
      } else if (island.status === "fog") {
        countEl.textContent = "霧島";
      } else {
        countEl.textContent = "主島";
      }
    });
  }

  function updateActivePinState() {
    if (!els.pinLayer) return;
    els.pinLayer.querySelectorAll(".island-pin").forEach(function (pin) {
      var id = pin.getAttribute("data-island-id");
      if (id === state.selectedIslandId) pin.classList.add("is-active");
      else pin.classList.remove("is-active");
    });
  }

  function syncAllViewsAfterStamp() {
    updateGlobalStampUI();
    updatePinCounts();
    render2DGrid();
    if (state.selectedIslandId) {
      var island = islandsById[state.selectedIslandId];
      if (island) {
        var keepScroll = els.panelBody.scrollTop;
        renderPanelContent(island);
        els.panelBody.scrollTop = keepScroll;
      }
    }
    if (worldCtrl) worldCtrl.syncStamps(state.stamps);
  }

  // 隨機推薦
  function pickRandomEpisode() {
    if (publishedEpisodes.length === 0) return;
    stopTour();
    var pick = publishedEpisodes[Math.floor(Math.random() * publishedEpisodes.length)];
    state.highlightedCode = pick.ep.code;
    openIslandPanel(pick.islandId, {
      keepHighlight: true,
      scrollToCode: pick.ep.code
    });
  }

  // 關鍵字搜尋（8 座島 + 30 集已上架集數；霧島不外露未公開內容）
  function renderSearchResults(query) {
    var q = (query || "").trim().toLowerCase();
    if (!q) {
      els.searchResults.hidden = true;
      els.searchClear.hidden = true;
      return;
    }
    els.searchClear.hidden = false;
    var matches = [];

    DATA.islands.forEach(function (isl) {
      var text = (isl.name + " " + isl.seriesLabel + " " + isl.description).toLowerCase();
      if (text.indexOf(q) !== -1) {
        matches.push({ islandId: isl.id, code: null, meta: isl.seriesLabel, title: isl.name });
      }
    });

    publishedEpisodes.forEach(function (item) {
      var text = (item.ep.code + " " + item.ep.title + " " + (item.ep.guest || "")).toLowerCase();
      if (text.indexOf(q) !== -1) {
        matches.push({
          islandId: item.islandId,
          code: item.ep.code,
          meta: item.islandName + "・" + item.ep.code,
          title: item.ep.title
        });
      }
    });

    if (matches.length === 0) {
      els.searchResults.innerHTML = '<div class="search-empty">找不到符合的島嶼或集數</div>';
    } else {
      els.searchResults.innerHTML = matches
        .slice(0, 10)
        .map(function (m) {
          return (
            '<button type="button" class="search-item" data-jump-island="' + escapeHtml(m.islandId) + '"' +
            (m.code ? ' data-jump-code="' + escapeHtml(m.code) + '"' : "") + ">" +
              '<span class="search-item-meta">' + escapeHtml(m.meta) + "</span>" +
              '<span class="search-item-title">' + escapeHtml(m.title) + "</span>" +
            "</button>"
          );
        })
        .join("");
    }
    els.searchResults.hidden = false;
  }

  // 對話泡泡
  function showSpeechBubble(entity) {
    state.activeSpeech = entity;
    state.speechLineIdx = 0;
    els.speechWho.textContent = entity.name + "（" + entity.role + "）";
    els.speechPlace.textContent = entity.islandName;
    els.speechText.textContent = entity.lines[0] || "";
    els.speechBubble.hidden = false;
  }

  function cycleSpeechLine() {
    if (!state.activeSpeech || !state.activeSpeech.lines.length) return;
    state.speechLineIdx = (state.speechLineIdx + 1) % state.activeSpeech.lines.length;
    els.speechText.textContent = state.activeSpeech.lines[state.speechLineIdx];
  }

  function hideSpeechBubble() {
    state.activeSpeech = null;
    els.speechBubble.hidden = true;
  }

  // 自動導覽路線
  var tourOrder = DATA.guidedTourOrder || DATA.islands.map(function (i) { return i.id; });

  function updateTourUI() {
    var id = tourOrder[state.tourIndex];
    var island = islandsById[id];
    if (!island) return;
    els.tourStep.textContent = "群島導覽 " + (state.tourIndex + 1) + "／" + tourOrder.length;
    els.tourTitle.textContent = island.name;
    els.tourDesc.textContent = island.status === "fog" ? island.fogMessage : island.description;
    els.tourPause.textContent = state.tourPaused ? "繼續" : "暫停";
    if (worldCtrl && !state.is2DMode) {
      worldCtrl.focusIsland(island);
    }
  }

  function scheduleTourNext() {
    clearTimeout(state.tourTimer);
    if (!state.tourActive || state.tourPaused) return;
    state.tourTimer = setTimeout(function () {
      state.tourIndex = (state.tourIndex + 1) % tourOrder.length;
      updateTourUI();
      scheduleTourNext();
    }, 4200);
  }

  function startTour() {
    if (state.is2DMode) {
      set2DMode(false);
    }
    closeIslandPanel();
    hideSpeechBubble();
    state.tourActive = true;
    state.tourPaused = false;
    state.tourIndex = 0;
    if (worldCtrl) worldCtrl.setTourPaused(true);
    els.tourBar.hidden = false;
    updateTourUI();
    scheduleTourNext();
  }

  function pauseTour(paused) {
    if (!state.tourActive) return;
    state.tourPaused = !!paused;
    els.tourPause.textContent = state.tourPaused ? "繼續" : "暫停";
    if (state.tourPaused) {
      clearTimeout(state.tourTimer);
    } else {
      scheduleTourNext();
    }
  }

  function stopTour() {
    if (!state.tourActive) return;
    state.tourActive = false;
    state.tourPaused = false;
    clearTimeout(state.tourTimer);
    els.tourBar.hidden = true;
    if (worldCtrl) {
      worldCtrl.setTourPaused(false);
      if (!state.selectedIslandId) worldCtrl.resetOverview();
    }
  }

  // 時段切換與減少動態
  function setTimeMode(mode) {
    state.timeMode = mode;
    els.timeButtons.forEach(function (btn) {
      var m = btn.getAttribute("data-time-mode");
      if (m === mode) btn.classList.add("is-selected");
      else btn.classList.remove("is-selected");
    });
    if (worldCtrl) worldCtrl.setTimeMode(mode);
  }

  function setReducedMotion(enabled) {
    state.reducedMotion = !!enabled;
    if (els.btnMotion) {
      els.btnMotion.classList.toggle("is-selected", state.reducedMotion);
      els.btnMotion.setAttribute("aria-pressed", state.reducedMotion ? "true" : "false");
    }
    if (worldCtrl) worldCtrl.setReducedMotion(state.reducedMotion);
  }

  function set2DMode(enabled, reasonText) {
    state.is2DMode = !!enabled;
    if (state.is2DMode) {
      stopTour();
      hideSpeechBubble();
      els.body.classList.add("mode-2d");
      if (els.btnModeToggle) {
        els.btnModeToggle.textContent = state.webGLReady ? "3D 群島" : "清單模式";
        els.btnModeToggle.setAttribute("aria-pressed", "true");
      }
      if (reasonText && els.fallbackBanner && els.fallbackText) {
        els.fallbackText.textContent = reasonText;
        els.fallbackBanner.hidden = false;
      }
      render2DGrid();
    } else {
      if (!state.webGLReady) return;
      els.body.classList.remove("mode-2d");
      if (els.btnModeToggle) {
        els.btnModeToggle.textContent = "清單模式";
        els.btnModeToggle.setAttribute("aria-pressed", "false");
      }
      if (els.fallbackBanner) els.fallbackBanner.hidden = true;
      if (worldCtrl) worldCtrl.resize();
    }
  }

  // 事件綁定
  els.panelClose.addEventListener("click", closeIslandPanel);
  if (els.btnOverview) els.btnOverview.addEventListener("click", closeIslandPanel);
  if (els.btnRandom) els.btnRandom.addEventListener("click", pickRandomEpisode);
  if (els.btnTour) {
    els.btnTour.addEventListener("click", function () {
      if (state.tourActive) stopTour();
      else startTour();
    });
  }
  if (els.btnModeToggle) {
    els.btnModeToggle.addEventListener("click", function () {
      if (!state.webGLReady) {
        set2DMode(true, "目前瀏覽器未啟用 WebGL，已保持為 2D 清單模式，所有集數與集章功能皆可使用。");
        return;
      }
      set2DMode(!state.is2DMode);
    });
  }

  els.timeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTimeMode(btn.getAttribute("data-time-mode"));
    });
  });

  function setWeatherMode(mode) {
    var valid = mode === "rain" || mode === "sakura" || mode === "snow" ? mode : "clear";
    state.weatherMode = valid;
    els.weatherButtons.forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-weather-mode") === valid);
    });
    if (worldCtrl && typeof worldCtrl.setWeatherMode === "function") {
      worldCtrl.setWeatherMode(valid);
    }
  }

  els.weatherButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setWeatherMode(btn.getAttribute("data-weather-mode"));
    });
  });

  function updateBgmUI(playing) {
    state.bgmPlaying = !!playing;
    if (els.btnBgm) {
      els.btnBgm.classList.toggle("is-selected", state.bgmPlaying);
      els.btnBgm.setAttribute("aria-pressed", state.bgmPlaying ? "true" : "false");
    }
    if (els.bgmLabel) {
      els.bgmLabel.textContent = state.bgmPlaying ? "音樂開" : "音樂關";
    }
  }

  if (els.btnBgm && els.bgmAudio) {
    els.bgmAudio.volume = 0.35;
    els.btnBgm.addEventListener("click", function () {
      if (state.bgmPlaying) {
        els.bgmAudio.pause();
        updateBgmUI(false);
      } else {
        var playPromise = els.bgmAudio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(function () {
              updateBgmUI(true);
            })
            .catch(function () {
              updateBgmUI(false);
            });
        } else {
          updateBgmUI(true);
        }
      }
    });
  }

  if (els.btnMotion) {
    els.btnMotion.addEventListener("click", function () {
      setReducedMotion(!state.reducedMotion);
    });
  }

  // 搜尋事件
  if (els.searchInput) {
    els.searchInput.addEventListener("input", function () {
      renderSearchResults(els.searchInput.value);
    });
    els.searchClear.addEventListener("click", function () {
      els.searchInput.value = "";
      renderSearchResults("");
      els.searchInput.focus();
    });
    els.searchResults.addEventListener("click", function (ev) {
      var btn = ev.target.closest(".search-item");
      if (!btn) return;
      var id = btn.getAttribute("data-jump-island");
      var code = btn.getAttribute("data-jump-code");
      els.searchResults.hidden = true;
      stopTour();
      state.highlightedCode = code || null;
      openIslandPanel(id, { keepHighlight: !!code, scrollToCode: code || null });
    });
  }

  // 導覽控制
  if (els.tourPrev) {
    els.tourPrev.addEventListener("click", function () {
      state.tourIndex = (state.tourIndex - 1 + tourOrder.length) % tourOrder.length;
      updateTourUI();
      if (!state.tourPaused) scheduleTourNext();
    });
  }
  if (els.tourNext) {
    els.tourNext.addEventListener("click", function () {
      state.tourIndex = (state.tourIndex + 1) % tourOrder.length;
      updateTourUI();
      if (!state.tourPaused) scheduleTourNext();
    });
  }
  if (els.tourPause) {
    els.tourPause.addEventListener("click", function () {
      pauseTour(!state.tourPaused);
    });
  }
  if (els.tourStop) {
    els.tourStop.addEventListener("click", stopTour);
  }

  // 對話泡泡事件
  if (els.speechNext) els.speechNext.addEventListener("click", cycleSpeechLine);
  if (els.speechClose) els.speechClose.addEventListener("click", hideSpeechBubble);

  // 面板內集數與集章點擊
  els.panelBody.addEventListener("click", function (ev) {
    var ytLink = ev.target.closest("[data-stamp-code]");
    if (ytLink) {
      markStamped(ytLink.getAttribute("data-stamp-code"));
      return;
    }
    var toggleBtn = ev.target.closest("[data-toggle-stamp]");
    if (toggleBtn) {
      toggleStamp(toggleBtn.getAttribute("data-toggle-stamp"));
    }
  });

  if (els.islandGrid2d) {
    els.islandGrid2d.addEventListener("click", function (ev) {
      var card = ev.target.closest("[data-island-id]");
      if (card) openIslandPanel(card.getAttribute("data-island-id"));
    });
  }

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      if (worldCtrl) worldCtrl.skipIntro();
      if (!els.searchResults.hidden) els.searchResults.hidden = true;
      else if (state.activeSpeech) hideSpeechBubble();
      else if (state.selectedIslandId) closeIslandPanel();
      else if (state.tourActive) stopTour();
    }
  });

  if (els.linkSpotify) els.linkSpotify.href = DATA.platforms.spotify;
  if (els.linkApple) els.linkApple.href = DATA.platforms.apple;

  // 初始化 3D 微縮世界
  updateGlobalStampUI();
  render2DGrid();

  var worldCtrl =
    window.SANGUO_ISLAND_WORLD &&
    window.SANGUO_ISLAND_WORLD.create({
      data: DATA,
      canvas: els.canvas,
      wrap: els.sceneWrap,
      pinLayer: els.pinLayer,
      isPaused: function () { return state.is2DMode; },
      onIslandClick: function (id) {
        stopTour();
        openIslandPanel(id);
      },
      onCharacterClick: function (entity) {
        showSpeechBubble(entity);
      },
      onEmptyOceanClick: function () {
        hideSpeechBubble();
        if (state.selectedIslandId) closeIslandPanel();
      },
      onManualInteract: function () {
        if (state.tourActive && !state.tourPaused) {
          pauseTour(true);
        }
      }
    });

  state.webGLReady = !!worldCtrl;

  if (!state.webGLReady) {
    var reason =
      window.__THREE_LOAD_FAILED__ || !window.THREE
        ? "3D 群島元件暫時無法載入，已自動切換為 2D 清單模式，所有集數、搜尋與集章功能皆可完整使用。"
        : "目前瀏覽器未啟用 WebGL，已自動切換為 2D 清單模式，所有集數、搜尋與集章功能皆可完整使用。";
    set2DMode(true, reason);
  } else {
    worldCtrl.syncStamps(state.stamps);
    setTimeMode("day");
    setWeatherMode("clear");
    setReducedMotion(state.reducedMotion);
    updatePinCounts();
    set2DMode(false);
  }
})();
