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

### Theme Presets

The widget now includes multiple built-in theme presets that can be applied to match your site's design or user preferences. Each theme is carefully designed with accessibility and visual polish in mind.

**Available Themes:**
- `default` - Original blue theme (back-compatible)
- `calm` - Soft, friendly hues for a gentle feel
- `contrast` - High-contrast AA/AAA compliant for maximum accessibility
- `neutral` - Minimal gray palette for brandless integration
- `dark` - Dark-mode friendly with layered shadows
- `warm` - Warm, welcoming earth tones (orange/amber)
- `ocean` - Cool, serene blue-green tones
- `forest` - Natural green tones for a calming effect
- `purple` - Calming purple/lavender palette
- `auto` - Automatically inherits colors from your site's CSS variables

**Theme Showcase:**

See [THEME_SHOWCASE.md](docs/THEME_SHOWCASE.md) for complete visual examples of all 10 themes.

<table>
<tr>
<td><img src="docs/screenshots/theme-default.png" alt="Default Theme" width="100%"/><br/><b>Default</b> - Blue accents, professional</td>
<td><img src="docs/screenshots/theme-calm.png" alt="Calm Theme" width="100%"/><br/><b>Calm</b> - Soft, friendly teal</td>
<td><img src="docs/screenshots/theme-contrast.png" alt="Contrast Theme" width="100%"/><br/><b>Contrast</b> - WCAG AAA compliant</td>
</tr>
<tr>
<td><img src="docs/screenshots/theme-dark.png" alt="Dark Theme" width="100%"/><br/><b>Dark</b> - Low-light optimized</td>
<td><img src="docs/screenshots/theme-warm.png" alt="Warm Theme" width="100%"/><br/><b>Warm</b> - Earth tones, welcoming</td>
<td><img src="docs/screenshots/theme-ocean.png" alt="Ocean Theme" width="100%"/><br/><b>Ocean</b> - Cool, serene blues</td>
</tr>
<tr>
<td><img src="docs/screenshots/theme-purple.png" alt="Purple Theme" width="100%"/><br/><b>Purple</b> - Calming lavender</td>
<td colspan="2"><i>Additional themes: Forest (green), Neutral (gray), Auto (site-adaptive)</i></td>
</tr>
</table>

**Apply a theme using the data-theme attribute:**

```html
<!-- Float widget with calm theme -->
<div id="lifeline-float-widget-container" data-theme="calm"></div>

<!-- Banner widget with dark theme -->
<div id="lifeline-banner-widget-container" data-theme="dark"></div>
```

**Or use the global configuration API (before loading the widget):**

```html
<script>
window.LifelineWidgetConfig = {
  theme: 'dark',  // Apply dark theme to all widgets
  autoDetectTheme: true,  // Use prefers-color-scheme (dark/light)
  autoDetectBrandColor: true  // Extract primary color from host site
};
</script>
<script src="path/to/shareable-lifeline-widget-bundle.js"></script>
```

**Runtime theme changes (after widget loads):**

```javascript
// Change theme programmatically
window.LifelineWidget.setTheme('contrast');

// Get current theme
const currentTheme = window.LifelineWidget.getCurrentTheme();

// Apply custom CSS variables
window.LifelineWidget.setVariables({
  '--lifeline-global-primary': '#47607c',
  '--lifeline-global-secondary': '#2a3439'
});
```

<br>

### Smart Adaptation Features

**Auto-detect OS Dark Mode:**
When `autoDetectTheme: true`, the widget automatically uses the dark theme when the user's operating system is in dark mode.

**Auto-detect Brand Color:**
When `autoDetectBrandColor: true`, the widget attempts to extract your site's primary brand color from common CSS variables (`--color-primary`, `--brand-primary`, etc.) or link colors, and applies it as `--lifeline-global-primary`.

**Example Configuration:**

```html
<script>
window.LifelineWidgetConfig = {
  autoDetectTheme: true,  // Respect user's dark mode preference
  autoDetectBrandColor: true,  // Match your site's brand color
  variables: {
    // Override specific variables if needed
    '--lifeline-float-panel-bg': 'rgba(255, 255, 255, 0.95)'
  }
};
</script>
```

<br>

### Quick Escape Button (Safety Feature)

**Critical for users in dangerous situations** - The widget includes a Quick Escape feature designed to protect users who may be in unsafe environments (domestic violence, abuse, shared devices).

