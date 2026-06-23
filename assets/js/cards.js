/* =================================================================
   ROOKSPELL — Collection page (codex discovery, filters, search)
   ================================================================= */
(function () {
  "use strict";
  var grid = document.getElementById("codexGrid");
  var cards = window.ROOKSPELL_CARDS;
  if (!grid || !cards) return;

  var rar = window.ROOKSPELL_RARITIES || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var STORE = "rookspell.discovered.v1";
  var discovered = new Set();
  try {
    var raw = localStorage.getItem(STORE);
    if (raw) JSON.parse(raw).forEach(function (id) { discovered.add(id); });
  } catch (e) { /* private mode / file restrictions — fall back to memory */ }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(Array.from(discovered))); } catch (e) {}
  }

  function rarityLabel(r) { return (rar[r] || {}).label || r; }

  function fullLabel(c) {
    return c.name + ". " + rarityLabel(c.rarity) + ", " + c.category + ". " + c.desc;
  }

  function render() {
    grid.innerHTML = cards.map(function (c) {
      var found = discovered.has(c.id);
      return '' +
        '<article class="gcard r-' + c.rarity + (found ? "" : " mystery") + '"' +
          ' data-id="' + c.id + '" data-cat="' + c.cat + '" data-r="' + c.rarity + '"' +
          ' data-name="' + c.name.replace(/"/g, "&quot;") + '"' +
          ' data-desc="' + c.desc.replace(/"/g, "&quot;") + '"' +
          ' tabindex="0" role="listitem"' +
          ' aria-label="' + (found ? fullLabel(c) : "Undiscovered card. Activate to reveal.") + '">' +
          '<div class="gcard__inner">' +
            '<div class="myst" aria-hidden="true">' +
              '<div class="myst__q">?</div>' +
              '<div class="myst__t">Undiscovered</div>' +
              '<div class="myst__hint">Click to reveal</div>' +
            "</div>" +
            '<div class="real">' +
              '<div class="gcard__top">' +
                '<div class="gcard__art"><svg aria-hidden="true"><use href="#' + c.icon + '"/></svg></div>' +
                '<span class="rarity">' + rarityLabel(c.rarity) + "</span>" +
              "</div>" +
              "<div>" +
                '<div class="gcard__cat">' + c.category + "</div>" +
                '<h3 class="gcard__name">' + c.name + "</h3>" +
              "</div>" +
              '<p class="gcard__desc">' + c.desc + "</p>" +
              '<p class="gcard__flavor">“' + c.flavor + "”</p>" +
            "</div>" +
          "</div>" +
        "</article>";
    }).join("");
    applyFilters();
  }

  /* ----- discovery ----- */
  var numEl = $("#discNum"), fillEl = $("#discFill"), barRole = $("#discBarRole");

  function updateMeter() {
    var n = discovered.size, total = cards.length;
    if (numEl) numEl.textContent = n;
    if (fillEl) fillEl.style.width = (n / total * 100) + "%";
    if (barRole) barRole.setAttribute("aria-valuenow", n);
  }

  function cardById(id) { for (var i = 0; i < cards.length; i++) if (cards[i].id === id) return cards[i]; return null; }

  function discover(el) {
    var id = el.getAttribute("data-id");
    if (!id || discovered.has(id)) return;
    discovered.add(id); save();
    el.classList.remove("mystery");
    el.classList.add("just-found");
    var c = cardById(id);
    if (c) el.setAttribute("aria-label", fullLabel(c));
    setTimeout(function () { el.classList.remove("just-found"); }, 600);
    updateMeter();
  }

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".gcard");
    if (card && card.classList.contains("mystery")) discover(card);
  });
  grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var card = e.target.closest(".gcard");
    if (card && card.classList.contains("mystery")) { e.preventDefault(); discover(card); }
  });

  /* ----- reveal all / reset ----- */
  var revealAll = $("#revealAll"), resetBtn = $("#resetDisc");
  if (revealAll) revealAll.addEventListener("click", function () {
    $$(".gcard", grid).forEach(function (el) {
      if (el.classList.contains("mystery")) {
        var id = el.getAttribute("data-id");
        discovered.add(id);
        el.classList.remove("mystery");
        var c = cardById(id); if (c) el.setAttribute("aria-label", fullLabel(c));
      }
    });
    save(); updateMeter();
  });
  if (resetBtn) resetBtn.addEventListener("click", function () {
    discovered.clear(); save(); render(); updateMeter();
  });

  /* ----- filters + search ----- */
  var state = { cat: "all", r: "all", q: "" };
  var emptyEl = $("#emptyState");

  function applyFilters() {
    var q = state.q.toLowerCase().trim();
    var shown = 0;
    $$(".gcard", grid).forEach(function (card) {
      var okCat = state.cat === "all" || card.getAttribute("data-cat") === state.cat;
      var okR = state.r === "all" || card.getAttribute("data-r") === state.r;
      var okQ = !q ||
        card.getAttribute("data-name").toLowerCase().indexOf(q) > -1 ||
        card.getAttribute("data-desc").toLowerCase().indexOf(q) > -1;
      var show = okCat && okR && okQ;
      card.classList.toggle("is-hidden", !show);
      if (show) shown++;
    });
    if (emptyEl) emptyEl.style.display = shown ? "none" : "block";
  }

  function wireGroup(sel, attr, key) {
    var chips = $$(sel + " .chip");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        state[key] = chip.getAttribute(attr);
        applyFilters();
      });
    });
  }
  wireGroup("#catGroup", "data-filter", "cat");
  wireGroup("#rarGroup", "data-r", "r");

  var search = $("#cardSearch");
  if (search) search.addEventListener("input", function () { state.q = search.value; applyFilters(); });

  render();
  updateMeter();
})();
