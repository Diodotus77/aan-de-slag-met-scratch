// Weergave van de site. Leest de inhoud uit content.js, leerlijn.js en techniek.js.

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* geen opslag beschikbaar */ }
  }
};

const state = {
  lang: store.get("sfb-lang", (navigator.language || "en").toLowerCase().startsWith("nl") ? "nl" : "en"),
  // Afgevinkte missies als "m3" (Scratch) of "p2" (Python). Versie 1 bewaarde alleen getallen voor Scratch.
  done: store.get("sfb-done", []).map((x) => (typeof x === "number" ? "m" + x : x))
};

const t = (o) => (o == null ? "" : typeof o === "string" ? o : (o[state.lang] ?? o.en));
const fill = (code) => code.replace(/\{\{([^|}]*)\|([^}]*)\}\}/g, (m, nl, en) => (state.lang === "nl" ? nl : en));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const blocksAvailable = () => typeof window.scratchblocks !== "undefined";
const isDone = (key) => state.done.includes(key);

function blocksPre(code) {
  return `<div class="blokken"><pre class="sb">${esc(code)}</pre></div>`;
}

// Python-code met kleuren, zodat te zien is welke woorden bij Python horen.
const PY_KEYWORDS = "def|for|in|if|elif|else|while|import|from|return|True|False|and|or|not|break|pass";
const PY_BUILTINS = "print|input|int|str|len|range|float";
function highlightPy(code) {
  const re = new RegExp(`(#.*$)|("(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*')|\\b(${PY_KEYWORDS})\\b|\\b(${PY_BUILTINS})\\b|\\b(\\d+)\\b`, "gm");
  let out = "", last = 0, m;
  while ((m = re.exec(code)) !== null) {
    out += esc(code.slice(last, m.index));
    const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "b" : "n";
    out += `<span class="py-${cls}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(code.slice(last));
}
function codePre(code) {
  return `<pre class="py-code">${highlightPy(fill(code))}</pre>`;
}
function codeAndBlocks(s) {
  if (s.code && s.blocks) {
    return `<div class="naast">
      <div><p class="label">Python</p>${codePre(s.code)}</div>
      <div><p class="label">${t(PY_UI.inScratch)}</p>${blocksPre(s.blocks)}</div></div>`;
  }
  return (s.code ? codePre(s.code) : "") + (s.blocks ? blocksPre(s.blocks) : "");
}

// scratchblocks vertaalt de keuzes in de uitklapmenu's niet. Deze namen komen uit de Nederlandse vertaling van Scratch.
const MENU_NL = {
  "space": "spatiebalk", "right arrow": "pijltje rechts", "left arrow": "pijltje links",
  "up arrow": "pijltje omhoog", "down arrow": "pijltje omlaag", "all": "alle",
  "myself": "mijzelf", "left-right": "links-rechts", "color": "kleur", "message1": "bericht1"
};
const translateMenus = (code) => state.lang !== "nl" ? code :
  code.replace(/([\[(])([a-z0-9 -]+) v([\])])/g, (m, a, name, b) => MENU_NL[name] ? `${a}${MENU_NL[name]} v${b}` : m);

const CAT_COLOURS = {
  motion: "#4c97ff", looks: "#9966ff", sound: "#cf63cf", events: "#e6a400", control: "#ffab19",
  sensing: "#5cb1d6", operators: "#59c059", variables: "#ff8c1a", custom: "#ff6680", pen: "#0fbd8c"
};

function renderBlocks(root) {
  if (!blocksAvailable()) {
    root.querySelectorAll("pre.sb, code.sb").forEach((el) => {
      if (!el.dataset.src) el.dataset.src = el.textContent;
      el.textContent = fill(el.dataset.src);
    });
    return;
  }
  const sb = window.scratchblocks;
  const lang = sb.allLanguages && sb.allLanguages[state.lang];
  root.querySelectorAll("pre.sb, code.sb").forEach((el) => {
    if (!el.dataset.src) el.dataset.src = el.textContent;
    const inline = el.tagName === "CODE";
    try {
      const doc = sb.parse(translateMenus(fill(el.dataset.src)), { languages: ["en"], inline });
      if (state.lang !== "en" && lang) doc.translate(lang);
      if (inline) {
        // Een blok in een zin wordt een gekleurd label met de tekst van het blok, dat leest beter dan een klein plaatje.
        const first = doc.scripts[0] && doc.scripts[0].blocks[0];
        const cat = first && first.info ? first.info.category : "";
        const text = doc.stringify().split("\n").filter((l) => l.trim() !== "end").join(" ")
          .replace(/ v([\])])/g, " ▾$1")
          .replace(/^\((.*)\)$/, "$1").replace(/^<(.*)>$/, "$1");
        el.textContent = text;
        el.style.background = CAT_COLOURS[cat] || "#888";
        el.classList.add("pil");
        return;
      }
      const view = sb.newView(doc, { style: "scratch3", scale: 0.85 });
      const svg = view.render();
      el.innerHTML = "";
      el.appendChild(svg);
    } catch (e) {
      el.textContent = fill(el.dataset.src);
    }
  });
}

// Webadressen in de tekst worden klikbaar en openen in een nieuw tabblad.
const URL_RE = /\b((?:[a-z0-9-]+\.)+(?:org|edu|io|com|nl|net)(?:\/[a-z0-9\/_-]*[a-z0-9\/_])?)\b/gi;
function linkify(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node.parentElement.closest("a, code, pre, textarea, script")) return NodeFilter.FILTER_REJECT;
      URL_RE.lastIndex = 0;
      return URL_RE.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const span = document.createElement("span");
    span.innerHTML = esc(node.nodeValue).replace(URL_RE,
      (url) => `<a href="https://${url}" target="_blank" rel="noopener">${url}</a>`);
    node.replaceWith(...span.childNodes);
  });
}

function setActiveNav(route) {
  document.querySelectorAll(".top nav a").forEach((a) => a.classList.toggle("actief", a.dataset.route === route));
  document.querySelectorAll(".lang button").forEach((b) =>
    b.classList.toggle("actief", b.dataset.lang === state.lang));
}

function progressHtml(prefix, list, labelObj) {
  const n = list.filter((m, i) => isDone(prefix + i)).length;
  const total = list.length;
  const label = t(labelObj).replace("{n}", n).replace("{total}", total);
  return `<div class="voortgang" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}">
    <div style="width:${Math.round((100 * n) / total)}%"></div></div><p class="label">${label}</p>`;
}

function cardsHtml(prefix, list, label) {
  return `<div class="kaarten">${list.map((m, i) => `
    <a class="kaart${isDone(prefix + i) ? " af" : ""}" href="#/${prefix}/${i}">
      <span class="nr">${t(label)} ${i}</span>
      <span class="titel">${t(m.title)}</span>
      <span class="chip">${t(m.concept)}</span>
    </a>`).join("")}</div>`;
}

function tableHtml(rows) {
  const [head, ...body] = rows;
  return `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
    <tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

/* ---------- De leerlijn ---------- */

function viewPath() {
  const cards = STAGES.map((s, i) => {
    let extra = "";
    if (s.missions === "m") extra = progressHtml("m", MISSIONS, UI.progress);
    if (s.missions === "p") extra = progressHtml("p", PY_MISSIONS, PY_UI.progress);
    return `<a class="stap-kaart" href="#/stap/${s.id}">
      <span class="stap-nr">${i + 1}</span>
      <span><span class="titel">${t(s.title)}</span><span class="kort">${t(s.short)}</span>${extra}</span>
    </a>`;
  }).join("");
  return `
    <h1>${t(LEERLIJN.title)}</h1>
    <p class="intro">${t(LEERLIJN.intro)}</p>
    <h2>${t(LEERLIJN.stepsTitle)}</h2>
    <div class="stappen-lijn">${cards}</div>
    <h2>${t(LEERLIJN.alongTitle)}</h2>
    <a class="stap-kaart techniek" href="#/techniek">
      <span class="stap-nr">∞</span>
      <span><span class="titel">${t(TECH_UI.title)}</span><span class="kort">${t(LEERLIJN.alongText)}</span></span>
    </a>
    <div class="box let-op"><p>${t(HOME.stuck)}</p></div>`;
}

function viewStage(id) {
  const i = STAGES.findIndex((s) => s.id === id);
  if (i < 0) return viewPath();
  const s = STAGES[i];
  let middle = "";
  if (s.activities) {
    middle = `<h2>${t(LEERLIJN.activities)}</h2><ul class="extra">${s.activities.map((a) => `<li>${t(a)}</li>`).join("")}</ul>`;
  } else if (s.missions === "m") {
    middle = `<h2>${t(LEERLIJN.activities)}</h2>${progressHtml("m", MISSIONS, UI.progress)}
      <p><a class="knop" href="#/scratch">${t(LEERLIJN.toMissions)} →</a></p>`;
  } else if (s.missions === "p") {
    middle = `<h2>${t(LEERLIJN.activities)}</h2>${progressHtml("p", PY_MISSIONS, PY_UI.progress)}
      <p><a class="knop" href="#/python">${t(LEERLIJN.toMissions)} →</a></p>`;
  }
  const prev = i > 0 ? `<a class="knop licht" href="#/stap/${STAGES[i - 1].id}">← ${t(LEERLIJN.prevStep)}</a>` : "";
  const next = i < STAGES.length - 1 ? `<a class="knop licht" href="#/stap/${STAGES[i + 1].id}">${t(LEERLIJN.nextStep)} →</a>` : "";
  return `
    <p class="label"><a href="#/">${t(LEERLIJN.backPath)}</a> · ${t(LEERLIJN.step)} ${i + 1}</p>
    <h1>${t(s.title)}</h1>
    <span class="chip">${t(s.short)}</span>
    <p class="intro">${t(s.intro)}</p>
    <div class="box leer"><p><b>${t(LEERLIJN.whatLearn)}</b></p><p>${t(s.learn)}</p></div>
    ${middle}
    <h2>${t(LEERLIJN.tools)}</h2>
    <ul>${s.tools.map((x) => `<li>${t(x)}</li>`).join("")}</ul>
    <h2>${t(LEERLIJN.ready)}</h2>
    <p>${t(LEERLIJN.readyNote)}</p>
    <ul class="check">${s.ready.map((r) => `<li><label><input type="checkbox"> <span>${t(r)}</span></label></li>`).join("")}</ul>
    ${s.after ? `<div class="box denk"><p>${t(s.after)}</p></div>` : ""}
    <div class="knoppen">${prev}${next}</div>`;
}

/* ---------- Missies ---------- */

function viewScratchList() {
  return `
    <p class="label"><a href="#/stap/scratch">${t(LEERLIJN.step)} 2</a></p>
    <h1>${t(HOME.title)}</h1>
    <p class="intro">${t(HOME.intro)}</p>
    <h2>${t(HOME.howTitle)}</h2>
    <ol>${t(HOME.how).map((x) => `<li>${x}</li>`).join("")}</ol>
    <div class="box let-op"><p>${t(HOME.stuck)}</p></div>
    <h2>${t(UI.navMissions)}</h2>
    ${progressHtml("m", MISSIONS, UI.progress)}
    ${cardsHtml("m", MISSIONS, UI.mission)}`;
}

function viewPythonList() {
  return `
    <p class="label"><a href="#/stap/python">${t(LEERLIJN.step)} 5</a></p>
    <h1>${t(PY_UI.pyTitle)}</h1>
    <p class="intro">${t(PY_UI.pyIntro)}</p>
    <div class="box leer"><p>${STAGES.find((s) => s.id === "python").tools.map((x) => t(x)).join(" ")}</p></div>
    <div class="box let-op"><p>${t(HOME.stuck)}</p></div>
    ${progressHtml("p", PY_MISSIONS, PY_UI.progress)}
    ${cardsHtml("p", PY_MISSIONS, PY_UI.python)}`;
}

function viewMission(prefix, i) {
  const list = prefix === "p" ? PY_MISSIONS : MISSIONS;
  const label = prefix === "p" ? PY_UI.python : UI.mission;
  const back = prefix === "p" ? `<a href="#/python">${t(PY_UI.allPython)}</a>` : `<a href="#/scratch">${t(UI.back)}</a>`;
  const m = list[i];
  if (!m) return prefix === "p" ? viewPythonList() : viewScratchList();
  const key = prefix + i;
  const steps = m.steps.map((s) => `<li>${t(s)}${s.table ? tableHtml(t(s.table)) : ""}${codeAndBlocks(s)}</li>`).join("");
  const box = m.box ? `<div class="box ${m.box.kind}"><p>${t(m.box)}</p></div>` : "";
  const boxTop = m.box && m.box.kind === "leer" ? box : "";
  const boxBottom = m.box && m.box.kind !== "leer" ? box : "";
  const checks = m.check.map((c) => `<li><label><input type="checkbox"> <span>${t(c)}</span></label></li>`).join("");
  const extras = m.extras.length ? `
    <h2>${t(m.extrasTitle || UI.extras)}</h2>
    ${m.extrasTitle ? "" : `<p>${t(UI.extrasNote)}</p>`}
    <ul class="extra">${m.extras.map((x) => `<li>${t(x)}${codeAndBlocks(x)}</li>`).join("")}</ul>` : "";
  const scratchRef = m.scratch != null
    ? `<p class="label">${t(PY_UI.inScratch)} · <a href="#/m/${m.scratch}">${t(UI.mission)} ${m.scratch}, ${t(MISSIONS[m.scratch].title)}</a></p>` : "";
  const prev = i > 0 ? `<a class="knop licht" href="#/${prefix}/${i - 1}">← ${t(UI.prev)}</a>` : "";
  const next = i < list.length - 1 ? `<a class="knop licht" href="#/${prefix}/${i + 1}">${t(UI.next)} →</a>` : "";
  return `
    <p class="label">${back} · ${t(label)} ${i}</p>
    <h1>${t(m.title)}</h1>
    <span class="chip">${t(m.concept)}</span>
    ${scratchRef}
    <h2>${t(UI.whatMake)}</h2>
    <p class="intro">${t(m.intro)}</p>
    ${boxTop}
    <h2>${t(UI.steps)}</h2>
    <ol class="stappen">${steps}</ol>
    ${boxBottom}
    <h2>${t(UI.check)}</h2>
    <ul class="check">${checks}</ul>
    <div class="box denk"><p><b>${t(UI.think)}.</b> ${t(m.think)}</p></div>
    <div class="box leer"><p><b>${t(UI.learn)}</b></p><p>${t(m.learn)}</p></div>
    ${extras}
    <div class="knoppen">
      <button type="button" class="knop${isDone(key) ? " af" : ""}" id="done-btn" data-key="${key}">${isDone(key) ? t(UI.isDone) : t(UI.markDone)}</button>
      ${prev}${next}
    </div>`;
}

/* ---------- Over de techniek ---------- */

function viewTechList() {
  return `
    <p class="label"><a href="#/">${t(LEERLIJN.backPath)}</a></p>
    <h1>${t(TECH_UI.title)}</h1>
    <p class="intro">${t(TECH_UI.intro)}</p>
    <div class="kaarten">${TOPICS.map((tp, i) => `
      <a class="kaart" href="#/t/${i}">
        <span class="nr">${t(TECH_UI.topic)} ${i + 1}</span>
        <span class="titel">${t(tp.title)}</span>
        <span class="kort">${t(TECH_UI.fits)} ${t(tp.fits).charAt(0).toLowerCase() + t(tp.fits).slice(1)}</span>
      </a>`).join("")}</div>`;
}

function viewTopic(i) {
  const tp = TOPICS[i];
  if (!tp) return viewTechList();
  const prev = i > 0 ? `<a class="knop licht" href="#/t/${i - 1}">← ${t(TECH_UI.prev)}</a>` : "";
  const next = i < TOPICS.length - 1 ? `<a class="knop licht" href="#/t/${i + 1}">${t(TECH_UI.next)} →</a>` : "";
  return `
    <p class="label"><a href="#/techniek">${t(TECH_UI.all)}</a> · ${t(TECH_UI.topic)} ${i + 1}</p>
    <h1>${t(tp.title)}</h1>
    <span class="chip">${t(TECH_UI.fits)} ${t(tp.fits).charAt(0).toLowerCase() + t(tp.fits).slice(1)}</span>
    ${t(tp.text).map((p, k) => `<p class="${k === 0 ? "intro" : ""}">${p}</p>`).join("")}
    <div class="box let-op"><p><b>${t(TECH_UI.tryIt)}.</b> ${t(tp.tryIt)}</p></div>
    <div class="box denk"><p><b>${t(TECH_UI.talk)}</b></p><ul>${t(tp.questions).map((q) => `<li>${q}</li>`).join("")}</ul></div>
    <details class="begeleider"><summary>${t(TECH_UI.teacher)}</summary><p>${t(tp.teacher)}</p></details>
    <div class="knoppen">${prev}${next}</div>`;
}

/* ---------- Hulp en begeleiders ---------- */

function viewHelp() {
  return `
    <h1>${t(HELP.title)}</h1>
    <p class="intro">${t(HELP.intro)}</p>
    <h2>${t(HELP.scratchTitle)}</h2>
    <ol class="stappen">${HELP.items.map((x) => `<li>${t(x)}</li>`).join("")}</ol>
    <h2>${t(HELP.pyTitle)}</h2>
    <p>${t(HELP.pyIntro)}</p>
    <ol class="stappen">${HELP.pyItems.map((x) => `<li>${t(x)}</li>`).join("")}</ol>`;
}

function viewTeachers() {
  const head = t(TEACHERS.tableHead);
  const rows = MISSIONS.map((m, i) => `<tr><td>${i}. ${t(m.title)}</td><td>${t(m.concept)}</td>
    <td>${TEACHERS.newBlocks[i] ? `<pre class="sb">${esc(TEACHERS.newBlocks[i])}</pre>` : ""}</td></tr>`).join("");
  const sections = TEACHERS.sections.map((s) => `
    <h2>${t(s.title)}</h2>
    <ul>${t(s.list).map((x) => `<li>${x}</li>`).join("")}</ul>`).join("");
  return `
    <h1>${t(TEACHERS.title)}</h1>
    <p class="intro">${t(TEACHERS.intro)}</p>
    <h2>${t(TEACHERS.toolsTitle)}</h2>
    <p>${t(TEACHERS.toolsIntro)}</p>
    <div class="tabel-scroll">${tableHtml([t(TEACHERS.toolsHead), ...t(TEACHERS.toolsRows)])}</div>
    ${sections}
    <h2>${t(TEACHERS.tableTitle)}</h2>
    <table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>`;
}

/* ---------- Opbouw van de pagina ---------- */

function render() {
  const hash = location.hash.replace(/^#\/?/, "");
  const parts = hash.split("/");
  const app = document.getElementById("app");
  const n = parseInt(parts[1], 10) || 0;
  let route = "path";
  if (typeof stopPython === "function" && parts[0] !== "editor") stopPython();
  switch (parts[0]) {
    case "stap": route = parts[1] === "scratch" ? "scratch" : parts[1] === "python" ? "python" : "path"; app.innerHTML = viewStage(parts[1]); break;
    case "scratch": route = "scratch"; app.innerHTML = viewScratchList(); break;
    case "m": route = "scratch"; app.innerHTML = viewMission("m", n); break;
    case "python": route = "python"; app.innerHTML = viewPythonList(); break;
    case "p": route = "python"; app.innerHTML = viewMission("p", n); break;
    case "editor": route = "python"; app.innerHTML = viewEditor(); break;
    case "techniek": route = "tech"; app.innerHTML = viewTechList(); break;
    case "t": route = "tech"; app.innerHTML = viewTopic(n); break;
    case "help": route = "help"; app.innerHTML = viewHelp(); break;
    case "teachers": route = "teachers"; app.innerHTML = viewTeachers(); break;
    default: app.innerHTML = viewPath();
  }

  document.documentElement.lang = state.lang;
  document.title = t(UI.siteTitle);
  document.getElementById("site-title").textContent = t(UI.siteTitle);
  document.querySelectorAll(".top nav a").forEach((a) => { a.textContent = t(UI[a.dataset.label]); });
  document.getElementById("footer").innerHTML =
    `<p>${t(VERSIE)}</p><p>${t(UI.notScratch)}</p>${blocksAvailable() ? "" : `<p>${t(UI.noBlocks)}</p>`}`;
  setActiveNav(route);
  renderBlocks(app);
  linkify(app);
  linkify(document.getElementById("footer"));

  const btn = document.getElementById("done-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      state.done = isDone(key) ? state.done.filter((x) => x !== key) : [...state.done, key];
      store.set("sfb-done", state.done);
      render();
    });
  }
  if (parts[0] === "editor") setupEditor();
}

document.querySelectorAll(".lang button").forEach((b) =>
  b.addEventListener("click", () => {
    state.lang = b.dataset.lang;
    store.set("sfb-lang", state.lang);
    render();
  }));

window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
if (blocksAvailable() && window.scratchblocks.appendStyles) window.scratchblocks.appendStyles();
render();
