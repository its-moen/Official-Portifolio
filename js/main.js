/* main.js: home page entry point (plain script, works from file://). */

document.addEventListener("DOMContentLoaded", () => {
  initSiteShell();
  renderContent();

  initSectionDotNav();
  initHeroTyping();
  initHeroParallax();
  initSubscribeForm();

  initTechBadges(document.getElementById("techTrack"), document.getElementById("techDetail"));
  initStatCounters(document.getElementById("statGrid"));
  initSkillGroups(document.getElementById("skillTabs"), document.getElementById("skillGrid"));
  initAccordion(document.getElementById("accordion"));
  initProjectTilt(document.getElementById("projectGrid"), { skip: isCoarsePointer() });
});

function renderContent() {
  const track = document.getElementById("techTrack");
  track.innerHTML = [...TECH_LOGOS, ...TECH_LOGOS].map(renderTechBadge).join("");
  document.getElementById("techDetailSlot").innerHTML = renderTechDetailPanel();

  document.getElementById("statGrid").innerHTML = STATS.map(renderStat).join("");
  document.getElementById("skillTabs").innerHTML = renderSkillTabs();
  document.getElementById("skillGrid").innerHTML = SKILL_GROUPS.map(renderSkillGroup).join("");
  document.getElementById("serviceList").innerHTML = SERVICES.map(renderServiceCard).join("");
  document.getElementById("projectGrid").innerHTML = getFeaturedProjects(PROJECTS).map(renderProjectCard).join("");
  document.getElementById("accordion").innerHTML = WHY.map(renderAccordionItem).join("");
  document.getElementById("footerConnect").insertAdjacentHTML(
    "beforeend",
    SOCIALS.map(renderSocialLink).join("")
  );
}
