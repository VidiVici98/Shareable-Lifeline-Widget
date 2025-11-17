# Advanced Features Guide

This guide covers advanced features and customization options for the Shareable Lifeline Widget.

## Table of Contents

1. [Advanced Positioning](#advanced-positioning)
2. [Animation Control](#animation-control)
3. [Print Support](#print-support)
4. [Accessibility Enhancements](#accessibility-enhancements)
5. [Performance Optimization](#performance-optimization)
6. [Runtime API](#runtime-api)
7. [Event Hooks](#event-hooks)

## Advanced Positioning

The float widget supports flexible positioning beyond the default bottom-right corner.

### Available Positions

```javascript
window.LifelineWidgetConfig = {
  position: 'bottom-right'  // Default
  // Options: 'bottom-right', 'bottom-left', 'top-right', 'top-left', 'bottom-center'
};
```

### Position Options

**`bottom-right`** (Default)
- Traditional position for floating widgets
- Doesn't interfere with most site elements
- Mobile-friendly

**`bottom-left`**
- Alternative position
- Useful if you have existing bottom-right widgets (chat, etc.)

**`top-right`**
- Less common but useful for specific layouts
- Keeps resources visible above the fold

**`top-left`**
- Rarely used
- Available for special design requirements

**`bottom-center`**
- Centered at bottom of viewport
- Maximum width: 400px
- Responsive on mobile
- Eye-catching position

### Runtime Position Changes

```javascript
// Change position after initialization
window.LifelineWidget.setPosition('bottom-left');

// Can be triggered by user action
document.getElementById('move-widget-btn').addEventListener('click', () => {
  window.LifelineWidget.setPosition('top-right');
});
```

### Mobile Positioning

On mobile devices (<768px), all positions automatically adjust for optimal usability:
- Reduced margins
- Smaller panel size
- Touch-friendly spacing

## Animation Control

### Disable All Animations

**Method 1: Configuration**
```javascript
window.LifelineWidgetConfig = {
  disableAnimations: true
};
```

**Method 2: LocalStorage**
```javascript
// User preference saved across sessions
localStorage.setItem('lifelineSkipAnimations', 'true');
```

**Method 3: System Preference**
The widget automatically respects `prefers-reduced-motion`:
```css
/* User's OS/browser setting */
@media (prefers-reduced-motion: reduce) {
  /* Animations disabled automatically */
}
```

### Selective Animation Control

```javascript
// Disable only typewriter effect
window.LifelineWidgetConfig = {
  disableTypewriter: true
};

// Disable only hover effects
window.LifelineWidgetConfig = {
  disableHoverEffects: true
};
```

### Animation Speed Control

```css
/* Custom animation speeds via CSS variables */
.lifeline-float-main {
  --lifeline-transition-fast: 100ms;    /* Default: 150ms */
  --lifeline-transition-normal: 200ms;  /* Default: 300ms */
  --lifeline-transition-slow: 400ms;    /* Default: 500ms */
}
```

## Print Support

The widget automatically formats content for printing.

### What Happens When Printing

**Hidden Elements:**
- Interactive buttons (launcher, close, escape)
- Intro bubble
- Toggle controls

**Visible Elements:**
- All resource information
- Phone numbers with `tel:` links shown
- Website URLs displayed after links
- Panel content expanded and visible

**Formatting:**
- Black and white for ink efficiency
- Page break avoidance for important content
- Clear hierarchy with headings

### Custom Print Styles

```css
@media print {
  /* Customize print appearance */
  .lifeline-float-main {
    /* Your custom print styles */
  }
}
```

### Print Programmatically

```javascript
// Expand panel before printing
window.print();
```

## Accessibility Enhancements

### ARIA Labels

All interactive elements include proper ARIA labels automatically:

```html
<!-- Automatically applied -->
<button aria-label="Open mental health support resources" 
        aria-haspopup="dialog"
        aria-expanded="false">
```

### Screen Reader Support

**Live Regions:**
- Content updates announced to screen readers
- Status messages use `aria-live="polite"`
- Critical alerts use `aria-live="assertive"`

**Keyboard Navigation:**
- Full keyboard support (Tab, Enter, ESC)
- Focus management (returns to launcher when closed)
- Visible focus indicators

### High Contrast Mode

The widget detects and adapts to high contrast mode:

```css
@media (prefers-contrast: high) {
  /* Automatically adjusts contrast ratios */
  /* Adds visible borders */
  /* Enhances focus indicators */
}
```

### Custom Accessibility Configuration

```javascript
window.LifelineWidgetConfig = {
  // Enhanced accessibility
  theme: 'contrast',                    // WCAG AAA compliant
  disableAnimations: true,              // No motion
  variables: {
    '--lifeline-font-size-base': '1.125rem',  // Larger text (18px)
    '--lifeline-font-weight-normal': 500      // Bolder text
  },
  
  // Focus trap for modal-like behavior (coming soon)
  enableFocusTrap: false
};
```

## Performance Optimization

### Lazy Loading

The widget uses lazy loading for optimal performance:

```javascript
// JSON data loads asynchronously
// Only loads when needed
// Doesn't block page render
```

### Resource Hints

Add resource hints to your HTML for faster loading:

```html
<!-- Preconnect to asset domains -->
<link rel="preconnect" href="https://yourcdn.com">

<!-- Prefetch widget assets -->
<link rel="prefetch" href="/assets/data/lifeline-widget-script.json">
<link rel="prefetch" href="/assets/data/i18n/en-US.json">
```

### Minification

For production, minify CSS and JS:

```bash
# Example using UglifyJS and CleanCSS
uglifyjs assets/js/shareable-lifeline-widget-bundle.js -o bundle.min.js
cleancss assets/css/shareable-lifeline-widget-bundle.css -o bundle.min.css
```

### Caching

Configure aggressive caching for widget assets:

```apache
# .htaccess example
<IfModule mod_expires.c>
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType application/json "access plus 1 day"
</IfModule>
```

## Runtime API

The widget exposes a comprehensive API for runtime control.

### Theme Control

```javascript
// Change theme
window.LifelineWidget.setTheme('ocean');

// Get current theme
const currentTheme = window.LifelineWidget.getCurrentTheme();
console.log(currentTheme); // 'ocean'

// Set custom variables
window.LifelineWidget.setVariables({
  '--lifeline-global-primary': '#FF6B6B',
  '--lifeline-radius-button': '2rem'
});
```

### Language Control

```javascript
// Change language
await window.LifelineWidget.setLanguage('es-US');

// Get translation
const text = window.LifelineWidget.t('widget.launcher_aria_label');

// Get current language
const lang = window.LifelineWidget.currentLang;
console.log(lang); // 'es-US'
```

### Position Control

```javascript
// Change position
window.LifelineWidget.setPosition('bottom-left');
```

### Quick Escape

```javascript
// Programmatically trigger quick escape
window.LifelineWidget.quickExit();

// Custom escape URL
window.LifelineWidgetConfig = {
  escapeURL: 'https://www.weather.com'
};
```

### Access Configuration

```javascript
// Get current configuration
const config = window.LifelineWidget.config;

// Check if animations are disabled
const noAnimations = window.LifelineWidget.skipAnimations;
```

## Event Hooks

### Custom Events

The widget dispatches custom events for integration:

```javascript
// Listen for theme changes
window.addEventListener('lifelineThemeChanged', (e) => {
  console.log('New theme:', e.detail.theme);
});

// Listen for language changes
window.addEventListener('lifelineLanguageChanged', (e) => {
  console.log('New language:', e.detail.language);
});

// Listen for panel open/close
window.addEventListener('lifelinePanelOpened', () => {
  console.log('Panel opened');
});

window.addEventListener('lifelinePanelClosed', () => {
  console.log('Panel closed');
});

// Listen for quick escape
window.addEventListener('lifelineQuickEscape', () => {
  console.log('Quick escape triggered');
  // You can add additional safety measures here
});
```

### Dispatching Custom Events

```javascript
// Create and dispatch custom event
const event = new CustomEvent('lifelineThemeChanged', {
  detail: { theme: 'ocean' }
});
window.dispatchEvent(event);
```

## Advanced Configuration Examples

### Maximum Accessibility Setup

```javascript
window.LifelineWidgetConfig = {
  theme: 'contrast',
  disableAnimations: true,
  position: 'bottom-center',
  language: 'en-US',
  
  variables: {
    '--lifeline-font-size-base': '1.125rem',
    '--lifeline-font-weight-normal': 500,
    '--lifeline-radius-button': '0.25rem'  // Less rounded for clarity
  },
  
  showQuickEscapeButton: true,
  enableQuickEscapeKey: true
};
```

### Minimal/Discreet Setup

```javascript
window.LifelineWidgetConfig = {
  theme: 'neutral',
  position: 'bottom-left',
  disableAnimations: true,
  
  variables: {
    '--lifeline-opacity-panel-bg': 0.98,  // More opaque
    '--lifeline-shadow-lg': 'none'         // No shadow
  },
  
  showQuickEscapeButton: true  // Still include safety feature
};
```

### High-Performance Setup

```javascript
window.LifelineWidgetConfig = {
  theme: 'default',
  disableAnimations: true,  // No animations = better performance
  
  // Lazy load language file
  language: 'en-US',
  
  // Minimal variable overrides
  variables: {}
};
```

### Mobile-Optimized Setup

```javascript
window.LifelineWidgetConfig = {
  theme: 'calm',
  position: 'bottom-center',  // Centered for mobile
  
  variables: {
    // Larger touch targets
    '--lifeline-space-md': '1.5rem',
    '--lifeline-font-size-base': '1rem',
    
    // Mobile-friendly panel
    '--lifeline-radius-panel': '1rem 1rem 0 0'  // Rounded top only
  },
  
  showQuickEscapeButton: true
};
```

## Browser Support

### Minimum Requirements

- **Modern Browsers:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Mobile:** iOS Safari 14+, Chrome Android 90+
- **Features:**
  - CSS Custom Properties (CSS Variables)
  - ES6 JavaScript (async/await, arrow functions)
  - Fetch API
  - LocalStorage
  - Media Queries Level 4 (prefers-reduced-motion, prefers-contrast)

### Progressive Enhancement

The widget uses progressive enhancement:
- Core functionality works in all browsers
- Advanced features enhance experience in modern browsers
- Graceful fallback for older browsers

### Polyfills (if needed)

```html
<!-- For older browsers -->
<script src="https://cdn.jsdelivr.net/npm/css-vars-ponyfill@2"></script>
<script>
  cssVars({
    // Options
  });
</script>
```

## Troubleshooting

### Position not changing
**Solution:** Ensure `data-position` attribute is being applied. Check browser console for errors.

### Animations still playing despite disabling
**Solution:** Clear localStorage and hard refresh: `localStorage.clear()` then `Ctrl+Shift+R`

### Print styles not applying
**Solution:** Test print preview. Ensure no conflicting CSS from host site.

### ARIA labels not announced
**Solution:** Test with multiple screen readers. Ensure elements are visible and focusable.

## Best Practices

1. **Test with real users** - Especially those with disabilities
2. **Respect user preferences** - Don't override motion/contrast settings
3. **Keep it simple** - Don't over-customize if not needed
4. **Monitor performance** - Use Lighthouse and browser DevTools
5. **Update regularly** - Check for widget updates and security patches

## Resources

- [Accessibility Guide](ACCESSIBILITY.md)
- [CSS Variables Reference](CSS_VARIABLES.md)
- [Configuration Examples](CONFIGURATION_EXAMPLES.md)
- [Main README](../README.md)
