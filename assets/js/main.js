/* ==========================================================================
   Mallada Naveen — portfolio
   No dependencies. Everything degrades: with JS off the page is fully
   readable, only the counters and the graph stay empty.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* mark that JS is alive (reveal styles are gated on this) */
  root.classList.add("js");

  /* ------------------------------------------------------------- themes */
  var THEMES = ["onyx", "slate", "paper"];

  function applyTheme(name) {
    if (THEMES.indexOf(name) === -1) name = "onyx";
    root.setAttribute("data-theme", name);

    var swatches = document.querySelectorAll("[data-set-theme]");
    for (var i = 0; i < swatches.length; i++) {
      swatches[i].setAttribute(
        "aria-checked",
        swatches[i].getAttribute("data-set-theme") === name ? "true" : "false"
      );
    }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", name === "paper" ? "#f4f4f1" : name === "slate" ? "#0a1015" : "#08080a");
    }

    try { localStorage.setItem("mn-theme", name); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem("mn-theme"); } catch (e) {}
  applyTheme(saved || "onyx");

  var swatches = document.querySelectorAll("[data-set-theme]");
  for (var s = 0; s < swatches.length; s++) {
    swatches[s].addEventListener("click", function () {
      applyTheme(this.getAttribute("data-set-theme"));
    });
  }

  /* -------------------------------------------------------------- clock */
  var clockEl = document.getElementById("clock");
  var todayEl = document.getElementById("today");

  function stamp() {
    var now = new Date();
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
    if (todayEl) {
      todayEl.textContent = now.toLocaleDateString([], {
        weekday: "short", month: "short", day: "numeric"
      });
    }
  }
  stamp();
  setInterval(stamp, 15000);

  /* ----------------------------------------------------------- calendar */
  var calGrid = document.getElementById("calGrid");
  var calMonth = document.getElementById("calMonth");
  var calYear = document.getElementById("calYear");

  if (calGrid && calMonth && calYear) {
    var now = new Date();
    var y = now.getFullYear();
    var m = now.getMonth();
    var today = now.getDate();

    calMonth.textContent = now.toLocaleString([], { month: "long" });
    calYear.textContent = String(y);

    var dow = ["S", "M", "T", "W", "T", "F", "S"];
    for (var d = 0; d < 7; d++) {
      var head = document.createElement("span");
      head.className = "dow";
      head.textContent = dow[d];
      calGrid.appendChild(head);
    }

    var firstDay = new Date(y, m, 1).getDay();
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var prevMonthDays = new Date(y, m, 0).getDate();

    for (var p = firstDay - 1; p >= 0; p--) {
      var out = document.createElement("span");
      out.className = "day is-out";
      out.textContent = String(prevMonthDays - p);
      calGrid.appendChild(out);
    }

    for (var day = 1; day <= daysInMonth; day++) {
      var cell = document.createElement("span");
      cell.className = "day";
      cell.textContent = String(day);
      if (day === today) cell.classList.add("is-today");
      calGrid.appendChild(cell);
    }
  }

  /* -------------------------------------------------------------- visits */
  var visits = 1;
  try {
    visits = parseInt(localStorage.getItem("mn-visits") || "0", 10) + 1;
    if (!isFinite(visits) || visits < 1) visits = 1;
    localStorage.setItem("mn-visits", String(visits));
  } catch (e) { visits = 1; }

  var visitCard = document.getElementById("visitCount");
  var visitBar = document.getElementById("barVisits");
  var visitWord = document.getElementById("barVisitsWord");
  if (visitCard) visitCard.textContent = String(visits);
  if (visitBar) visitBar.textContent = String(visits);
  if (visitWord) visitWord.textContent = visits === 1 ? "visit" : "visits";

  /* --------------------------------------------------------------- year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* -------------------------------------------------------- copy address
     The address is copied, never handed to a mail client. Clicking a
     mailto: link launches whatever is registered as the default handler
     (Outlook on Windows), which nobody opening a portfolio asked for. */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2000);
  }

  function legacyCopy(value) {
    var field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-1000px";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(field);
    return ok;
  }

  var copyBtns = document.querySelectorAll("[data-copy]");

  function copied(el) {
    el.classList.add("is-copied");
    toast("email copied");
    setTimeout(function () { el.classList.remove("is-copied"); }, 1600);
  }

  for (var c = 0; c < copyBtns.length; c++) {
    copyBtns[c].addEventListener("click", function () {
      var value = this.getAttribute("data-copy");
      var el = this;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () {
          copied(el);
        }, function () {
          if (legacyCopy(value)) copied(el);
          else toast(value);
        });
      } else if (legacyCopy(value)) {
        copied(el);
      } else {
        toast(value);
      }
    });
  }

  /* ------------------------------------------------------------- reveal */
  var targets = document.querySelectorAll(
    ".col > .panel, .window, .section-head, .project, .notes li, " +
    ".timeline > li, .skills, .awards > li, .edu, .contact-list > li, " +
    ".bottom > .panel"
  );

  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    for (var t = 0; t < targets.length; t++) {
      targets[t].classList.add("reveal");
      if (targets[t].parentNode && targets[t].parentNode.classList.contains("contact-list")) {
        targets[t].classList.add("reveal-x");
      }
      targets[t].style.transitionDelay = ((t % 5) * 45) + "ms";
      io.observe(targets[t]);
    }

    /* if the observer never fires at all, don't leave the page blank */
    setTimeout(function () {
      if (document.querySelector(".reveal.is-in")) return;
      for (var i = 0; i < targets.length; i++) targets[i].classList.add("is-in");
    }, 2500);
  }

  /* ------------------------------------------------------ project filter */
  var filterBtns = document.querySelectorAll(".filter");
  var projectItems = document.querySelectorAll("#projectList .project");

  function applyFilter(name) {
    for (var i = 0; i < projectItems.length; i++) {
      var cat = projectItems[i].getAttribute("data-cat");
      var show = name === "all" || cat === name;
      projectItems[i].classList.toggle("is-hidden", !show);
    }
  }

  for (var f = 0; f < filterBtns.length; f++) {
    filterBtns[f].addEventListener("click", function () {
      var name = this.getAttribute("data-filter");
      for (var j = 0; j < filterBtns.length; j++) {
        var active = filterBtns[j] === this;
        filterBtns[j].classList.toggle("is-active", active);
        filterBtns[j].setAttribute("aria-selected", active ? "true" : "false");
      }
      applyFilter(name);
    });
  }

  /* -------------------------------------------------------------- stats */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count") || "0", 10);
    if (reduced || target <= 1) { el.textContent = String(target); return; }

    var start = performance.now();
    var dur = 850;

    function step(t2) {
      var p = Math.min((t2 - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var stats = document.querySelectorAll(".stat-num");
  if (!reduced && "IntersectionObserver" in window) {
    var statIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        statIO.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    for (var q = 0; q < stats.length; q++) statIO.observe(stats[q]);
  } else {
    for (var r = 0; r < stats.length; r++) {
      stats[r].textContent = stats[r].getAttribute("data-count") || "0";
    }
  }

  /* ------------------------------------------------------------ heatmap */
  var heatmap = document.getElementById("heatmap");
  var monthsEl = document.getElementById("ghMonths");
  var totalEl = document.getElementById("ghTotal");
  var liveStat = document.querySelector('.stat-num[data-live="gh"]');

  function renderGraph(days) {
    if (!heatmap || !days.length) return;

    var first = new Date(days[0].date + "T00:00:00");
    var lead = isNaN(first.getTime()) ? 0 : first.getDay();
    var weeks = Math.ceil((lead + days.length) / 7);

    var frag = document.createDocumentFragment();

    for (var b = 0; b < lead; b++) {
      var pad = document.createElement("span");
      pad.style.visibility = "hidden";
      frag.appendChild(pad);
    }

    for (var i = 0; i < days.length; i++) {
      var cell = document.createElement("span");
      cell.setAttribute("data-level", String(days[i].level || 0));
      cell.title = days[i].count + " contribution" + (days[i].count === 1 ? "" : "s") +
                   " on " + days[i].date;
      frag.appendChild(cell);
    }
    heatmap.appendChild(frag);

    /* month labels, placed on the week column they start in */
    if (monthsEl) {
      monthsEl.style.gridTemplateColumns = "repeat(" + weeks + ", minmax(0, 1fr))";
      var seen = -1;
      for (var j = 0; j < days.length; j++) {
        var dt = new Date(days[j].date + "T00:00:00");
        if (isNaN(dt.getTime())) continue;
        var mo = dt.getMonth();
        if (mo === seen) continue;
        seen = mo;
        /* the range starts mid-month; don't label a two-day sliver */
        if (j < 7) continue;
        var col = Math.floor((lead + j) / 7);
        if (col > weeks - 3) continue;
        var label = document.createElement("span");
        label.style.gridColumn = String(col + 1);
        label.textContent = dt.toLocaleString("en-US", { month: "short" });
        monthsEl.appendChild(label);
      }
    }
  }

  if (heatmap) {
    fetch("https://github-contributions-api.jogruber.de/v4/Naveenmallada9090?y=last")
      .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
      .then(function (data) {
        var days = data.contributions || [];
        var total = (data.total && data.total.lastYear) || 0;

        renderGraph(days);

        if (totalEl) totalEl.textContent = total + " contributions in the last year";
        if (liveStat) {
          liveStat.setAttribute("data-count", String(total));
          liveStat.textContent = String(total);
        }
      })
      .catch(function () {
        var blank = [];
        var start = new Date();
        start.setDate(start.getDate() - 364);
        for (var i = 0; i < 365; i++) {
          var d = new Date(start);
          d.setDate(start.getDate() + i);
          blank.push({
            date: d.toISOString().slice(0, 10),
            count: 0,
            level: 0
          });
        }
        renderGraph(blank);
        if (totalEl) totalEl.textContent = "GitHub didn't answer — reload to try again";
      });
  }
})();
