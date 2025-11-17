# Lifeline Widget Configuration Examples

This document provides ready-to-use configuration examples for common use cases.

## Table of Contents
1. [Basic Configurations](#basic-configurations)
2. [Theme Configurations](#theme-configurations)
3. [Safety & Privacy Configurations](#safety--privacy-configurations)
4. [Language Configurations](#language-configurations)
5. [Runtime Configuration](#runtime-configuration)

---

## Basic Configurations

### Minimal Setup (Default)
```html
<script src="path/to/shareable-lifeline-widget-bundle.js"></script>
<div id="lifeline-float-widget-container"></div>
```

### Custom Theme
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'calm'  // default, calm, contrast, neutral, dark, warm, ocean, forest, purple, auto
};
</script>
<script src="path/to/shareable-lifeline-widget-bundle.js"></script>
<div id="lifeline-float-widget-container"></div>
```

---

## Theme Configurations

### Auto-Adapt to Host Site
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'auto',
  autoDetectTheme: true,
  autoDetectBrandColor: true
};
</script>
```

### Dark Mode Responsive
```html
<script>
window.LifelineWidgetConfig = {
  autoDetectTheme: true
};
</script>
```

### High Contrast (Accessibility)
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'contrast'
};
</script>
```

### Custom Brand Colors
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'neutral',
  variables: {
    '--lifeline-global-primary': '#your-brand-color',
    '--lifeline-global-secondary': '#your-secondary-color'
  }
};
</script>
```

---

## Safety & Privacy Configurations

### Maximum Safety Setup
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'neutral',
  showQuickEscapeButton: true,
  enableQuickEscapeKey: true,
  escapeURL: 'https://www.google.com/search?q=weather',
  doubleEscapePress: true
};
</script>
```

### Custom Escape URL
```html
<script>
window.LifelineWidgetConfig = {
  showQuickEscapeButton: true,
  escapeURL: 'https://www.weather.com'
};
</script>
```

### Disable Quick Escape
```html
<script>
window.LifelineWidgetConfig = {
  showQuickEscapeButton: false,
  enableQuickEscapeKey: false
};
</script>
```

---

## Language Configurations

### Spanish Language
```html
<script>
window.LifelineWidgetConfig = {
  language: 'es-US'
};
</script>
```

### Auto-Detect Language
```html
<script>
// Widget auto-detects from navigator.language
window.LifelineWidgetConfig = {
  theme: 'calm'
};
</script>
```

---

## Runtime Configuration

Change settings after widget loads:

```javascript
// Change theme
window.LifelineWidget.setTheme('dark');

// Change language
await window.LifelineWidget.setLanguage('es-US');

// Override variables
window.LifelineWidget.setVariables({
  '--lifeline-global-primary': '#new-color'
});

// Get current theme
const theme = window.LifelineWidget.getCurrentTheme();

// Trigger quick exit
window.LifelineWidget.quickExit();
```

---

## Use Case Examples

### Healthcare Provider
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'calm',
  autoDetectBrandColor: true,
  showQuickEscapeButton: false,
  language: 'en-US'
};
</script>
```

### Public Library
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'neutral',
  showQuickEscapeButton: true,
  enableQuickEscapeKey: true,
  doubleEscapePress: true
};
</script>
```

### Educational Institution
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'ocean',
  autoDetectBrandColor: true,
  showQuickEscapeButton: true
};
</script>
```

### Crisis Center Website
```html
<script>
window.LifelineWidgetConfig = {
  theme: 'calm',
  showQuickEscapeButton: true,
  language: 'en-US'
};
</script>
```

---

For more information, see the main [README.md](../README.md).
