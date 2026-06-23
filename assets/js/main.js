/* =================================================================
   ROOKSPELL — site interactions
   Vanilla JS, no dependencies. Every block is null-guarded so this
   file is safe to include on any page.
   ================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Chess glyphs + helpers (shared) ---------- */
  var GLYPH = { K: "♚", Q: "♛", R: "♜", B: "♝", N: "♞", P: "♟" };

  function algToIdx(alg) {
    var file = alg.charCodeAt(0) - 97;      // a -> 0
    var rank = parseInt(alg.slice(1), 10);  // 1..8
    return (8 - rank) * 8 + file;
  }

  function buildBoard(el) {
    if (!el) return;
    el.innerHTML = "";
    for (var row = 0; row < 8; row++) {
      for (var col = 0; col < 8; col++) {
        var sq = document.createElement("div");
        sq.className = "sq " + (((row + col) % 2 === 0) ? "light" : "dark");
        sq.setAttribute("data-idx", row * 8 + col);
        el.appendChild(sq);
      }
    }
  }

  function sqAt(el, idx) { return el.querySelector('.sq[data-idx="' + idx + '"]'); }

  function placePieces(el, map) {
    if (!el) return;
    $$(".piece", el).forEach(function (p) { p.remove(); });
    $$(".sq", el).forEach(function (s) { s.classList.remove("hint", "last", "spell"); });
    Object.keys(map).forEach(function (alg) {
      var code = map[alg];
      var sq = sqAt(el, algToIdx(alg));
      if (!sq) return;
      var span = document.createElement("span");
      span.className = "piece " + (code.charAt(0) === "w" ? "white" : "black");
      span.textContent = GLYPH[code.charAt(1)];
      sq.appendChild(span);
    });
  }

  function mark(el, alg, cls) { var s = sqAt(el, algToIdx(alg)); if (s) s.classList.add(cls); }

  /* ---------- 1. Nav ---------- */
  (function () {
    var nav = $("#nav");
    if (!nav) return;
    var toggle = $("#navToggle");
    var links = $("#navLinks");

    function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 12); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle && links) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $$("a", links).forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  })();

  /* ---------- 2. Footer year ---------- */
  (function () {
    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  })();

  /* ---------- 3. Scroll reveal ---------- */
  (function () {
    var items = $$(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- 4. Particles (embers drifting up) ---------- */
  (function () {
    var host = $("#particles");
    if (!host || reduceMotion) return;
    var colors = ["#e0a93b", "#f5c451", "#b983ff", "#9b5de5"];
    var count = window.innerWidth < 640 ? 14 : 26;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "particle";
      var size = 3 + Math.random() * 5;
      p.style.left = (Math.random() * 100) + "%";
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.color = colors[(Math.random() * colors.length) | 0];
      p.style.animationDuration = (9 + Math.random() * 12) + "s";
      p.style.animationDelay = (-Math.random() * 15) + "s";
      p.style.borderRadius = Math.random() > 0.5 ? "50%" : "1px";
      host.appendChild(p);
    }
  })();

  /* ---------- 5. Marquee ---------- */
  (function () {
    var track = $("#marquee");
    var cards = window.ROOKSPELL_CARDS;
    if (!track || !cards) return;
    var extra = ["Real chess engine", "Tunable AI 400–2400", "Local hot-seat", "Discover the deck"];
    var labels = cards.map(function (c) { return c.name; }).concat(extra);
    var html = labels.map(function (t) {
      return '<span class="marquee__item"><span class="star">✦</span>' + t + "</span>";
    }).join("");
    track.innerHTML = html + html; // duplicate for seamless loop
  })();

  /* ---------- 6. Codex (index page) ---------- */
  (function () {
    var grid = $("#codexGrid");
    var cards = window.ROOKSPELL_CARDS;
    var rar = window.ROOKSPELL_RARITIES || {};
    if (!grid || !cards) return;

    function cardHTML(c) {
      var label = (rar[c.rarity] || {}).label || c.rarity;
      return '' +
        '<article class="gcard r-' + c.rarity + '" data-cat="' + c.cat + '" role="listitem">' +
          '<div class="gcard__inner">' +
            '<div class="gcard__top">' +
              '<div class="gcard__art"><svg aria-hidden="true"><use href="#' + c.icon + '"/></svg></div>' +
              '<span class="rarity">' + label + '</span>' +
            "</div>" +
            "<div>" +
              '<div class="gcard__cat">' + c.category + "</div>" +
              '<h3 class="gcard__name">' + c.name + "</h3>" +
            "</div>" +
            '<p class="gcard__desc">' + c.desc + "</p>" +
            '<p class="gcard__flavor">“' + c.flavor + "”</p>" +
          "</div>" +
        "</article>";
    }

    grid.innerHTML = cards.map(cardHTML).join("");

    var all = $("#cAll");
    if (all) all.textContent = cards.length;
    var shown = $("#codexShown");

    var chips = $$(".codex-bar .chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        var f = chip.getAttribute("data-filter");
        var n = 0;
        $$(".gcard", grid).forEach(function (card) {
          var show = (f === "all") || card.getAttribute("data-cat") === f;
          card.classList.toggle("is-hidden", !show);
          if (show) n++;
        });
        if (shown) shown.textContent = n;
      });
    });
  })();

  /* ---------- 7. Elo slider ---------- */
  (function () {
    var slider = $("#eloSlider");
    if (!slider) return;
    var numEl = $("#eloNum"), tierEl = $("#eloTier"), descEl = $("#eloDesc");

    function info(v) {
      if (v <= 600)  return ["Just learning", "Hangs pieces, misses threats, and happily trades down. A gentle place to find your feet."];
      if (v <= 1000) return ["Casual", "Knows the rules and basic tactics. Pounces on a free piece, but rarely plans far ahead."];
      if (v <= 1400) return ["Club player", "A steady opponent who punishes loose play. Solid footing for an improving player."];
      if (v <= 1800) return ["Tournament", "Calculates real tactics and defends stubbornly. You will need a plan to break through."];
      if (v <= 2100) return ["Expert", "Deep, patient, and hard to trick. Mistakes get found and punished quickly."];
      return ["Master-level", "Sees far, slips rarely, and grinds the smallest edge. A teeth-gritting challenge."];
    }
    function fill() {
      var pct = (slider.value - slider.min) / (slider.max - slider.min) * 100;
      slider.style.background = "linear-gradient(90deg, #3a6e3a, #e0a93b " + pct + "%, #8a2d2d)";
    }
    function update() {
      var v = parseInt(slider.value, 10);
      var d = info(v);
      if (numEl) numEl.textContent = v;
      if (tierEl) tierEl.textContent = d[0];
      if (descEl) descEl.textContent = d[1];
      fill();
    }
    slider.addEventListener("input", update);
    update();
  })();

  /* ---------- 8. Static "real chess" board ---------- */
  (function () {
    var el = $("#chessBoard");
    if (!el) return;
    var POS = {
      a8: "bR", d8: "bQ", f8: "bR", g8: "bK", e7: "bB",
      a7: "bP", b7: "bP", c7: "bP", f7: "bP", g7: "bP", h7: "bP",
      c6: "bN", f6: "bN", e5: "bP",
      h5: "wQ", c4: "wB", e4: "wP", f3: "wN",
      a2: "wP", b2: "wP", c2: "wP", f2: "wP", g2: "wP", h2: "wP",
      f1: "wR", g1: "wK"
    };
    buildBoard(el);
    placePieces(el, POS);
    mark(el, "e2", "last");
    mark(el, "e4", "last");
    mark(el, "g5", "hint");
    mark(el, "d4", "hint");
  })();

  /* ---------- 9. Hero board — capture → cast loop ---------- */
  (function () {
    var board = $("#heroBoard");
    if (!board) return;
    var status = $("#boardStatus");
    var drawCard = $("#drawCard");
    var cards = window.ROOKSPELL_CARDS || [];
    var rar = window.ROOKSPELL_RARITIES || {};

    var HERO = {
      g8: "bK", c6: "bN", h7: "bP", a7: "bP", e5: "bR",
      g1: "wK", d4: "wP", e4: "wP", b2: "wP", h2: "wP", f3: "wN"
    };

    buildBoard(board);

    function showDrawnCard() {
      if (!cards.length) return;
      var c = cards[(Math.random() * cards.length) | 0];
      var use = $("#drawCardArt use");
      if (use) use.setAttribute("href", "#" + c.icon);
      var nm = $("#drawCardName"); if (nm) nm.textContent = c.name;
      var rr = $("#drawCardRarity");
      if (rr) rr.textContent = (rar[c.rarity] || {}).label || c.rarity;
      var wrap = $("#drawCardWrap"); if (wrap) wrap.className = "gcard r-" + c.rarity;
    }

    function setStatus(t) { if (status) status.textContent = t; }

    /* reduced-motion / no-anim fallback: show resolved position + a card */
    if (reduceMotion) {
      var STATIC = Object.assign({}, HERO);
      delete STATIC.d4; STATIC.e5 = "wP";
      placePieces(board, STATIC);
      mark(board, "d4", "last"); mark(board, "e5", "last");
      showDrawnCard();
      if (drawCard) drawCard.classList.add("show");
      setStatus("Capture → draw a card");
      return;
    }

    var timers = [];
    function T(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function slideCapture(from, to, done) {
      var fromSq = sqAt(board, algToIdx(from));
      var toSq = sqAt(board, algToIdx(to));
      if (!fromSq || !toSq) { if (done) done(); return; }
      var piece = fromSq.querySelector(".piece");
      if (!piece) { if (done) done(); return; }
      var size = board.clientWidth / 8;
      var fi = algToIdx(from), ti = algToIdx(to);
      var dCol = (ti % 8) - (fi % 8);
      var dRow = Math.floor(ti / 8) - Math.floor(fi / 8);
      piece.style.zIndex = "10";
      piece.style.transform = "translate(" + (dCol * size) + "px," + (dRow * size) + "px) scale(1.08)";
      T(function () {
        var victim = toSq.querySelector(".piece");
        if (victim) victim.remove();
        piece.style.transition = "none";
        piece.style.transform = "";
        piece.style.zIndex = "";
        toSq.appendChild(piece);
        void piece.offsetWidth;          // reflow
        piece.style.transition = "";
        toSq.classList.add("spell");
        fromSq.classList.add("last");
        toSq.classList.add("last");
        if (done) done();
      }, 470);
    }

    function cycle() {
      placePieces(board, HERO);
      if (drawCard) drawCard.classList.remove("show");
      setStatus("White to move…");
      T(function () { mark(board, "e5", "hint"); setStatus("Pawn takes rook…"); }, 1000);
      T(function () {
        var t = sqAt(board, algToIdx("e5")); if (t) t.classList.remove("hint");
        slideCapture("d4", "e5", function () {
          setStatus("Capture! A card is drawn.");
          showDrawnCard();
          T(function () { if (drawCard) drawCard.classList.add("show"); }, 140);
        });
      }, 1900);
      T(cycle, 5600);
    }

    var running = false;
    function start() { if (running) return; running = true; cycle(); }
    function stop() { running = false; clearTimers(); }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) start(); else stop();
        });
      }, { threshold: 0.25 });
      io.observe(board);
    } else {
      start();
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else if (isOnScreen(board)) start();
    });
    function isOnScreen(el) {
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    }
  })();

})();
