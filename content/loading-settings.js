/* LOADING SETTINGS: every loading related value lives here. Times are in milliseconds. */
var LOADING = {
  skeletonMs: 2500,
  maxWaitMs: 6000,
  waitForAssets: true,
  shimmerMs: 1600,
  revealMs: 1100,
  pageLoaderLeaveMs: 650,
  pageLoaderHoldMs: 900,
  slogan: "Affinity to deliver beyond expectations",
  pageNames: { "index.html": "Home", "projects.html": "Projects", "contact.html": "Contact" }
};
(function () {
  var s = document.documentElement.style;
  s.setProperty("--shimmer-ms", LOADING.shimmerMs + "ms");
  s.setProperty("--reveal-ms", LOADING.revealMs + "ms");
  s.setProperty("--leave-ms", LOADING.pageLoaderLeaveMs + "ms");
})();
