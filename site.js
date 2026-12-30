/* ==========================================================================
   Purāṇic Encyclopaedia — Minimal Progressive Enhancement (Vanilla JS)
   No frameworks, no libraries, no network calls.
   If JavaScript is disabled, all 8,832 entries and links still work natively.
   ========================================================================== */

(function () {
  "use strict";

  function fold(s) {
    if (!s) return "";
    return s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // 1. Global search on index.html
  var searchInput = document.getElementById("global-search");
  var searchBtn = document.getElementById("global-search-btn");
  var clearBtn = document.getElementById("global-search-clear");
  var statusEl = document.getElementById("search-status");
  var resultsEl = document.getElementById("search-results");

  function runGlobalSearch() {
    if (!resultsEl || !statusEl || !window.PE_SEARCH_INDEX) return;
    var q = fold((searchInput.value || "").trim());
    resultsEl.innerHTML = "";
    if (!q) {
      statusEl.textContent = "Enter a headword or Harvard-Kyoto stem (e.g. "krishna", "kRSNa", "indra", "ganga").";
      return;
    }
    var idx = window.PE_SEARCH_INDEX;
    var exact = [];
    var prefix = [];
    var sub = [];
    for (var i = 0; i < idx.length; i++) {
      var item = idx[i];
      var hf = fold(item[0]);
      var hk = item[1].toLowerCase();
      if (hf === q || hk === q) {
        exact.push(item);
      } else if (hf.indexOf(q) === 0 || hk.indexOf(q) === 0) {
        prefix.push(item);
      } else if (hf.indexOf(q) !== -1 || hk.indexOf(q) !== -1) {
        sub.push(item);
      }
      if (exact.length + prefix.length >= 60) break;
    }
    var matches = exact.concat(prefix, sub);
    var shown = matches.slice(0, 40);
    if (!shown.length) {
      statusEl.textContent = "No headword matches "" + searchInput.value.trim() + "". Try browsing an alphabetical volume below.";
      return;
    }
    statusEl.textContent = "Showing " + shown.length + (matches.length > shown.length ? " of " + matches.length + "+" : "") + " matching headwords:";
    var frag = document.createDocumentFragment();
    for (var j = 0; j < shown.length; j++) {
      var m = shown[j];
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "letters/" + m[2] + ".html#" + m[3];
      a.textContent = m[0];
      li.appendChild(a);
      var meta = document.createElement("span");
      meta.className = "small muted";
      meta.textContent = " [Vol. " + m[2].toUpperCase() + ", HK: " + m[1] + "] — " + m[4];
      li.appendChild(meta);
      frag.appendChild(li);
    }
    resultsEl.appendChild(frag);
  }

  if (searchInput && resultsEl) {
    searchInput.addEventListener("input", runGlobalSearch);
    if (searchBtn) searchBtn.addEventListener("click", runGlobalSearch);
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
    var totalEntries = entries.length;
    function runVolFilter() {
      var q = fold((volInput.value || "").trim());
      var shown = 0;
      for (var i = 0; i < entries.length; i++) {
        var el = entries[i];
        var ok = !q || fold(el.getAttribute("data-head")).indexOf(q) !== -1 || (el.getAttribute("data-hk") || "").indexOf(q) !== -1;
        el.style.display = ok ? "" : "none";
        if (ok) shown++;
      }
      if (volStatus) {
        volStatus.textContent = q
          ? "Showing " + shown + " of " + totalEntries + " entries matching "" + volInput.value.trim() + ""."
          : "Showing all " + totalEntries + " entries in this volume.";
      }
    }
    volInput.addEventListener("input", runVolFilter);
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
    var inLettersDir = window.location.pathname.indexOf("/letters/") !== -1;
    var prefix = inLettersDir ? "../" : "";
    for (var k = 0; k < randomLinks.length; k++) {
      randomLinks[k].addEventListener("click", function (ev) {
        if (!window.PE_SEARCH_INDEX || !window.PE_SEARCH_INDEX.length) return;
        ev.preventDefault();
        var pick = window.PE_SEARCH_INDEX[Math.floor(Math.random() * window.PE_SEARCH_INDEX.length)];
        window.location.href = prefix + "letters/" + pick[2] + ".html#" + pick[3];
      });
    }
  }
})();
