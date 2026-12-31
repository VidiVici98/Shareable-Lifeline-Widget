<img src="demo/demo-assets/demo-images/demo-widget-screenshot.png" alt="Screenshot of Banner Widget"><br>
# Shareable Lifeline Widget Collection
![CC0](https://img.shields.io/badge/license-CC0-lightgrey) 

<br>

## Mission & Intent

We built the **Shareable Lifeline Widgets** because asking for help is hard-and getting it shouldn't be. This toolkit makes it effortless for any website to offer suicide prevention resources in a way that's unobtrusive, respectful and instantly accessible-with **Zero Judgment**, **Zero Tracking**, and **Zero Maintenance**.

It lives in the background of your site, never stealing attention, but only a click away when it matters most.

The **Shareable Lifeline Widget Collection** is a modular web toolkit designed to seamlessly embed suicide prevention and mental health resources into existing websites without the need for a total overhaul. We did the heavy lifting, so all you have to do is copy over the code.

   - **Drop-In Implementation** ── Simply add the container `<div>` and link the corresponding CSS and JS files to your HTML and our JavaScript will automatically fetch and embed the rest without hijacking style or branding

   - **No Dependencies** ── Everything needed to use the widget is contained within this repository. While the demo page utilizes a single library `introJS` to provide an interactive walkthrough of the widget's features, but the entire demo folder is unnecessary for the widget's function and should **not** be used on the host site

   - **Accessible, But Not Obtrusive** ── Screen-reader friendly, keyboard-navigable, and mobile responsive. 

   - **Lightweight & Modular** ── Use one component or the full set — it all plays nicely

   - **Privacy-Oriented** ── No trackers, referrals, or monitoring ─ shared-device-safe

[*Return to Top*](#shareable-lifeline-widget-collection)


## Background

As someone who has experienced homelessness, addiction and mental crisis first-hand, a big goal  of mine is to make resources that change and save lives more accessible to those who need it. Whether that means making a widget to place accessible resources on public-facing sites, to advocating paper maps for local shelters, hospitals, soup kitchens and safe havens in public spaces, the only thing worse than being in an unsafe situation is not knowing how to find help.

[*Return to Top*](#shareable-lifeline-widget-collection)

<br><br>

## Modular Components

To better meet the needs of host sites, our widget is modular, allowing one to include only the components that best fit thier needs without unessecarry clutter. 

<b><i>For more information and screenshots for each component, click on the dropdowns below:</i></b>

<br>

<details><summary><strong><code>shareable-lifeline-banner-widget.html</code></strong> ──── <em>Top or bottom banner with lifeline messaging and action buttons.</em></summary>
<table>
<tr>
<td style="width: 40%; vertical-align: middle;">
<img src="demo/demo-assets/demo-images/banner-widget-preview.png" alt="Screenshot of Banner Widget">
</td>
<td style="width: 60%; vertical-align: top;">
<br><br>
<strong>Primary Use Case</strong><br>
<ul><li>Ideal for high-visibility placement on pages aiming to make a strong, proactive statement about mental health support without disrupting the browsing flow</li></ul>
<br>
<strong>Implementation</strong>
<ul><li>Insert near the bottom of the <code>&lt;body&gt;</code> tag (fixed position by default)</li></ul>
<br>
<strong>Notes</strong>
<ul><li>Automatically collapses after 3 seconds idle, or scrolling the page with smooth animation</li>
<li>Loads to a minimized state by default to prevent disrupting use of the page</li>
<li>Subtle phone bounce animation brings attention to the banner in a non-jarring way</li>
<li>Avoid stacking with other banners for a clean presentation</li></ul>
</td>
</tr>
</table>
</details> 

<br><br>

<details><summary><strong><code>shareable-lifeline-float-widget.html</code></strong> ────── <em>Floating action button anchored to page corner (expandable)</em></summary>
<table>
<tr>
<td style="width: 30%; vertical-align: middle;">
<br>
<img src="demo/demo-assets/demo-images/float-widget-preview.png" alt="Screenshot of the floating widget">
</td>
<td style="width: 70%; vertical-align: top;">
<br><br>
<strong>Primary Use Case</strong><br>
<ul><li>Floating utility bubble for quick, intuative access on mobile-oriented layouts</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>Drop in near bottom of <code>&lt;body&gt;</code></li>
<li>Will float in the bottom-right corner by default</li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>May need position tuning if there are existing live chat widgets on the page</li></ul>
</td>
</tr>
</table>
</details>

<br><br>

<details><summary><strong><code>demo-page.html</code></strong> ──────────── <em>Preview page showcasing all available components in context</em></summary>
<table>
<tr>
<td style="width: 60%; vertical-align: middle;">
<br>
<img src="demo/demo-assets/demo-images/demo-page-preview.png" alt="Screenshot of demo-page.html">
</td>
<td style="width: 40%; vertical-align: top;">
<br><br>
<strong>Primary Use Case</strong><br>
<ul><li>Preview the appearance and functionality of each widget component in a controlled, neutral environment.</li></ul>
<br>
<strong>Implementation</strong><br>
<ul><li>Load file directly in browser or HTML previewer. <b>Not for production use.</b></li></ul>
<br>
<strong>Notes</strong><br>
<ul><li>Screenshots can also be found in the <code>&lt;demo/demo-assets/&gt;</code> folder</li></ul>
</td>
</tr>
</table>
</details>

<br>

**Note:** Components may reference shared fonts, styles, or icon assets located in the <code>assets/</code> folder

[*Return to Top*](#shareable-lifeline-widget-collection)

<br><br>

## Installation
<br>

- **HTML component files**: Separate files for each widget part (e.g., lifeline-banner.html, lifeline-float.html, etc)  
- **JavaScript**: A single `shareable-lifeline-widget-bundle.js` file that fetches and injects the HTML components into your page while also allowing them to display dynamic, user driven content.  
- **CSS**: A single `shareable-lifeline-widget-bundle.css` file with all default styles for the widgets.  
<br>

1. **Add CSS and JavaScript to your webpage**
Place the `<link>` tag within the `<head>` of your HTML file:
<br>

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

<script src="path/to/shareable-lifeline-widget-bundle.js"></script>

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
<div id="lifeline-banner-widget-container"></div>

<!-- Floating widget -->
<div id="lifeline-float-widget-container"></div>
```

<br>

You can include any or all of these containers depending on which widgets you want to use. When your page loads, the JavaScript file will automatically fetch the corresponding HTML components and insert them inside these containers, rendering the widgets on your page.

**Note:**
*Make sure your server supports fetching these HTML component files via HTTP(S)
You do not need to include all widget containers if you don't want all widget parts
The JavaScript and CSS files must be accessible from the page where you include them.*

<br>

- **Inspecting The Demo**

To give a better idea of how the **Shareable Lifeline Widget** looks and behaves than screenshots alone, `demo-page.html` is an offline / local mock-webpage featuring the various widget components. To view it, simply download the repository and open `demo/demo-page.html` in any browser or HTML viewer. This page is **NOT** intended to be used on your live site, but solely exists to preview the tools in context.

<br><br>

##  Styles & Customization

This widget is designed to avoid global CSS conflicts by scoping all styles to internal containers.

<br>

### Manual Style Customization

For quick customization, you can simply adjust the global widget variables to make macro changes across all the widget components. These primarily affect the color palette, borders, but can be expanded to influence other factors as well.

<br>

```css
/*Global Widget Settings*/
  --lifeline-global-primary: rgb(0, 123, 255);
  --lifeline-global-secondary: rgb(51, 51, 51);
  --lifeline-global-accent: rgb(206, 206, 206);
  --lifeline-global-border-base: 1px;
  --lifeline-global-border-medium: calc(var(--lifeline-global-border-base) * 2);
  --lifeline-global-border-large: calc(var(--lifeline-global-border-base) * 3);
```

<br>

If you require more fine tuned changes, additional variables control the style of individual widgets. Many of these are children of the global widget settings, which mean they are influenced by the parent variables by default, but can be adjusted independently if desired.

<br>

```css
/*Float Widget Variables*/
  --lifeline-float-button-bg: var(--lifeline-global-primary);
  --lifeline-float-button-border: var(--lifeline-global-border-large) groove var(--lifeline-global-secondary);
  --lifeline-float-shadow: 2px 4px 4px rgba(0,0,0,0.4);
  --lifeline-float-pulse-interval: 15s;
  --lifeline-float-button-text: var(--lifeline-global-accent);
  --lifeline-float-bubble-bg: var(--lifeline-global-accent);
  --lifeline-float-bubble-border: var(--lifeline-global-border-medium) groove var(--lifeline-global-primary);
  --lifeline-float-panel-width: 260px;
  --lifeline-float-panel-bg:rgba(175, 176, 177, 0.8);
  --lifeline-float-panel-text: var(--lifeline-global-secondary);
  --lifeline-float-panel-margin: 100px;
  --lifeline-float-transition: .6s ease-in-out;
  --lifeline-float-icon-size: 80px;
  --lifeline-float-bottom-margin: 95px;
  --lifeline-float-right-margin: 10px;

/*Banner Widget Variables*/
  --lifeline-banner-width: 85%;
  --lifeline-banner-bg: linear-gradient(#273533f2, #47607cdc); 
  --lifeline-banner-text: var(--lifeline-global-accent);  
  --lifeline-banner-border: var(--lifeline-global-border-medium) groove var(--lifeline-global-secondary);
  --lifeline-banner-bottom: 0;    
  --lifeline-banner-button-bg: var(--lifeline-global-secondary);
  --lifeline-banner-image-phonePop-Y: 25px;
  --lifeline-banner-image-phonePop-repeat: 2;
  --lifeline-banner-image-phonePop-idle-delay: 60s;
  ```

<br>

Of course, if you really want to make the widget yours, you are free to dive into the CSS on a more granular level. To make this as easy as possible, we've kept the rule sets well organized, labeled, and logically named.

<br>

[*Return to Top*](#shareable-lifeline-widget-collection)

<br><br>

## File Structure

By utilizing a unique, but intuitive naming convention, this repository won't conflict with existing HTML or CSS.

<strong>Important:</strong> If you change the name or locations of files within the repository, the widget may not function properly unless you update the paths defined within the widget files themselves accordingly!

```
📂 shareable-lifeline-widget/ 
   ├── 📂 assets/ 
   |   ├──── 📂 images/
   |   ├──── 📂 css/
   |   └──── 📂 js/
   |
   ├── 📂 widget/
   |   ├──── 📄 shareable-lifeline-banner-widget.html 
   |   └──── 📄 shareable-lifeline-float-widget.html 
   |
   ├── 📂 demo/
   |   ├──── 📂 demo-assets/ 
   |   |     ├──── 📂 demo-css/ 
   |   |     └──── 📂 demo-images/ <!-- Used Both In This README and demo-page.html -->
   |   |
   |   └──── 📄 demo-page.html
   |
   ├── 📄 README.md
   └── 📄 LICENSE.txt
```

<br>

[*Return to Top*](#shareable-lifeline-widget-collection)

<br><br>

## Roadmap
      [-] Banner Widget
         [?] Alternate Banner Messages?

      [-] Float Widget
         [-] Finish Decision Tree Options & National Resources
         [?] Local Resource Finder?


<br>
<br>


## Detailed Checklist Before Public Release

<!--[!]--> <h3>Smooth Animations</h3>

         [-] Banner
            [-] Expand, Minimize, Collapse 
            [-] Hero Image Pop/Bounce
            [-] Hover For Banner
            [-] Hover For Text
            [-] Hover For Action Buttons
            [-] Click On Action
            [?] Blender Phone 988 Dial Sequence?
            [-] Dismiss Banner Button Hover
            [-] Dismiss Banner Button Clicked
            [-] Dismiss All Widgets Button Clicked
            [-] Dismiss All Widgets Button Hover
               [-] Tooltip
            
         [-] Float
            [-] Message Bubble In-Out
            [-] Float Panel In-Out
            [-] Icon Pulse
            [-] Panel Buttons Hover
            [-] Panel Buttons Clicked
            [-] Dismiss Panel Hover
            [-] Dismiss Panel Clicked
            [-] Dismiss All Widgets Button Clicked
            [-] Dismiss All Widgets Button Hover
               [-] Tooltip
            
<!--[!]--> <h3>CSS Clean-Up & Scoping</h3>

         [-] Banner
            [-]


         [-] Float
            [-]

<!--[!]--> <h3>Clean-Up JS & Const</h3>

      [?] 
         [?]

      [?] 
         [?]


<!--[!]--> <h3>Responsive By Design</h3>

         [-] Banner
            [-] Responsive Text Positioning
            [-] Action Buttons Placement

         [-] Float
            [-] Responsive Text Positioning

<!--[!]--> <h3>Accessibility</h3>

         [-] Banner
            [?] Translatable Text?
            [-] Aria Labels


         [-] Float
            [?] Translatable Text?
            [-] Aria Labels

<!--[!]--> <h3>Polish Demo Page</h3>

      [-] 
         [-] Screenshots / GIF

      [?] 
         [?] 

      [?] 
         [?] 


<!--[!]--> <h3>Update README</h3>

      [?] 
         [?]

      [?] 
         [?] 

<!--[!]--> <h3>Assets</h3>

      [-] Remake Navigation Button SVGs
      [-] Add Icons To Float Back Buttons
      [-] Add Icons To Banner Action Buttons
      [-] Remake And Optimize Float Icon
      [-] Transition To Web-Based Fonts
      [?] Blender Phone 988 Dial Sequence? 


<br><br>

## Licensing & Attribution
*Creative Commons CC0 1.0 Universal (Public Domain Dedication)*

<br>

To the extent possible under law, the creator of this work has waived all copyright and related or neighboring rights to this work. You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission.

[*Return to Top*](#shareable-lifeline-widget-collection)