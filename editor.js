// Een eenvoudige Python-editor in de browser, met Skulpt. Werkt zonder account.
// Het programma wordt alleen in de browser van het kind bewaard, en kan als .py-bestand gedownload worden.

const EDITOR_UI = {
  title: { nl: "Python in de browser", en: "Python in the browser" },
  intro: {
    nl: "Hier schrijf en start je Python zonder iets te installeren en zonder account. Je programma blijft in deze browser staan. Bewaar het als bestand als je het wilt houden, want dan is het echt van jou. Heb je een laptop, gebruik dan liever Thonny.",
    en: "Here you write and run Python without installing anything and without an account. Your program stays in this browser. Save it as a file if you want to keep it, because then it really belongs to you. If you have a laptop, Thonny is the better choice."
  },
  run: { nl: "▶ Start", en: "▶ Run" },
  stop: { nl: "■ Stop", en: "■ Stop" },
  save: { nl: "Bewaar als bestand", en: "Save as file" },
  open: { nl: "Open een bestand", en: "Open a file" },
  output: { nl: "Wat je programma zegt", en: "What your program says" },
  drawing: { nl: "Het tekenveld van de schildpad", en: "The turtle's drawing area" },
  fileName: { nl: "mijn-programma.py", en: "my-program.py" },
  start: {
    nl: "# Typ hier je programma.\nprint(\"Hallo!\")\n",
    en: "# Type your program here.\nprint(\"Hello!\")\n"
  },
  notLoaded: {
    nl: "Python kon niet geladen worden. Kijk of je internet hebt en laad de pagina opnieuw.",
    en: "Python could not be loaded. Check your internet connection and reload the page."
  },
  stopped: { nl: "Gestopt.", en: "Stopped." },
  tip: {
    nl: "De Tab-toets zet vier spaties. Na een regel die op een dubbele punt eindigt, springt Enter vanzelf vier spaties in.",
    en: "The Tab key inserts four spaces. After a line ending in a colon, Enter indents by four spaces by itself."
  }
};

const SKULPT_URLS = [
  "https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js",
  "https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js"
];
let skulptLoading = null;
let pendingInput = null;
let stopRequested = false;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}
function loadSkulpt() {
  if (window.Sk && Sk.builtinFiles) return Promise.resolve();
  if (!skulptLoading) skulptLoading = loadScript(SKULPT_URLS[0]).then(() => loadScript(SKULPT_URLS[1]));
  return skulptLoading;
}

function viewEditor() {
  return `
    <p class="label"><a href="#/python">${t(PY_UI.allPython)}</a></p>
    <h1>${t(EDITOR_UI.title)}</h1>
    <p>${t(EDITOR_UI.intro)}</p>
    <div class="editor-knoppen">
      <button type="button" class="knop af" id="py-run">${t(EDITOR_UI.run)}</button>
      <button type="button" class="knop licht" id="py-stop">${t(EDITOR_UI.stop)}</button>
      <button type="button" class="knop licht" id="py-save">${t(EDITOR_UI.save)}</button>
      <label class="knop licht" for="py-open">${t(EDITOR_UI.open)}</label>
      <input type="file" id="py-open" accept=".py,.txt,text/plain" hidden>
    </div>
    <div class="editor">
      <textarea id="py-src" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python"></textarea>
      <div class="editor-rechts">
        <p class="label">${t(EDITOR_UI.output)}</p>
        <pre id="py-out" class="py-uitvoer" aria-live="polite"></pre>
        <p class="label">${t(EDITOR_UI.drawing)}</p>
        <div id="py-turtle" class="py-turtle"></div>
      </div>
    </div>
    <p class="label">${t(EDITOR_UI.tip)}</p>`;
}

function stopPython() {
  stopRequested = true;
  if (pendingInput) { pendingInput.reject(new Error("stop")); pendingInput = null; }
}

function setupEditor() {
  const src = document.getElementById("py-src");
  const out = document.getElementById("py-out");
  src.value = store.get("sfb-editor", t(EDITOR_UI.start));
  src.addEventListener("input", () => store.set("sfb-editor", src.value));

  // Tab zet vier spaties, en Enter houdt de inspringing aan.
  src.addEventListener("keydown", (e) => {
    const start = src.selectionStart, end = src.selectionEnd;
    if (e.key === "Tab") {
      e.preventDefault();
      src.setRangeText("    ", start, end, "end");
      src.dispatchEvent(new Event("input"));
    } else if (e.key === "Enter") {
      const lineStart = src.value.lastIndexOf("\n", start - 1) + 1;
      const line = src.value.slice(lineStart, start);
      let indent = line.match(/^ */)[0];
      if (/:\s*$/.test(line)) indent += "    ";
      e.preventDefault();
      src.setRangeText("\n" + indent, start, end, "end");
      src.dispatchEvent(new Event("input"));
    }
  });

  const write = (text) => { out.appendChild(document.createTextNode(text)); out.scrollTop = out.scrollHeight; };

  document.getElementById("py-run").addEventListener("click", async () => {
    stopPython();
    out.textContent = "";
    const turtleDiv = document.getElementById("py-turtle");
    turtleDiv.innerHTML = "";
    try { await loadSkulpt(); } catch (e) { write(t(EDITOR_UI.notLoaded)); return; }
    stopRequested = false;
    Sk.configure({
      output: write,
      read: (name) => {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles.files[name] === undefined) throw new Error("File not found: " + name);
        return Sk.builtinFiles.files[name];
      },
      inputfunTakesPrompt: true,
      inputfun: (prompt) => new Promise((resolve, reject) => {
        write(prompt);
        const field = document.createElement("input");
        field.type = "text"; field.className = "py-invoer";
        out.appendChild(field); field.focus();
        pendingInput = { reject };
        field.addEventListener("keydown", (e) => {
          if (e.key !== "Enter") return;
          const value = field.value;
          field.replaceWith(document.createTextNode(value + "\n"));
          pendingInput = null;
          resolve(value);
        });
      }),
      __future__: Sk.python3,
      yieldLimit: 100
    });
    (Sk.TurtleGraphics || (Sk.TurtleGraphics = {})).target = "py-turtle";
    Sk.TurtleGraphics.width = 480;
    Sk.TurtleGraphics.height = 360;
    try {
      // Skulpt pauzeert elke 100 milliseconden even. Dan kijkt de editor of er op Stop geklikt is.
      await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, src.value, true),
        { "*": () => { if (stopRequested) throw new Error("stop"); } });
    } catch (err) {
      if (stopRequested || (err && err.message === "stop")) write("\n" + t(EDITOR_UI.stopped) + "\n");
      else write("\n" + err.toString() + "\n");
    }
  });

  document.getElementById("py-stop").addEventListener("click", stopPython);

  document.getElementById("py-save").addEventListener("click", () => {
    const name = prompt(t(EDITOR_UI.save), t(EDITOR_UI.fileName));
    if (!name) return;
    const blob = new Blob([src.value], { type: "text/x-python" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name.endsWith(".py") ? name : name + ".py";
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById("py-open").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    file.text().then((text) => { src.value = text; store.set("sfb-editor", text); });
  });
}
