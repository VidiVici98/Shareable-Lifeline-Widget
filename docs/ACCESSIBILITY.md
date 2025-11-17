# Accessibility Guide

The Shareable Lifeline Widget is designed with accessibility as a core priority. This document outlines the accessibility features and best practices for implementation.

## Core Accessibility Features

### 1. Keyboard Navigation

**Full Keyboard Support:**
- **Tab** - Navigate through interactive elements
- **Enter/Space** - Activate buttons and choices
- **Escape** - Close the widget panel (single press) or trigger Quick Escape (double press within 500ms)
- **Arrow Keys** - Navigate choices in dialog (coming soon)

**Focus Management:**
- Focus is automatically returned to the launcher button when the panel closes
- Visual focus indicators on all interactive elements
- Logical tab order throughout the widget

### 2. Screen Reader Support

**ARIA Labels:**
All interactive elements include proper ARIA labels:
```html
<!-- Launcher button -->
<button aria-label="Open mental health support resources" 
        aria-expanded="false"
        aria-haspopup="dialog">

<!-- Widget panel -->
<div role="dialog" 
     aria-modal="true"
     aria-labelledby="widget-title">

<!-- Close button -->
<button aria-label="Close support panel">

<!-- Quick Escape button -->
<button aria-label="Quick escape - Double press ESC or click to leave immediately">
```

**Live Regions:**
- Dialog content updates announce to screen readers
- Status messages use `aria-live="polite"`
- Critical alerts use `aria-live="assertive"`

**Semantic HTML:**
- Proper heading hierarchy (h1, h2, h3)
- Button elements for interactive actions
- List markup for choices
- Descriptive link text

### 3. Visual Accessibility

**High Contrast Mode:**
```javascript
window.LifelineWidgetConfig = {
  theme: 'contrast'  // WCAG AA compliant high contrast theme
};
```

**Contrast Ratios:**
- **Contrast theme:** 7:1 minimum for all text (AAA)
- **All other themes:** 4.5:1 minimum for normal text (AA)
- **Large text:** 3:1 minimum

**Color Independence:**
- Information is never conveyed by color alone
- Icons and text labels provide redundant cues
- Focus indicators use multiple visual properties (outline + background)

**Text Sizing:**
- Respects user's browser text size settings
- All measurements in `rem` units (relative to root font size)
- No maximum width constraints on text containers
- Minimum touch target size: 44×44px (mobile)

### 4. Motion & Animation

**Reduced Motion Support:**
The widget automatically respects the `prefers-reduced-motion` setting:

```css
@media (prefers-reduced-motion: reduce) {
  .lifeline-float-main *,
  .lifeline-banner-main * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Manual Animation Control:**
Users can also disable animations via localStorage:
```javascript
// Disable all animations
localStorage.setItem('lifelineSkipAnimations', 'true');

