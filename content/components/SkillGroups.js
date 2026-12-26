/* SkillGroups.js */
const LEVEL_LABELS = { 3: "Expert", 2: "Advanced", 1: "Working" };

function renderSkillTabs() {
  const tabs = [["all", "All"], ...SKILL_GROUPS.map((g) => [g.id, g.label])];
  return tabs
    .map(([id, label], i) => `<button type="button" class="skill-tab" data-group="${id}" aria-pressed="${i === 0}" data-cursor="hover">${label}</button>`)
    .join("");
}

function renderSkillGroup(g) {
  const areas = g.areas
    .map((a) => {
      const dots = [1, 2, 3].map((n) => `<i class="lvl-dot${n <= a.level ? " is-on" : ""}"></i>`).join("");
      const tools = a.tools.map((t) => `<span class="tech-chip">${t}</span>`).join("");
      return `
        <div class="skill-area">
          <div class="skill-area-head">
            <h4>${a.name}</h4>
            <span class="skill-level" aria-label="${LEVEL_LABELS[a.level]}">${dots}<span>${LEVEL_LABELS[a.level]}</span></span>
          </div>
          <div class="tech-chip-row">${tools}</div>
        </div>`;
    })
    .join("");
  return `
    <article class="skill-card tone-${g.tone}" data-group="${g.id}">
      <header>
        <h3>${g.label}</h3>
        <p>${g.blurb}</p>
      </header>
      ${areas}
    </article>`;
}

function initSkillGroups(tabsEl, gridEl) {
  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".skill-tab");
    if (!tab) return;
    const group = tab.dataset.group;
    tabsEl.querySelectorAll(".skill-tab").forEach((t) => t.setAttribute("aria-pressed", String(t === tab)));
    gridEl.classList.toggle("is-single", group !== "all");
    gridEl.querySelectorAll(".skill-card").forEach((card) => {
      card.hidden = group !== "all" && card.dataset.group !== group;
    });
  });
}
