/* =====================================================================
   ROOKSPELL - spellbook page

   Renders the full deck with search, category and rarity filters.

   The one piece of state it keeps is the spoiler toggle. Some people want
   to read every card before they buy; others would rather meet a Legendary
   for the first time at the table. The choice is remembered in
   localStorage so it survives a reload, and the page works fine without it.
   ===================================================================== */
(function () {
  "use strict";

  var grid = document.getElementById("spellGrid");
  if (!grid) return;

  var CARDS = window.ROOKSPELL_CARDS || [];
  var RARITIES = window.ROOKSPELL_RARITIES || {};
  var ORDER = window.ROOKSPELL_RARITY_ORDER || [];
  var spellHTML = window.ROOKSPELL_spellHTML;

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var STORE_KEY = "rookspell.spoilers";
  var state = { cat: "all", rarity: "all", q: "", spoilers: true };

  /* localStorage throws in a few privacy modes; the page must not care. */
  function readPref() {
    try {
      var v = window.localStorage.getItem(STORE_KEY);
      if (v !== null) state.spoilers = v !== "hide";
    } catch (e) { /* no storage available - keep the default */ }
  }
  function writePref() {
    try { window.localStorage.setItem(STORE_KEY, state.spoilers ? "show" : "hide"); }
    catch (e) { /* nothing to do */ }
  }

  function matches(c) {
    if (state.cat !== "all" && c.cat !== state.cat) return false;
    if (state.rarity !== "all" && c.rarity !== state.rarity) return false;
    if (state.q) {
      var hay = (c.name + " " + c.desc + " " + c.category).toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function render() {
    var list = CARDS.filter(matches);

    if (!list.length) {
      grid.innerHTML = '<p class="empty-state">No spell matches that. Try clearing the filters.</p>';
    } else {
      grid.innerHTML = list.map(function (c) { return spellHTML(c, { listitem: true }); }).join("");
      if (!state.spoilers) {
        $$("#spellGrid .spell__desc").forEach(function (p) {
          p.textContent = "Hidden — you will meet this one at the table.";
          p.style.fontStyle = "italic";
          p.style.opacity = ".6";
        });
      }
    }

    var meter = $("#spellMeter");
    if (meter) {
      meter.innerHTML = list.length === CARDS.length
        ? "All <b>" + CARDS.length + "</b> spells"
        : "<b>" + list.length + "</b> of " + CARDS.length + " spells";
    }
  }

  /* ---- category + rarity chips ---- */
  function wireChips(selector, key) {
    $$(selector).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$(selector).forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        state[key] = chip.getAttribute("data-" + key);
        render();
      });
    });
  }
  wireChips("#catFilters .chip", "cat");
  wireChips("#rarityFilters .chip", "rarity");

  /* ---- search ---- */
  var search = $("#spellSearch");
  if (search) {
    search.addEventListener("input", function () {
      state.q = search.value.trim().toLowerCase();
      render();
    });
    search.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { search.value = ""; state.q = ""; render(); }
    });
  }

  /* ---- spoiler toggle ---- */
  var toggle = $("#spoilerToggle");
  if (toggle) {
    readPref();
    var sync = function () {
      toggle.setAttribute("aria-pressed", state.spoilers ? "false" : "true");
      toggle.textContent = state.spoilers ? "Hide card text" : "Show card text";
    };
    sync();
    toggle.addEventListener("click", function () {
      state.spoilers = !state.spoilers;
      writePref();
      sync();
      render();
    });
  }

  /* ---- per-rarity counts on the rarity chips ---- */
  ORDER.forEach(function (key) {
    var el = document.querySelector('[data-rarity-total="' + key + '"]');
    if (el) el.textContent = CARDS.filter(function (c) { return c.rarity === key; }).length;
  });

  /* ---- the rarity reference table ---- */
  (function () {
    var body = document.getElementById("rarityRows");
    if (!body) return;
    var totalStd = 0, totalArc = 0;
    ORDER.forEach(function (k) { totalStd += RARITIES[k].weight; totalArc += RARITIES[k].arcane; });

    body.innerHTML = ORDER.map(function (k) {
      var r = RARITIES[k];
      var n = CARDS.filter(function (c) { return c.rarity === k; }).length;
      var fmt = window.ROOKSPELL_fmtPct;
      var pct = function (v, t) { return fmt((v / t) * 100); };
      return "<tr>" +
        '<td><span class="rname"><i style="background:' + r.color + '"></i>' + r.label + "</span></td>" +
        "<td>" + n + "</td>" +
        "<td>" + pct(r.weight, totalStd) + "</td>" +
        "<td>" + pct(r.arcane, totalArc) + "</td>" +
      "</tr>";
    }).join("");
  })();

  render();
})();
