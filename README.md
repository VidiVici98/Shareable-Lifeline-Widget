# Shareable Lifeline Widget
![CC0](https://img.shields.io/badge/license-CC0-lightgrey)  ![No JS Required](https://img.shields.io/badge/JS-required--no-brightgreen)  ![Made for Firearms Community](https://img.shields.io/badge/focus-2A%20Community-blue)
<br><br>

>     “If even one person finds a reason to keep fighting, our efforts were well spent.”

<br>

├─ [Mission & Philosophy](#mission--philosophy) ─┤├─ [Included Components](#included-components) ─┤├─ [Installation](#installation) ─┤├─ [Styles & Customization](#styles--customization) ─┤├─ [File Structure](#file-structure) ─┤├─ [Road Map](#roadmap) ─┤├─ [Contributions/Feedback](#contributing--feedback) ─┤├─ [Licensing & Attribution](#licensing--attribution) ─┤

<br>

## Mission & Philosophy

We built the Shareable Lifeline Widget because asking for help is hard-and getting it shouldn't be. This toolkit makes it effortless for firearm retailers, instructors, veterans' groups, and gun community websites to offer suicide prevention resources in a way that's unobtrusive, respectful and instantly accessible-with zero judgment, zero tracking, and zero maintenance.

It lives in the background of your site, never stealing attention, but only a click away when it matters most.

The Shareable Lifeline Widget is a modular HTML/CSS toolkit designed to seamlessly embed suicide prevention and mental health resources into existing websites without the need for a total overhaul. We did the heavy lifting, so all you have to do is copy over the code.

The Second Amendment community has always taken pride in protecting those in need and serving our communities; this is just another way we continue to honor that commitment.

   - **Drop-In Implementation** — No JavaScript required, just copy/paste HTML and CSS
   - **Seamless Integration** — Integrates with existing sites without hijacking style or branding
   - **Accessible, Always** — Screen-reader friendly, keyboard-navigable, and mobile responsive
   - **Lightweight & Modular** — Use one component or the full set — it all plays nicely
   - **Privacy-Oriented** — No trackers, referrals, or monitoring

<br>

**Who's This For?**  

   - Firearm retailer, manufacturer, or training websites
   - Online veteran and mental health communities

<br><br>

## Included Components

To better meet the needs of host sites, our widget is modular, allowing one to include only the components that best fit thier needs without unessecarry clutter. For more information and screenshots for each component, click on the dropdowns below:

<br>

<details><summary><strong>lifeline-core.html</strong> ────── <em>Shared HTML snippets and link definitions (imported by other components)</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Title</strong><br>
<p>Sample Text</p>
</td>
</tr>
</table>
</details> 

<br>

<details><summary><strong>lifeline-banner.html</strong> ──── <em>Full-width top or bottom banner with lifeline messaging</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<p>Ideal for high-visibilityplacement on pages aiming to make a strong, proactive statement about mental health support without disrupting the browsing flow</p>
<br>
<strong>Implementation</strong>
<p>Insert at the top or bottom of the <code>&lt;body&gt;</code> tag (can be fixed position or sticky)</p>
<br>
<strong>Dependencies</strong>
<p>lifeline-core.html (optional: /assets/)</p>
<br>
<strong>Notes</strong>
<p>Avoid stacking with other banners for a clean presentation</p>
</td>
</tr>
</table>
</details> 

<br>

<details><summary><strong>lifeline-footer.html</strong> ───── <em>Discreet footer strip with support links</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<p>Best for subtle, always-present support links. Non-intrusive and low-profile, yet always accessible. Great for "quiet support" without changing site layout</p>
<br>
<strong>Implementation</strong><br>
<p>Place before the site's closing <code>&lt;/footer&gt;</code> or just before <code>&lt;/body&gt;</code></p>
<br>
<strong>Dependencies</strong><br>
<p>lifeline-core.html (optional: /assets/)</p>
<br>
<strong>Notes</strong><br>
<p>Coexists with native footers and scales well on mobile</p>
</td>
</tr>
</table>
</details> 

<br>

<details><summary><strong>lifeline-float.html</strong> ────── <em>Floating action button anchored to page corner (expandable)</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<p>sample</p>
<br>
<strong>Implementation</strong><br>
<p>sample</p>
<br>
<strong>Dependencies</strong><br>
<p>sample</p>
<br>
<strong>Notes</strong><br>
<p>sample</p>
</td>
</tr>
</table>
</details>

<br>

<details><summary><strong>lifeline-modal.html</strong> ───── <em>Standalone emergency overlay for urgent access</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<p>sample</p>
<br>
<strong>Implementation</strong><br>
<p>sample</p>
<br>
<strong>Dependencies</strong><br>
<p>sample</p>
<br>
<strong>Notes</strong><br>
<p>sample</p>
</td>
</tr>
</table>
</details>

<br>

<details><summary><strong>lifeline-nav-item.html</strong> ─── <em>Single link element meant for navbars or dropdowns</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<p>sample</p>
<br>
<strong>Implementation</strong><br>
<p>sample</p>
<br>
<strong>Dependencies</strong><br>
<p>sample</p>
<br>
<strong>Notes</strong><br>
<p>sample</p>
</td>
</tr>
</table>
</details>

<br>

<details><summary><strong>demo.html</strong> ────────── <em>Preview page showcasing all available components in context</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<p>sample</p>
<br>
<strong>Implementation</strong><br>
<p>sample</p>
<br>
<strong>Dependencies</strong><br>
<p>sample</p>
<br>
<strong>Notes</strong><br>
<p>sample</p>
</td>
</tr>
</table>
</details>

<br>

>     Components may reference shared fonts, styles, or icon assets located in `/assets/`

<br><br>

## Installation

The goal is for this widget is to be easily added to existing webpages, without build tools or complex set up. This will likely be facilitated via a simple `<script>` tag or embed, though we are still too early in the widget's development process to say for certain what methods we will be offering out of the box.

Ideally, even a novice web admin should be able to add the desired components without much difficulty and with as few outside dependancies as possible, if any.

<br>

- **Inspecting The Demo**

To give a better idea of how the Shareable Lifeline Widget looks and behaves than screenshots alone, demo.html is an offline/local mock webpage featuring the various widget components. To view it, simply download the repository and open demo/demo.html in any browser or HTML viewer. This page is **NOT** intended to be used on your live site, but solely exists to preview the tools in context.

<br>

- **Compatibility & Dependencies**

To make adoption and accessibility as easy as possible without being too bare bones, we are using the HTML5 architecture and refraining from using elements that conflict with popular modern browsers. While it wouldn't be feasible to test every browser for compatibility, we did ensure that the widget was operational on the following without major formatting or interactivity issues:

|     Browser               |    Version       |   Conflicts / Notes |  
|---------------------------|------------------|---------------------|  
| FireFox                   |                  |                     |
| Google Chrome             |                  |                     |
| Safari                    |                  |                     |
| Opera                     |                  |                     |
| Internet Explorer         |                  |                     |

>    *Unless otherwise noted, both desktop and mobile platforms were evaluated.* 

<br><br>

##  Styles & Customization

This widget is designed to avoid global CSS conflicts by scoping all styles to internal containers.

- `assets/styles/`: Styles for typography, layout, and accessibility
- `assets/fonts/`: Font files (optional)
- `assets/images/`: Icons, illustrations, or visual support

**Customize as Needed**  

In addition to the default nuetral stylization, we made this widget as intuative as possible to adapt to your brand's existing look and feel.

<br><br>

## File Structure
<details><summary>Click to Show Folder Organization</summary>

```
shareable-lifeline-widget/ 
   ├── assets/ 
   │   ├──── fonts/
   |   ├──── images/
   |   |   ├──── previews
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
   ├── demo/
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
      [-] Build lifeline-core.html
      [-] Build each component with lifeline-core imports  
      [-] Skeletonize and sanitize demo page  
      [-] Finish customization and installation instructions  
      [-] Compatability testing  
      [-] Optional alternate styles (i.e. dark mode)  
      [-] Optional JS support (if needed later)  

<br><br>

## Contributing / Feedback
This project is not actively maintained nor accepting outside contributions, though you are free to adapt the work as you see fit. For feedback, you're welcome to [contact the original developer.](mailto:instructorhickman@modernwarriorschool.com)

<br><br>

## Licensing & Attribution
- *Creative Commons CC0 1.0 Universal (Public Domain Dedication)*

>     To the extent possible under law, the creator of this work has waived all copyright and related or neighboring rights to this work. You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission.