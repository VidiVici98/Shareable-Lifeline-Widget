# Shareable Lifeline Widget

> **“If one person finds hope through a single click, then we’ve done something right.”**

## 🔍 Purpose

The Shareable Lifeline Widget is a modular HTML/CSS toolkit designed to embed suicide prevention and mental health lifelines into websites — cleanly, unobtrusively, and accessibly.

It empowers site owners to offer meaningful help without requiring a redesign or major tech overhead.

---

## 🧠 Design Philosophy

- ⚡ **Drop-In Simple** — No JavaScript dependencies, just copy/paste HTML and CSS
- 🎨 **Non-Intrusive** — Integrates with any brand without hijacking style
- ♿ **Accessible** — Screen-reader friendly, keyboard-navigable, and mobile responsive
- 🧱 **Modular** — Use one component or the full set — it all plays nicely

---

## 🧩 Component List

| File Name                 | Description                                                                |
|---------------------------|----------------------------------------------------------------------------|
| `lifeline.core`           | Shared HTML snippets and link definitions (imported by other components)   |
| `lifeline-banner.html`    | Full-width top or bottom banner with lifeline messaging                    |
| `lifeline-footer.html`    | Discreet footer strip with support links                                   |
| `lifeline-float.html`     | Floating action button anchored to page corner (expandable)                |
| `lifeline-modal.html`     | Standalone emergency overlay for urgent access                             |
| `lifeline-nav-item.html`  | Single link element meant for navbars or dropdowns                         |
| `lifeline-demo.html`      | Demo page showcasing all available components                              |

> Components may reference shared fonts, styles, or icon assets located in `/assets/`

---

## 📁 File Structure

```
shareable-lifeline-widget/ 
│ ├── assets/ 
| │ ├── fonts/ → Custom font files (if used) 
│ | └── images/ → Icons, logos, and graphics 
│ ├── components/ → Individual component files (.html) 
│ | ├── lifeline-banner.html 
│ | ├── lifeline-footer.html 
│ | ├── lifeline-float.html 
│ | ├── lifeline-modal.html 
│ | ├── lifeline-nav-item.html 
│ | ├── lifeline.core → Shared links/data used by multiple components 
│ | └── ... 
├── styles.css → Shared styles 
├── demo.html → General index or demo 
├── README.md → This file 
└── LICENSE.txt → Project license
```

---

## 📦 Dependencies

- `styles.css`: Global styles for typography, layout, and accessibility
- `assets/fonts`: Font files (optional)
- `assets/images`: Icons, illustrations, or visual support

---

## 🧪 Getting Started

1. **Choose a Component**  
   Pick what fits your site best: banner, footer, float, etc.

2. **Copy and Paste the Snippet**  
   Place it in your site’s HTML where appropriate.

3. **Link the CSS**  
   Add this line to your site’s `<head>`:
   ```html
   <link rel="stylesheet" href="/path/to/styles.css">

Customize as Needed
 Edit text, icons, or links — it’s yours to adapt.

---

## 📌 Roadmap
[x] Establish file structure  
[x] Define initial components  
[x] Write README scaffold  
[ ] Build each component with lifeline.core imports  
[ ] Add accessibility pass  
[ ] Finish user documentation  
[ ] Optional JS support (if needed later)  

---

## 💬 Contributing / Feedback
This toolkit is a work-in-progress. If you have feedback, use ideas from it, or want to adapt it for a community or mission — go for it. Just let us know what you create.

---

## © License
Creative Commons CC0 1.0 Universal  
(Public Domain Dedication)

To the extent possible under law, the creator of this work has waived all copyright and related or neighboring rights to this work. You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission.

---

