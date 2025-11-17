# CSS Variables Reference

Complete reference for all Lifeline Widget CSS custom properties (variables). Use these to customize the widget appearance without modifying the core CSS.

## Table of Contents
1. [Global Color Palette](#global-color-palette)
2. [Typography](#typography)
3. [Spacing](#spacing)
4. [Border Radius](#border-radius)
5. [Borders](#borders)
6. [Opacity & Transparency](#opacity--transparency)
7. [Shadows & Elevation](#shadows--elevation)
8. [Transitions & Animations](#transitions--animations)
9. [Z-Index Layers](#z-index-layers)
10. [Float Widget Variables](#float-widget-variables)
11. [Banner Widget Variables](#banner-widget-variables)
12. [Button Variables](#button-variables)
13. [Choice/Link Variables](#choicelink-variables)

---

## Global Color Palette

Primary colors used throughout the widget:

```css
--lifeline-global-primary: rgb(0, 123, 255);      /* Main brand color */
--lifeline-global-secondary: rgb(51, 51, 51);     /* Secondary/dark color */
--lifeline-global-accent: rgb(206, 206, 206);     /* Accent/light color */
--lifeline-global-success: #28a745;               /* Success states */
--lifeline-global-warning: #ffc107;               /* Warning states */
--lifeline-global-danger: #dc3545;                /* Danger/error states */
--lifeline-global-info: #17a2b8;                  /* Info states */
```

---

## Typography

### Font Families

```css
--lifeline-font-primary: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--lifeline-font-heading: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--lifeline-font-mono: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
```

### Font Sizes

```css
--lifeline-font-size-xs: 0.75rem;    /* 12px */
--lifeline-font-size-sm: 0.875rem;   /* 14px */
--lifeline-font-size-base: 1rem;     /* 16px - default */
--lifeline-font-size-md: 1.125rem;   /* 18px */
--lifeline-font-size-lg: 1.25rem;    /* 20px */
--lifeline-font-size-xl: 1.5rem;     /* 24px */
--lifeline-font-size-2xl: 2rem;      /* 32px */
```

### Font Weights

```css
--lifeline-font-weight-light: 300;
--lifeline-font-weight-normal: 400;    /* default */
--lifeline-font-weight-medium: 500;
--lifeline-font-weight-semibold: 600;
--lifeline-font-weight-bold: 700;
```

### Line Heights

```css
--lifeline-line-height-tight: 1.25;
--lifeline-line-height-normal: 1.5;    /* default */
--lifeline-line-height-relaxed: 1.75;
```

---

## Spacing

Consistent spacing scale throughout the widget:

```css
--lifeline-space-xs: 0.25rem;    /* 4px */
--lifeline-space-sm: 0.5rem;     /* 8px */
--lifeline-space-md: 1rem;       /* 16px - default */
--lifeline-space-lg: 1.5rem;     /* 24px */
--lifeline-space-xl: 2rem;       /* 32px */
--lifeline-space-2xl: 3rem;      /* 48px */
--lifeline-space-3xl: 4rem;      /* 64px */
```

---

## Border Radius

Control roundness of corners:

```css
--lifeline-radius-none: 0;
--lifeline-radius-sm: 0.25rem;     /* 4px */
--lifeline-radius-md: 0.5rem;      /* 8px */
--lifeline-radius-lg: 0.75rem;     /* 12px */
--lifeline-radius-xl: 1rem;        /* 16px */
--lifeline-radius-2xl: 1.5rem;     /* 24px */
--lifeline-radius-full: 9999px;    /* Fully rounded/circular */
```

### Component-Specific Radius

```css
--lifeline-radius-button: var(--lifeline-radius-md);     /* 8px */
--lifeline-radius-panel: var(--lifeline-radius-lg);      /* 12px */
--lifeline-radius-bubble: var(--lifeline-radius-xl);     /* 16px */
--lifeline-radius-input: var(--lifeline-radius-sm);      /* 4px */
```

---

## Borders

```css
--lifeline-border-width-thin: 1px;
--lifeline-border-width-medium: 2px;
--lifeline-border-width-thick: 3px;
--lifeline-border-width-heavy: 4px;

--lifeline-border-style: solid;
--lifeline-border-color: var(--lifeline-global-accent);
```

---

## Opacity & Transparency

```css
--lifeline-opacity-transparent: 0;
--lifeline-opacity-faint: 0.1;
--lifeline-opacity-light: 0.25;
--lifeline-opacity-medium: 0.5;
--lifeline-opacity-strong: 0.75;
--lifeline-opacity-opaque: 0.9;
--lifeline-opacity-full: 1;
```

### Component Opacities

```css
--lifeline-opacity-panel-bg: 0.85;
--lifeline-opacity-overlay: 0.4;
--lifeline-opacity-disabled: 0.5;
--lifeline-opacity-hover: 0.8;
```

---

## Shadows & Elevation

Pre-defined shadow levels for consistent depth:

```css
--lifeline-shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--lifeline-shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--lifeline-shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--lifeline-shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--lifeline-shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

### Layered Shadows

```css
--lifeline-shadow-layered: 2px 4px 6px rgba(0,0,0,0.3), 4px 6px 10px rgba(0,0,0,0.2);
--lifeline-shadow-layered-strong: 2px 4px 12px rgba(0, 0, 0, 0.5), 4px 8px 24px rgba(0, 0, 0, 0.3);
```

---

## Transitions & Animations

```css
--lifeline-transition-fast: 150ms ease-in-out;
--lifeline-transition-base: 300ms ease-in-out;
--lifeline-transition-slow: 600ms ease-in-out;
--lifeline-transition-slower: 1000ms ease-in-out;
```

### Easing Functions

```css
--lifeline-ease-in: cubic-bezier(0.4, 0, 1, 1);
--lifeline-ease-out: cubic-bezier(0, 0, 0.2, 1);
--lifeline-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
```

---

## Z-Index Layers

Consistent stacking order:

```css
--lifeline-z-base: 1;
--lifeline-z-dropdown: 1000;
--lifeline-z-sticky: 1020;
--lifeline-z-fixed: 1030;
--lifeline-z-modal-backdrop: 1040;
--lifeline-z-modal: 1050;
--lifeline-z-popover: 1060;
--lifeline-z-tooltip: 1070;
--lifeline-z-notification: 1080;
--lifeline-z-escape-button: 99999;
```

---

## Float Widget Variables

### Colors

```css
--lifeline-float-button-bg: var(--lifeline-global-primary);
--lifeline-float-button-text: var(--lifeline-global-accent);
--lifeline-float-button-border-color: var(--lifeline-global-secondary);
--lifeline-float-panel-bg: rgba(175, 176, 177, 0.85);
--lifeline-float-panel-text: var(--lifeline-global-secondary);
--lifeline-float-bubble-bg: var(--lifeline-global-accent);
--lifeline-float-bubble-text: var(--lifeline-global-secondary);
```

### Sizing

```css
--lifeline-float-button-size: 5rem;           /* 80px */
--lifeline-float-icon-size: 3rem;             /* 48px */
--lifeline-float-panel-width: 16.25rem;       /* 260px */
--lifeline-float-panel-max-width: 90vw;
--lifeline-float-panel-max-height: 80vh;
```

### Spacing

```css
--lifeline-float-bottom-margin: 3rem;         /* 48px from bottom */
--lifeline-float-right-margin: 1rem;          /* 16px from right */
--lifeline-float-panel-padding: 1rem;
--lifeline-float-button-padding: 0.5rem;
```

### Animations

```css
--lifeline-float-transition: 600ms ease-in-out;
--lifeline-float-icon-pulse-interval: 15s;
--lifeline-float-hover-lift: -2px;
```

---

## Banner Widget Variables

### Colors

```css
--lifeline-banner-bg: linear-gradient(#273533f2, #47607cdc);
--lifeline-banner-text: var(--lifeline-global-accent);
--lifeline-banner-button-bg: var(--lifeline-global-secondary);
```

### Sizing

```css
--lifeline-banner-width: 85%;
--lifeline-banner-max-width: 1200px;
--lifeline-banner-min-height: 80px;
```

### Spacing

```css
--lifeline-banner-padding: 1.5rem;            /* 24px */
--lifeline-banner-bottom: 0;
```

---

## Button Variables

```css
--lifeline-button-font-size: var(--lifeline-font-size-base);
--lifeline-button-font-weight: var(--lifeline-font-weight-medium);
--lifeline-button-padding-y: 0.5rem;
--lifeline-button-padding-x: 1rem;
--lifeline-button-radius: var(--lifeline-radius-button);
--lifeline-button-transition: var(--lifeline-transition-base);
```

### Button Sizes

```css
/* Small */
--lifeline-button-sm-font-size: 0.875rem;
--lifeline-button-sm-padding-y: 0.25rem;
--lifeline-button-sm-padding-x: 0.5rem;

/* Large */
--lifeline-button-lg-font-size: 1.25rem;
--lifeline-button-lg-padding-y: 1rem;
--lifeline-button-lg-padding-x: 1.5rem;
```

---

## Choice/Link Variables

```css
--lifeline-choice-bg: var(--lifeline-global-primary);
--lifeline-choice-text: white;
--lifeline-choice-bg-hover: var(--lifeline-global-secondary);
--lifeline-choice-padding: 1rem;
--lifeline-choice-radius: 0.5rem;
--lifeline-choice-gap: 0.5rem;
```

---

## Usage Examples

### Example 1: Custom Brand Colors

```css
.lifeline-float-main {
  --lifeline-global-primary: #your-brand-color;
  --lifeline-global-secondary: #your-secondary-color;
  --lifeline-global-accent: #your-accent-color;
}
```

### Example 2: Rounded Design

```css
.lifeline-float-main {
  --lifeline-radius-button: var(--lifeline-radius-full);  /* Fully rounded buttons */
  --lifeline-radius-panel: var(--lifeline-radius-2xl);    /* Extra rounded panel */
}
```

### Example 3: Larger Text

```css
.lifeline-float-main {
  --lifeline-font-size-base: 1.125rem;  /* 18px instead of 16px */
  --lifeline-line-height-normal: 1.75;  /* More relaxed line spacing */
}
```

### Example 4: Subtle Shadows

```css
.lifeline-float-main {
  --lifeline-float-shadow: var(--lifeline-shadow-sm);
  --lifeline-float-shadow-hover: var(--lifeline-shadow-md);
}
```

### Example 5: Custom Spacing

```css
.lifeline-float-main {
  --lifeline-float-bottom-margin: var(--lifeline-space-xl);  /* 32px */
  --lifeline-float-right-margin: var(--lifeline-space-lg);   /* 24px */
}
```

---

## Per-Theme Customization

Each theme can override any of these variables. For example, the "contrast" theme overrides:

- Font weights (heavier for better readability)
- Border widths (thicker for visibility)
- Border radius (sharper edges for clarity)
- Opacity (higher for better contrast)
- Shadows (stronger for depth perception)

See individual theme definitions in `shareable-lifeline-widget-bundle.css` for specific values.

---

## Best Practices

1. **Use semantic variables**: Prefer `--lifeline-global-primary` over hardcoded colors
2. **Respect the spacing scale**: Use predefined spacing variables for consistency
3. **Test accessibility**: Ensure sufficient contrast when customizing colors
4. **Mobile-first**: Consider how changes affect small screens
5. **Performance**: Avoid animating properties other than `transform` and `opacity`

---

For more information, see the main [README.md](../README.md) and [CONFIGURATION_EXAMPLES.md](CONFIGURATION_EXAMPLES.md).
