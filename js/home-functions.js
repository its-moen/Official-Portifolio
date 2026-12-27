/* home-functions.js */

function initCustomCursor() {
  if (!isFinePointer()) return;
  document.body.classList.add("has-custom-cursor");
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let ringX = window.innerWidth / 2, ringY = window.innerHeight / 2;
  let mouseX = ringX, mouseY = ringY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });
  (function loop() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(loop);
  })();
  document.addEventListener("mouseover", (e) => {
    ring.classList.toggle("is-hover", !!e.target.closest("a, button, [data-cursor='hover']"));
  });
}

function buildMobileMenu(links) {
  const rows = [...links]
    .map((l, i) => `
      <a class="mm-link" href="${l.getAttribute("href")}" data-nav="${l.dataset.nav}">
        <span class="mm-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="mm-label">${l.textContent.trim()}</span>
        <span class="mm-arrow">${icon("arrow")}</span>
      </a>`)
    .join("");
  const socials = SOCIALS.filter((s) => s.icon !== "pin")
    .map((s) => `<a class="mm-social social-${s.icon}" href="${s.href}" aria-label="${s.label}">${icon(s.icon)}</a>`)
    .join("");
  const menu = document.createElement("div");
  menu.className = "mobile-menu";
  menu.id = "mobileMenu";
  menu.setAttribute("aria-hidden", "true");
  menu.setAttribute("inert", "");
  menu.innerHTML = `
    <div class="mm-top"><span class="mm-brand"><svg class="mm-logo" viewBox="0 0 64 64" aria-hidden="true"><defs><mask id="logoMaskMenu"><rect width="64" height="64" fill="#fff"/><path fill="#000" transform="translate(32 32) scale(1.12) translate(-32 -32)" d="M14 49V15h9.5L32 30l8.5-15H50v34h-8.5V29.5L34 42h-4l-7.5-12.5V49z"/></mask></defs><rect width="64" height="64" rx="15" fill="currentColor" mask="url(#logoMaskMenu)"/></svg>Portfolio</span><button type="button" class="mm-close" aria-label="Close menu"></button></div>
    <nav class="mm-nav" aria-label="Main menu">${rows}</nav>
    <div class="mm-foot">
      <h2>Let&rsquo;s connect</h2>
      <div class="mm-socials">${socials}</div>
      <p class="mm-loc">Kampala, Uganda</p>
    </div>`;
  document.body.appendChild(menu);
  return menu;
}

