/* ==========================================================================
   Purāṇic Encyclopaedia — Minimal Progressive Enhancement (Vanilla JS)
   No frameworks, no libraries, no network calls.
   If JavaScript is disabled, all 8,832 entries and links still work natively.
   ========================================================================== */

(function () {
  "use strict";

  // Determine site root prefix reliably on GitHub Pages subpaths, custom domains, and file://
  var inLettersDir = /(?:^|\/)letters\/[^/]*$/.test(window.location.pathname || "");
  var rootPrefix = inLettersDir ? "../" : "";

  function fold(s) {
    if (!s) return "";
    return String(s)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Approximate phonetic folding so common English spellings match IAST/HK headwords
  // (e.g. "krishna" -> "krsna", "shiva" -> "siva", "vishnu" -> "visnu", "shakuntala" -> "sakuntala")
  function phonetic(s) {
    return fold(s)
      .replace(/sh/g, "s")
      .replace(/ch/g, "c")
      .replace(/ri/g, "r")
      .replace(/ee/g, "i")
      .replace(/oo/g, "u")
      .replace(/aa/g, "a")
      .replace(/[\s\-()]+/g, "");
  }

  // 1. Global search on index.html
  var searchInput = document.getElementById("global-search");
  var searchBtn = document.getElementById("global-search-btn");
  var clearBtn = document.getElementById("global-search-clear");
  var statusEl = document.getElementById("search-status");
  var resultsEl = document.getElementById("search-results");

  function runGlobalSearch() {
    if (!resultsEl || !statusEl || !searchInput) return;
    if (!window.PE_SEARCH_INDEX || !window.PE_SEARCH_INDEX.length) {
      statusEl.textContent = "Search index is still loading. Please try again in a moment, or browse the volumes below.";
      return;
    }
    var raw = (searchInput.value || "").trim();
    var q = fold(raw);
    var qRawLower = raw.toLowerCase();
    var qPhon = phonetic(raw);

    resultsEl.innerHTML = "";
    if (!q) {
      statusEl.textContent = 'Enter a headword or Harvard-Kyoto stem (e.g. "krishna", "kRSNa", "shiva", "indra", "ganga").';
      return;
    }

    var idx = window.PE_SEARCH_INDEX;
    var exact = [];
    var prefix = [];
    var sub = [];
    var phonExact = [];
    var phonPrefix = [];
    var phonSub = [];

    for (var i = 0; i < idx.length; i++) {
      var item = idx[i];
      var hf = fold(item[0]);
      var hk = String(item[1] || "").toLowerCase();
      var hp = phonetic(item[0]);

      if (hf === q || hk === qRawLower) {
        exact.push(item);
      } else if (hf.indexOf(q) === 0 || hk.indexOf(qRawLower) === 0) {
        prefix.push(item);
      } else if (qPhon.length >= 3 && hp === qPhon) {
        phonExact.push(item);
      } else if (qPhon.length >= 3 && hp.indexOf(qPhon) === 0) {
        phonPrefix.push(item);
      } else if (hf.indexOf(q) !== -1 || hk.indexOf(qRawLower) !== -1) {
        sub.push(item);
      } else if (qPhon.length >= 3 && hp.indexOf(qPhon) !== -1) {
        phonSub.push(item);
      }
    }

    var matches = exact.concat(prefix, phonExact, phonPrefix, sub, phonSub);
    var shown = matches.slice(0, 40);
    if (!shown.length) {
      statusEl.textContent = 'No headword matches "' + raw + '". Try browsing an alphabetical volume below.';
      return;
    }

    statusEl.textContent =
      "Showing " +
      shown.length +
      (matches.length > shown.length ? " of " + matches.length : "") +
      " matching headword" +
      (matches.length === 1 ? "" : "s") +
      ":";

    var frag = document.createDocumentFragment();
    for (var j = 0; j < shown.length; j++) {
      var m = shown[j];
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = rootPrefix + "letters/" + m[2] + ".html#" + m[3];
      a.textContent = m[0];
      li.appendChild(a);
      var meta = document.createElement("span");
      meta.className = "small muted";
      var volLabel = m[2] === "sh" ? "Ś" : m[2].toUpperCase();
      meta.textContent = " [Vol. " + volLabel + ", HK: " + m[1] + "] — " + m[4];
      li.appendChild(meta);
      frag.appendChild(li);
    }
    resultsEl.appendChild(frag);
  }

  if (searchInput && resultsEl) {
    var searchForm = searchInput.closest ? searchInput.closest("form") : null;
    if (searchForm) {
      searchForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        runGlobalSearch();
      });
    }
    searchInput.addEventListener("input", runGlobalSearch);
    searchInput.addEventListener("search", runGlobalSearch);
    searchInput.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        runGlobalSearch();
      }
    });
    if (searchBtn) {
      searchBtn.addEventListener("click", runGlobalSearch);
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        runGlobalSearch();
        searchInput.focus();
      });
    }
  }

  // 2. Per-volume instant filter on letters/*.html
  var volInput = document.getElementById("vol-filter");
  var volClear = document.getElementById("vol-filter-clear");
  var volStatus = document.getElementById("vol-filter-status");
  if (volInput) {
    var entries = Array.prototype.slice.call(document.querySelectorAll(".entry"));
    var tocItems = Array.prototype.slice.call(document.querySelectorAll(".toc-columns li"));
    var totalEntries = entries.length;

    function runVolFilter() {
      var raw = (volInput.value || "").trim();
      var q = fold(raw);
      var qRawLower = raw.toLowerCase();
      var qPhon = phonetic(raw);
      var shown = 0;

      for (var i = 0; i < entries.length; i++) {
        var el = entries[i];
        var hRaw = el.getAttribute("data-head") || "";
        var hkRaw = (el.getAttribute("data-hk") || "").toLowerCase();
        var hf = fold(hRaw);
        var hp = phonetic(hRaw);
        var ok =
          !q ||
          hf.indexOf(q) !== -1 ||
          hkRaw.indexOf(qRawLower) !== -1 ||
          (qPhon.length >= 3 && hp.indexOf(qPhon) !== -1);
        el.style.display = ok ? "" : "none";
        if (tocItems[i]) {
          tocItems[i].style.display = ok ? "" : "none";
        }
        if (ok) shown++;
      }

      if (volStatus) {
        volStatus.textContent = q
          ? "Showing " + shown + " of " + totalEntries + ' entries matching "' + raw + '".'
          : "Showing all " + totalEntries + " entries in this volume.";
      }
    }

    var volForm = volInput.closest ? volInput.closest("form") : null;
    if (volForm) {
      volForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        runVolFilter();
      });
    }
    volInput.addEventListener("input", runVolFilter);
    volInput.addEventListener("search", runVolFilter);
    volInput.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") {
        ev.preventDefault();
        runVolFilter();
      }
    });
    if (volClear) {
      volClear.addEventListener("click", function () {
        volInput.value = "";
        runVolFilter();
        volInput.focus();
      });
    }
  }

  // 3. Random Entry link in the webring navigation bar
  var randomLinks = document.querySelectorAll(".js-random-entry");
  if (randomLinks.length) {
    for (var k = 0; k < randomLinks.length; k++) {
      randomLinks[k].addEventListener("click", function (ev) {
        if (!window.PE_SEARCH_INDEX || !window.PE_SEARCH_INDEX.length) return;
        ev.preventDefault();
        var pick = window.PE_SEARCH_INDEX[Math.floor(Math.random() * window.PE_SEARCH_INDEX.length)];
        window.location.href = rootPrefix + "letters/" + pick[2] + ".html#" + pick[3];
      });
    }
  }
})();
