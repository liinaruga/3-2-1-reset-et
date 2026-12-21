/* =========================================================
   progress.js — valikuline, ainult seadmes hoitav edenemine

   Midagi ei saadeta kuhugi. Kontot, küpsist ega analüütikat
   ei ole. Andmed elavad selle brauseri localStorage'is alles
   pärast seda, kui külastaja selle ise sisse lülitab.
   ========================================================= */

(function () {
  "use strict";

  const KEY = "321reset:progress:v1";
  const DAYS = [
    { n: 1, name: "Haruta", total: 3 },
    { n: 2, name: "Keskendu", total: 4 },
    { n: 3, name: "Tõsta", total: 3 }
  ];
  const TOTAL = DAYS.reduce(function (sum, d) { return sum + d.total; }, 0);

  function empty() {
    return { v: 1, enabled: false, exercises: {} };
  }

  function read() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (!raw) return empty();
      const data = JSON.parse(raw);
      if (!data || data.v !== 1 || typeof data.enabled !== "boolean") return empty();
      if (!data.exercises || typeof data.exercises !== "object") data.exercises = {};
      return data;
    } catch (e) {
      return empty();
    }
  }

  function write(data) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function erase() {
    try {
      window.localStorage.removeItem(KEY);
      return true;
    } catch (e) {
      return false;
    }
  }

  function doneCount(data, day) {
    let n = 0;
    for (let i = 1; i <= day.total; i++) {
      if (data.exercises["d" + day.n + "e" + i]) n++;
    }
    return n;
  }

  function totalCount(data) {
    return DAYS.reduce(function (sum, d) { return sum + doneCount(data, d); }, 0);
  }

  function message(text) {
    const el = document.getElementById("progress-message");
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
  }

  function syncOptins(on) {
    const boxes = document.querySelectorAll("[data-progress-optin]");
    for (let i = 0; i < boxes.length; i++) boxes[i].checked = on;
  }

  function refresh() {
    const data = read();

    syncOptins(data.enabled);

    const status = document.getElementById("progress-status");
    if (status) {
      status.textContent = data.enabled
        ? "Sees — salvestatud ainult sellesse brauserisse."
        : "Väljas — midagi ei salvestata.";
      status.classList.toggle("progress-status--on", data.enabled);
    }

    const overall = document.getElementById("progress-overall");
    if (overall) {
      const count = totalCount(data);
      overall.textContent = data.enabled ? count + " / " + TOTAL : "— / " + TOTAL;
    }

    const fill = document.getElementById("progress-bar-fill");
    if (fill) {
      const pct = data.enabled ? Math.round((totalCount(data) / TOTAL) * 100) : 0;
      fill.style.width = pct + "%";
    }

    const list = document.getElementById("progress-days");
    if (list) {
      list.innerHTML = DAYS.map(function (d) {
        const done = data.enabled ? doneCount(data, d) : 0;
        const pct = Math.round((done / d.total) * 100);
        return (
          '<article class="progress-day">' +
            '<div class="progress-day__top">' +
              '<div><p class="progress-day__kicker">Päev ' + d.n + ' / 3</p>' +
              '<h3>' + d.name + '</h3></div>' +
              '<p class="progress-day__count">' + done + ' / ' + d.total + '</p>' +
            '</div>' +
            '<div class="progress-bar progress-bar--small"><span style="width:' + pct + '%"></span></div>' +
            '<a href="day-' + d.n + '.html">Ava päev ' + d.n + ' <span aria-hidden="true">→</span></a>' +
          '</article>'
        );
      }).join("");
    }

    const summary = document.querySelector("[data-progress-summary]");
    if (summary) {
      const n = data.enabled ? totalCount(data) : 0;
      if (!n) {
        summary.hidden = true;
      } else {
        summary.hidden = false;
        summary.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>' +
          '<span>Oled lõpetanud <strong>' + n + ' / ' + TOTAL + '</strong> harjutust. ' +
          '<a href="progress.html">Vaata oma edenemist</a></span>';
      }
    }
  }

  function captureVisibleBoxes(data) {
    if (!dayMatch) return;
    const cards = document.querySelectorAll(".exercise-card");
    Array.prototype.forEach.call(cards, function (card, index) {
      const box = card.querySelector(".done-toggle input");
      if (!box) return;
      const k = "d" + dayNum + "e" + (index + 1);
      if (box.checked) data.exercises[k] = true;
      else delete data.exercises[k];
    });
  }

  function setEnabled(on) {
    const data = read();

    if (on) {
      data.enabled = true;
      captureVisibleBoxes(data);
      if (!write(data)) {
        message("See brauser ei luba salvestada. Edenemist ei saa siin meeles pidada.");
        syncOptins(false);
        return;
      }
    } else {
      const hasProgress = Object.keys(data.exercises).length > 0;
      if (hasProgress && !window.confirm("Kas kustutada sellesse brauserisse salvestatud edenemine?")) {
        syncOptins(true);
        return;
      }
      erase();
    }

    refresh();
  }

  // Päevalehed: taasta ja salvesta olemasolevad „Märgi tehtuks“ märkeruudud.
  const dayMatch = window.location.pathname.match(/day-([123])(?:\.html)?\/?$/);
  let dayNum;
  if (dayMatch) {
    dayNum = Number(dayMatch[1]);
    const state = read();
    const cards = document.querySelectorAll(".exercise-card");

    Array.prototype.forEach.call(cards, function (card, index) {
      const box = card.querySelector(".done-toggle input");
      if (!box) return;

      const k = "d" + dayNum + "e" + (index + 1);
      if (state.enabled && state.exercises[k]) box.checked = true;

      box.addEventListener("change", function () {
        const current = read();
        if (!current.enabled) return;
        if (box.checked) current.exercises[k] = true;
        else delete current.exercises[k];
        write(current);
        refresh();
      });
    });
  }

  // Sisse-/väljalülitid päevalehtedel ja edenemislehel.
  const optins = document.querySelectorAll("[data-progress-optin]");
  Array.prototype.forEach.call(optins, function (box) {
    box.checked = read().enabled;
    box.addEventListener("change", function () { setEnabled(box.checked); });
  });

  const clearBtn = document.getElementById("progress-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      if (!window.confirm("Kas kustutada sellesse brauserisse salvestatud edenemine?")) return;
      erase();
      message("Edenemine kustutatud. Selles seadmes ei salvestata enam midagi.");
      refresh();
    });
  }

  refresh();
})();