function initHeaderAndNav() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  const links = nav.querySelectorAll(".nav-link");

  const onScroll = () => { if (!document.body.classList.contains("menu-open")) header.classList.toggle("is-scrolled", window.scrollY > 12); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menu = buildMobileMenu(links);
  const stage = document.getElementById("pageStage");
  const menuLinks = menu.querySelectorAll(".mm-link");
  const phone = window.matchMedia("(max-width: 760px)");
  const SPAN = 0.55;
  let savedY = 0;
  let closeTimer = 0;
  let isOpen = false;
  let gesture = null;

  if (stage && !stage.querySelector(".stage-veil")) {
    const veil = document.createElement("button");
    veil.type = "button";
    veil.className = "stage-veil";
    veil.setAttribute("aria-label", "Close menu");
    veil.addEventListener("click", () => setMenu(false));
    stage.appendChild(veil);
  }

  function prepare() {
    clearTimeout(closeTimer);
    if (!document.body.classList.contains("menu-open")) {
      savedY = window.scrollY;
      document.body.classList.add("menu-open");
      if (stage) {
        stage.style.setProperty("--sy", savedY + "px");
        stage.classList.add("is-3d");
        void stage.offsetWidth;
      }
    }
    const current = [...links].find((l) => l.classList.contains("is-active"));
    menuLinks.forEach((m) => m.classList.toggle("is-current", !!current && m.dataset.nav === current.dataset.nav));
    menu.classList.add("is-open");
    menu.removeAttribute("inert");
    menu.setAttribute("aria-hidden", "false");
  }

  function settleOpen() {
    isOpen = true;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    if (stage) stage.classList.add("is-open");
  }

  function settleClosed() {
    isOpen = false;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    menu.classList.remove("is-open");
    menu.setAttribute("inert", "");
    menu.setAttribute("aria-hidden", "true");
    if (stage) stage.classList.remove("is-open");
    closeTimer = setTimeout(() => {
      if (stage) {
        stage.classList.remove("is-3d");
        stage.style.removeProperty("--sy");
      }
      document.body.classList.remove("menu-open");
      window.scrollTo({ top: savedY, behavior: "instant" });
    }, stage ? 860 : 0);
  }

  function setMenu(open) {
    if (open === isOpen) return;
    if (open) {
      prepare();
      requestAnimationFrame(settleOpen);
      setTimeout(() => menuLinks[0].focus({ preventScroll: true }), 350);
    } else {
      settleClosed();
      toggle.focus({ preventScroll: true });
    }
  }

  toggle.addEventListener("click", () => setMenu(!isOpen));
  menu.querySelector(".mm-close").addEventListener("click", () => setMenu(false));
  menuLinks.forEach((l) =>
    l.addEventListener("click", (e) => {
      const href = l.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        setMenu(false);
        const target = document.querySelector(href);
        setTimeout(() => target && target.scrollIntoView({ behavior: "smooth" }), 900);
      }
    })
  );
  document.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") return setMenu(false);
    if (e.key !== "Tab") return;
    const items = [...menu.querySelectorAll("button, a")];
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  links.forEach((l) => l.addEventListener("click", () => setMenu(false)));

  /* Swipe */
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  function blocked(el) {
    if (!el || !el.closest) return true;
    if (el.closest("select, dialog, [data-no-swipe]")) return true;
    if (el.closest("input, textarea") && el === document.activeElement) return true;
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const o = getComputedStyle(n).overflowX;
      if ((o === "auto" || o === "scroll") && n.scrollWidth > n.clientWidth + 2) return true;
    }
    return false;
  }

  function paint(p) {
    stage.style.transform = `perspective(1300px) translate3d(${-84 * p}%,0,${-260 * p}px) rotateY(${30 * p}deg)`;
    stage.style.borderRadius = 28 * p + "px";
    stage.style.boxShadow = `24px 24px 70px rgba(0,0,0,${0.55 * p})`;
  }

  function clearPaint() {
    stage.style.transition = "";
    void stage.offsetWidth;
    stage.style.transform = "";
    stage.style.borderRadius = "";
    stage.style.boxShadow = "";
  }

  if (stage) {
    document.addEventListener("touchstart", (e) => {
      if (!phone.matches || e.touches.length !== 1 || blocked(e.target) || document.querySelector("dialog[open]")) { gesture = null; return; }
      const t = e.touches[0];
      gesture = { x: t.clientX, y: t.clientY, px: t.clientX, pt: performance.now(), v: 0, mode: "wait", wasOpen: isOpen, p: isOpen ? 1 : 0 };
    }, { passive: true });

    document.addEventListener("touchmove", (e) => {
      if (!gesture) return;
      const t = e.touches[0];
      const dx = t.clientX - gesture.x;
      const dy = t.clientY - gesture.y;
      if (gesture.mode === "wait") {
        if (Math.hypot(dx, dy) < 10) return;
        const sideways = Math.abs(dx) > Math.abs(dy) * 1.3;
        const right = gesture.wasOpen ? dx > 0 : dx < 0;
        if (!sideways || !right) { gesture = null; return; }
        gesture.mode = "drag";
        if (!gesture.wasOpen) prepare();
        stage.style.transition = "none";
      }
      if (e.cancelable) e.preventDefault();
      const now = performance.now();
      gesture.v = (t.clientX - gesture.px) / Math.max(1, now - gesture.pt);
      gesture.px = t.clientX;
      gesture.pt = now;
      const span = window.innerWidth * SPAN;
      gesture.p = gesture.wasOpen ? 1 - clamp(dx / span, 0, 1) : clamp(-dx / span, 0, 1);
      paint(gesture.p);
    }, { passive: false });

    const endGesture = () => {
      if (!gesture || gesture.mode !== "drag") { gesture = null; return; }
      const { p, v, wasOpen } = gesture;
      gesture = null;
      const goOpen = wasOpen ? !(p < 0.65 || v > 0.6) : (p > 0.35 || v < -0.6);
      clearPaint();
      if (goOpen) settleOpen();
      else settleClosed();
    };
    document.addEventListener("touchend", endGesture);
    document.addEventListener("touchcancel", endGesture);
  }

  const sectionIds = ["home", "projects", "contact"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === entry.target.id));
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

function initSectionDotNav() {
  const dots = document.querySelectorAll(".section-nav button");
  const targets = Array.from(dots).map((d) => document.getElementById(d.dataset.target)).filter(Boolean);

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        dots.forEach((d) => d.classList.toggle("is-active", d.dataset.target === entry.target.id));
      });
    },
    { rootMargin: "-40% 0px -40% 0px" }
  );
  targets.forEach((t) => spy.observe(t));
}

function initScrollProgress() {
  const fill = document.getElementById("scrollProgressFill");
  const update = () => {
    if (document.body.classList.contains("menu-open")) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function initRevealOnScroll() {
  const targets = document.querySelectorAll(".reveal-lines, .reveal-up, .reveal-morph");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  targets.forEach((t) => observer.observe(t));
}

function initHeroTyping() {
  const el = document.getElementById("heroTyping");
  let phraseIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const current = HERO_PHRASES[phraseIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) { deleting = true; setTimeout(tick, 1600); return; }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % HERO_PHRASES.length; }
    }
    setTimeout(tick, deleting ? 30 : 55);
  }
  tick();
}

function initHeroParallax() {
  const figure = document.querySelector(".hero-figure");
  const photo = document.getElementById("heroPhoto");
  if (!figure || isCoarsePointer()) return;

  figure.addEventListener("mousemove", (e) => {
    const rect = figure.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    photo.style.transform = `scale(1.05) translate(${relX * -14}px, ${relY * -14}px)`;
  });
  figure.addEventListener("mouseleave", () => {
    photo.style.transform = "scale(1.02) translate(0,0)";
  });
}

function initSubscribeForm() {
  const form = document.getElementById("subscribeForm");
  const feedback = document.getElementById("formFeedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    if (!input.value) return;
    feedback.textContent = `Thanks! You're on the list at ${input.value}.`;
    form.reset();
    setTimeout(() => (feedback.textContent = ""), 4000);
  });
}
