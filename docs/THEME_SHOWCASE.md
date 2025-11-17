# Theme Showcase

Visual demonstrations of all 10 theme presets with the Shareable Lifeline Widget.

## Default Theme

The default theme maintains the original appearance for backward compatibility with existing implementations.

![Default Theme](screenshots/theme-default.png)

**Characteristics:**
- Standard blue (#007bff) primary color
- Medium roundness (0.5-1rem borders)
- Balanced shadows
- Professional and approachable

---

## Calm Theme

Soft, friendly colors with increased roundness for a gentle, welcoming appearance.

![Calm Theme](screenshots/theme-calm.png)

**Characteristics:**
- Soft teal/aqua (#6CCAE0) primary color
- More rounded elements (0.75-1.5rem borders)
- Softer shadows
- Relaxed spacing
- Ideal for: General mental health support, counseling sites

---

## Contrast Theme

High-contrast, WCAG AAA compliant design for maximum accessibility.

![Contrast Theme](screenshots/theme-contrast.png)

**Characteristics:**
- Bold navy (#003d82) primary color
- Sharp edges (0.25-0.5rem borders)
- Heavy fonts (weight 500-800)
- Thick borders (2-4px)
- Meets WCAG AAA standards (7:1 contrast ratio)
- Ideal for: Accessibility-focused sites, government services

---

## Dark Theme

Modern dark mode with layered shadows and subtle glow effects.

![Dark Theme](screenshots/theme-dark.png)

**Characteristics:**
- Rich purple (#8b5cf6) primary color
- Dark backgrounds with 95% opacity
- Layered shadows with glow
- Modern radius (0.625-1.25rem)
- Ideal for: Dark mode sites, evening/night usage

---

## Warm Theme

Earth-toned colors with friendly roundness and warm shadow tints.

![Warm Theme](screenshots/theme-warm.png)

**Characteristics:**
- Warm orange (#e07a5f) primary color
- Friendly roundness (0.75-1.5rem borders)
- Warm-toned shadows
- Inviting and approachable
- Ideal for: Community centers, support groups

---

## Ocean Theme

Cool blue-green palette with fluid curves and calming aesthetics.

![Ocean Theme](screenshots/theme-ocean.png)

**Characteristics:**
- Ocean blue (#1e88a8) primary color
- Fluid curves (0.75-1.5rem borders)
- Cool-toned shadows
- Tranquil and soothing
- Ideal for: Meditation apps, wellness sites

---

## Purple Theme

Gentle lavender tones with soft curves and compassionate styling.

![Purple Theme](screenshots/theme-purple.png)

**Characteristics:**
- Lavender (#9b59b6) primary color
- Gentle curves (0.875-1.75rem borders)
- Lavender-toned shadows
- Soft and supportive
- Ideal for: Crisis hotlines, emotional support services

---

## Neutral Theme

Minimal, brandless gray palette for professional, unobtrusive integration.

![Neutral Theme - Coming Soon](screenshots/theme-default.png)

**Characteristics:**
- Gray (#6c757d) primary color
- Clean lines (0.375-0.5rem borders)
- Professional and minimal
- No brand association
- Ideal for: Corporate sites, professional services

---

## Forest Theme

Natural green tones with organic shapes and earthy aesthetics.

![Forest Theme - Coming Soon](screenshots/theme-default.png)

**Characteristics:**
- Forest green (#4a7c59) primary color
- Organic shapes (0.625-1.25rem borders)
- Natural aesthetics
- Grounding and stable
- Ideal for: Environmental organizations, outdoor programs

---

## Auto Theme

Intelligently inherits colors from your site's CSS variables for seamless integration.

![Auto Theme - Adapts to Site](screenshots/theme-default.png)

**Characteristics:**
- Extracts from `--color-primary`, `--brand-primary`, or link colors
- Validates contrast ratios for safety
- Falls back to default if no suitable colors found
- Seamless integration with any design system
- Ideal for: Sites with established brand colors

---

## Switching Themes

### Via HTML Attribute
```html
<div class="lifeline-float-main" data-theme="calm">
  <!-- Widget content -->
</div>
```

### Via JavaScript Config
```javascript
window.LifelineWidgetConfig = {
  theme: 'ocean'
};
```

### Via Runtime API
```javascript
// Change theme after initialization
window.LifelineWidget.setTheme('purple');
```

---

## Custom Variables

Each theme can be further customized using CSS variables:

```css
.lifeline-float-main[data-theme="calm"] {
  --lifeline-global-primary: #custom-color;
  --lifeline-radius-button: 2rem;
  --lifeline-font-size-base: 1.125rem;
}
```

See [CSS_VARIABLES.md](CSS_VARIABLES.md) for complete variable reference.

---

## Accessibility

All themes meet or exceed WCAG 2.1 Level AA standards. The **Contrast** theme specifically achieves Level AAA compliance with a 7:1 contrast ratio.

For accessibility details, see [ACCESSIBILITY.md](ACCESSIBILITY.md).