**Features:**
- **Discreet red × button** in top-right corner
- **Double-ESC keyboard shortcut** (press ESC twice within 500ms)
- **Instant redirect** to a safe website (Google weather by default)
- **Clears browser history** to hide the visit

**Configuration:**

```html
<script>
window.LifelineWidgetConfig = {
  // Quick Escape is enabled by default
  showQuickEscapeButton: true,  // Show the × button
  enableQuickEscapeKey: true,   // Enable ESC ESC shortcut
  escapeURL: 'https://www.google.com/search?q=weather',  // Where to redirect
  doubleEscapePress: true,      // Require double-press (prevents accidents)
  escapeKey: 'Escape'           // Key to use (default: Escape)
};
</script>
```

**To disable Quick Escape entirely:**

```javascript
window.LifelineWidgetConfig = {
  showQuickEscapeButton: false,
  enableQuickEscapeKey: false
};
```

**Programmatic trigger:**

```javascript
// Trigger quick exit from your own code
window.LifelineWidget.quickExit();
```

**How it works:**
1. User clicks the red × button OR presses ESC twice quickly
2. Widget immediately redirects to the escape URL
3. Browser history is replaced (not just added to) to hide the visit
4. This helps protect users on shared devices from abusers checking browsing history

⚠️ **Important:** While this feature helps protect users, remind them that truly determined attackers may use other methods to monitor device usage. For maximum safety, users should clear all browser data and use incognito/private browsing mode.

<br>

### Multi-Language Support

**NEW: Internationalization (i18n)** - The widget now supports multiple languages with automatic detection.

**Supported Languages:**
- English (en-US) - Default
- Spanish (es-US) - Full translation

**Auto-detection:**
The widget automatically detects the user's browser language. If the browser is set to Spanish, the widget will load Spanish translations automatically.

**Manual language selection:**

```html
<script>
window.LifelineWidgetConfig = {
  language: 'es-US'  // Force Spanish
};
</script>
```

**Runtime language switching:**

```javascript
// Change language after widget loads
await window.LifelineWidget.setLanguage('es-US');

// Get translation
const helpText = window.LifelineWidget.t('messages.intro_1');
```

**Adding new languages:**
Create a new JSON file in `/assets/data/i18n/` following the structure of `en-US.json`. The widget will automatically load it when the corresponding language is requested.

<br>

### Configuration Examples

For ready-to-use configurations for common scenarios (healthcare providers, public libraries, crisis centers, etc.), see [docs/CONFIGURATION_EXAMPLES.md](docs/CONFIGURATION_EXAMPLES.md).

