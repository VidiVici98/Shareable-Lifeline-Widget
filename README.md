<br><br><br>
# Shareable Lifeline Widget
![CC0](https://img.shields.io/badge/license-CC0-lightgrey) 

<br>

## Mission & Intent

We built the **Shareable Lifeline Widget** because asking for help is hard-and getting it shouldn't be. This toolkit makes it effortless for firearm retailers, instructors, veterans' groups, and gun community websites to offer suicide prevention resources in a way that's unobtrusive, respectful and instantly accessible-with **Zero Judgment**, **Zero Tracking**, and **Zero Maintenance**.

It lives in the background of your site, never stealing attention, but only a click away when it matters most.

The **Shareable Lifeline Widget** is a modular <abbr title="HyperText Markup Language">HTML</abbr> / <abbr title="Cascading Style Sheets">CSS</abbr> toolkit designed to seamlessly embed suicide prevention and mental health resources into existing websites without the need for a total overhaul. We did the heavy lifting, so all you have to do is copy over the code.

The Second Amendment community has always taken pride in protecting those in need and serving our communities; this is just another way we continue to honor that commitment.

   - **Drop-In Implementation** ── 

   - **Seamless Integration** ── Integrates with existing sites without hijacking style or branding

   - **Accessible, Always** ── Screen-reader friendly, keyboard-navigable, and mobile responsive

   - **Lightweight & Modular** ── Use one component or the full set — it all plays nicely

   - **Privacy-Oriented** ── No trackers, referrals, or monitoring ─ shared-device-safe

[*Return to Top*](#shareable-lifeline-widget)

<br><br>

## Modular Components

To better meet the needs of host sites, our widget is modular, allowing one to include only the components that best fit thier needs without unessecarry clutter. For more information and screenshots for each component, click on the dropdowns below:

<br>

<details><summary><strong><code>lifeline-core.html</code></strong> ────── <em>Shared HTML snippets and link definitions (imported by other components)</em></summary>
<br>
<table>
<tr>
<td style="width: 50%; vertical-align: top;">
<strong>Mental Health Support</strong><br>
<ul><li>988 Hotline</li>
<li>Poison Control</li>
<li>Veterans Crisis Line</li></ul>
</td>
<td style="width: 50%; vertical-align: middle;">
<strong>Domestic Violence Resources</strong><br>
<ul><li>thehotline.org</li></ul>
</td>
</tr>
<tr><td style="width: 50%; vertical-align: top;"><strong>Shared Computer Safe</strong>
<ul><li>No Tracking or Data Collection</li>
<li>Discrete With Panic Controls</li></ul>
</td>
</tr>
</table>
</details> 

<br>

<details><summary><strong><code>lifeline-banner.html</code></strong> ──── <em>Full-width top or bottom banner with lifeline messaging</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<ul><li>Ideal for high-visibilityplacement on pages aiming to make a strong, proactive statement about mental health support without disrupting the browsing flow</li></ul>
<br>
<strong>Implementation</strong>
<ul><li>Insert at the top or bottom of the <code>&lt;body&gt;</code> tag (can be fixed position or sticky)</li></ul>
<br>
<strong>Dependencies</strong>
<ul><li>lifeline-core.html</li>
<li>assets/ (optional)</li></ul>
<br>
<strong>Notes</strong>
<ul><li>Avoid stacking with other banners for a clean presentation</li></ul>
</td>
</tr>
</table>
</details> 

<br>

<details><summary><strong><code>lifeline-footer.html</code></strong> ───── <em>Discreet footer strip with support links</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<ul><li>Best for subtle, always-present support links. Non-intrusive and low-profile, yet always accessible. Great for "quiet support" without changing site layout</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>Place before the site's closing <code>&lt;/footer&gt;</code> or just before <code>&lt;/body&gt;</code></li></ul>
<br>
<strong>Dependencies</strong><br>
<ul><li>lifeline-core.html</li>
<li>assets/ (optional)</li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>Coexists with native footers and scales well on mobile</li></ul>
</td>
</tr>
</table>
</details> 

<br>

<details><summary><strong><code>lifeline-float.html</code></strong> ────── <em>Floating action button anchored to page corner (expandable)</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<ul><li>Floating utility bubble for quick, intuative access on mobile-oriented layouts</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>Drop in near bottom of <code>&lt;body&gt;</code></li>
<li>Will float in the bottom-right corner by default</li></ul>
<br>
<strong>Dependencies</strong><br>
<ul><li>lifeline-core.html</li>
<li>assets/ (optional)</li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>May need position tuning if there are existing live chat widgets on the page</li></ul>
</td>
</tr>
</table>
</details>

<br>

<details><summary><strong><code>lifeline-modal.html</code></strong> ────── <em>Standalone emergency overlay for urgent access</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<ul><li>Emergency overlays or "panic-button" style messages; great for sites that routinely respond to ongoing crisis or onboarding</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>Insert anywhere into the page <code>&lt;body&gt;</code></li></ul>
<br>
<strong>Dependencies</strong><br>
<ul><li>lifeline-core.html</li>
<li>assets/ (optional)</li>
<li>JS trigger (optional)</li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>Can launch on page load or after user action</li></ul>
</td>
</tr>
</table>
</details>

<br>

<details><summary><strong><code>lifeline-nav-item.html</code></strong> ─── <em>Single link element meant for navbars or dropdowns</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<ul><li>Designed to integrate with existing site navigation for those who want to quietly normalize access to support</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>Insert into existing menu navigation structure</li></ul>
<br>
<strong>Dependencies</strong><br>
<ul><li>lifeline-core.html</li>
<li>assets/ (optional)</li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>Adopts existing navigation styles by default</li></ul>
</td>
</tr>
</table>
</details>

<br>

<details><summary><strong><code>demo.html</code></strong> ────────────── <em>Preview page showcasing all available components in context</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: top;">
<img src="assets/images/previews/coming-soon.jpeg" alt="Alt Text" width="75%">
</td>
<td style="width: 60%; vertical-align: middle;">
<strong>Primary Use Case</strong><br>
<ul><li>Preview the appearance and functionality of each widget component in a controlled, neutral environment.</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>load file directly in browser or HTML previewer. Not for production use.</li></ul>
<br>
<strong>Dependencies</strong><br>
<ul><li>All components and shared assets must be present and referenced correctly</li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>Screenshots can also be found in the <code>&lt;assets/previews&gt;<code> folder</li></ul>
</td>
</tr>
</table>
</details>

<br>

**Note:** Components may reference shared fonts, styles, or icon assets located in the <code>assets/</code> folder

[*Return to Top*](#shareable-lifeline-widget)

<br><br>

## Installation

The goal is for this widget is to be easily added to existing webpages, without build tools or complex set up. This will likely be facilitated via a simple `<script>` tag or embed, though we are still too early in the widget's development process to say for certain what methods we will be offering out of the box. Ideally, even a novice web admin should be able to add the desired components without much difficulty and with as few outside dependancies as possible, if any.

- **HTML component files**: Separate files for each widget part (e.g., banner.html, float.html, footer.html, nav-item.html)  
- **JavaScript**: A single `shareable-lifeline-widget-bundle.js` file that fetches and injects the HTML components into your page while also allowing them to display dynamic, user driven content.  
- **CSS**: A single `shareable-lifeline-widget-bundle.css` file with all default styles for the widgets.  
<br>

1. **Add CSS and JavaScript to your webpage**
<br>
Place the `<link>` tag within the `<head>` of your HTML file:

```html
<!DOCTYPE html>
<html lang="en">
  <head>

<link rel="stylesheet" href="path/to/shareable-lifeline-widget-bundle.css">

  </head>
```
<br>

2. **Then place the `<script>` tag just before the `</body>` of your HTML file:**

```html
  <body>

<script defer src="path/to/shareable-lifeline-widget-bundle.js"></script>
   </body>
</html>
```

<br>

3. **Replace "path/to/" with the actual paths on your server.**
<br><br>

4. **Add widget containers to your HTML**
In the places where you want the widgets to appear, add empty container elements with the following IDs:

```html
<!-- Banner widget -->
<div id="lifeline-banner-container"></div>

<!-- Floating widget -->
<div id="lifeline-float-container"></div>

<!-- Footer widget -->
<div id="lifeline-footer-container"></div>

<!-- Navigation item widget -->
<div id="lifeline-nav-item-container"></div>
```

<br>

You can include any or all of these containers depending on which widgets you want to use. When your page loads, the JavaScript file will automatically fetch the corresponding HTML components and insert them inside these containers, rendering the widgets on your page.

**Note:**
*Make sure your server supports fetching these HTML component files via HTTP(S)
You do not need to include all widget containers if you don't want all widget parts
The JavaScript and CSS files must be accessible from the page where you include them.*



<br>

- **Inspecting The Demo**

To give a better idea of how the **Shareable Lifeline Widget** looks and behaves than screenshots alone, <code>demo.html</code> is an offline / local mock webpage featuring the various widget components. To view it, simply download the repository and open <code>demo/demo.html</code> in any browser or HTML viewer. This page is **NOT** intended to be used on your live site, but solely exists to preview the tools in context.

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

<em>Unless otherwise noted, both desktop and mobile platforms were evaluated.</em>

[*Return to Top*](#shareable-lifeline-widget)

<br><br>

##  Styles & Customization

This widget is designed to avoid global CSS conflicts by scoping all styles to internal containers.

<details><summary><strong>Default Style Attributes</strong></summary>

- `assets/styles/`
   - Styles for typography, layout, and accessibility

- `assets/fonts/`

- `assets/images/`
   - Icons, illustrations, or visual support

</details>

<br>

<details><summary><strong>Customize Style Sheets Manually</strong></summary>

In addition to the default neutral stylization, we made this widget as intuative as possible to adapt to your brand's existing look and feel.

</details>

<br>

[*Return to Top*](#shareable-lifeline-widget)

<br><br>

## File Structure

By utilizing a unique, but intuitive naming convention, this repository won't conflict with existing HTML or CSS.

<pre><strong>Important:</strong> If you change the name or locations of files within the repository, the widget may not function properly unless you update the paths defined within the widget files themselves accordingly!</pre>

<details><summary>Click to Show Folder Organization</summary>

```
📂 shareable-lifeline-widget/ 
   ├── 📂 assets/ 
   │   ├──── 📂 fonts/
   |   ├──── 📂 images/
   |   ├──── 📂 styles/
   |   └──── 📂 js/
   |
   ├── 📂 widget/
   |   ├──── 📄 lifeline-banner.html 
   |   ├──── 📄 lifeline-footer.html 
   |   ├──── 📄 lifeline-float.html 
   |   └──── 📄 lifeline-nav-item.html 
   |
   ├── 📂 demo/
   |   ├──── 📂 demo-assets/ 
   |   ├──── 📂 demo-vender/
   |   |     └──── 📂 demo-vender/ 
   |   |           ├──── 📂 bootstrap/
   |   |           |      ├──── 📂 css/
   |   |           |      └──── 📂 js/
   |   |           ├──── 📂 introjs/
   |   |           └──── 📂 jquery/
   |   └──── 📄 demo-page.html
   |
   ├── 📄 README.md
   └── 📄 LICENSE.txt
```
</details>

<br>

[*Return to Top*](#shareable-lifeline-widget)

<br><br>

## Roadmap

      [?] Remove demo.html Unused Classes
      [-] Polish Style Sheets For banner.html
         [-] Phone Slide Animation
         [-] Action Buttons
      [-] Polish For footer.html
      [-] Polish For float.html
         [-] Finish Decision Tree Options & Resources
         [-] Toggle All Widgets Button
         [-] Click To Hide Bubble
      [-] Scaffolding For nav-item.html
      [-] Polish For nav-item.html
      [-] Finish customization and installation instructions
      [-] Configure intro.js for guided walk-through of demo.html
      [-] Compatability testing  
      [-] Ensure Proper Class/ID Names and Scoping
      [-] Update README  

<br><br>

## Contributing & Feedback
This project is not actively maintained nor accepting outside contributions, though you are free to adapt the work as you see fit. For feedback, questions or concerns, you're welcome to [contact the original developer.](mailto:instructorhickman@modernwarriorschool.com)

[*Return to Top*](#shareable-lifeline-widget)

<br><br>

## Licensing & Attribution
*Creative Commons CC0 1.0 Universal (Public Domain Dedication)*

<br>

To the extent possible under law, the creator of this work has waived all copyright and related or neighboring rights to this work. You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission.

[*Return to Top*](#shareable-lifeline-widget)