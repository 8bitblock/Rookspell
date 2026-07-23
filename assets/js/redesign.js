/* =====================================================================
   ROOKSPELL — "Arcane Arcade" redesign
   Vanilla JS. No libs, no build. Reads window.ROOKSPELL_* from
   cards-data.js (copied verbatim from the current site).
   ===================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ------------------------------------------------------------------
     Ember / rune particle canvas
     ------------------------------------------------------------------ */
  function initEmbers() {
    if (reduceMotion) return;
    var canvas = document.getElementById("embers");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, dpr = 1;
    var particles = [];
    var COLORS = ["255,211,77", "176,110,237", "102,255,158", "247,173,61"];
    var GLYPHS = ["✦", "♞", "♜", "☾", "✧", "·"];
    var COUNT = Math.min(70, Math.floor(window.innerWidth / 18));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(p) {
      p.x = Math.random() * W;
      p.y = H + 20 + Math.random() * 60;
      p.vy = 0.25 + Math.random() * 0.75;
      p.vx = (Math.random() - 0.5) * 0.3;
      p.size = 8 + Math.random() * 14;
      p.color = COLORS[(Math.random() * COLORS.length) | 0];
      p.glyph = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      p.alpha = 0.12 + Math.random() * 0.4;
      p.phase = Math.random() * Math.PI * 2;
      p.spin = (Math.random() - 0.5) * 0.01;
      p.rot = 0;
      return p;
    }

    function seed() {
      particles = [];
      for (var i = 0; i < COUNT; i++) {
        var p = spawn({});
        p.y = Math.random() * H; // scatter initial field
        particles.push(p);
      }
    }

    var last = 0;
    function frame(t) {
      requestAnimationFrame(frame);
      if (t - last < 1000 / 60) return;
      last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y -= p.vy;
        p.x += p.vx + Math.sin(t / 1600 + p.phase) * 0.25;
        p.rot += p.spin;
        if (p.y < -30 || p.x < -40 || p.x > W + 40) spawn(p);
        var flicker = 0.75 + 0.25 * Math.sin(t / 500 + p.phase * 3);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.font = p.size + 'px "Pixelify Sans", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(" + p.color + ",0.9)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "rgba(" + p.color + "," + (p.alpha * flicker).toFixed(3) + ")";
        ctx.fillText(p.glyph, 0, 0);
        ctx.restore();
      }
    }

    resize();
    seed();
    window.addEventListener("resize", function () { resize(); });
    document.addEventListener("visibilitychange", function () {
      // rAF stops on hidden tabs anyway; nothing to clean up.
    });
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------
     Scroll progress + sticky nav state + active section link
     ------------------------------------------------------------------ */
  function initScrollChrome() {
    var bar = document.getElementById("progress");
    var nav = document.getElementById("nav");
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
    var sections = links
      .map(function (a) { return document.querySelector(a.getAttribute("href")); })
      .filter(Boolean);
    var ticking = false;

    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = pct + "%";
      nav.classList.toggle("is-scrolled", window.scrollY > 24);

      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 120) current = sections[i].id;
      }
      links.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     Mobile nav toggle
     ------------------------------------------------------------------ */
  function initNavToggle() {
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (!toggle || !links) return;
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ------------------------------------------------------------------
     IntersectionObserver reveals (with stagger via .d1/.d2/.d3)
     ------------------------------------------------------------------ */
  function initReveals() {
    var els = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     Magnetic buttons (desktop, motion allowed)
     ------------------------------------------------------------------ */
  function initMagnetic() {
    if (reduceMotion || !finePointer) return;
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      var strength = 0.28;
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = "translate(" + dx * strength + "px," + dy * strength + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------
     Custom cursor glow dot (desktop only)
     ------------------------------------------------------------------ */
  function initCursorGlow() {
    if (reduceMotion || !finePointer) return;
    var glow = document.getElementById("cursorGlow");
    if (!glow) return;
    var shown = false;
    window.addEventListener("mousemove", function (e) {
      if (!shown) { shown = true; document.body.classList.add("has-cursor"); }
      glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     The Spellbook: deck grid, rarity filter, 3D tilt
     Field mapping from cards-data.js:
       card.id       -> icon file  assets/img/cards/<id>.png
       card.name     -> card title
       card.rarity   -> border/glow colour via ROOKSPELL_RARITIES
       card.category -> footer label (card.cat is the filter key)
       card.desc     -> rules text
     ------------------------------------------------------------------ */
  var CARDS = window.ROOKSPELL_CARDS || [];
  var RARITIES = window.ROOKSPELL_RARITIES || {};
  var RARITY_ORDER = window.ROOKSPELL_RARITY_ORDER || [];

  function iconSrc(card) {
    return "assets/img/cards/" + card.id + ".png";
  }

  function buildDeck() {
    var grid = document.getElementById("deckGrid");
    if (!grid || !CARDS.length) return;

    var frag = document.createDocumentFragment();
    CARDS.forEach(function (card, i) {
      var r = RARITIES[card.rarity] || { label: card.rarity };
      var el = document.createElement("article");
      el.className = "spell-card pre-in";
      el.setAttribute("role", "listitem");
      el.setAttribute("data-rarity", card.rarity);
      el.style.transitionDelay = (i % 12) * 40 + "ms";
      el.innerHTML =
        '<img class="spell-card__icon" src="' + iconSrc(card) + '" alt="" loading="lazy" width="64" height="64">' +
        '<h3 class="spell-card__name"></h3>' +
        '<p class="spell-card__rarity">' + r.label + "</p>" +
        '<p class="spell-card__desc"></p>' +
        '<p class="spell-card__cat"></p>';
      el.querySelector(".spell-card__name").textContent = card.name;
      el.querySelector(".spell-card__desc").textContent = card.desc;
      el.querySelector(".spell-card__cat").textContent = card.category;
      frag.appendChild(el);
    });
    grid.appendChild(frag);

    // Rarity counts on filter chips + total
    var counts = {};
    CARDS.forEach(function (c) { counts[c.rarity] = (counts[c.rarity] || 0) + 1; });
    document.querySelectorAll("[data-rarity-count]").forEach(function (span) {
      span.textContent = counts[span.getAttribute("data-rarity-count")] || 0;
    });
    var total = document.getElementById("chipAll");
    if (total) total.textContent = CARDS.length;
    var dc = document.getElementById("deckCount");
    if (dc) dc.textContent = CARDS.length;

    // Stagger-in on scroll
    var cards = grid.querySelectorAll(".spell-card");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      cards.forEach(function (c) { c.classList.add("is-in"); c.classList.remove("pre-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            entry.target.classList.remove("pre-in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      cards.forEach(function (c) { io.observe(c); });
    }

    updateMeter("all");
  }

  function updateMeter(filter) {
    var meter = document.getElementById("deckMeter");
    if (!meter) return;
    var n = filter === "all"
      ? CARDS.length
      : CARDS.filter(function (c) { return c.rarity === filter; }).length;
    meter.textContent = "Showing " + n + " of " + CARDS.length + " spells";
  }

  function initDeckFilters() {
    var bar = document.getElementById("deckFilters");
    if (!bar) return;
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      var filter = btn.getAttribute("data-filter");
      bar.querySelectorAll(".chip").forEach(function (c) {
        var active = c === btn;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll(".spell-card").forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-rarity") === filter;
        card.classList.toggle("is-hidden", !show);
      });
      updateMeter(filter);
    });
  }

  function initTilt() {
    if (reduceMotion || !finePointer) return;
    var grid = document.getElementById("deckGrid");
    if (!grid) return;
    var MAX = 10; // degrees
    grid.addEventListener("mousemove", function (e) {
      var card = e.target.closest(".spell-card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        "rotateY(" + (px * MAX).toFixed(2) + "deg) rotateX(" + (-py * MAX).toFixed(2) + "deg) translateZ(6px)";
    });
    grid.addEventListener("mouseout", function (e) {
      var card = e.target.closest(".spell-card");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });
  }

  /* ------------------------------------------------------------------
     Standard draw-odds bars, computed from ROOKSPELL_RARITIES weights
     (100/60/25/10/5 out of 200 → 50/30/12.5/5/2.5%)
     ------------------------------------------------------------------ */
  function buildOdds() {
    var wrap = document.getElementById("oddsBars");
    if (!wrap || !RARITY_ORDER.length) return;
    var total = RARITY_ORDER.reduce(function (sum, k) { return sum + RARITIES[k].weight; }, 0);

    RARITY_ORDER.forEach(function (key) {
      var r = RARITIES[key];
      var pct = (r.weight / total) * 100;
      var row = document.createElement("div");
      row.className = "odds-row";
      row.style.setProperty("--oc", r.color);
      row.innerHTML =
        '<span class="odds-row__label">' + r.label + "</span>" +
        '<span class="odds-row__track"><span class="odds-row__fill" data-pct="' + pct + '"></span></span>' +
        '<span class="odds-row__pct">' + (pct % 1 ? pct.toFixed(1) : pct) + "%</span>";
      wrap.appendChild(row);
    });

    var fills = wrap.querySelectorAll(".odds-row__fill");
    function fill() {
      fills.forEach(function (f) {
        // Bar length is sqrt-scaled so the 2.5% Legendary bar stays visible.
        var pct = parseFloat(f.getAttribute("data-pct"));
        f.style.width = (Math.sqrt(pct / 50) * 100).toFixed(1) + "%";
      });
    }
    if (reduceMotion || !("IntersectionObserver" in window)) { fill(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { fill(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(wrap);
  }

  /* ------------------------------------------------------------------
     Elo slider
     ------------------------------------------------------------------ */
  function initElo() {
    var slider = document.getElementById("eloSlider");
    var num = document.getElementById("eloNum");
    var tier = document.getElementById("eloTier");
    var desc = document.getElementById("eloDesc");
    if (!slider) return;

    var TIERS = [
      { max: 600,  name: "Learning the moves", desc: "Plays fast and loose, and blunders pieces. A gentle way to learn what the spells do." },
      { max: 1000, name: "Casual player",      desc: "Knows the opening principles and spots hanging pieces — most of the time." },
      { max: 1400, name: "Club player",        desc: "A steady opponent that punishes loose play. Solid footing for an improving player." },
      { max: 1800, name: "Tournament regular", desc: "Calculates several moves deep and rarely gives anything away for free." },
      { max: 2200, name: "Expert",             desc: "Sharp, patient, and happy to grind you down in an endgame. Bring spells." },
      { max: 2400, name: "Master class",       desc: "The ceiling of the slider. It will find the move you hoped it had missed." }
    ];

    function render() {
      var v = parseInt(slider.value, 10);
      num.textContent = v;
      for (var i = 0; i < TIERS.length; i++) {
        if (v <= TIERS[i].max) {
          tier.textContent = TIERS[i].name;
          desc.textContent = TIERS[i].desc;
          break;
        }
      }
    }
    slider.addEventListener("input", render);
    render();
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  function init() {
    initEmbers();
    initScrollChrome();
    initNavToggle();
    initReveals();
    initMagnetic();
    initCursorGlow();
    buildDeck();
    initDeckFilters();
    initTilt();
    buildOdds();
    initElo();
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