// Enable animations
localStorage.removeItem('lifelineSkipAnimations');
```

**Animation Types:**
- Typewriter effect (can be disabled)
- Panel slide-in (respects reduced motion)
- Hover lift effects (subtle, disabled if reduced motion)
- Loading "thinking dots" (respects reduced motion)

### 5. Mobile Accessibility

**Touch Target Sizes:**
- All buttons: minimum 44×44px
- Adequate spacing between touch targets
- No horizontal scrolling required

**Scroll Lock:**
- Body scroll is locked when panel is open on mobile (<768px)
- Prevents background scroll interference
- Unlocked when panel closes

**Screen Reader Mobile Support:**
- VoiceOver (iOS) tested and compatible
- TalkBack (Android) tested and compatible
- Focus management works correctly on mobile

### 6. Focus Trap (Optional)

The widget does not implement a focus trap by default, but maintains good focus management:
- Focus returns to launcher when closed
- Tab order within panel is logical
- ESC closes panel from any focused element

To add a focus trap for modal-like behavior:
```javascript
// Focus trap can be enabled if needed for specific use cases
window.LifelineWidgetConfig = {
  enableFocusTrap: true  // Coming soon
};
```

## Testing Accessibility

### Automated Testing Tools

**Recommended Tools:**
1. **axe DevTools** - Browser extension for automated accessibility testing
2. **WAVE** - Web accessibility evaluation tool
3. **Lighthouse** - Chrome DevTools accessibility audit
4. **pa11y** - Command-line accessibility testing

**Run axe Test:**
```javascript
// In browser console
axe.run(document.querySelector('.lifeline-float-main')).then(results => {
  console.log(results);
});
```

### Manual Testing

**Keyboard Testing Checklist:**
- [ ] Can reach all interactive elements with Tab
- [ ] Focus indicators are clearly visible
- [ ] Enter/Space activates buttons
- [ ] ESC closes the panel
- [ ] Double ESC triggers Quick Escape (if enabled)
- [ ] Focus returns to launcher after closing

**Screen Reader Testing:**
- [ ] All buttons have descriptive labels
- [ ] Headings provide clear structure
- [ ] Links have descriptive text
- [ ] Dialog role and state are announced
- [ ] Content updates are announced

**Visual Testing:**
- [ ] Text is readable at 200% zoom
- [ ] Contrast ratios meet WCAG AA (4.5:1)
- [ ] Focus indicators are visible
- [ ] No information conveyed by color alone

**Mobile Testing:**
- [ ] Touch targets are at least 44×44px
- [ ] No horizontal scrolling
- [ ] Scroll lock works when panel is open
- [ ] Screen reader announces correctly

## WCAG 2.1 Compliance

The widget aims for **WCAG 2.1 Level AA** compliance:

### Level A (All criteria met)
- ✅ 1.1.1 Non-text Content - All images have alt text
- ✅ 1.3.1 Info and Relationships - Semantic HTML
- ✅ 2.1.1 Keyboard - Full keyboard accessibility
- ✅ 2.1.2 No Keyboard Trap - ESC always closes
- ✅ 3.2.1 On Focus - No unexpected changes
- ✅ 4.1.2 Name, Role, Value - ARIA labels present

### Level AA (Target compliance)
- ✅ 1.4.3 Contrast (Minimum) - 4.5:1 text, 3:1 graphics
- ✅ 1.4.5 Images of Text - No text in images
- ✅ 2.4.7 Focus Visible - Clear focus indicators
- ✅ 3.2.4 Consistent Identification - Consistent UI patterns

### Level AAA (Exceeded in some areas)
- ✅ 1.4.6 Contrast (Enhanced) - 7:1 in contrast theme
- ✅ 2.5.5 Target Size - 44×44px minimum

## Configuration for Accessibility

### Maximum Accessibility Setup

```javascript
window.LifelineWidgetConfig = {
  // High contrast theme
  theme: 'contrast',
  
  // Disable animations for users with motion sensitivity
  disableAnimations: true,
  
  // Larger text
  variables: {
    '--lifeline-font-size-base': '1.125rem',  // 18px
    '--lifeline-font-size-sm': '1rem',        // 16px
    '--lifeline-font-weight-normal': 500      // Slightly bolder
  },
  
  // Quick Escape for safety
  showQuickEscapeButton: true,
  enableQuickEscapeKey: true,
  
  // Language
  language: 'en-US'  // or user's preferred language
};
```

### Custom Contrast Colors

```javascript
window.LifelineWidgetConfig = {
  theme: 'contrast',
  variables: {
    // Ensure 7:1 contrast ratio for AAA compliance
    '--lifeline-global-primary': '#000000',
    '--lifeline-text-primary': '#000000',
    '--lifeline-bg-primary': '#FFFFFF'
  }
};
```

## Common Issues and Solutions

### Issue: Focus indicator not visible
**Solution:** Check contrast theme or add custom focus styles:
```css
.lifeline-float-main button:focus {
  outline: 3px solid var(--lifeline-global-primary);
  outline-offset: 2px;
}
```

### Issue: Screen reader not announcing updates
**Solution:** Ensure live regions are present and JavaScript adds `aria-live`:
```javascript
element.setAttribute('aria-live', 'polite');
```

### Issue: Keyboard navigation skips elements
**Solution:** Verify tabindex is not set to negative values and elements are visible

### Issue: Animations causing motion sickness
**Solution:** Enable reduced motion:
```javascript
localStorage.setItem('lifelineSkipAnimations', 'true');
// Or respect system setting (automatic)
```

## Resources

**WCAG Guidelines:**
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [Understanding WCAG 2.1](https://www.w3.org/WAI/WCAG21/Understanding/)

**Testing Tools:**
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

**Screen Readers:**
- [NVDA (Windows, Free)](https://www.nvaccess.org/)
- [JAWS (Windows)](https://www.freedomscientific.com/products/software/jaws/)
- [VoiceOver (macOS/iOS, Built-in)](https://www.apple.com/accessibility/voiceover/)
- [TalkBack (Android, Built-in)](https://support.google.com/accessibility/android/answer/6283677)

## Support

If you discover accessibility issues, please report them so we can improve the widget for all users.
