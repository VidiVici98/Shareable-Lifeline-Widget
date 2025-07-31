# Shareable Lifeline Widget
<br><br>

>     “If even one person finds a reason to keep fighting, our efforts weren't in vain.”

<br><br>

[Mission & Philosophy](#mission--philosophy) | [Included Components](#included-components) | [Installation](#installation) | [Styles & Customization](#styles--customization) | [File Structure](#file-structure) | [Road Map](#roadmap) | [Contributions/Feedback](#contributing--feedback) | [Licensing & Attribution](#licensing--attribution)

<br><br>

## Mission & Philosophy

The Shareable Lifeline Widget is a modular HTML/CSS toolkit designed to embed suicide prevention and mental health lifelines into websites — cleanly, unobtrusively, and accessibly.

It empowers site owners to offer meaningful help without requiring a redesign or major tech overhead.

- ⚡ **Drop-In Implementation** — No JavaScript dependencies, just copy/paste HTML and CSS
- 🎨 **Non-Intrusive** — Integrates with existing sites without hijacking style or branding
- ♿ **Accessible** — Screen-reader friendly, keyboard-navigable, and mobile responsive
- 🧱 **Modular** — Use one component or the full set — it all plays nicely
- **Privacy-Oriented** — No trackers, referrals, or monitoring

<br>

### *Intended Use Case*

- Firearm retailer, manufacturer, or training websites
- Online veteran and mental health communities
- 

<br><br>

## Included Components

| File Name                 | Description                                                                |
|---------------------------|----------------------------------------------------------------------------|
| `lifeline-core.html`      | Shared HTML snippets and link definitions (imported by other components)   |
| `lifeline-banner.html`    | Full-width top or bottom banner with lifeline messaging                    |
| `lifeline-footer.html`    | Discreet footer strip with support links                                   |
| `lifeline-float.html`     | Floating action button anchored to page corner (expandable)                |
| `lifeline-modal.html`     | Standalone emergency overlay for urgent access                             |
| `lifeline-nav-item.html`  | Single link element meant for navbars or dropdowns                         |
| `demo.html`               | Demo page showcasing all available components                              |

>     Components may reference shared fonts, styles, or icon assets located in `/assets/`

<br><br>

## Installation

The goal is for this widget is to be easily added to existing webpages, without build tools or complex set up. This will likely be facilitated via a simple `<script>` tag or embed, though we are still too early in the widget's development process to say for certain what methods we will be offering out of the box.

Ideally, even a novice web admin should be able to add the desired components without much difficulty and with as few outside dependancies as possible, if any.

<br>

### *Compatability & Dependencies*
While it wouldn't be feasible to test every browser for compatability, we did ensure that the widget was operational on the following without major formatting or interactivety issues:

|     Browser               |    Version       |   Conflicts / Notes |  
|---------------------------|------------------|---------------------|  
| FireFox                   |                  |                     |
| Google Chrome             |                  |                     |
| Safari                    |                  |                     |
| Opera                     |                  |                     |
| Internet Explorer         |                  |                     |

<br><br>

##  Styles & Customization

This widget is designed to avoid global CSS conflicts by scoping all styles to internal containers.

- `styles/shareable-lifeline.css`: Global styles for typography, layout, and accessibility
- `assets/fonts`: Font files (optional)
- `assets/images`: Icons, illustrations, or visual support

**Customize as Needed**
> Edit text, icons, or links — it’s yours to adapt.

<br><br>

## File Structure
<details><summary>Click to Show Folder Organization</summary>

```
shareable-lifeline-widget/ 
   ├── assets/ 
   │   ├──── fonts/
   |   ├──── images/
   |   └──── styles/
   |
   ├── widget/
   |   ├──── lifeline-banner.html 
   |   ├──── lifeline-footer.html 
   |   ├──── lifeline-float.html 
   |   ├──── lifeline-modal.html 
   |   ├──── lifeline-nav-item.html 
   |   └──── lifeline-core.html

   |
   ├── demo/ **Non-Production/Demo Only**
   |   ├──── demo-assets/ 
   |   ├──── demo.html
   |   └──── demo-README.md
   |
   ├── README.md
   └── LICENSE.txt
```
</details>

<br><br>

## Roadmap
      [x] Establish file structure  
      [x] Define initial components  
      [x] Write README scaffold  
      [-] Skeletonize and sanitize demo page  
      [-] Build each component with lifeline-core imports  
      [-] Finish customization and installation instructions  
      [-] Compatability testing  
      [-] Optional alternate styles (i.e. dark mode)  
      [-] Optional JS support (if needed later)  

<br><br>

## Contributing / Feedback
This project is not actively maintained nor accepting outside contributions, though you are free to adapt the work as you see fit. For feedback, you're welcome to [contact the original developer.](mailto:instructorhickman@modernwarriorschool.com)

<br><br>

## Licensing & Attribution
Creative Commons CC0 1.0 Universal  
(Public Domain Dedication)

To the extent possible under law, the creator of this work has waived all copyright and related or neighboring rights to this work. You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission.