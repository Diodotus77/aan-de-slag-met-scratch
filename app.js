// Weergave van de site. Leest de inhoud uit content.js.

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
  done: store.get("sfb-done", [])
};

const t = (o) => (o == null ? "" : typeof o === "string" ? o : (o[state.lang] ?? o.en));
const fill = (code) => code.replace(/\{\{([^|}]*)\|([^}]*)\}\}/g, (m, nl, en) => (state.lang === "nl" ? nl : en));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const blocksAvailable = () => typeof window.scratchblocks !== "undefined";

function blocksPre(code) {
  return `<div class="blokken"><pre class="sb">${esc(code)}</pre></div>`;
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

function setActiveNav(route) {
  document.querySelectorAll(".top nav a").forEach((a) => a.classList.remove("actief"));
  const id = route === "help" ? "nav-help" : route === "teachers" ? "nav-teachers" : "nav-missions";
  document.getElementById(id).classList.add("actief");
  document.querySelectorAll(".lang button").forEach((b) =>
    b.classList.toggle("actief", b.dataset.lang === state.lang));
}

function progressHtml() {
  const n = MISSIONS.filter((m, i) => state.done.includes(i)).length;
  const total = MISSIONS.length;
  const label = t(UI.progress).replace("{n}", n).replace("{total}", total);
  return `<div class="voortgang" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}">
    <div style="width:${Math.round((100 * n) / total)}%"></div></div><p class="label">${label}</p>`;
}

function viewHome() {
  const cards = MISSIONS.map((m, i) => `
    <a class="kaart${state.done.includes(i) ? " af" : ""}" href="#/m/${i}">
      <span class="nr">${t(UI.mission)} ${i}</span>
      <span class="titel">${t(m.title)}</span>
      <span class="chip">${t(m.concept)}</span>
    </a>`).join("");
  return `
    <h1>${t(HOME.title)}</h1>
    <p class="intro">${t(HOME.intro)}</p>
    <h2>${t(HOME.howTitle)}</h2>
    <ol>${t(HOME.how).map((x) => `<li>${x}</li>`).join("")}</ol>
    <div class="box let-op"><p>${t(HOME.stuck)}</p></div>
    <h2>${t(UI.navMissions)}</h2>
    ${progressHtml()}
    <div class="kaarten">${cards}</div>`;
}

function tableHtml(rows) {
  const [head, ...body] = rows;
  return `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
    <tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

function viewMission(i) {
  const m = MISSIONS[i];
  if (!m) return viewHome();
  const done = state.done.includes(i);
  const steps = m.steps.map((s) => `<li>${t(s)}${s.table ? tableHtml(t(s.table)) : ""}${s.blocks ? blocksPre(s.blocks) : ""}</li>`).join("");
  const box = m.box ? `<div class="box ${m.box.kind}"><p>${t(m.box)}</p></div>` : "";
  const boxTop = m.box && m.box.kind === "leer" ? box : "";
  const boxBottom = m.box && m.box.kind !== "leer" ? box : "";
  const checks = m.check.map((c, k) => `<li><label><input type="checkbox" id="c${i}-${k}"> <span>${t(c)}</span></label></li>`).join("");
  const extras = m.extras.length ? `
    <h2>${t(m.extrasTitle || UI.extras)}</h2>
    ${m.extrasTitle ? "" : `<p>${t(UI.extrasNote)}</p>`}
    <ul class="extra">${m.extras.map((x) => `<li>${t(x)}${x.blocks ? blocksPre(x.blocks) : ""}</li>`).join("")}</ul>` : "";
  const prev = i > 0 ? `<a class="knop licht" href="#/m/${i - 1}">← ${t(UI.prev)}</a>` : "";
  const next = i < MISSIONS.length - 1 ? `<a class="knop licht" href="#/m/${i + 1}">${t(UI.next)} →</a>` : "";
  return `
    <p class="label"><a href="#/">${t(UI.back)}</a> · ${t(UI.mission)} ${i}</p>
    <h1>${t(m.title)}</h1>
    <span class="chip">${t(m.concept)}</span>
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
      <button type="button" class="knop${done ? " af" : ""}" id="done-btn">${done ? t(UI.isDone) : t(UI.markDone)}</button>
      ${prev}${next}
    </div>`;
}

function viewHelp() {
  return `
    <h1>${t(HELP.title)}</h1>
    <p class="intro">${t(HELP.intro)}</p>
    <ol class="stappen">${HELP.items.map((x) => `<li>${t(x)}</li>`).join("")}</ol>`;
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
    <h2>${t(TEACHERS.tableTitle)}</h2>
    <table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>
    ${sections}`;
}

function render() {
  const hash = location.hash.replace(/^#\/?/, "");
  const parts = hash.split("/");
  const app = document.getElementById("app");
  let route = "home";
  if (parts[0] === "m") { route = "mission"; app.innerHTML = viewMission(parseInt(parts[1], 10) || 0); }
  else if (parts[0] === "help") { route = "help"; app.innerHTML = viewHelp(); }
  else if (parts[0] === "teachers") { route = "teachers"; app.innerHTML = viewTeachers(); }
  else { app.innerHTML = viewHome(); }

  document.documentElement.lang = state.lang;
  document.title = t(UI.siteTitle);
  document.getElementById("site-title").textContent = t(UI.siteTitle);
  document.getElementById("nav-missions").textContent = t(UI.navMissions);
  document.getElementById("nav-help").textContent = t(UI.navHelp);
  document.getElementById("nav-teachers").textContent = t(UI.navTeachers);
  document.getElementById("footer").innerHTML =
    `<p>${t(VERSIE)}</p><p>${t(UI.notScratch)}</p>${blocksAvailable() ? "" : `<p>${t(UI.noBlocks)}</p>`}`;
  setActiveNav(route);
  renderBlocks(app);

  const btn = document.getElementById("done-btn");
  if (btn) {
    btn.addEventListener("click", () => {
      const i = parseInt(parts[1], 10) || 0;
      state.done = state.done.includes(i) ? state.done.filter((x) => x !== i) : [...state.done, i];
      store.set("sfb-done", state.done);
      render();
    });
  }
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
