/* loader.js: first visit skeleton and page to page purple loader. Settings: content/loading-settings.js */

function loaderPageKey(url) {
  const name = (url.pathname.split("/").pop() || "index.html").toLowerCase();
  return name;
}

function initLoader() {
  const skel = document.getElementById("pageSkel");
  const pl = document.getElementById("pageLoader");
  const arrival = document.documentElement.classList.contains("nav-arrival");
  const hold = arrival ? LOADING.pageLoaderHoldMs : LOADING.skeletonMs;
  const minWait = Math.max(0, hold - performance.now());
  const loaded = new Promise((resolve) => {
    if (!LOADING.waitForAssets || document.readyState === "complete") return resolve();
    window.addEventListener("load", resolve, { once: true });
    setTimeout(resolve, Math.max(0, LOADING.maxWaitMs - performance.now()));
  });
  const minimum = new Promise((resolve) => setTimeout(resolve, minWait));
  Promise.all([minimum, loaded]).then(() => {
    if (arrival && pl) {
      pl.classList.add("is-exit");
      setTimeout(() => document.documentElement.classList.remove("nav-arrival"), 1000);
    }
    if (skel) skel.classList.add("is-done");
  });

  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin && url.protocol !== "file:") return;
    const key = loaderPageKey(url);
    if (!LOADING.pageNames[key] || key === loaderPageKey(location)) return;
    e.preventDefault();
    try { sessionStorage.setItem("moen.nav", "1"); } catch (err) {}
    pl.querySelector(".pl-name").textContent = LOADING.pageNames[key];
    pl.querySelector(".pl-slogan").textContent = LOADING.slogan;
    pl.classList.remove("is-exit");
    pl.classList.add("is-cover");
    setTimeout(() => { location.href = a.href; }, LOADING.pageLoaderLeaveMs + 350);
  });

  window.addEventListener("pageshow", (e) => {
    if (e.persisted && pl) pl.classList.remove("is-cover");
  });
}
