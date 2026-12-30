/* PROJECT CATEGORIES: [name, tile colour, icon path]. To use a photo instead of the drawn tile, add the name to TILE_PHOTOS. */
const PROJECT_CATEGORIES = [
  ["All", "#2446d8", '<path d="M50 14h24v20H50zM86 14h24v20H86zM50 42h24v20H50zM86 42h24v20H86z"/>'],
  ["Websites", "#0f6b57", '<path d="M45 14h70v50H45zM45 26h70" />'],
  ["POS, ERP & MRP", "#9a4d12", '<path d="M68 14h24v16H68zM40 48h24v16H40zM96 48h24v16H96zM80 30v9M52 48v-9h56v9"/>'],
  ["Mobile Apps", "#8a2846", '<rect x="66" y="10" width="28" height="56" rx="6"/>'],
  ["Watch Apps", "#155e75", '<rect x="62" y="22" width="36" height="36" rx="10"/><path d="M70 22V8h20v14M70 58v14h20V58"/>'],
  ["UI/UX", "#5b3fb0", '<circle cx="70" cy="34" r="18"/><path d="M82 34h28v28H82z"/>'],
  ["Wireframes", "#475569", '<path stroke-dasharray="5 4" d="M44 12h72v54H44zM44 28h72M70 28v38"/>'],
  ["Plugins", "#7a5b0c", '<path d="M62 26h36v22a18 18 0 01-36 0zM70 26V10M90 26V10M80 66v10"/>'],
  ["APIs & Integrations", "#1d4f8f", '<path d="M62 20L40 40l22 20M98 20l22 20-22 20M88 16L72 64"/>'],
  ["AI & Machine Learning", "#6b2d6b", '<path d="M50 22l30 18-30 18M80 40h30"/><circle cx="50" cy="22" r="7"/><circle cx="50" cy="58" r="7"/><circle cx="110" cy="40" r="7"/>'],
  ["Desktop Apps", "#3f4a1f", '<path d="M42 12h76v44H42zM80 56v12M62 68h36"/>'],
  ["Graphic Design", "#a12d6a", '<path d="M45 64L80 12l35 52zM80 12v30"/><circle cx="80" cy="46" r="5"/>'],
  ["Embedded Systems", "#14603a", '<path d="M62 22h36v36H62zM70 22V10M90 22V10M70 58v12M90 58v12M62 32H48M62 48H48M98 32h14M98 48h14"/>'],
  ["Hardware Repair", "#7c2d12", '<path d="M40 26h80v26H40zM52 34h12v10H52zM74 34h12v10H74zM96 34h12v10H96zM48 52v10M64 52v10M96 52v10M112 52v10"/>'],
  ["OS Installation", "#0c4a6e", '<circle cx="80" cy="40" r="28"/><path d="M80 22v32M68 44l12 12 12-12"/>'],
  ["Document Editing", "#4c3d8f", '<path d="M56 10h34l16 16v44H56zM90 10v16h16M66 36h30M66 48h30M66 60h18"/>'],
];

/* CATEGORY_PRIORITY: lower number shows first. Change a number to reorder. */
const CATEGORY_PRIORITY = {
  "All": 10, "Websites": 20, "UI/UX": 30, "POS, ERP & MRP": 40, "Mobile Apps": 50, "Desktop Apps": 60,
  "Watch Apps": 70, "Wireframes": 80, "Plugins": 90, "APIs & Integrations": 100, "AI & Machine Learning": 110,
  "Embedded Systems": 120, "Graphic Design": 130, "Document Editing": 140, "OS Installation": 150, "Hardware Repair": 160,
};

