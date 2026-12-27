/* protect.js: deterrents for saving images and capturing the screen. Settings: content/protection-settings.js */

function protectPageName() {
  return (location.pathname.split("/").pop() || "index.html").toLowerCase();
}

function protectIsField(el) {
  return !!(el && el.closest && el.closest("input, textarea, select, [contenteditable='true']"));
}

function protectProfile() {
  const canvas = document.getElementById("heroPhoto");
  if (!canvas || !canvas.dataset.src) return;
  const img = new Image();
  img.onload = () => {
    const ctx = canvas.getContext("2d");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
    if (PROTECTION.profileCanvas && PROTECTION.watermarkText) {
      ctx.save();
      ctx.globalAlpha = PROTECTION.watermarkOpacity;
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "#000";
      ctx.lineWidth = 1;
      const size = Math.max(16, Math.round(canvas.width / 14));
      ctx.font = "600 " + size + "px Inter, sans-serif";
      ctx.rotate(-0.42);
      for (let y = -canvas.width; y < canvas.height + canvas.width; y += size * 3) {
        for (let x = -canvas.width; x < canvas.width * 2; x += size * 7) {
          ctx.fillText(PROTECTION.watermarkText, x, y);
          ctx.strokeText(PROTECTION.watermarkText, x, y);
        }
      }
      ctx.restore();
    }
    canvas.removeAttribute("data-src");
  };
  img.src = canvas.dataset.src;
}

function initProtect() {
  const page = protectPageName();
  const root = document.documentElement;
  protectProfile();

  if (PROTECTION.imagesNoSave) {
    root.classList.add("no-save");
    document.addEventListener("dragstart", (e) => { if (e.target.closest && e.target.closest("img, canvas, svg")) e.preventDefault(); });
    document.addEventListener("contextmenu", (e) => { if (e.target.closest && e.target.closest("img, canvas, .work-card, .hero-figure")) e.preventDefault(); });
  }
  if (PROTECTION.noContextMenuPages.includes(page)) {
    document.addEventListener("contextmenu", (e) => { if (!protectIsField(e.target)) e.preventDefault(); });
  }
  if (PROTECTION.noSelectPages.includes(page)) root.classList.add("no-select");
  if (PROTECTION.blockPrint) root.classList.add("no-print");

  document.addEventListener("keydown", (e) => {
    const key = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (PROTECTION.blockSaveKeys && mod && (key === "s" || key === "p")) e.preventDefault();
    if (PROTECTION.blockDevtoolsKeys && (key === "f12" || (mod && e.shiftKey && ["i", "j", "c"].includes(key)) || (mod && key === "u"))) e.preventDefault();
  });

  if (!PROTECTION.screenshotPages.includes(page)) return;

  const shield = document.createElement("div");
  shield.className = "shield";
  shield.setAttribute("aria-hidden", "true");
  shield.innerHTML = "<span>" + PROTECTION.shieldMessage + "</span>";
  document.body.appendChild(shield);
  let timer = 0;
  const show = (ms) => {
    shield.classList.add("is-on");
    clearTimeout(timer);
    if (ms) timer = setTimeout(hide, ms);
  };
  const hide = () => { if (document.hasFocus() && !document.hidden) shield.classList.remove("is-on"); };

  document.addEventListener("keyup", (e) => {
    if (e.key === "PrintScreen") {
      try { navigator.clipboard.writeText("").catch(() => {}); } catch (err) {}
      show(PROTECTION.hideOnPrintScreenMs);
    }
  });
  document.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    if ((e.metaKey && e.shiftKey && ["3", "4", "5", "s"].includes(k)) || (e.shiftKey && e.metaKey && ["3", "4", "5"].includes(e.key))) show(PROTECTION.hideOnPrintScreenMs);
    if (e.key === "PrintScreen") show(PROTECTION.hideOnPrintScreenMs);
  });
  if (PROTECTION.hideOnBlur) {
    window.addEventListener("blur", () => show(0));
    window.addEventListener("focus", () => { clearTimeout(timer); shield.classList.remove("is-on"); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) show(0); else hide(); });
  }
}
