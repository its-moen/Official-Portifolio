/* projects.js: Projects page, category tiles, search, type filter, card grid and detail dialog */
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
  const images = Object.fromEntries(categories.map(([name, bg, ink]) => [name, "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="${bg}"/><g fill="none" stroke="#fff" stroke-width="3" opacity=".7">${ink}</g></svg>`)]));
  Object.assign(images, TILE_PHOTOS);
  images.More = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="#334155"/><path d="M80 30v40M60 50h40" fill="none" stroke="#fff" stroke-width="4"/></svg>');
  images.Less = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100"><rect width="160" height="100" fill="#334155"/><path d="M60 54l20-20 20 20" fill="none" stroke="#fff" stroke-width="4"/></svg>');
  const suggestions = Object.values(SEARCH_WORDS).flat().map((w) => `<option value="${esc(w)}"></option>`).join("");
  const starred = new Set();

  /* Templates */
  const options = (items, selected) => items.map((i) => `<option${i === selected ? " selected" : ""}>${esc(i)}</option>`).join("");
  const art = (p) => p.image || images[p.category] || images.All;
  const visit = (p) => p.liveUrl
    ? `<a class="work-visit" href="${esc(p.liveUrl)}" target="_blank" rel="noopener">Visit</a>`
    : `<span class="work-soon">Link coming soon</span>`;
  const star = (p) => `<button type="button" data-star="${esc(p.id)}" aria-label="Star ${esc(p.title)}" aria-pressed="${starred.has(p.id)}">${starred.has(p.id) ? "\u2605" : "\u2606"}</button>`;
  const gallery = (p) => `<div class="work-gallery">${p.gallery && p.gallery.length
    ? p.gallery.map((src) => `<img src="${esc(src)}" alt="">`).join("")
    : "<span>Image 1</span><span>Image 2</span><span>Image 3</span>"}</div>`;
  const tile = (name, active) => `<button type="button" class="work-tile" data-cat="${esc(name)}" aria-pressed="${name === active}"><img src="${images[name] || images.More}" alt=""><span>${esc(name)}</span></button>`;
  const card = (p) => `<article class="work-card">
    <button type="button" data-open="${esc(p.id)}"><img src="${esc(art(p))}" alt=""><span>${esc(p.title)}</span></button>
    <p>${esc(p.role)}</p>
    <div class="work-actions">${visit(p)}${star(p)}</div>
  </article>`;

  /* Layout */
  root.innerHTML = `<input type="search" placeholder="Search projects" aria-label="Search projects" list="work-words">
    <datalist id="work-words">${suggestions}</datalist>
    <nav class="work-tiles" aria-label="Categories"></nav>
    <label class="work-kind">Type <select></select></label>
    <div class="work-grid"></div><dialog class="work-dialog"></dialog>`;
  const [search, , nav, label, grid, dialog] = root.children;
  const kind = label.querySelector("select");
  let category = "All";
  let expanded = false;
  let lastTrigger = null;

  /* Render */
  function show() {
    const q = search.value.trim().toLowerCase();
    const list = projects
      .filter((p) => `${p.title} ${p.summary} ${p.role} ${p.category} ${(SEARCH_WORDS[p.category] || []).join(" ")}`.toLowerCase().includes(q))
      .filter((p) => category === "All" || (p.category === category && (kind.value === "All kinds" || p.kind === kind.value)));
    grid.innerHTML = list.map(card).join("") || '<p class="work-empty">Nothing here yet. Try All or a different search.</p>';
  }

  function render() {
    const tiles = names.filter((n) => n !== "More");
    const open = expanded || tiles.indexOf(category) >= FEATURED_TILES;
    nav.innerHTML = (open ? tiles : tiles.slice(0, FEATURED_TILES)).map((n) => tile(n, category)).join("") + tile(open ? "Less" : "More", category);
    label.hidden = !PROJECT_KINDS[category];
    kind.innerHTML = options(["All kinds", ...(PROJECT_KINDS[category] || [])]);
    show();
  }

  /* Detail dialog */
  function openProject(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    dialog.innerHTML = `<img src="${esc(art(p))}" alt=""><h2>${esc(p.title)}</h2><p>${esc(p.description || p.summary)}</p><p>${esc((p.tech || []).join(", "))}</p>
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

  /* Events */
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || dialog.contains(b)) return;
    const d = b.dataset;
    if (d.cat) {
      if (d.cat === "More") expanded = true;
      else if (d.cat === "Less") { expanded = false; category = "All"; }
      else category = d.cat;
      render();
      const next = d.cat === "More" ? "Less" : d.cat === "Less" ? "More" : d.cat;
      const target = nav.querySelector(`[data-cat="${CSS.escape(next)}"]`);
      if (target) target.focus({ preventScroll: true });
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
  search.addEventListener("input", show);
  kind.addEventListener("change", show);

  /* Init */
  render();
  openProject(decodeURIComponent(location.hash.slice(1)));
}
