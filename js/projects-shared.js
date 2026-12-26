/* projects-shared.js: small helpers for the Projects page */
function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setHash(id) {
  const base = location.pathname + location.search;
  history.replaceState(null, "", id ? `${base}#${encodeURIComponent(id)}` : base);
}
