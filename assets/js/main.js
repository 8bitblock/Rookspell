/* =====================================================================
   ROOKSPELL - site interactions

   Vanilla JS, no dependencies, no build step. Every block is null-guarded
   so this one file is safe to include on every page.

   Numbers shown on the site (deck size, per-rarity counts, draw odds) are
   all derived from cards-data.js at runtime rather than typed into the
   markup, so the pages cannot fall out of step with the deck.
   ===================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var CARDS = window.ROOKSPELL_CARDS || [];
  var RARITIES = window.ROOKSPELL_RARITIES || {};
  var ORDER = window.ROOKSPELL_RARITY_ORDER || [];

  /* Percentages read as odds, so keep a meaningful decimal (12.5%) but drop a
     trailing .0 (50%, not 50.0%). */
  function fmtPct(v) {
    var r = Math.round(v * 10) / 10;
    return (r % 1 === 0 ? r.toFixed(0) : r.toFixed(1)) + "%";
  }
  window.ROOKSPELL_fmtPct = fmtPct;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- shared: render one spell card ---------- */
  function spellHTML(c, opts) {
    opts = opts || {};
    var r = RARITIES[c.rarity] || {};
    return '<article class="spell spell--' + c.rarity + '" data-cat="' + esc(c.cat) +
             '" data-rarity="' + esc(c.rarity) + '" data-name="' + esc(c.name.toLowerCase()) + '"' +
             (opts.listitem ? ' role="listitem"' : '') + '>' +
        '<div class="spell__in">' +
          '<div class="spell__top">' +
            '<div class="spell__art"><svg aria-hidden="true"><use href="#' + esc(c.icon) + '"/></svg></div>' +
            '<span class="rarity">' + esc(r.label || c.rarity) + '</span>' +
          '</div>' +
          '<div>' +
            '<div class="spell__cat">' + esc(c.category) + '</div>' +
            '<h3 class="spell__name">' + esc(c.name) + '</h3>' +
          '</div>' +
          '<p class="spell__desc">' + esc(c.desc) + '</p>' +
        '</div>' +
      '</article>';
  }
  window.ROOKSPELL_spellHTML = spellHTML;

  /* ---------- chess board helpers ---------- */
  function algToIdx(alg) {
    return (8 - parseInt(alg.slice(1), 10)) * 8 + (alg.charCodeAt(0) - 97);
  }

  function buildBoard(el) {
    if (!el) return;
    var html = "";
    for (var row = 0; row < 8; row++) {
      for (var col = 0; col < 8; col++) {
        html += '<div class="sq ' + (((row + col) % 2 === 0) ? "light" : "dark") +
                '" data-idx="' + (row * 8 + col) + '"></div>';
      }
    }
    el.innerHTML = html;
  }

  function sqAt(el, idx) { return el.querySelector('.sq[data-idx="' + idx + '"]'); }

  function placePieces(el, map) {
    if (!el) return;
    $$(".piece", el).forEach(function (p) { p.remove(); });
    $$(".sq", el).forEach(function (s) { s.classList.remove("hint", "last", "cast"); });
    Object.keys(map).forEach(function (alg) {
      var code = map[alg];
      var sq = sqAt(el, algToIdx(alg));
      if (!sq) return;
      var span = document.createElement("span");
      span.className = "piece " + (code.charAt(0) === "w" ? "w" : "b");
      span.innerHTML = '<svg aria-hidden="true"><use href="#p-' + code.charAt(1).toLowerCase() + '"/></svg>';
      sq.appendChild(span);
    });
  }

  function mark(el, alg, cls) {
    var s = sqAt(el, algToIdx(alg));
    if (s) s.classList.add(cls);
  }

  /* ---------- 1. nav ---------- */
  (function () {
    var nav = $("#nav");
    if (!nav) return;
    var toggle = $("#navToggle"), links = $("#navLinks");

    function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 12); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (!toggle || !links) return;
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
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  })();

  /* ---------- 2. footer year ---------- */
  (function () {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  })();

  /* ---------- 3. deck counts, straight from the data ---------- */
  (function () {
    if (!CARDS.length) return;
    $$("[data-deck-count]").forEach(function (el) { el.textContent = CARDS.length; });
    ORDER.forEach(function (key) {
      var n = CARDS.filter(function (c) { return c.rarity === key; }).length;
      $$('[data-rarity-count="' + key + '"]').forEach(function (el) { el.textContent = n; });
    });
  })();

  /* ---------- 4. scroll reveal ---------- */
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
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- 5. drifting motes (hero ambience) ---------- */
  (function () {
    var host = $("#motes");
    if (!host || reduceMotion) return;
    var colors = ["#e9b04a", "#f6c96e", "#a678f0", "#c5a5f7"];
    var count = window.innerWidth < 640 ? 12 : 22;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var m = document.createElement("span");
      var size = 2 + Math.random() * 4;
      m.className = "mote";
      m.style.left = (Math.random() * 100) + "%";
      m.style.width = size + "px";
      m.style.height = size + "px";
      m.style.color = colors[(Math.random() * colors.length) | 0];
      m.style.animationDuration = (11 + Math.random() * 13) + "s";
      m.style.animationDelay = (-Math.random() * 18) + "s";
      frag.appendChild(m);
    }
    host.appendChild(frag);
  })();

  /* ---------- 6. hero board: capture -> draw -> cast ---------- */
  (function () {
    var board = $("#heroBoard");
    if (!board) return;
    var status = $("#boardStatus");
    var drawCard = $("#drawCard");

    /* Black's rook has just taken on e5; White's d4 pawn answers by taking it. */
    var POS = {
      g8: "bK", c6: "bN", a7: "bP", h7: "bP", e5: "bR",
      g1: "wK", f3: "wN", d4: "wP", e4: "wP", b2: "wP", h2: "wP"
    };

    buildBoard(board);

    function showCard() {
      if (!CARDS.length || !drawCard) return;
      var c = CARDS[(Math.random() * CARDS.length) | 0];
      drawCard.innerHTML = spellHTML(c);
      var art = $(".spell__desc", drawCard);
      if (art) art.remove();          // the flyout shows art + name + rarity only
      var cat = $(".spell__cat", drawCard);
      if (cat) cat.remove();
    }

    function setStatus(t) { if (status) status.textContent = t; }

    if (reduceMotion) {
      var resolved = Object.assign({}, POS);
      delete resolved.d4;
      resolved.e5 = "wP";
      placePieces(board, resolved);
      mark(board, "d4", "last");
      mark(board, "e5", "last");
      showCard();
      if (drawCard) drawCard.classList.add("show");
      setStatus("Capture, then draw");
      return;
    }

    var timers = [];
    function T(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function capture(from, to, done) {
      var fromSq = sqAt(board, algToIdx(from));
      var toSq = sqAt(board, algToIdx(to));
      var piece = fromSq && fromSq.querySelector(".piece");
      if (!piece || !toSq) { if (done) done(); return; }

      var size = board.clientWidth / 8;
      var fi = algToIdx(from), ti = algToIdx(to);
      piece.style.zIndex = "10";
      piece.style.transform = "translate(" + (((ti % 8) - (fi % 8)) * size) + "px," +
                              ((Math.floor(ti / 8) - Math.floor(fi / 8)) * size) + "px) scale(1.08)";
      T(function () {
        var victim = toSq.querySelector(".piece");
        if (victim) victim.remove();
        piece.style.transition = "none";
        piece.style.transform = "";
        piece.style.zIndex = "";
        toSq.appendChild(piece);
        void piece.offsetWidth;                 // reflow, so the next transition takes
        piece.style.transition = "";
        toSq.classList.add("cast");
        fromSq.classList.add("last");
        toSq.classList.add("last");
        if (done) done();
      }, 460);
    }

    function cycle() {
      placePieces(board, POS);
      if (drawCard) drawCard.classList.remove("show");
      setStatus("White to move");
      T(function () { mark(board, "e5", "hint"); setStatus("Pawn takes rook"); }, 1000);
      T(function () {
        var t = sqAt(board, algToIdx("e5"));
        if (t) t.classList.remove("hint");
        capture("d4", "e5", function () {
          setStatus("Capture! Draw a spell.");
          showCard();
          T(function () { if (drawCard) drawCard.classList.add("show"); }, 150);
        });
      }, 1900);
      T(cycle, 5800);
    }

    var running = false;
    function start() { if (!running) { running = true; cycle(); } }
    function stop() { running = false; clearTimers(); }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { threshold: 0.25 }).observe(board);
    } else {
      start();
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { stop(); return; }
      var r = board.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) start();
    });
  })();

  /* ---------- 7. the "real chess" board (static position) ---------- */
  (function () {
    var el = $("#chessBoard");
    if (!el) return;
    buildBoard(el);
    placePieces(el, {
      a8: "bR", d8: "bQ", f8: "bR", g8: "bK", e7: "bB",
      a7: "bP", b7: "bP", c7: "bP", f7: "bP", g7: "bP", h7: "bP",
      c6: "bN", f6: "bN", e5: "bP",
      h5: "wQ", c4: "wB", e4: "wP", f3: "wN",
      a2: "wP", b2: "wP", c2: "wP", f2: "wP", g2: "wP", h2: "wP",
      f1: "wR", g1: "wK"
    });
    mark(el, "e2", "last");
    mark(el, "e4", "last");
    mark(el, "g5", "hint");
    mark(el, "d4", "hint");
  })();

  /* ---------- 8. AI strength slider ---------- */
  (function () {
    var slider = $("#eloSlider");
    if (!slider) return;
    var numEl = $("#eloNum"), tierEl = $("#eloTier"), descEl = $("#eloDesc");

    function info(v) {
      if (v <= 600)  return ["Just learning", "Hangs pieces, misses threats, and trades down happily. A gentle place to find your feet."];
      if (v <= 1000) return ["Casual", "Knows the rules and the basic tactics. Pounces on a free piece, but rarely plans far ahead."];
      if (v <= 1400) return ["Club player", "A steady opponent that punishes loose play. Solid footing for an improving player."];
      if (v <= 1800) return ["Tournament", "Calculates real tactics and defends stubbornly. You will need a plan to break through."];
      if (v <= 2100) return ["Expert", "Deep, patient, and hard to trick. Your mistakes get found and punished quickly."];
      return ["Master-level", "Sees far, slips rarely, and grinds out the smallest edge. A teeth-gritting challenge."];
    }

    function update() {
      var v = parseInt(slider.value, 10);
      var d = info(v);
      if (numEl) numEl.textContent = v;
      if (tierEl) tierEl.textContent = d[0];
      if (descEl) descEl.textContent = d[1];
    }
    slider.addEventListener("input", update);
    update();
  })();

  /* ---------- 9. draw-odds ladder ---------- */
  (function () {
    var ladder = $("#ladder");
    if (!ladder || !ORDER.length) return;

    /* The game picks a rarity TIER first, then a card inside it, so a tier's odds
       are its weight over the total - exactly what card_data.gd does. */
    function odds(mode) {
      var total = 0;
      ORDER.forEach(function (k) { total += RARITIES[k][mode]; });
      var out = {};
      ORDER.forEach(function (k) { out[k] = (RARITIES[k][mode] / total) * 100; });
      return out;
    }

    ladder.innerHTML = ORDER.map(function (k) {
      var r = RARITIES[k];
      var n = CARDS.filter(function (c) { return c.rarity === k; }).length;
      return '<div class="ladder__row ladder__row--' + k + '">' +
          '<span class="ladder__name"><i></i>' + esc(r.label) + '</span>' +
          '<span class="ladder__bar"><span data-bar="' + k + '"></span></span>' +
          '<span class="ladder__pct"><b data-pct="' + k + '">0%</b> <span class="sr-only">chance, </span>' +
            '<span title="' + n + ' cards at this rarity">' + n + ' cards</span></span>' +
        '</div>';
    }).join("");

    var mode = "weight";
    function paint() {
      var o = odds(mode);
      var max = Math.max.apply(null, ORDER.map(function (k) { return o[k]; }));
      ORDER.forEach(function (k) {
        var bar = ladder.querySelector('[data-bar="' + k + '"]');
        var pct = ladder.querySelector('[data-pct="' + k + '"]');
        if (bar) bar.style.width = ((o[k] / max) * 100).toFixed(1) + "%";
        /* 12.5% is a real, meaningful number - only drop the decimal when it is .0 */
        if (pct) pct.textContent = fmtPct(o[k]);
      });
    }

    $$("#ladderToggle button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$("#ladderToggle button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        mode = btn.getAttribute("data-mode");
        paint();
        var label = $("#ladderNote");
        if (label) {
          label.textContent = mode === "arcane"
            ? "Arcane flattens the curve: Epics and Legendaries turn up several times more often, and Commons stop dominating the draws."
            : "Standard weighting. A tier is rolled first, then a card inside it, so adding more Commons never makes Commons likelier.";
        }
      });
    });

    /* animate the bars in when the ladder first scrolls into view */
    if (!reduceMotion && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { paint(); obs.disconnect(); }
        });
      }, { threshold: 0.35 }).observe(ladder);
    } else {
      paint();
    }
  })();

  /* ---------- 10. deck preview on the landing page ---------- */
  (function () {
    var grid = $("#deckPreview");
    if (!grid || !CARDS.length) return;

    var COLLAPSED = 12;
    var filter = "all";
    var expanded = false;

    function visible() {
      return CARDS.filter(function (c) { return filter === "all" || c.cat === filter; });
    }

    function render() {
      var list = visible();
      var shown = expanded ? list : list.slice(0, COLLAPSED);
      grid.innerHTML = shown.map(function (c) { return spellHTML(c, { listitem: true }); }).join("");

      var more = $("#deckMore");
      if (more) {
        var hidden = list.length - shown.length;
        if (hidden > 0) {
          more.hidden = false;
          more.textContent = "Show all " + list.length + " cards";
        } else if (expanded && list.length > COLLAPSED) {
          more.hidden = false;
          more.textContent = "Show fewer";
        } else {
          more.hidden = true;
        }
      }
      var meter = $("#deckMeter");
      if (meter) meter.innerHTML = "Showing <b>" + shown.length + "</b> of " + list.length;
    }

    $$("#deckFilters .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$("#deckFilters .chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        filter = chip.getAttribute("data-filter");
        expanded = false;
        render();
      });
    });

    var more = $("#deckMore");
    if (more) {
      more.addEventListener("click", function () {
        expanded = !expanded;
        render();
        if (!expanded) grid.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      });
    }

    render();
  })();

})();
