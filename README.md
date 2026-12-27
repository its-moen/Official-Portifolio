# Moen: Portfolio Site

A multi-page portfolio: `index.html` (home), `projects.html` (project browser), and `contact.html` (contact form). Plain HTML/CSS/JS, no build step, no framework: components are hand-rolled JS modules.

---

## Checkpoint 1: where the project stands

> See `CHECKPOINTS.md` for the running log of every checkpoint, including what's been explored and parked (like the admin/CMS panel test) versus what's actually merged here.

This README was written at **Checkpoint 1**, a deliberate save-point in the build. If something breaks later and you need to compare against a known-good state, this is what Checkpoint 1 includes:

- Home page fully built: hero, About, tech skill bars, services, featured-projects preview, "have an idea" CTA, "why work with me" accordion, footer.
- A page-wide animated particle background (`content/components/ParticleField.js`), sitting behind every page at `z-index:-1`.
- A component-per-file architecture under `content/components/`, each exporting render + init functions.
- A brand-new **Projects page** (`projects.html`): a master-detail browser (project list → detail pane).
- A brand-new **Contact page** (`contact.html`): a contact form (client-side only, see [Contact form](#contact-form-not-wired-to-a-backend-yet) below) plus direct contact info.
- Comments were stripped down to single-line section markers only (`/* HEADER */`, `<!-- Hero -->`, etc.): no explanatory prose comments anywhere in the code. If you're reading the source to learn from it, the file names and this README are the documentation; the code itself is deliberately bare.

**Both new pages are first-pass drafts awaiting your review**: layout and interaction are functional, but treat visual details as a starting point for another round of feedback, same as the home-page effects were.

If you make manual edits going forward, consider zipping the whole project folder before big changes and labeling it your own checkpoint (e.g. `checkpoint-2-manual-edits.zip`): that way there's always a clean fallback.

---

## Running it locally

This project uses native ES modules (`<script type="module">`), which **do not load over a plain `file://` double-click** in most browsers. You need a local server:

1. Open the project folder in VS Code.
2. Install the "Live Server" extension if you don't have it.
3. Right-click `index.html` → **Open with Live Server**.

Any other static server works too (`npx serve`, Python's `http.server`, etc.): it just can't be opened as a bare file.

---

## Project structure

```
index.html            Home page
projects.html         Projects page (master-detail browser)
contact.html          Contact page (form + direct info)

css/
  styles.css           Shared design tokens + styles used on every page
  projects.css          Projects-page-only styles
  contact.css           Contact-page-only styles

js/
  general-functions.js  Shared utilities (icons, animation helpers, pointer checks)
  home-functions.js     Home-page-specific behaviour (hero typing, parallax, nav scroll-spy...)
  site-shell.js          Shell behaviour shared by all 3 pages (particles, preloader, cursor, header, scroll progress)
  main.js                Home page entry point
  projects.js            Projects page entry point
  contact.js             Contact page entry point

content/
  site-data.js           All page content lives here: see "Editing content" below
  (images now live in the top-level assets/ folder, icons in logo/)
  components/             One reusable UI piece per file (see below)
```

### Components (`content/components/`)

Each file exports a `render...()` function (returns an HTML string) and, where the piece needs interactivity, an `init...()` function. Nothing here is page-specific: the same `ProjectCard.js` renderer is used on both the home page and the projects page, for example.

| File | What it renders |
|---|---|
| `TechBadge.js` | Hero tech-logo marquee + click-to-expand detail panel |
| `StatCounter.js` | About section's count-up stats |
| `SkillBar.js` | "My technologies" progress bars |
| `ServiceCard.js` | Service list cards |
| `ProjectCard.js` | Homepage project cards **and** the Projects page's list/detail views |
| `AccordionItem.js` | "Why work with me" accordion |
| `SocialLink.js` | Footer / contact-page social links |
| `ParticleField.js` | The page-wide background particle effect |
| `TendrilAccent.js` | **Not currently used anywhere.** An earlier hero-corner effect kept in the project in case you want to revisit it later. Safe to delete if you don't. |

---

## Editing content

Almost everything you'd want to change (copy, numbers, links) lives in **`content/site-data.js`**, not scattered across HTML. Open that file and edit the relevant array.

### Adding a project

This drives both the homepage's "Featured projects" preview and the full Projects page: one edit, both places update. Open `content/site-data.js`, find the `PROJECTS` array, and add a new object:

```js
{
  id: "my-new-project",              // unique, URL-safe (used in the projects.html link, e.g. projects.html#my-new-project)
  title: "My New Project",
  role: "React · Supabase",           // short tech line shown on the homepage card
  tone: "plum",                       // "plum" | "navy" | "amber": controls the card color
  image: "",                          // optional: "assets/my-project.jpg"
  year: "2026",
  priority: 20,                       // lower number shows first; the top three are the homepage Featured projects
  summary: "One sentence for quick reference.",
  description: "The longer paragraph shown on the Projects page detail pane.",
  tech: ["React", "Supabase", "Tailwind"],   // shown as chips on the detail pane
  liveUrl: "https://example.com",     // leave "" to show a "coming soon" state instead of a dead link
  repoUrl: "",                        // optional: leave "" to hide the "View source" button entirely
}
```

That's the whole process: no other file needs to change. New projects appear automatically on the Projects page (in array order: reorder entries to reorder the list). Give a project a `priority` number (lower shows first). The three projects with the lowest numbers become the homepage "Featured projects", and the Projects page follows the same order.

**Current status:** the array has 30 entries. The first 3 are the main projects (priority 1 to 3) and the other 27 are sample projects, two per category. Replace the sample titles, descriptions, tech, images and links with your real work.

### Editing everything else

| To change... | Edit this array in `content/site-data.js` |
|---|---|
| Hero tech-logo marquee | `TECH_LOGOS` |
| The click-to-expand tech detail panel | `TECH_DETAILS` |
| About section stats (5+ years, etc.) | `STATS` |
| "My technologies" skill bars | `SKILLS` |
| Service cards | `SERVICES` |
| "Why work with me" accordion | `WHY` |
| Footer / contact-page social links | `SOCIALS` |
| Hero's rotating typed phrases | `HERO_PHRASES` |

---

## Contact form: not wired to a backend yet

`contact.html`'s form currently validates client-side and shows a confirmation message, but **does not actually send an email anywhere**: there's no backend. Before this goes live, wire it to one of:

- A form service like Formspree, Web3Forms, or Getform (usually just an `action` URL + hidden fields, no server code needed).
- Your own small backend endpoint that sends mail via an email API (Resend, SendGrid, etc.).

The relevant code is the `submit` handler in `js/contact.js`: replace the fake success message with a real `fetch()` call to whichever service you pick.

---

## Known decisions / things worth knowing

- **The old hero-corner 3D cube and the tendril accent were both explored and set aside.** The page-wide `ParticleField` background is the current direction. `TendrilAccent.js` is still in the project, unused, in case you want to reconsider it.
- **`profile.png` is a placeholder.** Drop your real photo into `assets/` under that exact filename to replace it.
- **Nav scroll-spy on `index.html`:** the "Projects" and "Contact" nav links now point to the dedicated pages, but the homepage's own `#projects` and footer sections still exist for the on-page preview and still get scroll-spy highlighting as you scroll past them. This is intentional (the sections are still there), just worth knowing if the nav highlight behavior looks slightly different from a single-purpose nav.
- **ES modules require a local server**: see "Running it locally" above. This has caused confusion before (stale-cache symptoms that were actually a missing-server issue): if something "looks like the old version," check the browser console for module-loading errors first.
- **A MySQL-backed version is being considered** (see `CHECKPOINTS.md`) as a possible future direction alongside, or instead of, the headless-CMS path explored at Checkpoint 2. Not started: parked for later, same as the CMS thread.

---

## Suggested next steps

- Review `projects.html` and `contact.html` and give feedback: both are first drafts.
- Fill in the 20 placeholder projects (`project-04`-`project-23`) with real titles, descriptions, and links as they come in.
- Fill in real `liveUrl` / `repoUrl` / `image` values for each project once you have them.
- Connect the contact form to a real email service.
- Replace `profile.png` with your actual photo.


## Running locally
No server needed: double-click index.html or projects.html and it works. Live Server also works. 

## Skills
Skills live in SKILL_GROUPS in content/site-data.js as category > area > tools. level is 3 (Expert), 2 (Advanced) or 1 (Working). To add a tool, add its name to an area's tools list. To add an area or a whole group, copy an existing block. Group tones are plum, navy, amber or blue. The filter tabs build themselves from the groups.

## Projects page
projects.html shows category tiles, a search box with suggestions, a Type dropdown and a card grid. Click a card to open its details. Everything is driven by two files:

- content/site-data.js: the PROJECTS array. To add a project, append an object and give it a title (any project whose title contains "add a title" stays hidden), a category and a kind:

      {
        id: "my-new-project",
        category: "Websites",
        kind: "Portfolio web",
        title: "My new project",
        role: "React | Node.js",
        tone: "plum",
        image: "assets/my-new-project.jpg",
        gallery: ["assets/shot1.jpg", "assets/shot2.jpg"],
        year: "2026",
        priority: 20,
        summary: "One line used by search.",
        description: "The full story shown when the card is opened.",
        tech: ["React", "Node.js"],
        liveUrl: "https://example.com",
        repoUrl: "",
      },

  category must match a tile name exactly, and kind must be one of that category's Type options. Leave image empty to use the category tile art. Leave gallery empty to show three placeholder boxes.
- content/project-categories.js: the tile list, tile order (CATEGORY_PRIORITY), how many tiles show before More (FEATURED_TILES), the Type options per category (PROJECT_KINDS), search suggestions (SEARCH_WORDS) and photo tiles (TILE_PHOTOS).

A project can be opened directly with projects.html#its-id.

## Mobile menu (3D page push)
On phones (760px wide or less) the menu button, or a sideways swipe, pushes the page back in 3D and shows the menu. Swipe right to left to open, left to right to close. It works on every page and any page length, and the page returns to the exact spot you left. The menu links are copied automatically from the header nav, so nothing else needs editing.

To add a new page, copy an existing page's structure:
- wrap the particle canvas, header, main and footer in `<div class="page-stage" id="pageStage"><div class="stage-inner"> ... </div></div>`
- keep the header toggle button `<button class="nav-toggle" id="navToggle" ...>` and the `#mainNav` links
- load the same scripts as the other pages (general-functions, site-data, ParticleField, SocialLink, home-functions, site-shell) before the page's own script

Social icons use their company colours (Instagram uses its gradient) and glow on hover. Colours are the `.social-*` rules in css/styles.css.


## Category images, search and settings

### Category tile photos
Tiles are drawn with an icon by default. To use a photo, drop it in `assets/categories/` (landscape, about 16:10, 800x500 is plenty) and add a line in `content/project-categories.js`:

```js
const TILE_PHOTOS = {
  "Websites": "assets/categories/websites.jpg",
  "Mobile Apps": "assets/categories/mobile.jpg"
};
```

The key must match the category name exactly. If a photo is missing or fails to load, the drawn tile is shown instead.

### Project images
Put files in `assets/projects/`, then set `image` (card cover) and `gallery` (extra shots in the detail dialog) on the project in `content/site-data.js`:

```js
image: "assets/projects/shop-cover.jpg",
gallery: ["assets/projects/shop-1.jpg", "assets/projects/shop-2.jpg"],
```

Broken gallery images are removed and a broken cover falls back to the drawn tile.

### Categories and types
All in `content/project-categories.js`:
- `PROJECT_CATEGORIES`: `[name, colour, icon path]`. A project's `category` must match the name exactly.
- `CATEGORY_PRIORITY`: order of the tiles.
- `FEATURED_TILES`: tiles shown before "More" (the All tile counts as one).
- `PROJECT_KINDS`: the Type options per category. A project's `kind` must match exactly.
- `SEARCH_WORDS`: extra words that jump to a category when typed or clicked.
- `FREQUENT_SEARCHES`: the "Frequently searched" hints under the search box.

Picking a hint, typing an exact match, or choosing a Type selects the matching category automatically. Clearing the search returns to All.

### Search history
The "Recent" hints are stored in the visitor's browser (localStorage key `moen.searchHistory`, last 5). The Clear link removes them. Nothing is sent anywhere.

### Logo and tab icon
The M logo files live in the `logo/` folder: `favicon.svg` (tab icon), `favicon-32.png` and `apple-touch-icon.png` (phones). The nav and menu logos are inline SVGs in the page headers and in `buildMobileMenu` (`js/home-functions.js`). To change the letter, replace the path in the mask in each place. The tile colour is `#300F2B`.

### WhatsApp button
"Start a conversation" uses the class `btn-whatsapp` (official green `#25D366`). It links to `contact.html`; once your number is in `SOCIALS`, change its `href` to your `https://wa.me/...` link.


## Loading settings

Everything about loading lives in `content/loading-settings.js`, in one `LOADING` object (times in milliseconds):
- `skeletonMs`: how long the shimmering grey wireframe stays on a first visit or refresh (2500 = 2.5 seconds).
- `waitForAssets` and `maxWaitMs`: keep the wireframe until the page assets have loaded, but never longer than `maxWaitMs`.
- `shimmerMs` and `revealMs`: shimmer speed and how long the left to right reveal takes.
- `pageLoaderLeaveMs` and `pageLoaderHoldMs`: the purple loader when moving between pages (slide in, and how long it holds on the new page).
- `slogan`: the small light line under the page name on the purple loader.
- `pageNames`: the name shown for each page. Add a line here when you add a new page.

The wireframe shapes are the `page-skel` block near the top of each HTML page. Move between pages with the nav and you get the purple loader with the page name; open or refresh a page and you get the wireframe.

## Project cards and the header

Project cards on the Projects page are dark, with the image fading into the card (`css/projects.css`, `.work-card img` mask). Change `linear-gradient(#000 40%, transparent 100%)` to start the fade earlier or later, and the card colour `#1d141c` for a different dark. After scrolling, the header turns frosted; hover, focus or a click returns it to normal (`.site-header.is-scrolled` in `css/styles.css`).


## Folders for images and logos

- `assets/` holds every image: `assets/profile.png` (your photo), `assets/categories/` (category tile photos) and `assets/projects/` (project covers and galleries).
- `logo/` holds the icons: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`.

Paths in the code start with `assets/...` and `logo/...`.

## Protection settings

All restrictions are in `content/protection-settings.js` and run from `js/protect.js`. Each can be turned off with `false`, and the pages they apply to are listed by file name.

- **Profile photo:** drawn onto a canvas with a faint repeating watermark (`watermarkText`, `watermarkOpacity`). There is no image tag, so no right-click save, drag, long-press save, or "open image in new tab". A screenshot of it still carries the watermark.
- **Images and cards:** no right-click, drag or long-press save (`imagesNoSave`).
- **Home page:** text cannot be selected (`noSelectPages`), right-click is off (`noContextMenuPages`), and the whole page is hidden behind a plain shield when the window loses focus or the tab is hidden (`hideOnBlur`), when Print Screen is pressed, or when the Mac screenshot keys are used (`hideOnPrintScreenMs`). The Windows snipping tool (Win+Shift+S) takes focus from the page, so it triggers the shield too.
- **All pages:** printing shows a blank page (`blockPrint`), and Ctrl or Cmd + S, P, U and the developer tool shortcuts are blocked.

### What this cannot do
A website cannot truly stop a screenshot or screen recording. A phone's own screenshot buttons, a camera pointed at the screen, OS level screen recording, and anyone who opens the browser menu or disables JavaScript are all outside what a page can see or block. These settings deter casual saving and copying and make a stolen image carry your watermark. For real protection of your photo, publish a smaller, pre-watermarked copy (about 600px wide) as `assets/profile.png` and keep the original private.
