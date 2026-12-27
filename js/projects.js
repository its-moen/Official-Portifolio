/* projects.js: Projects page, category tiles, search with hints, Type filter, card grid and detail dialog */
document.addEventListener("DOMContentLoaded", () => {
  initSiteShell();
  document.getElementById("footerConnect").insertAdjacentHTML("beforeend", SOCIALS.map(renderSocialLink).join(""));
  initProjectGrid(document.getElementById("projectList"), PROJECTS);
});

function initProjectGrid(root, all) {
  /* Data */
  const projects = getProjectsByPriority(all).filter((p) => !p.title.includes("add a title"));
  const categories = PROJECT_CATEGORIES.slice().sort((a, b) => (CATEGORY_PRIORITY[a[0]] || 999) - (CATEGORY_PRIORITY[b[0]] || 999));
  const names = categories.map(([n]) => n);
  const drawn = Object.fromEntries(categories.map(([name, bg, ink]) => [name, "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="${bg}"/><g fill="none" stroke="#fff" stroke-width="3" opacity=".7">${ink}</g></svg>`)]));
  const images = Object.assign({}, drawn, TILE_PHOTOS);
  images.More = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="#334155"/><path d="M80 30v40M60 50h40" fill="none" stroke="#fff" stroke-width="4"/></svg>');
  images.Less = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="#334155"/><path d="M60 54l20-20 20 20" fill="none" stroke="#fff" stroke-width="4"/></svg>');
  const starred = new Set();
  const HISTORY_KEY = "moen.searchHistory";
  let history = loadHistory();

  /* Search history */
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]").filter((s) => typeof s === "string").slice(0, 5); } catch (err) { return []; }
  }
  function saveHistory() {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (err) { /* storage unavailable */ }
  }
  function remember(word) {
    const w = word.trim();
    if (w.length < 2) return;
    history = [w, ...history.filter((h) => h.toLowerCase() !== w.toLowerCase())].slice(0, 5);
    saveHistory();
    renderHints();
  }

  /* Templates */
  const art = (p) => p.image || images[p.category] || images.All;
  const visit = (p) => p.liveUrl
    ? `<a class="work-visit" href="${esc(p.liveUrl)}" target="_blank" rel="noopener">Visit</a>`
    : `<span class="work-soon">Link coming soon</span>`;
  const star = (p) => `<button type="button" data-star="${esc(p.id)}" aria-label="Star ${esc(p.title)}" aria-pressed="${starred.has(p.id)}">${starred.has(p.id) ? "\u2605" : "\u2606"}</button>`;
  const gallery = (p) => `<div class="work-gallery">${p.gallery && p.gallery.length
    ? p.gallery.map((src) => `<img src="${esc(src)}" alt="">`).join("")
    : "<span>Image 1</span><span>Image 2</span><span>Image 3</span>"}</div>`;
  const tile = (name, active) => `<button type="button" class="work-tile" data-cat="${esc(name)}" aria-pressed="${name === active}"><img src="${esc(images[name] || images.More)}" data-fb="${esc(name)}" alt=""><span>${esc(name)}</span></button>`;
  const card = (p) => `<article class="work-card">
    <button type="button" data-open="${esc(p.id)}"><img src="${esc(art(p))}" data-fb="${esc(p.category || "All")}" alt=""><span>${esc(p.title)}</span></button>
    <p>${esc(p.role)}</p>
    <div class="work-actions">${visit(p)}${star(p)}</div>
  </article>`;
  const hintRow = (label, words, extra) => `<div class="work-hint-row"><span class="work-hint-label">${label}</span>${words
    .map((w, i) => `<button type="button" class="work-hint" data-hint="${esc(w)}" style="--i:${i}">${esc(w)}</button>`).join("")}${extra || ""}</div>`;

  /* Layout */
  root.innerHTML = `<input type="search" placeholder="Search projects" aria-label="Search projects" autocomplete="off">
    <div class="work-hints" aria-label="Search suggestions"></div>
    <nav class="work-tiles" aria-label="Categories"></nav>
    <label class="work-kind">Type <select></select></label>
    <div class="work-grid"></div><dialog class="work-dialog"></dialog>`;
  const [search, hints, nav, label, grid, dialog] = root.children;
  const kind = label.querySelector("select");
  let category = "All";
  let expanded = false;
  let autoSelected = false;
  let lastTrigger = null;

  /* Auto select */
  function findTarget(word) {
    const w = word.trim().toLowerCase();
    if (!w) return null;
    for (const [cat, list] of Object.entries(SEARCH_WORDS)) {
      if (list.some((x) => x.toLowerCase() === w)) return { cat, kind: (PROJECT_KINDS[cat] || []).find((k) => k.toLowerCase() === w) };
    }
    const byName = names.find((n) => n !== "All" && n.toLowerCase() === w);
    if (byName) return { cat: byName };
    for (const n of names) {
      const k = (PROJECT_KINDS[n] || []).find((x) => x.toLowerCase() === w);
      if (k) return { cat: n, kind: k };
    }
    return null;
  }

  function choose(cat, kindValue, fromSearch) {
    category = cat;
    autoSelected = !!fromSearch;
    if (names.indexOf(cat) >= FEATURED_TILES) expanded = true;
    const hasKind = kindValue && projects.some((p) => p.category === cat && p.kind === kindValue);
    render(hasKind ? kindValue : "");
  }

  function autoSelect(word) {
    const t = findTarget(word);
    if (t) choose(t.cat, t.kind, true);
    return !!t;
  }

  /* Render */
  function renderHints() {
    const rows = [];
    if (history.length) rows.push(hintRow("Recent", history, '<button type="button" class="work-hint-clear" data-clear-history>Clear</button>'));
    rows.push(hintRow("Frequently searched", FREQUENT_SEARCHES));
    hints.innerHTML = rows.join("");
  }

  function show() {
    const q = search.value.trim().toLowerCase();
    const list = projects
      .filter((p) => `${p.title} ${p.summary} ${p.role} ${p.category} ${p.kind} ${(p.tech || []).join(" ")} ${(SEARCH_WORDS[p.category] || []).join(" ")}`.toLowerCase().includes(q))
      .filter((p) => category === "All" || (p.category === category && (!kind.value || p.kind === kind.value)));
    grid.innerHTML = list.map(card).join("") || '<p class="work-empty">Nothing here yet. Try All or a different search.</p>';
  }

  function kindOptions(selected) {
    const none = '<option value="">All types</option>';
    if (category === "All") {
      return none + names.filter((n) => PROJECT_KINDS[n])
        .map((n) => `<optgroup label="${esc(n)}">${PROJECT_KINDS[n].map((k) => `<option value="${esc(n)}::${esc(k)}">${esc(k)}</option>`).join("")}</optgroup>`).join("");
    }
    return none + (PROJECT_KINDS[category] || []).map((k) => `<option value="${esc(k)}"${k === selected ? " selected" : ""}>${esc(k)}</option>`).join("");
  }

  function render(kindValue) {
    const open = expanded || names.indexOf(category) >= FEATURED_TILES;
    nav.innerHTML = (open ? names : names.slice(0, FEATURED_TILES)).map((n) => tile(n, category)).join("") + tile(open ? "Less" : "More", category);
    label.hidden = category !== "All" && !PROJECT_KINDS[category];
    kind.innerHTML = kindOptions(kindValue);
    show();
  }

  /* Detail dialog */
  function openProject(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    dialog.innerHTML = `<img src="${esc(art(p))}" data-fb="${esc(p.category || "All")}" alt=""><h2>${esc(p.title)}</h2><p>${esc(p.description || p.summary)}</p><p>${esc((p.tech || []).join(", "))}</p>
      ${gallery(p)}
      <div class="work-actions">${visit(p)}<button type="button" data-close>Close</button></div>`;
    if (!dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }
    dialog.scrollTop = 0;
    setHash(p.id);
  }

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
    setHash(null);
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  });

  /* Images that fail to load fall back to the drawn tile, or disappear from a gallery */
  root.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || img.dataset.failed) return;
    img.dataset.failed = "1";
    if (img.closest(".work-gallery")) return img.remove();
    const fallback = drawn[img.dataset.fb] || drawn.All;
    if (fallback) img.src = fallback;
  }, true);

  /* Events */
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || dialog.contains(b)) return;
    const d = b.dataset;
    if (d.cat) {
      if (autoSelected) search.value = "";
      autoSelected = false;
      if (d.cat === "More") expanded = true;
      else if (d.cat === "Less") { expanded = false; category = "All"; }
      else category = d.cat;
      render();
      const next = d.cat === "More" ? "Less" : d.cat === "Less" ? "More" : d.cat;
      const target = nav.querySelector(`[data-cat="${CSS.escape(next)}"]`);
      if (target) target.focus({ preventScroll: true });
    }
    if (d.hint) {
      search.value = d.hint;
      remember(d.hint);
      if (!autoSelect(d.hint)) show();
    }
    if ("clearHistory" in d) {
      history = [];
      saveHistory();
      renderHints();
    }
    if (d.open) {
      lastTrigger = b;
      openProject(d.open);
    }
    if (d.star) {
      if (starred.has(d.star)) starred.delete(d.star); else starred.add(d.star);
      show();
      const again = grid.querySelector(`[data-star="${CSS.escape(d.star)}"]`);
      if (again) again.focus({ preventScroll: true });
    }
  });

  search.addEventListener("input", () => {
    const text = search.value;
    const t = findTarget(text);
    if (t && (t.cat !== category || autoSelected === false)) choose(t.cat, t.kind, true);
    else if (!text.trim() && autoSelected) { category = "All"; autoSelected = false; render(); }
    else show();
  });
  search.addEventListener("change", () => remember(search.value));

  kind.addEventListener("change", () => {
    if (category === "All" && kind.value) {
      const [cat, k] = kind.value.split("::");
      choose(cat, k, false);
    } else {
      show();
    }
  });

  /* Init */
  renderHints();
  render();
  openProject(decodeURIComponent(location.hash.slice(1)));
}
