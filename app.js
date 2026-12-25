(function () {
  const effects = window.EFFECTS || [];
  const gallery = document.getElementById("gallery");
  const search = document.getElementById("search");
  const filters = document.getElementById("filters");
  const toggle = document.getElementById("effects-toggle");
  const warning = document.getElementById("mobile-warning");

  const CATS = [
    { key: "tutti", label: "Tutti" },
    { key: "puntatore", label: "Puntatore" },
    { key: "scia", label: "Scia" },
    { key: "particelle", label: "Particelle" },
    { key: "magnetico", label: "Magnetico" },
    { key: "testo", label: "Testo" },
    { key: "suono", label: "Suono" }
  ];

  let activeFilter = "tutti";
  let query = "";
  let enabled = true;
  const activeCleanups = new Map();

  function isTouch() {
    return window.matchMedia("(pointer: coarse)").matches;
  }

  if (isTouch()) warning.hidden = false;

  // filters
  CATS.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (c.key === "tutti" ? " active" : "");
    btn.textContent = c.label;
    btn.dataset.key = c.key;
    btn.addEventListener("click", () => {
      activeFilter = c.key;
      filters.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.key === c.key));
      render();
    });
    filters.appendChild(btn);
  });

  toggle.addEventListener("change", () => {
    enabled = toggle.checked;
    window.EFFECTS_ENABLED = enabled;
    if (!enabled) {
      activeCleanups.forEach((cleanup, demo) => { try { cleanup(); } catch (e) {} });
      activeCleanups.clear();
      document.querySelectorAll(".demo-area").forEach((d) => d.classList.add("disabled"));
    } else {
      document.querySelectorAll(".demo-area").forEach((d) => d.classList.remove("disabled"));
    }
  });

  search.addEventListener("input", () => { query = search.value.trim().toLowerCase(); render(); });

  function copyCode(code, btn) {
    const done = () => {
      const prev = btn.textContent;
      btn.textContent = "Copiato!";
      setTimeout(() => { btn.textContent = prev; }, 1200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = code;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      ta.remove();
    }
  }

  function render() {
    gallery.innerHTML = "";
    const filtered = effects.filter((e) => {
      if (activeFilter !== "tutti" && e.category !== activeFilter) return false;
      if (query && !e.name.toLowerCase().includes(query)) return false;
      return true;
    });
    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "Nessun effetto trovato.";
      gallery.appendChild(empty);
      return;
    }
    filtered.forEach((eff) => {
      const card = document.createElement("article");
      card.className = "card";

      const header = document.createElement("div");
      header.className = "card-header";
      const title = document.createElement("div");
      title.className = "card-title";
      title.textContent = eff.name;
      const cat = document.createElement("div");
      cat.className = "card-cat";
      cat.textContent = eff.category;
      header.append(title, cat);

      const demo = document.createElement("div");
      demo.className = "demo-area" + (enabled ? "" : " disabled");

      let cleanup = null;
      demo.addEventListener("mouseenter", () => {
        if (!enabled) return;
        if (cleanup) return;
        try { cleanup = eff.init(demo); } catch (err) { console.error(err); cleanup = null; }
        if (cleanup) activeCleanups.set(demo, cleanup);
      });
      demo.addEventListener("mouseleave", () => {
        if (cleanup) {
          try { cleanup(); } catch (e) {}
          cleanup = null;
          activeCleanups.delete(demo);
        }
      });

      const footer = document.createElement("div");
      footer.className = "card-footer";
      const copyBtn = document.createElement("button");
      copyBtn.className = "btn primary";
      copyBtn.textContent = "Copia codice";
      copyBtn.addEventListener("click", () => copyCode(eff.code, copyBtn));
      footer.appendChild(copyBtn);

      card.append(header, demo, footer);
      gallery.appendChild(card);
    });
  }

  render();
})();