**Quick links:**
- [Healthcare Provider Setup](docs/CONFIGURATION_EXAMPLES.md#healthcare-provider)
- [Public Library Setup](docs/CONFIGURATION_EXAMPLES.md#public-library)
- [Maximum Safety Configuration](docs/CONFIGURATION_EXAMPLES.md#maximum-safety-setup)
- [All Theme Examples](docs/CONFIGURATION_EXAMPLES.md#theme-configurations)

<br>

**Example Configuration:**

```html
<script>
window.LifelineWidgetConfig = {
  autoDetectTheme: true,  // Respect user's dark mode preference
  autoDetectBrandColor: true,  // Match your site's brand color
  variables: {
    // Override specific variables if needed
    '--lifeline-float-panel-bg': 'rgba(255, 255, 255, 0.95)'
  }
};
</script>
```

<br>

### Manual Style Customization

**NEW: Comprehensive CSS Variable System** - The widget now includes 100+ CSS variables for fine-grained control over every visual aspect.

#### Variable Categories

The widget provides hierarchical control through scoped CSS custom properties:

- **Typography** - Font families, sizes, weights, line heights
- **Spacing** - Consistent spacing scale (xs to 3xl)
- **Border Radius** - Corner roundness for all components
- **Borders** - Width, style, and color options
- **Opacity** - Transparency levels for different states
- **Shadows** - Elevation and depth control
- **Transitions** - Animation timing and easing
- **Component-Specific** - Dedicated variables for buttons, panels, etc.

**Complete Reference:** See [docs/CSS_VARIABLES.md](docs/CSS_VARIABLES.md) for all 100+ variables with descriptions and examples.

#### Quick Examples

**Custom brand colors:**
```css
.lifeline-float-main {
  --lifeline-global-primary: #your-brand-color;
  --lifeline-global-secondary: #your-secondary-color;
  --lifeline-global-accent: #your-accent-color;
}
```

**Rounded design:**
```css
.lifeline-float-main {
  --lifeline-radius-button: var(--lifeline-radius-full);  /* Fully rounded */
  --lifeline-radius-panel: var(--lifeline-radius-2xl);    /* Extra rounded */
}
```

**Larger text for accessibility:**
```css
.lifeline-float-main {
  --lifeline-font-size-base: 1.125rem;     /* 18px instead of 16px */
  --lifeline-line-height-normal: 1.75;     /* More relaxed spacing */
  --lifeline-font-weight-normal: 500;      /* Slightly bolder */
}
```

**Custom spacing:**
```css
.lifeline-float-main {
  --lifeline-float-bottom-margin: var(--lifeline-space-xl);  /* 32px */
  --lifeline-float-right-margin: var(--lifeline-space-lg);   /* 24px */
  --lifeline-float-panel-padding: var(--lifeline-space-lg);  /* 24px */
}
```

**Subtle shadows:**
```css
.lifeline-float-main {
  --lifeline-float-shadow: var(--lifeline-shadow-sm);
  --lifeline-float-shadow-hover: var(--lifeline-shadow-md);
}
```

#### Per-Theme Customization

Each theme automatically configures dozens of variables for a cohesive look:

- **Calm** - Softer shadows, more rounded corners, relaxed spacing
- **Contrast** - Bolder fonts, thicker borders, sharper edges for clarity
- **Dark** - Layered shadows, modern radius, optimized for dark backgrounds
- **Warm** - Friendly roundness, warm-toned shadows, inviting spacing
- **Ocean** - Fluid curves, cool-toned shadows, wave-like styling
- **Forest** - Organic roundness, natural shadows, calming aesthetics
- **Purple** - Gentle curves, lavender-toned shadows, smooth transitions
- **Neutral** - Professional, clean lines, subtle styling
- **Auto** - Inherits from host site CSS variables

#### Original Global Variables (Still Supported)

For backward compatibility, the original simplified variables still work:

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
   |   |     └──── 📄 shareable-lifeline-widget-bundle.css
   |   ├──── 📂 js/
   |   |     ├──── 📄 shareable-lifeline-widget-bundle.js
   |   |     └──── 📄 dynamic-widget-loader.js
   |   └──── 📂 data/
   |         └──── 📄 lifeline-widget-script.json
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

## JSON-Driven Dialog System

The floating widget now features an advanced, **JSON-driven conversation system** that provides comprehensive crisis support pathways. This system automatically loads and renders interactive dialog trees from `assets/data/lifeline-widget-script.json`.

### Features

- **Dynamic Content Loading**: Conversations are loaded from JSON, making them easy to update without modifying code
- **Multiple Text Variants**: Each message has 5-7 variations to feel more natural and personalized
- **Delivery Modes**: 
  - **Typewriter effect**: Text appears character-by-character for a conversational feel
  - **Instant mode**: Text appears immediately (user preference saved in localStorage)
- **Smart Navigation**: Built-in history allows users to go back through their conversation
- **Graceful Fallback**: If JSON fails to load, the widget falls back to static HTML content

### Resource Coverage

The dialog system covers comprehensive crisis support including:

- **Suicide Prevention**: 988 Suicide & Crisis Lifeline (call, text, chat)
- **Veterans Support**: Veterans Crisis Line (988 press 1, text 838255)
- **Domestic Violence**: National Hotline (chat, call, text)
- **Sexual Assault**: RAINN National Hotline
- **Child & Elder Abuse**: Specialized helplines
- **Homelessness**: 211 and HUD resources
- **Mental Health**: NAMI, Crisis Text Line, therapy directories
- **Substance Use**: SAMHSA National Helpline
- **LGBTQ+ Support**: Trevor Project, Trans Lifeline
- **Disaster Support**: Disaster Distress Helpline

All resources include:
- ✅ Verified official phone numbers and websites
- ✅ Multiple contact methods (call, text, chat)
- ✅ 24/7 availability information
- ✅ Proper `tel:`, `sms:`, and `https:` link formats

### Customizing Dialog Content

To modify the conversation flow, edit `assets/data/lifeline-widget-script.json`. The JSON follows this structure:

```json
{
  "nodes": [
    {
      "id": "unique-node-id",
      "speaker": "assistant",
      "text": ["Variant 1", "Variant 2", "Variant 3", "..."],
      "delivery": {
        "mode": "typewriter",
        "speed_ms": 45,
        "pause_before_ms": 800,
        "tone": "calm-reassuring"
      },
      "choices": [
        {
          "label": "Button text",
          "go_to": "next-node-id"
        }
      ]
    }
  ]
}
```

**Important**: Ensure all `go_to` references point to valid node IDs, or use `"go_to": "external_link"` with a `url` field for external resources.

### Toggle Animation Mode

Users can toggle between typewriter and instant text modes:

```javascript
window.LifelineWidget.toggleAnimationMode();
```

The preference is automatically saved in localStorage.

<br>

[*Return to Top*](#shareable-lifeline-widget-collection)

<br><br>

## Accessibility & UX Features

The widget includes several built-in accessibility and user experience enhancements:

### Keyboard Accessibility
- **ESC key**: Closes the float panel
- **Tab navigation**: All buttons and links are keyboard-accessible
- **Focus outlines**: Clear visual indicators for keyboard users
- **Focus management**: Focus returns to launcher button when panel closes

### Mobile Optimization
- **Scroll lock**: When the float panel opens on mobile devices, body scroll is disabled to prevent background scrolling
- **Responsive sizing**: Panel and buttons adapt to screen size
- **Touch-friendly**: All interactive elements sized for touch targets

### Visual Affordances
- **Scroll shadow**: A subtle shadow appears at the bottom of the panel when content overflows, indicating more content below
- **Hover effects**: Buttons lift slightly on hover with smooth transitions
- **Loading indicators**: Thinking dots animation during typewriter pauses
- **Smooth animations**: All state changes use CSS transitions for polish

### User Preferences
- **Bubble dismissal**: Once the intro bubble is dismissed, it won't reappear (saved in localStorage)
- **Animation mode**: Typewriter vs instant text preference persists across sessions
- **Theme persistence**: Applied themes remain across page loads when set via configuration

<br>

## Troubleshooting

### Widget not appearing
- Verify container div IDs match: `lifeline-float-widget-container` and/or `lifeline-banner-widget-container`
- Check browser console for fetch errors - ensure paths to widget files are correct
- Confirm CSS and JS files are loaded before the widget initializes

### JSON dialog not loading
- Check browser console for fetch errors
- Ensure `/assets/data/lifeline-widget-script.json` is accessible from your server
- If JSON fails, the widget falls back to static HTML content automatically
- Verify JSON is valid (no syntax errors) using a JSON validator

### Theme not applying
- Ensure `data-theme` attribute is set on the widget root element (`.lifeline-float-main` or `.lifeline-banner-main`)
- If using `window.LifelineWidgetConfig`, define it **before** loading the bundle.js script
- Use browser DevTools to verify CSS variables are being applied

### Auto-detection not working
- **autoDetectTheme**: Check if browser supports `prefers-color-scheme` media query
- **autoDetectBrandColor**: Ensure your site has CSS variables like `--color-primary` or visible link colors
- Variables must be defined on `:root` or `html` element to be detected

### Links not working
- External links require proper protocols (`https://`, `tel:`, `sms:`)
- Pop-up blockers may prevent new tabs - inform users to allow pop-ups
- Phone/SMS links only work on devices with appropriate capabilities

### localStorage issues
- Some browsers may block localStorage in private/incognito mode
- If users clear browser data, preferences (bubble dismissal, animation mode) will reset
- This is expected behavior and doesn't break functionality

### Positioning not working
- Ensure `position` property is set in `window.LifelineWidgetConfig` before widget loads
- Use `window.LifelineWidget.setPosition()` to change position after load
- Check for CSS conflicts from host site that might override positioning

### Accessibility issues
- Run automated tests with axe DevTools or Lighthouse
- Test with actual screen readers (NVDA, JAWS, VoiceOver, TalkBack)
- Verify keyboard navigation works (Tab, Enter, ESC)
- Check color contrast meets WCAG AA standards (use contrast theme if needed)

### Print output not formatted correctly
- Use Print Preview to test before printing
- Ensure browser print styles aren't overridden by host site CSS
- Panel content should automatically display when printing

<br>

## Additional Documentation

For comprehensive guides on advanced features, accessibility, and customization:

- **[Accessibility Guide](docs/ACCESSIBILITY.md)** - WCAG compliance, screen reader support, keyboard navigation, testing procedures
- **[Advanced Features](docs/ADVANCED_FEATURES.md)** - Positioning options, animation control, print support, runtime API, event hooks
- **[CSS Variables Reference](docs/CSS_VARIABLES.md)** - Complete list of 100+ customizable CSS variables
- **[Configuration Examples](docs/CONFIGURATION_EXAMPLES.md)** - Ready-to-use setups for various use cases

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