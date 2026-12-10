/* =====================================================================
   카페051 부평점 — 조회 전용 다국어 QR 메뉴판 (index.html)
   - 주문 기능과 관리자 화면이 없습니다. 서버도 필요 없습니다.
   - 메뉴 사진·가격·옵션 안내를 13개 언어로 보여 주기만 합니다.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.CAFE051_CONFIG || {};
  var MENU = window.CAFE051_MENU || { categories: [], items: [] };
  var I18N = window.CAFE051_I18N || { ko: {} };
  var DETAIL = window.CAFE051_DETAIL || { items: {} };

  /* 지원 언어 13개 — 부산 방문 외국인 관광객 상위 국가 + 유럽 주요 언어 */
  var LANGS = ["ko", "en", "ja", "zh", "tw", "vi", "th", "ru", "fr", "de", "es", "id", "tl"];
  var FLAGS = {
    ko: "🇰🇷", en: "🇺🇸", ja: "🇯🇵", zh: "🇨🇳", tw: "🇹🇼", vi: "🇻🇳", th: "🇹🇭",
    ru: "🇷🇺", fr: "🇫🇷", de: "🇩🇪", es: "🇪🇸", id: "🇮🇩", tl: "🇵🇭"
  };
  /* 국기 + 자국어 표기 — 손님이 자기 언어를 바로 알아보게 */
  var LANG_LABEL = {
    ko: "한국어", en: "English", ja: "日本語", zh: "简体中文", tw: "繁體中文",
    vi: "Tiếng Việt", th: "ไทย", ru: "Русский", fr: "Français", de: "Deutsch",
    es: "Español", id: "Bahasa Indonesia", tl: "Tagalog"
  };

  var CAT_EMOJI = { new: "✨", coffee: "☕", latte: "🥛", tea: "🍵", ade: "🍋", juice: "🧃",
    frappe: "🥤", smoothie: "🍓", coldbrew: "🧊", mint: "🌿", dessert: "🍪", bottle: "🍶" };

  /* 메뉴 설명 버튼 — 물음표 대신 돋보기(설명을 ‘찾아본다’는 뜻). 이모지 대신 SVG 라
     기기·브라우저마다 모양이 달라지지 않고, .on 상태에서도 색이 그대로 따라간다. */
  var ICON_SEARCH = '<svg class="ico-search" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    '<circle cx="10.5" cy="10.5" r="6.4" fill="none" stroke="currentColor" stroke-width="2.2"/>' +
    '<path d="M15.3 15.3 20.4 20.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
    '</svg>';

  var SHOT_PRICE = { less: 0, one: 600, two: 600, decaf1: 1000, decaf2: 2000 };
  var SYRUP_PRICE = { sugar: 0, hazelnut: 600, vanilla: 600, cinnamon: 600 };
  var EXTRA_PRICE = { milk: 300, whip: 500, dalgona: 1000, coco: 500, pearl: 1000 };

  var LS = {
    lang: "c051.lang",
    langPrompt: "c051.langPrompt"
  };

  var state = {
    lang: "ko",
    current: null,       // 열린 메뉴 id (이벤트는 "event:아이디")
    lastTrigger: null    // 팝업을 연 요소 — 닫을 때 포커스를 돌려 준다
  };

  /* ── 저장소 (막혀 있어도 동작하게) ─────────────────────────── */
  function store(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      if (val === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, val);
    } catch (e) { /* 사생활 보호 모드 등 */ }
    return null;
  }

  /* ── 언어 ───────────────────────────────────────────────────── */
  function queryLang() {
    var q = "";
    try { q = new URLSearchParams(window.location.search).get("lang") || ""; } catch (e) { return ""; }
    q = String(q).toLowerCase();
    if (q === "zh-hans" || q === "zh-cn" || q === "zh-sg") return "zh";
    if (q === "zh-hant" || q === "zh-tw" || q === "zh-hk") return "tw";
    if (q === "fil" || q === "tgl") return "tl";
    if (q === "in") return "id";
    return LANGS.indexOf(q) >= 0 ? q : "";
  }

  function pickLang() {
    // 1) QR 주소에 붙은 ?lang= 이 있으면 그것을 먼저 따른다.
    var q = queryLang();
    if (q) return q;
    // 2) 지난번에 고른 언어
    var saved = store(LS.lang);
    if (saved && LANGS.indexOf(saved) >= 0) return saved;
    // 3) 폰 언어
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "ko"];
    for (var i = 0; i < list.length; i++) {
      var nav = String(list[i] || "").toLowerCase();
      if (nav.indexOf("ko") === 0) return "ko";
      if (nav.indexOf("ja") === 0) return "ja";
      if (nav.indexOf("zh-tw") === 0 || nav.indexOf("zh-hant") === 0 || nav.indexOf("zh-hk") === 0 || nav.indexOf("zh-mo") === 0) return "tw";
      if (nav.indexOf("zh") === 0) return "zh";
      if (nav.indexOf("vi") === 0) return "vi";
      if (nav.indexOf("th") === 0) return "th";
      if (nav.indexOf("fil") === 0 || nav.indexOf("tl") === 0) return "tl";
      if (nav.indexOf("id") === 0 || nav.indexOf("in-") === 0 || nav.indexOf("ms") === 0) return "id";
      if (nav.indexOf("ru") === 0) return "ru";
      if (nav.indexOf("fr") === 0) return "fr";
      if (nav.indexOf("de") === 0) return "de";
      if (nav.indexOf("es") === 0) return "es";
      if (nav.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.ko || {};
    var s = dict[key];
    if (s === undefined) s = (I18N.en && I18N.en[key]) || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
      });
    }
    return s;
  }

  function money(n) {
    var s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return t("price.won", { n: s });
  }

  function itemName(it, lang) {
    lang = lang || state.lang;
    var named = (MENU.names && MENU.names[it.id]) || null;
    if (named && named[lang]) return named[lang];
    return it[lang] || it.en || it.ko;
  }

  function catName(cat) {
    var named = (MENU.catNames && MENU.catNames[cat.id]) || null;
    if (named && named[state.lang]) return named[state.lang];
    return cat[state.lang] || cat.en || cat.ko;
  }

  function itemDesc(it) {
    var rec = (DETAIL.items && DETAIL.items[it.id]) || null;
    if (!rec || !rec.d) return "";
    return rec.d[state.lang] || rec.d.en || rec.d.ko || "";
  }

  function itemImg(it) {
    var rec = (DETAIL.items && DETAIL.items[it.id]) || null;
    return (rec && rec.img) || "";
  }

  /* 이미지가 없거나 깨지면 깨진 아이콘 대신 카테고리 이모지로 바꾼다. */
  function thumbHtml(it, cls) {
    var src = itemImg(it);
    var emoji = CAT_EMOJI[it.cat] || "☕";
    if (!src) {
      return '<span class="' + cls + ' ph" aria-hidden="true"><span>' + emoji + '</span></span>';
    }
    return '<span class="' + cls + '" aria-hidden="true" data-emoji="' + esc(emoji) + '">' +
      '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async">' +
      '</span>';
  }

  /* ── 날짜·영업 상태 ─────────────────────────────────────────── */
  function isOpenNow(d) {
    d = d || new Date();
    var st = CFG.store || {};
    if (st.closedWeekend) {
      var day = d.getDay();
      if (day === 0 || day === 6) return false;
    }
    var mins = d.getHours() * 60 + d.getMinutes();
    // 요일별 영업시간. 24시를 넘는 마감은 다음 날 새벽까지로 본다.
    if (st.hours && st.hours.length) {
      var today = null, prev = null;
      st.hours.forEach(function (h) {
        if (h.day === d.getDay()) today = h;
        if (h.day === (d.getDay() + 6) % 7) prev = h;
      });
      if (today && mins >= today.open && mins < Math.min(today.close, 1440)) return true;
      if (prev && prev.close > 1440 && mins < prev.close - 1440) return true;
      if (today && today.close > 1440 && mins >= today.open) return true;
      return false;
    }
    var open = (st.openHour || 8) * 60 + (st.openMinute || 0);
    var close = (st.closeHour || 16) * 60 + (st.closeMinute || 0);
    return mins >= open && mins < close;
  }

  /* ── 옵션 정보 (조회 전용: 고를 수 없고 안내만) ────────────── */
  function tempOptions(it) {
    if (it.temp === "both") return ["HOT", "ICE"];
    if (it.temp === "ice") return ["ICE"];
    if (it.temp === "hot") return ["HOT"];
    return [];
  }

  function chip(label, extra, free) {
    var tail = "";
    if (extra) tail = ' <small>+' + money(extra) + '</small>';
    else if (free) tail = ' <small>' + esc(t("price.free")) + '</small>';
    return '<span class="oi">' + esc(label) + tail + '</span>';
  }

  function row(label, chips) {
    return '<div class="oinfo-row"><div class="oinfo-k">' + esc(label) + '</div>' +
      '<div class="oinfo-v">' + chips.join("") + '</div></div>';
  }

  function optionInfoHtml(it) {
    var temps = tempOptions(it);
    var rows = [];

    if (temps.length) {
      var tempChips = temps.map(function (x) {
        if (x === "ICE" && it.iceExtra) return chip("ICE", it.iceExtra);
        return chip(x, 0, false);
      });
      if (temps.length === 1) {
        tempChips.push('<span class="oi-note">' + esc(t(temps[0] === "ICE" ? "temp.onlyIce" : "temp.onlyHot")) + '</span>');
      }
      rows.push(row(t("opt.temp"), tempChips));
    }
    // 빅사이즈·투명캔은 ICE 주문에서만 고를 수 있다(원본 주문 규칙).
    var iceOnlyNote = (temps.indexOf("ICE") >= 0 && temps.indexOf("HOT") >= 0)
      ? '<span class="oi-note">' + esc(t("opt.iceOnly")) + '</span>' : "";
    if (it.big) {
      rows.push(row(t("opt.size"), [chip(t("opt.regular"), 0, false), chip(t("opt.big"), it.big), iceOnlyNote]));
    }
    if (it.can) {
      rows.push(row(t("opt.pack"), [chip(t("opt.regular"), 0, false), chip(t("opt.can"), it.can), iceOnlyNote]));
    }
    if (it.shot) {
      rows.push(row(t("opt.shot"), [
        chip(t("opt.shot.less"), 0, false),
        chip(t("opt.shot.one"), SHOT_PRICE.one),
        chip(t("opt.shot.two"), SHOT_PRICE.two),
        chip(t("opt.shot.decaf1"), SHOT_PRICE.decaf1),
        chip(t("opt.shot.decaf2"), SHOT_PRICE.decaf2)
      ]));
    }
    if (it.syrup) {
      rows.push(row(t("opt.syrup"), [
        chip(t("opt.syrup.sugar"), 0, true),
        chip(t("opt.syrup.hazelnut"), SYRUP_PRICE.hazelnut),
        chip(t("opt.syrup.vanilla"), SYRUP_PRICE.vanilla),
        chip(t("opt.syrup.cinnamon"), SYRUP_PRICE.cinnamon)
      ]));
    }
    if (it.extra) {
      rows.push(row(t("opt.extra"), [
        chip(t("opt.extra.milk"), EXTRA_PRICE.milk),
        chip(t("opt.extra.whip"), EXTRA_PRICE.whip),
        chip(t("opt.extra.dalgona"), EXTRA_PRICE.dalgona),
        chip(t("opt.extra.coco"), EXTRA_PRICE.coco),
        chip(t("opt.extra.pearl"), EXTRA_PRICE.pearl)
      ]));
    }
    if (temps.length) {
      rows.push(row(t("opt.sweet"), [chip(t("sweet.less"), 0, false), chip(t("sweet.normal"), 0, false), chip(t("sweet.more"), 0, false)]));
      if (temps.indexOf("ICE") >= 0) {
        rows.push(row(t("opt.ice"), [chip(t("ice.less"), 0, false), chip(t("ice.normal"), 0, false), chip(t("ice.more"), 0, false)]));
      }
    }
    if ((it.allergens || []).indexOf("dairy") >= 0 && temps.length) {
      rows.push(row(t("opt.oat"), ['<span class="oi">' + esc(t("opt.oat")) + ' <small>' + esc(t("opt.oat.note")) + '</small></span>']));
    }
    rows.push(row(t("opt.request"), ['<span class="oi-note">' + esc(t("opt.requestNote")) + '</span>']));

    return '<div class="oinfo"><div class="oinfo-title">' + esc(t("opt.title")) + '</div>' + rows.join("") + '</div>';
  }

  /* ── 화면: 언어 선택 ──────────────────────────────────────── */
  function langButtons(cls, pressedAttr) {
    return LANGS.map(function (L) {
      return '<button type="button" class="' + cls + '" data-lang="' + L + '"' +
        (pressedAttr ? ' aria-pressed="' + (L === state.lang) + '"' : "") +
        ' lang="' + L + '"><span class="flag" aria-hidden="true">' + FLAGS[L] + '</span>' +
        '<span class="lbl">' + esc(LANG_LABEL[L]) + '</span></button>';
    }).join("");
  }

  function renderLangBar() {
    var bar = document.getElementById("langbar");
    if (bar) {
      bar.innerHTML = langButtons("lang-btn", true);
      var active = bar.querySelector('.lang-btn[aria-pressed="true"]');
      if (active && active.scrollIntoView) {
        try { active.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {}
      }
    }
    var label = document.getElementById("langLabel");
    if (label) label.textContent = t("lang.label");
    var more = document.getElementById("langMore");
    if (more) more.textContent = t("lang.all");
  }

  function renderLangSheet() {
    var sheet = document.getElementById("langSheet");
    if (!sheet) return;
    sheet.innerHTML = '<div class="sheet-grip"></div>' +
      '<div class="sheet-head"><div><div class="sheet-title">' + esc(t("lang.choose")) + '</div>' +
      '<div class="sheet-sub">' + esc(t("lang.hint")) + '</div></div>' +
      '<button class="sheet-close" data-close="1" aria-label="close">✕</button></div>' +
      '<div class="sheet-body"><div class="lang-grid" role="group" aria-label="Language">' +
      langButtons("lang-opt", true) + '</div></div>';
  }

  function openLangSheet() {
    renderLangSheet();
    showSheet("langSheet");
  }

  /* ── 화면: 프로모션 ───────────────────────────────────────── */
  function activePromos() {
    var today = new Date().toISOString().slice(0, 10);
    return (CFG.promotions || []).filter(function (p) {
      if (p.on === false) return false;
      if (p.from && today < p.from) return false;
      if (p.to && today > p.to) return false;
      return true;
    });
  }

  /* 이벤트 문구는 13개 언어 중 하나를 고르고, 없으면 영어·한국어 순으로 대신합니다. */
  function promoText(p, field) {
    var v = p && p[field];
    if (!v) return "";
    if (typeof v === "string") return v;
    return v[state.lang] || v.en || v.ko || "";
  }

  function promoBadges(p) {
    var list = p.badges || (p.badge ? [p.badge] : []);
    return list.map(function (b) {
      var label = b === "appOnly" ? t("promo.appOnly")
        : b === "limited" ? t("promo.limited")
        : b === "verify" ? t("promo.verify") : "";
      return label ? '<span class="promo-badge ' + esc(b) + '">' + esc(label) + '</span>' : "";
    }).join("");
  }

  function renderPromos() {
    var box = document.getElementById("promos");
    if (!box) return;
    var list = activePromos();
    box.innerHTML = list.map(function (p) {
      var title = promoText(p, "title");
      var body = promoText(p, "body");
      return '<button type="button" class="promo" data-promo="' + esc(p.id) + '"' +
        ' aria-haspopup="dialog" aria-controls="eventSheet"' +
        ' aria-label="' + esc(title + " — " + t("promo.more")) + '">' +
        '<span class="promo-cta" aria-hidden="true">' + esc(t("promo.cta")) + '</span>' +
        '<span class="promo-title"><span class="promo-emoji" aria-hidden="true">' + esc(p.emoji || "🎉") + '</span>' +
        '<span class="promo-t">' + esc(title) + '</span></span>' +
        '<span class="promo-body">' + esc(body) + '</span>' +
        '<span class="promo-foot"><span class="promo-tags">' + promoBadges(p) + '</span>' +
        '<span class="promo-more" aria-hidden="true">' + esc(t("promo.more")) + ' ›</span></span>' +
        '</button>';
    }).join("");
    box.classList.toggle("hidden", !list.length);

    var head = document.getElementById("promoTitle");
    if (head) head.textContent = t("promo.title");
    var desc = document.getElementById("promoDesc");
    if (desc) desc.textContent = t("promo.desc");
    queueSlides();
  }

  /* ── 이벤트 상세: 기간 표기 ───────────────────────────────── */
  function fmtDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
    return m ? m[1] + "." + m[2] + "." + m[3] : "";
  }

  function periodText(p) {
    var from = fmtDate(p.from), to = fmtDate(p.to);
    if (from && p.from === p.to) return t("promo.oneDay", { date: from });
    if (from && p.untilStock) return from + " ~ " + t("promo.untilStock");
    if (from && to) return from + " – " + to;
    if (from) return from + " ~ " + t("promo.untilStock");
    return t("promo.always");
  }

  /* ── 화면: 이벤트 상세 팝업 ───────────────────────────────── */
  function evtRow(label, valueHtml) {
    return '<div class="evt-row"><div class="evt-k">' + esc(label) + '</div>' +
      '<div class="evt-v">' + valueHtml + '</div></div>';
  }

  function eventSheetHtml(p) {
    var title = promoText(p, "title");
    var body = promoText(p, "body");
    var who = promoText(p, "who");
    var detail = promoText(p, "detail");
    var notes = (p.notes || []).map(function (n) {
      var line = (typeof n === "string") ? n : (n[state.lang] || n.en || n.ko || "");
      return line ? '<li>' + esc(line) + '</li>' : "";
    }).join("");

    var photo = p.img
      ? '<div class="evt-photo"><img src="' + esc(p.img) + '" alt="' + esc(title) + '" loading="lazy" decoding="async"></div>'
      : '<div class="evt-photo ph" aria-hidden="true"><span>' + esc(p.emoji || "🎉") + '</span></div>';

    var rows = evtRow(t("promo.period"), esc(periodText(p)));
    if (who) rows += evtRow(t("promo.who"), esc(who));
    if (detail) rows += evtRow(t("promo.content"), esc(detail));
    if (notes) rows += evtRow(t("promo.notes"), '<ul class="evt-notes">' + notes + '</ul>');

    var link = p.link
      ? '<a class="evt-link" href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer">' +
        esc(t("promo.official")) + '<span class="ico-ext" aria-hidden="true">↗</span></a>'
      : "";
    var check = p.verify ? '<div class="evt-storecheck">' + esc(t("promo.storeCheck")) + '</div>' : "";

    return '<div class="sheet-grip"></div>' +
      '<div class="sheet-head"><div><div class="sheet-title" id="eventSheetTitle">' + esc(title) + '</div>' +
      '<div class="sheet-sub">' + esc(periodText(p)) + '</div></div>' +
      '<button class="sheet-close" data-close="1" aria-label="' + esc(t("promo.close")) + '">✕</button></div>' +
      '<div class="sheet-body">' +
      '<div class="evt-grid">' + photo +
      '<div class="evt-main">' +
      '<div class="evt-tags">' + promoBadges(p) + '</div>' +
      (body ? '<p class="evt-summary">' + esc(body) + '</p>' : "") +
      '<div class="evt-rows">' + rows + '</div>' +
      link + check + '</div></div>' +
      '<div class="evt-actions"><button type="button" class="evt-close-btn" data-close="1">' +
      esc(t("promo.close")) + '</button></div>' +
      '</div>';
  }

  function openEvent(id) {
    var p = (CFG.promotions || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    state.current = "event:" + id;
    var sheet = document.getElementById("eventSheet");
    if (!sheet) return;
    sheet.innerHTML = eventSheetHtml(p);
    showSheet("eventSheet");
  }

  /* ── 화면: 메뉴 ───────────────────────────────────────────── */
  function searchText(it) {
    var parts = [it.id, it.ko || "", it.koFull || ""];
    LANGS.forEach(function (L) { parts.push(itemName(it, L)); });
    return parts.join(" ").toLowerCase();
  }

  function renderMenu() {
    var host = document.getElementById("menu");
    if (!host) return;
    var q = ((document.getElementById("searchInput") || {}).value || "").trim().toLowerCase();

    var html = "";
    MENU.categories.forEach(function (cat) {
      var items = MENU.items.filter(function (it) { return it.cat === cat.id; });
      if (q) items = items.filter(function (it) { return searchText(it).indexOf(q) >= 0; });
      if (!items.length) return;
      var title = catName(cat);
      var sub = (cat.en && cat.en.toLowerCase() !== String(title).toLowerCase()) ? cat.en : "";
      html += '<section class="sec" id="cat-' + cat.id + '" data-cat="' + cat.id + '">' +
        '<div class="sec-head"><span class="sec-emoji" aria-hidden="true">' + (CAT_EMOJI[cat.id] || "·") + '</span>' +
        '<h2 class="sec-title">' + esc(title) + '</h2>' +
        (sub ? '<span class="sec-sub">' + esc(sub) + '</span>' : "") + '</div>' +
        '<div class="menu-list">' + items.map(itemRow).join("") + '</div></section>';
    });

    if (!html) html = '<div class="list-empty">' + esc(t("search.empty")) + '</div>';
    host.innerHTML = html;

    var nav = document.getElementById("catnav");
    if (nav) {
      nav.innerHTML = MENU.categories.map(function (cat) {
        var has = MENU.items.some(function (it) {
          return it.cat === cat.id && (!q || searchText(it).indexOf(q) >= 0);
        });
        if (!has) return "";
        return '<button class="cat-chip" data-jump="cat-' + cat.id + '">' + esc(catName(cat)) + '</button>';
      }).join("");
    }
    queueSlides();
  }

  function itemRow(it) {
    var tags = [];
    (it.tags || []).forEach(function (tg) {
      if (tg === "BEST") tags.push('<span class="tag best">' + esc(t("tag.best")) + '</span>');
      if (tg === "NEW") tags.push('<span class="tag new">' + esc(t("tag.new")) + '</span>');
    });
    if (it.temp === "ice") tags.push('<span class="tag ice">' + esc(t("temp.onlyIce")) + '</span>');
    if (it.temp === "hot") tags.push('<span class="tag hot">' + esc(t("temp.onlyHot")) + '</span>');
    (it.allergens || []).forEach(function (a) {
      var label = t("allergen." + a);
      if (label && label !== "allergen." + a) tags.push('<span class="tag allergy">' + esc(label) + '</span>');
    });
    var sub = state.lang === "ko" ? "" : it.ko;
    var desc = itemDesc(it);
    return '<div class="item" data-item="' + it.id + '" role="button" tabindex="0">' +
      thumbHtml(it, "item-thumb") +
      '<span class="item-main">' +
      '<span class="item-name">' + esc(itemName(it)) + '</span>' +
      (sub ? '<span class="item-ko">' + esc(sub) + '</span>' : "") +
      (tags.length ? '<span class="item-tags">' + tags.join("") + '</span>' : "") +
      '</span>' +
      '<span class="item-side">' +
      '<span class="item-price">' + money(it.price) + '</span>' +
      (desc ? '<button class="item-info" type="button" data-info="' + it.id + '" aria-expanded="false"' +
        ' aria-controls="desc-' + it.id + '" aria-label="' + esc(t("item.info")) + '" title="' + esc(t("item.info")) + '">' + ICON_SEARCH + '</button>' : "") +
      '</span>' +
      (desc ? '<span class="item-desc" id="desc-' + it.id + '" hidden>' + esc(desc) + '</span>' : "") +
      '</div>';
  }

  /* ── 화면: 메뉴 상세 시트 (사진·가격·옵션 안내만) ─────────── */
  function itemSheetHtml(it) {
    var desc = itemDesc(it);
    var allergens = (it.allergens || []).map(function (a) {
      var label = t("allergen." + a);
      return (label && label !== "allergen." + a) ? '<span class="tag allergy">' + esc(label) + '</span>' : "";
    }).join("");

    return '<div class="sheet-grip"></div>' +
      '<div class="sheet-head"><div><div class="sheet-title">' + esc(itemName(it)) + '</div>' +
      (state.lang === "ko" ? "" : '<div class="sheet-sub">' + esc(it.ko) + '</div>') + '</div>' +
      '<button class="sheet-close" data-close="1" aria-label="close">✕</button></div>' +
      '<div class="sheet-body">' +
      '<div class="sheet-photo">' + thumbHtml(it, "sheet-img") + '</div>' +
      '<div class="sheet-hero"><div><div class="nm">' + esc(itemName(it)) + '</div>' +
      (state.lang === "ko" ? "" : '<div class="ko">' + esc(it.ko) + '</div>') + '</div>' +
      '<div class="pr num">' + money(it.price) + '</div></div>' +
      (desc ? '<div class="sheet-desc">' + esc(desc) + '</div>' : "") +
      (allergens ? '<div class="sheet-tags">' + allergens + '</div>' : "") +
      optionInfoHtml(it) +
      '<div class="counter-note">' + esc(t("opt.counterNote")) + '</div>' +
      '</div>';
  }

  function openItem(id) {
    var it = MENU.items.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    state.current = id;
    var sheet = document.getElementById("itemSheet");
    if (!sheet) return;
    sheet.innerHTML = itemSheetHtml(it);
    showSheet("itemSheet");
  }

  /* ── 공통 UI ─────────────────────────────────────────────── */
  function showSheet(id) {
    var sheet = document.getElementById(id);
    if (!sheet) return;
    sheet.classList.add("show");
    var bd = document.getElementById("sheetBackdrop");
    if (bd) bd.classList.add("show");
    document.body.style.overflow = "hidden";
    var closeBtn = sheet.querySelector(".sheet-close");
    if (closeBtn && closeBtn.focus) { try { closeBtn.focus({ preventScroll: true }); } catch (e) {} }
  }

  function closeSheet() {
    // 언어 선택 화면을 그냥 닫았다면 다음 방문에 또 띄우지 않는다.
    var langEl = document.getElementById("langSheet");
    if (langEl && langEl.classList.contains("show")) store(LS.langPrompt, "1");
    ["itemSheet", "langSheet", "eventSheet"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.classList.remove("show"); el.innerHTML = ""; }
    });
    var bd = document.getElementById("sheetBackdrop");
    if (bd) bd.classList.remove("show");
    document.body.style.overflow = "";
    // 팝업을 연 배너로 포커스를 돌려 준다 (키보드 사용자).
    if (state.lastTrigger && state.lastTrigger.focus) {
      try { state.lastTrigger.focus({ preventScroll: true }); } catch (e) {}
    }
    state.lastTrigger = null;
    state.current = null;
  }

  function sheetOpen() {
    var bd = document.getElementById("sheetBackdrop");
    return !!(bd && bd.classList.contains("show"));
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function setLang(L) {
    if (LANGS.indexOf(L) < 0) return;
    state.lang = L;
    store(LS.lang, L);
    store(LS.langPrompt, "1");
    // 고른 언어를 주소에도 남겨 두면 그대로 공유·저장할 수 있다.
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("lang", L);
      window.history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (e) {}
    renderAll();
  }

  /* ── 렌더 ───────────────────────────────────────────────── */
  function renderStatic() {
    var st = CFG.store || {};
    var set = function (id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; };
    var setHtml = function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; };

    set("brandName", st.brand || "카페051");
    set("brandBranch", st.branch || "");
    set("brandSub", t("hero.tagline"));
    set("navMenu", t("nav.menu"));
    set("navStore", t("nav.store"));
    set("secStore", t("store.title"));
    set("allergyTitle", t("allergy.title"));
    set("allergyBody", t("allergy.body"));
    set("footerNote", t("footer.note"));

    var inp = document.getElementById("searchInput");
    if (inp) inp.placeholder = t("search");

    set("storeTakeoutShort", t("store.hours"));

    var openNow = isOpenNow();
    var pill = document.getElementById("openPill");
    if (pill) {
      pill.classList.toggle("closed", !openNow);
      pill.innerHTML = '<span class="dot"></span>' + esc(openNow ? t("hero.open") : t("hero.closed"));
    }
    var note = document.getElementById("closedNote");
    if (note) {
      note.textContent = t("closed.note");
      note.classList.toggle("hidden", openNow);
    }

    var hours = document.getElementById("storeHours");
    if (hours) hours.textContent = t("store.hoursLine");
    set("storeHoursShort", t("store.hoursShort"));
    set("hoursSource", t("store.hoursSource"));
    set("kHours", t("store.hours"));
    set("kAddr", t("store.address"));
    set("kPhone", t("store.phone"));
    set("kPay", t("store.payment"));
    set("storeClosed", t("store.holidayNote"));

    var addr = document.getElementById("storeAddress");
    if (addr) addr.textContent = state.lang === "ko" ? (st.addressKo || "") : (st.addressEn || "");
    var phone = document.getElementById("storePhone");
    if (phone) {
      phone.innerHTML = '<a href="tel:' + esc(st.phone || "").replace(/[^0-9+]/g, "") + '">' + esc(st.phone || "") + '</a>';
    }
    var map = document.getElementById("storeMap");
    if (map) {
      map.href = (state.lang === "ko" ? st.mapNaver : st.mapGoogle) || st.mapNaver || "#";
      map.textContent = t("store.map");
    }
    set("storeTakeout", (st.facilities || []).map(function (f) { return t("facility." + f); })
      .filter(function (s) { return s && s.indexOf("facility.") !== 0; }).join(" · "));

    var pay = CFG.payments || {};
    var pays = [];
    if (pay.card) pays.push('<span>' + esc(t("pay.card")) + '</span>');
    if (pay.cash) pays.push('<span>' + esc(t("pay.cash")) + '</span>');
    if (pay.naver) pays.push('<span>' + esc(t("pay.naver")) + '</span>');
    if (pay.alipay) pays.push('<span>' + esc(t("pay.alipay")) + '</span>');
    if (pay.wechat) pays.push('<span>' + esc(t("pay.wechat")) + '</span>');
    setHtml("payChips", pays.join(""));
    set("payEtc", t("pay.etc"));
    set("quickPay", pays.map(function (h) { return h.replace(/<[^>]+>/g, ""); }).join(" · "));
    set("quickPayLabel", t("store.payment"));
    /* 두 번째 칸: 지역·전화번호 대신 누구에게나 쓸모 있는 추천 메뉴 */
    set("quickPick", t("quick.pick"));
    set("quickPickSub", t("quick.pickValue"));

    document.documentElement.lang = state.lang;
  }

  function renderAll() {
    renderLangBar();
    renderPromos();
    renderStatic();
    renderMenu();
    refreshEventSheet();
    queueSlides();
  }

  /* 팝업이 열린 채 언어를 바꾸면 팝업 안 문구도 바로 그 언어로 바뀍니다. */
  function refreshEventSheet() {
    var cur = String(state.current || "");
    if (cur.indexOf("event:") !== 0) return;
    var sheet = document.getElementById("eventSheet");
    if (!sheet || !sheet.classList.contains("show")) return;
    var p = (CFG.promotions || []).filter(function (x) { return x.id === cur.slice(6); })[0];
    if (p) sheet.innerHTML = eventSheetHtml(p);
  }

  /* ── 가로 슬라이드바 ───────────────────────────────────────
     이벤트 배너·언어 칩·카테고리 탭처럼 옆으로 넘치는 줄 바로 아래에
     얇은 진행 막대(트랙 + 움직이는 바)를 그린다. 모바일 브라우저는
     기본 스크롤바를 감추므로 scrollLeft 비율로 직접 계산한다.
     - 넘치는 내용이 없으면 data-overflow="0" 으로 숨긴다.
     - 스크롤·리사이즈·언어 전환·검색 결과 변경 때마다 다시 맞춤다.
     - 트랙을 누르거나 끌면 그 위치로 스크롤된다. */
  var slides = [];

  function slideMax(sc) {
    return Math.max(0, (sc.scrollWidth || 0) - (sc.clientWidth || 0));
  }

  function slideSync(s) {
    var sc = s.scroller, wrap = s.wrap;
    var total = sc.scrollWidth || 0;
    var view = sc.clientWidth || 0;
    var max = Math.max(0, total - view);
    var gone = sc.classList.contains("hidden") || !sc.firstElementChild || total <= 0 || max < 1;

    if (gone) {
      wrap.setAttribute("data-overflow", "0");
      s.thumb.style.width = "100%";
      s.thumb.style.transform = "translateX(0px)";
      wrap.setAttribute("data-frac", "0");
      return;
    }

    var trackW = s.track.clientWidth || view || 0;
    wrap.setAttribute("data-overflow", "1");
    if (trackW <= 0) { s.thumb.style.width = "100%"; s.thumb.style.transform = "translateX(0px)"; return; }

    var ratio = Math.min(1, Math.max(0.02, view / total));
    var thumbW = Math.min(trackW, Math.max(22, Math.round(trackW * ratio)));
    var travel = Math.max(0, trackW - thumbW);
    var frac = Math.min(1, Math.max(0, (sc.scrollLeft || 0) / max));

    s.thumb.style.width = thumbW + "px";
    s.thumb.style.transform = "translateX(" + (frac * travel).toFixed(1) + "px)";
    wrap.setAttribute("data-frac", frac.toFixed(3));
  }

  function syncSlides() {
    for (var i = 0; i < slides.length; i++) slideSync(slides[i]);
  }

  var slideRaf = 0;
  function queueSlides() {
    if (!slides.length) return;
    if (typeof window.requestAnimationFrame === "function") {
      if (slideRaf) return;
      slideRaf = window.requestAnimationFrame(function () { slideRaf = 0; syncSlides(); });
    } else {
      setTimeout(syncSlides, 0);
    }
  }

  function slideTrackW(s) { return s.track.clientWidth || 0; }

  function slideScrollTo(s, frac) {
    var max = slideMax(s.scroller);
    s.scroller.scrollLeft = Math.min(1, Math.max(0, frac)) * max;
    slideSync(s);
  }

  /* 트랙 위 좌표 → 스크롤 비율 (바 가운데가 손끝에 오도록) */
  function slideFracAt(s, clientX) {
    var rect = s.track.getBoundingClientRect ? s.track.getBoundingClientRect() : null;
    var trackW = (rect && rect.width) || slideTrackW(s);
    var thumbW = parseFloat(s.thumb.style.width) || 0;
    var travel = Math.max(0, trackW - thumbW);
    if (!trackW || !travel) return 0;
    var left = (rect && rect.left) || 0;
    return Math.min(1, Math.max(0, (clientX - left - thumbW / 2) / travel));
  }

  function bindSlide(s) {
    // 스크롤·리사이즈에 실시간으로 따라간다.
    s.scroller.addEventListener("scroll", function () { slideSync(s); }, { passive: true });

    var drag = null;

    s.track.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button) return;
      if (e.target !== s.thumb) slideScrollTo(s, slideFracAt(s, e.clientX));
      var trackW = slideTrackW(s);
      var thumbW = parseFloat(s.thumb.style.width) || 0;
      drag = {
        x: e.clientX,
        left: s.scroller.scrollLeft || 0,
        travel: Math.max(0, trackW - thumbW),
        max: slideMax(s.scroller)
      };
      s.track.classList.add("dragging");
      s.scroller.classList.add("snap-off");
      try { s.track.setPointerCapture(e.pointerId); } catch (err) {}
      if (e.preventDefault) e.preventDefault();
    });

    s.track.addEventListener("pointermove", function (e) {
      if (!drag || !drag.travel) return;
      var next = drag.left + (e.clientX - drag.x) * (drag.max / drag.travel);
      s.scroller.scrollLeft = Math.min(drag.max, Math.max(0, next));
      slideSync(s);
    });

    function endDrag() {
      if (!drag) return;
      drag = null;
      s.track.classList.remove("dragging");
      // 스냅을 바로 되살리면 위치가 튀므로 한 박자 뒤에
      setTimeout(function () { s.scroller.classList.remove("snap-off"); }, 0);
    }
    s.track.addEventListener("pointerup", endDrag);
    s.track.addEventListener("pointercancel", endDrag);
    s.track.addEventListener("lostpointercapture", endDrag);
  }

  function makeSlide(scroller) {
    if (!scroller || !scroller.parentNode) return null;
    var next = scroller.nextElementSibling;
    if (next && next.classList && next.classList.contains("hslide")) return null;

    var wrap = document.createElement("div");
    wrap.className = "hslide";
    wrap.setAttribute("data-overflow", "0");
    wrap.setAttribute("aria-hidden", "true");
    var track = document.createElement("div");
    track.className = "hslide-track";
    var thumb = document.createElement("span");
    thumb.className = "hslide-thumb";
    track.appendChild(thumb);
    wrap.appendChild(track);
    scroller.parentNode.insertBefore(wrap, scroller.nextSibling);

    var s = { scroller: scroller, wrap: wrap, track: track, thumb: thumb };
    slides.push(s);
    bindSlide(s);
    return s;
  }

  function initSlides() {
    // 옆으로 넘치는 줄: 언어 칩 · 이벤트 배너 · 카테고리 탭
    ["langbar", "promos", "catnav"].forEach(function (id) {
      makeSlide(document.getElementById(id));
    });
    if (!slides.length) return;

    syncSlides();
    queueSlides();
    setTimeout(syncSlides, 80);       // 웹폰트·사진이 늦게 자리를 잡는 경우
    window.addEventListener("resize", queueSlides);
    window.addEventListener("orientationchange", function () { setTimeout(syncSlides, 200); });
    window.addEventListener("load", syncSlides);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { syncSlides(); });
    }
    if (typeof window.ResizeObserver === "function") {
      slides.forEach(function (s) {
        try { new window.ResizeObserver(function () { slideSync(s); }).observe(s.scroller); } catch (e) {}
      });
    }
  }

  /* ── 이벤트 ─────────────────────────────────────────────── */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-info],[data-lang],[data-jump],[data-item],[data-promo],[data-close],.cat-chip") : null;
      if (!el) return;

      // 이벤트 배너: 상세 팝업을 연다.
      if (el.getAttribute("data-promo")) {
        e.preventDefault();
        state.lastTrigger = el;
        openEvent(el.getAttribute("data-promo"));
        return;
      }

      // 돋보기 버튼: 메뉴 설명만 펼친다.
      if (el.getAttribute("data-info")) {
        e.preventDefault();
        e.stopPropagation();
        var infoId = el.getAttribute("data-info");
        var box = document.getElementById("desc-" + infoId);
        if (!box) return;
        var open = box.hidden;
        box.hidden = !open;
        el.setAttribute("aria-expanded", open ? "true" : "false");
        el.classList.toggle("on", open);
        return;
      }

      if (el.getAttribute("data-lang")) {
        var picked = el.getAttribute("data-lang");
        // 이벤트 팝업을 열어 둔 채 언어를 바꾸면, 같은 팝업을 새 언어로 다시 연다.
        var cur = String(state.current || "");
        var keepEvent = cur.indexOf("event:") === 0 &&
          document.getElementById("eventSheet") &&
          document.getElementById("eventSheet").classList.contains("show") ? cur.slice(6) : "";
        closeSheet();
        setLang(picked);
        if (keepEvent) openEvent(keepEvent);
        return;
      }
      if (el.getAttribute("data-jump")) {
        var target = document.getElementById(el.getAttribute("data-jump"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (el.getAttribute("data-item")) { openItem(el.getAttribute("data-item")); return; }
      if (el.getAttribute("data-close")) { closeSheet(); return; }
    });

    var more = document.getElementById("langMore");
    if (more) more.addEventListener("click", function () { openLangSheet(); });

    var search = document.getElementById("searchInput");
    if (search) {
      var timer = null;
      search.addEventListener("input", function () {
        clearTimeout(timer);
        timer = setTimeout(renderMenu, 120);
      });
    }

    // 키보드로도 메뉴 상세를 연다
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList && e.target.classList.contains("item")) {
        if (e.target.hasAttribute("data-item")) {
          e.preventDefault();
          openItem(e.target.getAttribute("data-item"));
        }
        return;
      }
      // 이벤트 배너는 <button> 이라 Enter·Space 가 기본으로 눌리지만,
      // 직접 누른 경우에도 같은 팝업이 열리도록 한 번 더 받아 둔다.
      if ((e.key === "Enter" || e.key === " ") && e.target && e.target.classList && e.target.classList.contains("promo")) {
        e.preventDefault();
        state.lastTrigger = e.target;
        openEvent(e.target.getAttribute("data-promo"));
        return;
      }
      if (e.key === "Escape" && sheetOpen()) { closeSheet(); }
    });

    // 사진을 못 불러오면 깨진 아이콘 대신 카테고리 이모지로 바꾼다.
    document.addEventListener("error", function (e) {
      var img = e.target;
      if (!img || img.tagName !== "IMG" || !img.parentNode) return;
      var box = img.parentNode;
      if (!box.getAttribute || box.getAttribute("data-emoji") === null) return;
      box.classList.add("ph");
      box.textContent = "";
      var span = document.createElement("span");
      span.textContent = box.getAttribute("data-emoji") || "☕";
      box.appendChild(span);
    }, true);

    // 시트 바깥을 누르면 닫기
    var bd = document.getElementById("sheetBackdrop");
    if (bd) bd.addEventListener("click", closeSheet);

    // 카테고리 활성 표시
    if (typeof IntersectionObserver !== "undefined") {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var id = en.target.id;
            document.querySelectorAll(".cat-chip").forEach(function (c) {
              c.setAttribute("aria-current", c.getAttribute("data-jump") === id ? "true" : "false");
            });
          }
        });
      }, { rootMargin: "-76px 0px -70% 0px" });
      document.querySelectorAll(".sec").forEach(function (s) { obs.observe(s); });
    }
  }

  /* ── 시작 ───────────────────────────────────────────────── */
  function start() {
    var hadChoice = !!queryLang() || LANGS.indexOf(store(LS.lang) || "") >= 0;
    state.lang = pickLang();
    renderAll();
    bindEvents();
    initSlides();
    // 처음 QR로 들어온 손님은 언어를 고르는 화면을 바로 보여 준다.
    if (!hadChoice && !store(LS.langPrompt)) openLangSheet();
  }

  window.CAFE051_APP = {
    start: start, t: t, money: money, itemName: itemName, itemDesc: itemDesc,
    optionInfoHtml: optionInfoHtml, activePromos: activePromos, isOpenNow: isOpenNow,
    setLang: setLang, openLangSheet: openLangSheet, openItem: openItem, closeSheet: closeSheet,
    openEvent: openEvent, eventSheetHtml: eventSheetHtml, periodText: periodText,
    state: state, LANGS: LANGS, LANG_LABEL: LANG_LABEL, FLAGS: FLAGS,
    slides: slides, syncSlides: syncSlides, initSlides: initSlides
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
