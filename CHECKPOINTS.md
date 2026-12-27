# Checkpoint Log

A running record of major save-points in this project. Use this to know what "backtrack to checkpoint N" means at any point in the conversation.

---

## Checkpoint 3: Moen rename, bare-comment pass, 23-project roster ✅ *(active)*

Built on top of Checkpoint 1. Changes:

- **Renamed the site from Kezia to Moen** throughout: titles, meta descriptions, hero heading, footer copyright, contact email, social handles. This portfolio is now Moen's.
- **Photo path reverted to `content/images/profile.png`** (was briefly `profile1.png` at Checkpoint 1).
- **All explanatory comments stripped.** Every file now carries only bare section-marker comments: `/* HEADER */`-style one-liners in CSS/JS, `<!-- Hero -->`-style one-liners in HTML. No JSDoc, no inline explanations, no prose. Intentional, for sharing the code as a learning example: minimal noise, file names and README carry the explanation instead.
- **`PROJECTS` expanded from 3 to 23 entries**, plus a new `featured` boolean field so the homepage teaser grid can show a handful (currently the original 3) while the full Projects page lists all 23. The 20 new entries (`project-04`-`project-23`) are empty placeholders: see README → "Adding a project" for exactly which fields to fill in and where links go.
- Projects and Contact pages carried forward unchanged in structure/behavior, just re-themed to Moen.

**Noted but not started:** a MySQL-backed version is under consideration (Workbench mentioned) as a possible alternative or complement to the Checkpoint 2 headless-CMS direction. Nothing built yet: parked here so it isn't lost, same treatment as Checkpoint 2.

**Patch (post-deploy bug fixes):**
- Fixed a white-text bug on the Projects page list: `.tone-plum`/`.tone-navy` were defined as bare global classes for the Service cards, which leaked onto anything else reusing those class names. Now scoped to `.service-card.tone-plum` etc.
- Fixed the Projects page footer missing its "Let's connect" social links (`projects.js` never rendered them; `main.js` and `contact.js` did).
- Added inline positioning as a safety net directly on `<canvas id="pageParticles">` in all three pages, so it can never render at its raw pixel size (which was inflating page height dramatically) if the external stylesheet is slow to apply.
- Hid the hero's decorative blob shape below the mobile breakpoint (it had no reliable box to sit in once the layout stacks, causing it to render as a hard, unblurred shape overlapping the hero heading).
- Scaled the particle background down on narrow viewports (fewer, smaller, dimmer particles) so it reads as ambient texture rather than visual noise on small screens.
- Hardened the Projects page's list/detail grid against squeeze artifacts on unexpectedly narrow viewports.
- Replaced the breakpoint-specific `.hero-blob{ display:none }` patch with structural containment on `.hero-figure` (`overflow:hidden`, `contain:layout paint`, `isolation:isolate`), so no decorative shape inside it can ever paint outside its box at any viewport size, rather than hiding one shape at one breakpoint.
- Removed `.hero-blob` entirely (HTML, CSS, and its JS parallax hook) rather than continuing to fight its edge cases; the photo now gets slightly more width to fill the space it leaves behind.
- Fixed the hero buttons ("Let's Work" / "Download CV") stretching full-width and looking elongated on mobile: `.hero-actions` was using `align-items:stretch` in its mobile column layout, now `flex-start` so buttons stay sized to their own content.
- **Redid the mobile hero layout.** Previously the photo sat in its own full-width block above a large stack of text, leaving a tall gap if the photo failed to render and never actually reading as "paired" with the heading. Rewired `.hero-inner` into a named-area CSS grid on mobile only (desktop's 2-column layout is untouched): a small circular photo now sits directly beside the role/heading text, with the paragraph, buttons, and tech marquee continuing full-width below. No HTML changes were needed, only `.hero-copy{ display:contents }` plus grid-area assignments on its existing children.
- Added device safe-area padding (`env(safe-area-inset-*)`) to `.wrap` (left/right) and the bottom scroll-progress bar, so content and UI never sit flush against a notch, rounded corner, or home-indicator area on supporting devices.

---

## Checkpoint 1: multi-page base

The `moen-portfolio` project as documented in `README.md`: home page, Projects page, Contact page, page-wide particle background, component-per-file architecture, all content hardcoded in `content/site-data.js`.

This was the working base Checkpoint 3 was built on top of.

---

## Checkpoint 2: admin/CMS exploration 🧪 *(parked, not merged)*

A standalone proof-of-concept, delivered as a single React artifact (`admin-demo.jsx`), **not merged into the real site**. It tested whether a lightweight admin panel (add/edit/delete projects, changes reflected instantly on a public view) feels good to use, before committing to a real integration.

What it showed:
- The edit → save → see it live loop feels fast and simple.
- No authentication was built (intentional, for this test): the real version needs access control before it touches the live site.
- Decided direction (from the earlier discussion): a headless CMS (Sanity/Contentful) for project content, plus a separate lightweight analytics tool (Plausible/Fathom) for stats: both addable independently of each other and of Checkpoint 1, without disrupting it.

**Status:** parked. Nothing from this checkpoint has touched `moen-portfolio` yet. To resume, the next steps would be: (1) finish approving Checkpoint 1's `projects.html`/`contact.html`, (2) set up a Sanity (or Contentful) project and content schema matching `PROJECTS` in `site-data.js`, (3) swap `projects.js`'s local-array read for a fetch from the CMS, (4) separately add an analytics script for stats.

---

*When a new checkpoint is created, add it above this line rather than replacing older entries: the point of this log is that nothing gets forgotten.*


## Checkpoint 4: Projects, skills, menu and socials
Projects page rebuilt from the Projects preview 2.1 design with two sample projects per category and Featured chosen by priority; 3D page push mobile menu with swipe; hover glow and company colour social icons (WhatsApp, LinkedIn logos, Instagram gradient); Have an idea block on the Projects page. Projects page design: category tiles, search with suggestions, Type dropdown, sharp card grid and a detail dialog. Scripts converted to plain scripts so pages work when opened from disk. Home Skills section regrouped into filterable categories.

## Checkpoint 5: Search hints, logo and WhatsApp
Shimmering grey hint rows under the search (Recent and Frequently searched), no search dropdown, search history in localStorage, auto-select of category from hints, typing and Type, M cutout logo and favicon, official WhatsApp green CTA, image folders and README guide for category and project images.

## Checkpoint 6: Loading, card fade, frosted header
Shimmering grey wireframe on first visit (2.5s, set in content/loading-settings.js) replaces the old letter preloader. Moving between pages shows the full purple loader with the page name and the slogan in small light text. Projects page cards: individual neumorphic shadows, sharp corners, larger image fading into a dark detail area with white text. Header turns frosted on scroll and returns to normal on hover, focus or click.

## Checkpoint 7: Folders and protection
Images moved to `assets/`, icons to `logo/`. Profile photo is drawn on a watermarked canvas (no image tag to save). Protection settings in `content/protection-settings.js`: no right-click, drag, selection or print; save and developer shortcuts blocked; the Home page is covered by a shield on window blur, tab hide and screenshot keys. Real limits are listed in the README.

## To check after deploy (real devices)
- iPhone Safari and Android Chrome: open and close the 3D menu with the button, with a swipe, and by tapping the pushed back page
- Scroll deep into the home page, open the menu, close it: the page must return to the same spot
- Address bar showing and hiding while the menu opens
- Typing in the contact form with the keyboard open, then swiping
- Landscape orientation
- Hover glow and colours on the social icons, Instagram gradient visible
- Replace the 27 sample projects and the IoT placeholder with real content