/* TILE_PHOTOS: "Category name": "assets/file.jpg" */
const TILE_PHOTOS = {
    "All": "assets/categories/files.jpeg",
  "Websites": "assets/categories/web.jpeg",
  "POS, ERP & MRP": "assets/categories/POS.jpeg",
  "Mobile Apps": "assets/categories/app.jpeg",
  "Watch Apps": "assets/categories/watch2.jpeg",
  "UI/UX":"assets/categories/UIUX.jpeg",
  "Wireframes": "assets/categories/UIUX5.jpeg",
  "Plugins": "assets/categories/UIUX3.jpeg",
  "APIs & Integrations": "assets/categories/API.jpeg",
  "AI & Machine Learning": "assets/categories/ML.jpeg",
  "Desktop Apps": "assets/categories/app.jpeg",
  "Graphic Design": "assets/categories/Graphics.jpeg",
  "Embedded Systems": "assets/categories/HW3.jpeg",
  "Hardware Repair": "assets/categories/HW.jpeg",
  "OS Installation": "assets/categories/POS.jpeg",
  "Document Editing": "assets/categories/docx.jpeg",
};

/* FEATURED_TILES: how many category tiles show before the More button. */
const FEATURED_TILES = 3;

/* PROJECT_KINDS: options in the Type dropdown for each category. A project matches when its kind is one of these. */
const PROJECT_KINDS = {
  "Websites": ["Portfolio web", "Static web", "Full stack web", "Business web", "Community web", "E-commerce web"],
  "POS, ERP & MRP": ["Point of sale", "ERP", "MRP", "Inventory"],
  "Mobile Apps": ["Android", "iOS", "Cross-platform"],
  "Watch Apps": ["Wear OS", "watchOS"],
  "UI/UX": ["Web design", "App design", "Design systems"],
  "Wireframes": ["Low fidelity", "High fidelity", "User flows"],
  "Plugins": ["Design tool plugins", "Browser extensions", "CMS plugins"],
  "APIs & Integrations": ["REST APIs", "Payments", "Third-party integrations"],
  "AI & Machine Learning": ["Models", "AI assistants", "Automation"],
  "Desktop Apps": ["Windows", "macOS", "Linux"],
  "Graphic Design": ["Logos", "Posters and flyers", "Social media graphics"],
  "Embedded Systems": ["Arduino", "ESP32", "Raspberry Pi"],
  "Hardware Repair": ["RAM upgrades", "Storage upgrades", "Diagnostics"],
  "OS Installation": ["Windows", "Ubuntu", "Kali", "Parrot"],
  "Document Editing": ["Word", "Excel", "PowerPoint", "Access", "LaTeX"],
};

/* SEARCH_WORDS: extra words that find a category. Each one also appears as a search suggestion. */
const SEARCH_WORDS = {
  "Websites": ["website", "portfolio", "online shop"],
  "UI/UX": ["UI design", "UX design"],
  "POS, ERP & MRP": ["POS", "point of sale", "ERP", "MRP", "inventory"],
  "Mobile Apps": ["phone app", "mobile app", "Android", "iOS"],
  "Desktop Apps": ["desktop app", "computer program"],
  "Watch Apps": ["watch app"],
  "Embedded Systems": ["AVR", "Arduino", "ESP32", "Raspberry Pi"],
  "Hardware Repair": ["RAM upgrade", "storage upgrade"],
  "OS Installation": ["Windows", "Ubuntu", "Kali", "Parrot"],
  "Document Editing": ["Word", "Excel", "PowerPoint", "LaTeX"],
};

/* FREQUENT_SEARCHES: the grey shimmering hints shown under the search box. Each word should match a SEARCH_WORDS entry, a category name or a Type so it can pick the right category. */
const FREQUENT_SEARCHES = ["website", "mobile app", "UI design", "POS", "Arduino", "Windows"];



/*
 "Websites": "",
  "POS, ERP & MRP": "",
  "Mobile Apps": "",
  "Watch Apps": "",
  "UI/UX":"",
  "Wireframes": "",
  "Plugins": "",
  "APIs & Integrations": "",
  "AI & Machine Learning": "",
  "Desktop Apps": "",
  "Graphic Design": "",
  "Embedded Systems": "",
  "Hardware Repair": "",
  "OS Installation": "",
  "Document Editing": "",
*/