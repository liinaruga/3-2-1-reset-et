

(() => {
  "use strict";

  const ICONS = {
    trophy: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  const PROMPTS = {
    alphabet: [
      "Nimeta iga tähe kohta A-st Ü-ni üks loom.",
      "Jäid mõne tähega hätta? Jäta see vahele ja tule lõpus selle juurde tagasi.",
      "Soovi korral proovi sama ka vastupidi: Ü-st A-ni."
    ],
    sevens: [
      "Alusta 100-st ja loe seitsme kaupa tagurpidi: 93, 86, 79…",
      "Ütle iga arv valjusti või pomise omaette.",
      "Kui lähed sassi, jätka viimasest arvust, milles oled kindel.",
      "Jõua võimalikult kaugele, soovitatavalt alla nulli."
    ],
    "colour-hunt": [
      "Vali üks värv.",
      "Leia enda ümber 10 seda värvi asja ja nimeta need ükshaaval.",
      "Vali teine värv ja leia veel 5 asja."
    ],
    "non-dominant": [
      "Kirjuta oma nimi, kuupäev ja üks lause oma päeva kohta käega, millega sa tavaliselt ei kirjuta.",
      "Võta rahulikult ja märka, kui palju keskendumist see nõuab.",
      "Proovi täna teha sama käega ka üht igapäevast tegevust (näiteks hambaid pesta või hiirt kasutada)."
    ]
  };

  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[rand(0, arr.length - 1)];
  const chance = (p) => Math.random() < p;


  const dialog = document.getElementById("workout-dialog");
  const dialogTitle = document.getElementById("workout-dialog-title");
  const dialogMeta = document.getElementById("workout-dialog-meta");
  const dialogDesc = document.getElementById("workout-dialog-desc");
  const body = document.getElementById("workout-body");
  const closeButton = document.getElementById("workout-close");
  const grid = document.getElementById("workout-grid");
  const filterStatus = document.getElementById("filter-status");

  if (!dialog || !dialogTitle || !dialogMeta || !dialogDesc || !body || !closeButton || !grid) {
    return;
  }

  let lastTrigger = null;
  const timers = new Set();

  const later = (fn, ms) => {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const every = (fn, ms) => {
    const id = setInterval(fn, ms);
    timers.add(id);
    return id;
  };

  function stopTimers() {
    timers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    timers.clear();
  }

  function openWorkout(trigger) {
    lastTrigger = trigger;
    const id = trigger.dataset.exercise;
    const title = trigger.querySelector("h2").textContent;
    const desc = trigger.querySelector("p").textContent;
    const kind = trigger.querySelector(".workout-card__kind").textContent.trim();
    const time = trigger.querySelector(".workout-card__time").textContent.trim();
    const level = trigger.querySelector(".level-badge").textContent.trim();

    dialogTitle.textContent = title;
    dialogDesc.textContent = desc;
    dialogMeta.innerHTML =
      `<span>${kind}</span><span aria-hidden="true">·</span>` +
      `<span>${time}</span><span aria-hidden="true">·</span>` +
      `<span class="level-badge">${level}</span>`;

    body.innerHTML = "";

    const mount = {
      memory: mountMemory,
      math: mountMath,
      stroop: mountStroop,
      oddone: mountOddone,
      alphabet: mountPrompt,
      sevens: mountPrompt,
      "colour-hunt": mountPrompt,
      "non-dominant": mountPrompt
    }[id];

    if (mount) {
      if (PROMPTS[id]) {
        mountPrompt(PROMPTS[id]);
      } else {
        mount();
      }
    }

    if (!dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    }

    const first = body.querySelector("button, input");
    if (first) {
      first.focus();
    }
  }

  closeButton.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    stopTimers();
    body.innerHTML = "";
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });

  grid.addEventListener("click", (event) => {
    const trigger = event.target.closest(".workout-card");
    if (trigger) {
      openWorkout(trigger);
    }
  });

  /* ---------- Filters ---------- */

  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const gridItems = [...grid.querySelectorAll(":scope > li")];

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === button));
      });

      let shown = 0;
      gridItems.forEach((item) => {
        const visible = filter === "all" || item.dataset.kind === filter;
        item.hidden = !visible;
        if (visible) {
          shown += 1;
        }
      });

      const label = filter === "all" ? "workouts" : filter === "game" ? "games" : "challenges";
      filterStatus.textContent = `Showing ${shown} ${label}.`;
    });
  });

  /* ---------- Shared UI helpers ---------- */

  function resultScreen(title, detail, onAgain) {
    body.innerHTML = `
      <div class="game-result" role="status">
        ${ICONS.trophy}
        <p class="game-result__title">${title}</p>
        <p>${detail}</p>
        <button class="btn btn--outline" type="button" data-again>${ICONS.check} Play again</button>
      </div>`;
    body.querySelector("[data-again]").addEventListener("click", onAgain);
    body.querySelector("[data-again]").focus();
  }

  function introScreen(text, onStart) {
    body.innerHTML = `
      <div class="game-intro">
        <p>${text}</p>
        <button class="btn" type="button" data-start>Start</button>
      </div>`;
    const start = body.querySelector("[data-start]");
    start.addEventListener("click", onStart);
    start.focus();
  }

  /* ---------- Number trail ---------- */

  function mountMemory() {
    const startLength = 3;
    let length = startLength;
    let lives = 2;
    let longest = 0;
    let digits = "";
    let lastDigits = "";
    let phase = "idle";
    let feedback = "";

    function start() {
      length = startLength;
      lives = 2;
      longest = 0;
      feedback = "";
      lastDigits = "";
      nextRound(startLength);
    }

    function nextRound(size) {
      length = size;
      digits = Array.from({ length: size }, () => rand(0, 9)).join("");
      phase = "show";
      render();

      later(() => {
        phase = "answer";
        render();
        const input = body.querySelector("#memory-answer");
        if (input) {
          input.focus();
        }
      }, 600 + digits.length * 550);
    }

    function render() {
      if (phase === "over") {
        const title = longest > 0 ? `Longest trail: ${longest} digits` : "Good warm-up";
        const detail = lastDigits
          ? `The last one was ${lastDigits}. Most people hold around 7 digits; practice and calm both help.`
          : "Most people hold around 7 digits; practice and calm both help.";
        resultScreen(title, detail, start);
        return;
      }

      body.innerHTML = `
        <div class="game-shell">
          <div class="game-bar">
            <span>${length} digits</span>
            <span>Lives: ${lives}${feedback ? `<span class="game-feedback game-feedback--${feedback === "right" ? "right" : "wrong"}" role="status">${feedback === "right" ? "Correct!" : "Not quite"}</span>` : ""}</span>
          </div>
          <div class="game-display${phase === "show" ? "" : " game-display--empty"}" aria-live="polite">${phase === "show" ? digits : "?"}</div>
          <form class="game-form">
            <label class="sr-only" for="memory-answer">Your answer</label>
            <input id="memory-answer" inputmode="numeric" autocomplete="off" ${phase === "show" ? "disabled" : ""} placeholder="${phase === "show" ? "Memorise…" : "Type the digits"}">
            <button class="btn" type="submit" ${phase === "show" ? "disabled" : ""}>Check</button>
          </form>
        </div>`;

      const form = body.querySelector("form");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const value = body.querySelector("#memory-answer").value.replace(/\D/g, "");
        if (!value) {
          return;
        }
        check(value);
      });
    }

    function check(value) {
      lastDigits = digits;
      if (value === digits) {
        feedback = "right";
        longest = Math.max(longest, length);
        nextRound(length + 1);
        return;
      }

      feedback = "wrong";
      if (lives <= 1) {
        lives = 0;
        phase = "over";
        render();
        return;
      }

      lives -= 1;
      nextRound(length);
    }

    introScreen(
      `Numbrid vilksatavad korraks ekraanil. Sisesta need samas järjekorras. 
      Alguses on ${startLength} numbrit ja sul on kaks elu.`,
      start
    );
  }

  /* ---------- Mental math sprint ---------- */

  function mountMath() {
    let score = 0;
    let missed = 0;
    let left = 60;
    let current = makeQuestion();

    function start() {
      score = 0;
      missed = 0;
      left = 60;
      current = makeQuestion();
      render();
      runTimer();
      const input = body.querySelector("#math-answer");
      if (input) {
        input.focus();
      }
    }

    function runTimer() {
      const started = Date.now();
      every(() => {
        left = Math.max(0, 60 - Math.floor((Date.now() - started) / 1000));
        const timeLabel = body.querySelector("[data-time]");
        if (timeLabel) {
          timeLabel.textContent = `${left}s left`;
        }
        const fill = body.querySelector(".meter__fill");
        if (fill) {
          fill.style.width = `${(left / 60) * 100}%`;
        }
        if (left === 0) {
          stopTimers();
          finish();
        }
      }, 250);
    }

    function render() {
      body.innerHTML = `
        <div class="game-shell">
          <div class="game-bar">
            <span>Score: ${score}</span>
            <span data-time>${left}s left</span>
          </div>
          <div class="meter" role="progressbar" aria-label="Time left" aria-valuemin="0" aria-valuemax="60" aria-valuenow="${left}">
            <div class="meter__fill" style="width:${(left / 60) * 100}%"></div>
          </div>
          <p class="game-question" aria-live="polite">${current.q} = ?</p>
          <form class="game-form">
            <label class="sr-only" for="math-answer">Answer</label>
            <input id="math-answer" inputmode="numeric" autocomplete="off">
            <button class="btn" type="submit">Enter</button>
          </form>
        </div>`;

      body.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        const input = body.querySelector("#math-answer");
        const value = input.value.trim();
        if (!value) {
          return;
        }

        if (Number(value) === current.a) {
          score += 1;
        } else {
          missed += 1;
        }

        current = makeQuestion();
        input.value = "";
        input.focus();
        body.querySelector(".game-bar span").textContent = `Score: ${score}`;
        const question = body.querySelector(".game-question");
        question.textContent = `${current.q} = ?`;
      });
    }

    function finish() {
      resultScreen(
        `${score} correct`,
        `${missed} mööda. Proovi uuesti ja vaata, kas suudad ületada tulemuse ${score}. 
        Rahulikult saab paremini kui kiirustades.`,
        start
      );
    }

    introScreen("Sul on aega 60 sekundit. Trüki iga vastus sisse ja vajuta Enter.", start);
  }

  function makeQuestion() {
    const a = rand(2, 20);
    const b = rand(1, 15);
    if (chance(0.5) || b > a) {
      return { q: `${a} + ${b}`, a: a + b };
    }
    return { q: `${a} − ${b}`, a: a - b };
  }

  /* ---------- Colour clash ---------- */

  function mountStroop() {
    const COLOURS = [
      { name: "Punane", hex: "#c0392b" },
      { name: "Sinine", hex: "#2e6fd1" },
      { name: "Roheline", hex: "#2f8a4c" },
      { name: "Lilla", hex: "#8e44ad" },
      { name: "Oranž", hex: "#d9771e" }
    ];

    let score = 0;
    let slips = 0;
    let left = 45;
    let word = 0;
    let ink = 1;
    let feedback = "";

    function nextWord() {
      word = rand(0, COLOURS.length - 1);
      ink = rand(0, COLOURS.length - 1);
      if (ink === word && chance(0.8)) {
        ink = (ink + 1) % COLOURS.length;
      }
    }

    function start() {
      score = 0;
      slips = 0;
      left = 45;
      feedback = "";
      nextWord();
      render();
      runTimer();
      const firstChoice = body.querySelector(".choice-btn");
      if (firstChoice) {
        firstChoice.focus();
      }
    }

    function runTimer() {
      const started = Date.now();
      every(() => {
        left = Math.max(0, 45 - Math.floor((Date.now() - started) / 1000));
        const timeLabel = body.querySelector("[data-time]");
        if (timeLabel) {
          timeLabel.textContent = `${left}s left`;
        }
        const fill = body.querySelector(".meter__fill");
        if (fill) {
          fill.style.width = `${(left / 45) * 100}%`;
        }
        if (left === 0) {
          stopTimers();
          finish();
        }
      }, 250);
    }

    function render() {
      const choices = COLOURS.map(
        (colour, index) =>
          `<button class="choice-btn" type="button" data-colour="${index}">
             <span class="choice-dot" style="background:${colour.hex}" aria-hidden="true"></span>${colour.name}
           </button>`
      ).join("");

      body.innerHTML = `
        <div class="game-shell">
          <div class="game-bar">
            <span>Score: ${score}${feedback ? `<span class="game-feedback game-feedback--${feedback === "right" ? "right" : "wrong"}" role="status">${feedback === "right" ? "✓" : "✗"}</span>` : ""}</span>
            <span data-time>${left}s left</span>
          </div>
          <div class="meter" role="progressbar" aria-label="Time left" aria-valuemin="0" aria-valuemax="45" aria-valuenow="${left}">
            <div class="meter__fill" style="width:${(left / 45) * 100}%"></div>
          </div>
          <p class="word-display" id="stroop-word" aria-label="The word ${COLOURS[word].name} in ${COLOURS[ink].name} ink" style="color:${COLOURS[ink].hex}">${COLOURS[word].name.toUpperCase()}</p>
          <div class="choice-grid">${choices}</div>
        </div>`;

      body.querySelectorAll("[data-colour]").forEach((button) => {
        button.addEventListener("click", () => {
          const choice = Number(button.dataset.colour);
          if (choice === ink) {
            score += 1;
            feedback = "right";
          } else {
            slips += 1;
            feedback = "wrong";
          }

          nextWord();
          const wordEl = body.querySelector("#stroop-word");
          wordEl.textContent = COLOURS[word].name.toUpperCase();
          wordEl.style.color = COLOURS[ink].hex;
          wordEl.setAttribute("aria-label", `The word ${COLOURS[word].name} in ${COLOURS[ink].name} ink`);

          const scoreEl = body.querySelector(".game-bar span");
          scoreEl.innerHTML = `Score: ${score}<span class="game-feedback game-feedback--${feedback === "right" ? "right" : "wrong"}" role="status">${feedback === "right" ? "✓" : "✗"}</span>`;
        });
      });
    }

    function finish() {
      resultScreen(
        `${score} correct`,
        `${slips} slips. Your brain reads words automatically, so choosing the ink is real attention work.`,
        start
      );
    }

    introScreen(
      "Ekraanile ilmub värvi nimetus, mis on kirjutatud värvilises kirjas. Vasta kirja värv, mitte seda, mida sõna ütleb. Aega on 45 sekundit.",
      start
    );
  }

  /* ---------- Spot the odd one ---------- */

  function mountOddone() {
    const PAIRS = [
      ["O", "Q"],
      ["E", "F"],
      ["b", "d"],
      ["6", "9"],
      ["M", "N"],
      ["p", "q"],
      ["V", "W"],
      ["8", "B"]
    ];
    const TOTAL = 8;
    const SIZE = 4;

    let round = 1;
    let wrong = 0;
    let started = 0;
    let common = "O";
    let odd = "Q";
    let at = 0;

    function start() {
      round = 1;
      wrong = 0;
      started = Date.now();
      newGrid();
    }

    function newGrid() {
      const pair = pick(PAIRS);
      const flipped = chance(0.5);
      common = flipped ? pair[1] : pair[0];
      odd = flipped ? pair[0] : pair[1];
      at = rand(0, SIZE * SIZE - 1);
      render();
    }

    function render() {
      const cells = Array.from({ length: SIZE * SIZE }, (_, index) => {
        const row = Math.floor(index / SIZE) + 1;
        const column = (index % SIZE) + 1;
        return `<button class="symbol-cell" type="button" data-index="${index}" aria-label="Row ${row}, column ${column}">${index === at ? odd : common}</button>`;
      }).join("");

      body.innerHTML = `
        <div class="game-shell">
          <div class="game-bar">
            <span data-round>Grid ${round} of ${TOTAL}</span>
            <span data-wrong>Wrong taps: ${wrong}</span>
          </div>
          <div class="symbol-grid">${cells}</div>
        </div>`;

      body.querySelectorAll("[data-index]").forEach((cell) => {
        cell.addEventListener("click", () => {
          if (Number(cell.dataset.index) === at) {
            round += 1;
            if (round > TOTAL) {
              finish();
            } else {
              newGrid();
              const first = body.querySelector(".symbol-cell");
              if (first) {
                first.focus();
              }
            }
            return;
          }

          wrong += 1;
          const wrongLabel = body.querySelector("[data-wrong]");
          if (wrongLabel) {
            wrongLabel.textContent = `Wrong taps: ${wrong}`;
          }
        });
      });
    }

    function finish() {
      const seconds = ((Date.now() - started) / 1000).toFixed(1);
      resultScreen(
        `${TOTAL} found in ${seconds}s`,
        `${wrong} vale puudutust. Aeglane ja süsteemne otsimine on sageli kiirem kui pilguga ringi sööstmine.`,
        start
      );
    }

    introScreen(
      `Igas ruudustikus peitub üks sümbol, mis on teistest veidi erinev. Leia see ${TOTAL} ruudustikus nii kiiresti, kui suudad.`,
      start
    );
  }

  /* ---------- Checklist challenges ---------- */

  function mountPrompt(steps) {
    body.innerHTML = `
      <ol class="prompt-steps">
        ${steps
          .map(
            (step) =>
              `<li><label><input type="checkbox"><span>${step}</span></label></li>`
          )
          .join("")}
      </ol>
      <p class="prompt-done" role="status" aria-live="polite" hidden></p>`;

    const boxes = [...body.querySelectorAll('input[type="checkbox"]')];
    const done = body.querySelector(".prompt-done");

    boxes.forEach((box) => {
      box.addEventListener("change", () => {
        const all = boxes.every((b) => b.checked);
        done.hidden = !all;
        if (all) {
          done.innerHTML = `${ICONS.check} Tubli töö! Su aju sai just väikese trenni.`;
        }
        box.closest("label").style.color = box.checked ? "var(--muted-foreground)" : "";
      });
    });

    const first = body.querySelector('input[type="checkbox"]');
    if (first) {
      first.focus();
    }
  }
})();
