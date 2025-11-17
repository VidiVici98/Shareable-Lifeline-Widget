/*====================================================

JS Fetch And Embed For Lifeline Widget

====================================================*/

// ===== Global namespace for Lifeline Widget API =====
window.LifelineWidget = window.LifelineWidget || {
  currentTheme: 'default',
  config: {},
  i18n: {},
  currentLang: 'en-US'
};

// ===== Internationalization (i18n) Support =====
async function loadLanguage(lang) {
  try {
    const response = await fetch(`/assets/data/i18n/${lang}.json`);
    if (!response.ok) {
      console.warn(`[Lifeline] Language file ${lang}.json not found, falling back to en-US`);
      if (lang !== 'en-US') {
        return loadLanguage('en-US');
      }
      return null;
    }
    const translations = await response.json();
    window.LifelineWidget.i18n = translations;
    window.LifelineWidget.currentLang = lang;
    return translations;
  } catch (error) {
    console.error('[Lifeline] Error loading language file:', error);
    return null;
  }
}

function t(path) {
  // Simple translation function: t('widget.launcher_aria_label')
  const keys = path.split('.');
  let value = window.LifelineWidget.i18n;
  for (const key of keys) {
    if (value && typeof value === 'object') {
      value = value[key];
    } else {
      return path; // Return key if translation not found
    }
  }
  return value || path;
}

// Auto-detect language
function detectLanguage() {
  const config = window.LifelineWidgetConfig || {};
  if (config.language) {
    return config.language;
  }
  
  // Check browser language
  const browserLang = navigator.language || navigator.userLanguage;
  if (browserLang.startsWith('es')) {
    return 'es-US';
  }
  
  return 'en-US';
}

// Expose i18n API
window.LifelineWidget.setLanguage = async function(lang) {
  await loadLanguage(lang);
};
window.LifelineWidget.t = t;

// ===== Theming Helper Functions =====
function applyThemeToWidget(widgetElement, themeName) {
  if (!widgetElement) return;
  widgetElement.setAttribute('data-theme', themeName);
}

function applyVariablesToWidget(widgetElement, variables) {
  if (!widgetElement || !variables) return;
  Object.keys(variables).forEach(key => {
    widgetElement.style.setProperty(key, variables[key]);
  });
}

function setTheme(themeName) {
  window.LifelineWidget.currentTheme = themeName;
  const floatWidget = document.querySelector('.lifeline-float-main');
  const bannerWidget = document.querySelector('.lifeline-banner-main');
  
  if (floatWidget) applyThemeToWidget(floatWidget, themeName);
  if (bannerWidget) applyThemeToWidget(bannerWidget, themeName);
}

function setVariables(variables) {
  const floatWidget = document.querySelector('.lifeline-float-main');
  const bannerWidget = document.querySelector('.lifeline-banner-main');
  
  if (floatWidget) applyVariablesToWidget(floatWidget, variables);
  if (bannerWidget) applyVariablesToWidget(bannerWidget, variables);
}

function getCurrentTheme() {
  return window.LifelineWidget.currentTheme;
}

// Auto-detect theme based on prefers-color-scheme
function autoDetectTheme() {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'default';
}

// Auto-detect brand color from host site
function autoDetectBrandColor() {
  const root = document.documentElement;
  const computedStyle = getComputedStyle(root);
  
  // Try common brand color variable names
  const brandVars = [
    '--color-primary',
    '--brand-primary',
    '--primary-color',
    '--theme-primary'
  ];
  
  for (const varName of brandVars) {
    const value = computedStyle.getPropertyValue(varName).trim();
    if (value && isValidColor(value)) {
      return value;
    }
  }
  
  // Fallback: try to get color from first link
  const firstLink = document.querySelector('a');
  if (firstLink) {
    const linkColor = getComputedStyle(firstLink).color;
    if (linkColor && isValidColor(linkColor)) {
      return linkColor;
    }
  }
  
  return null;
}

// Simple color validation
function isValidColor(color) {
  if (!color) return false;
  const s = new Option().style;
  s.color = color;
  return s.color !== '';
}

// Apply configuration
function applyConfiguration() {
  const config = window.LifelineWidgetConfig || {};
  window.LifelineWidget.config = config;
  
  let themeToApply = config.theme || 'default';
  
  // Auto-detect theme if enabled
  if (config.autoDetectTheme && !config.theme) {
    themeToApply = autoDetectTheme();
  }
  
  // Apply theme
  setTheme(themeToApply);
  
  // Auto-detect brand color if enabled
  if (config.autoDetectBrandColor) {
    const brandColor = autoDetectBrandColor();
    if (brandColor) {
      const vars = { '--lifeline-global-primary': brandColor };
      setVariables(vars);
    }
  }
  
  // Apply custom variables
  if (config.variables) {
    setVariables(config.variables);
  }
}

// ===== Quick Escape Feature for Safety =====
function initQuickEscape() {
  const config = window.LifelineWidgetConfig || {};
  
  // Allow customization of escape URL and keyboard shortcut
  const escapeURL = config.escapeURL || 'https://www.google.com/search?q=weather';
  const escapeKey = config.escapeKey || 'Escape'; // Can be customized to any key
  const doublePress = config.doubleEscapePress !== false; // Default true
  
  let lastEscapePress = 0;
  const doublePressWindow = 500; // 500ms window for double press
  
  // Create discreet escape button
  if (config.showQuickEscapeButton !== false) {
    const escapeBtn = document.createElement('button');
    escapeBtn.id = 'lifeline-quick-escape';
    escapeBtn.className = 'lifeline-quick-escape-btn';
    escapeBtn.setAttribute('aria-label', 'Quick Exit');
    escapeBtn.setAttribute('title', 'Quick Exit (Press ESC twice)');
    escapeBtn.innerHTML = '×';
    escapeBtn.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      z-index: 99999;
      width: 32px;
      height: 32px;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 50%;
      font-size: 24px;
      font-weight: bold;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      opacity: 0.7;
      transition: opacity 0.2s, transform 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      padding: 0;
    `;
    
    escapeBtn.addEventListener('mouseover', () => {
      escapeBtn.style.opacity = '1';
      escapeBtn.style.transform = 'scale(1.1)';
    });
    
    escapeBtn.addEventListener('mouseout', () => {
      escapeBtn.style.opacity = '0.7';
      escapeBtn.style.transform = 'scale(1)';
    });
    
    escapeBtn.addEventListener('click', () => {
      quickExit(escapeURL);
    });
    
    document.body.appendChild(escapeBtn);
  }
  
  // Keyboard shortcut handler
  if (config.enableQuickEscapeKey !== false) {
    document.addEventListener('keydown', (e) => {
      if (e.key === escapeKey) {
        const now = Date.now();
        
        if (doublePress) {
          // Double press required
          if (now - lastEscapePress < doublePressWindow) {
            quickExit(escapeURL);
          }
          lastEscapePress = now;
        } else {
          // Single press (but check if any modal/panel is open first)
          const panelOpen = document.querySelector('.lifeline-float-panel.active');
          if (!panelOpen) {
            quickExit(escapeURL);
          }
        }
      }
    });
  }
  
  // Expose API
  window.LifelineWidget.quickExit = () => quickExit(escapeURL);
}

function quickExit(url) {
  // Clear history and redirect
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', url);
  }
  window.location.replace(url);
}

// Expose API
window.LifelineWidget.setTheme = setTheme;
window.LifelineWidget.setVariables = setVariables;
window.LifelineWidget.getCurrentTheme = getCurrentTheme;

// ===== Wait until DOM is loaded before running anything =====
document.addEventListener('DOMContentLoaded', async () => {
  
  // Load language translations
  const detectedLang = detectLanguage();
  await loadLanguage(detectedLang);
  
  // ===== List of widgets to embed: container ID and path to widget HTML file =====
  const widgets = [
    { containerId: 'lifeline-float-widget-container', widgetHTMLUrl: '/widget/shareable-lifeline-float-widget.html' },
    { containerId: 'lifeline-banner-widget-container', widgetHTMLUrl: '/widget/shareable-lifeline-banner-widget.html' },
  ];

  // ===== Function to fetch widget HTML and inject into container div =====
  async function fetchAndInjectWidget(containerId, widgetHTMLUrl) {
    const container = document.getElementById(containerId);
    if (!container) return;
    try {
      const response = await fetch(widgetHTMLUrl);
      if (!response.ok) throw new Error(`Failed to load widget from ${widgetHTMLUrl}`);
      const htmlText = await response.text();
      container.innerHTML = htmlText;
    } catch (error) {
      console.error(`Error embedding widget in container '${containerId}':`, error);
    }
  }

  // ===== Loop over each widget: fetch & inject, then init the widget =====
  for (const widget of widgets) {
    await fetchAndInjectWidget(widget.containerId, widget.widgetHTMLUrl);

    if (widget.containerId === 'lifeline-float-widget-container') {
      initFloatWidget();
    } else if (widget.containerId === 'lifeline-banner-widget-container') {
      initBannerWidget();
    }
  }
  
  // Apply configuration after widgets are loaded
  applyConfiguration();
  
  // Initialize Quick Escape feature
  initQuickEscape();
  
  // Initialize dynamic widget script if available
  if (typeof window.initDynamicWidgetScript === 'function') {
    setTimeout(() => {
      window.initDynamicWidgetScript();
    }, 100);
  }
});

/*====================================================

Widget initialization functions below

====================================================*/

// ===== Float Widget Functions =====

function initFloatWidget() {
  const btn = document.querySelector('.lifeline-float-icon');
  const panel = document.querySelector('.lifeline-float-panel');
  const floatBubble = document.getElementById("lifeline-float-bubble");
  const closePanelBtn = document.getElementById('lifeline-float-panel-close-btn');
  
  if (!btn || !panel) return;
  
  let previousFocusElement = null;

  function openPanel() {
    previousFocusElement = document.activeElement;
    if (floatBubble) floatBubble.style.display = "none";
    panel.classList.add('active');
    panel.setAttribute('aria-hidden', 'false');
    
    if (window.innerWidth <= 768) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    }
    
    updateScrollShadow();
  }

  function closePanel() {
    panel.classList.remove('active');
    panel.setAttribute('aria-hidden', 'true');
    
    if (window.innerWidth <= 768) {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
    
    if (previousFocusElement && previousFocusElement.focus) {
      previousFocusElement.focus();
    }
  }

  if (closePanelBtn) {
    closePanelBtn.addEventListener('click', closePanel);
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (panel.classList.contains('active')) {
      closePanel();
    } else {
      openPanel();
    }
  });

  document.addEventListener('click', (e) => {
    if (panel.classList.contains('active') && 
        !panel.contains(e.target) && 
        !btn.contains(e.target)) {
      closePanel();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('active')) {
      closePanel();
    }
  });

  function updateScrollShadow() {
    const panelContent = panel.querySelector('.lifeline-float-step.active') || panel;
    if (panelContent && panelContent.scrollHeight > panelContent.clientHeight) {
      panel.classList.add('has-scroll');
    } else {
      panel.classList.remove('has-scroll');
    }
  }

  window.addEventListener('resize', updateScrollShadow);
  const observer = new MutationObserver(updateScrollShadow);
  observer.observe(panel, { childList: true, subtree: true });

  document.querySelectorAll('[data-next]').forEach(navBtn => {
    navBtn.addEventListener('click', () => {
      const nextStep = navBtn.getAttribute('data-next');
      document.querySelectorAll('.lifeline-float-step').forEach(step => step.classList.remove('active'));
      const targetStep = document.querySelector(`.lifeline-float-step[data-step="${nextStep}"]`);
      if (targetStep) {
        targetStep.classList.add('active');
        updateScrollShadow();
      }
    });
  });

  const bubbleDismissed = localStorage.getItem('lifelineBubbleDismissed');
  const float = document.getElementById("lifeline-float-bubble");
  const messageElem = document.getElementById("lifeline-float-bubble-message");
  const closeBubbleBtn = document.getElementById('lifeline-float-bubble-dismiss-btn');

  if (closeBubbleBtn) {
    closeBubbleBtn.addEventListener('click', () => {
      if (float) float.style.display = "none";
      localStorage.setItem('lifelineBubbleDismissed', 'true');
    });
  }

  if (float && messageElem && !bubbleDismissed) {
    const messages = [
      "You don't have to struggle alone.",
      "Help is available 24/7.",
    ];

    const delayBeforeStart = 10000;
    const typeSpeed = 70;
    const backspaceSpeed = 70;
    const pauseAfterType = 2000;
    const pauseBetweenMessages = 1200;
    const cyclesToRun = 1;

    function wait(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }

    function typeText(text) {
      return new Promise(resolve => {
        messageElem.textContent = "";
        let i = 0;
        function step() {
          if (i < text.length) {
            messageElem.textContent += text.charAt(i++);
            setTimeout(step, typeSpeed);
          } else {
            setTimeout(resolve, pauseAfterType);
          }
        }
        step();
      });
    }

    function backspaceText() {
      return new Promise(resolve => {
        let txt = messageElem.textContent;
        function step() {
          if (txt.length > 0) {
            txt = txt.slice(0, -1);
            messageElem.textContent = txt;
            setTimeout(step, backspaceSpeed);
          } else {
            setTimeout(resolve, 0);
          }
        }
        step();
      });
    }

    async function runCycle() {
      let cycles = 0;
      while (cycles < cyclesToRun) {
        for (let i = 0; i < messages.length; i++) {
          await typeText(messages[i]);
          await backspaceText();
          await new Promise(r => setTimeout(r, pauseBetweenMessages));
        }
        cycles++;
      }
      float.classList.remove("show-intro");
    }

    setTimeout(() => {
      float.classList.add("show-intro");
      messageElem.textContent = "";
      wait(pauseBetweenMessages).then(() => {
        runCycle();
      });
    }, delayBeforeStart);
  }
}

// ===== Banner Widget Functions =====

function initBannerWidget() {
  const banner = document.querySelector('.lifeline-banner-main');
  const float = document.querySelector('.lifeline-float-main');
  const toggleBtn = document.getElementById("lifeline-banner-hero-image");
  const expandBtn = document.getElementById("lifeline-banner-expand-btn");
  const collapseBtn = document.getElementById("lifeline-banner-collapse-btn");
  const bannerdismissallBtn = document.getElementById("lifeline-banner-dismiss-all-btn");
  const floatdismissallBtn = document.getElementById("lifeline-float-panel-dismiss-all-btn");
  const idleTimeout = 3000;
  let idleTimer;

  function setExpanded() {
    banner.classList.add('expanded');
    banner.classList.remove('minimized', 'closed');
    toggleBtn.style.display = 'block';
    collapseBtn.style.display = 'block';
    expandBtn.style.display = 'none';
  }

  function setMinimized() {
    banner.classList.add('minimized');
    banner.classList.remove('expanded', 'closed');
    toggleBtn.style.display = 'block';
    collapseBtn.style.display = 'none';
    expandBtn.style.display = 'block';
  }

  function setClosed() {
    banner.classList.add('closed');
    banner.classList.remove('expanded', 'minimized');
    toggleBtn.style.display = 'block';
  }

  function setRemoved() {
    banner.style.display = 'none';
    float.style.display = 'none';
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    if (!banner.classList.contains('closed')) {
      idleTimer = setTimeout(() => {
        setClosed();
      }, idleTimeout);
    }
  }

  function onScroll() {
    if (!banner.classList.contains('closed')) {
      setClosed();
      clearTimeout(idleTimer);
    }
  }

  toggleBtn.addEventListener('click', () => {
    if (banner.classList.contains('expanded')) {
      setClosed();
    } else if (banner.classList.contains('minimized')) {
      setExpanded();
    } else if (banner.classList.contains('closed')) {
      setExpanded();
    } else {
      setMinimized();
    }
    resetIdleTimer();
  });

  bannerdismissallBtn.addEventListener('click', () => {
    setRemoved();
  });

  floatdismissallBtn.addEventListener('click', () => {
    setRemoved();
  });
  
  collapseBtn.addEventListener('click', () => {
    if (banner.classList.contains('expanded')) {
      setClosed();
    } else {
      setMinimized();
    }
    resetIdleTimer();
  });

  expandBtn.addEventListener('click', () => {
    if (banner.classList.contains('minimized')) {
      setExpanded();
    } else {
      setMinimized();
    }
    resetIdleTimer();
  });

  ['mouseenter', 'mousemove', 'click', 'touchstart'].forEach(evt => {
    banner.addEventListener(evt, resetIdleTimer);
  });

  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(onScroll, 500);
  });

  setMinimized();
  resetIdleTimer();
}

// ===== Advanced Positioning for Float Widget =====
function applyPositioning() {
  const config = window.LifelineWidgetConfig || {};
  const position = config.position || 'bottom-right'; // default
  
  const floatWidget = document.querySelector('.lifeline-float-main');
  if (floatWidget) {
    floatWidget.setAttribute('data-position', position);
  }
}

// ===== Enhanced Accessibility Features =====
function enhanceAccessibility() {
  // Add ARIA labels if not already present
  const floatButton = document.querySelector('.lifeline-float-button');
  if (floatButton && !floatButton.getAttribute('aria-label')) {
    floatButton.setAttribute('aria-label', t('widget.launcher_aria_label') || 'Open mental health support resources');
    floatButton.setAttribute('aria-haspopup', 'dialog');
    floatButton.setAttribute('aria-expanded', 'false');
  }
  
  const floatPanel = document.querySelector('.lifeline-float-panel');
  if (floatPanel) {
    if (!floatPanel.getAttribute('role')) {
      floatPanel.setAttribute('role', 'dialog');
      floatPanel.setAttribute('aria-modal', 'true');
    }
    
    // Add aria-label to panel
    if (!floatPanel.getAttribute('aria-label')) {
      floatPanel.setAttribute('aria-label', 'Mental health support dialog');
    }
  }
  
  const closeButton = document.querySelector('.lifeline-close-button');
  if (closeButton && !closeButton.getAttribute('aria-label')) {
    closeButton.setAttribute('aria-label', 'Close support panel');
  }
  
  const escapeButton = document.querySelector('.lifeline-escape-button');
  if (escapeButton && !escapeButton.getAttribute('aria-label')) {
    escapeButton.setAttribute('aria-label', 'Quick escape - Double press ESC or click to leave immediately');
  }
  
  // Add live region for dynamic content
  const contentArea = document.querySelector('.lifeline-float-panel-inner');
  if (contentArea && !contentArea.getAttribute('aria-live')) {
    contentArea.setAttribute('aria-live', 'polite');
    contentArea.setAttribute('aria-atomic', 'false');
  }
  
  // Ensure all choice buttons have proper ARIA
  const choiceButtons = document.querySelectorAll('.lifeline-choice-button');
  choiceButtons.forEach(btn => {
    if (!btn.getAttribute('role')) {
      btn.setAttribute('role', 'button');
    }
  });
}

// ===== Reduced Motion Detection =====
function handleReducedMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const userPref = localStorage.getItem('lifelineSkipAnimations') === 'true';
  const config = window.LifelineWidgetConfig || {};
  
  if (prefersReducedMotion || userPref || config.disableAnimations) {
    document.documentElement.classList.add('lifeline-no-animations');
    
    // Store in global for dynamic loader
    window.LifelineWidget.skipAnimations = true;
  } else {
    window.LifelineWidget.skipAnimations = false;
  }
}

// ===== Print Support =====
function setupPrintSupport() {
  // Before print: expand panel if it exists
  window.addEventListener('beforeprint', () => {
    const panel = document.querySelector('.lifeline-float-panel');
    if (panel) {
      panel.classList.add('lifeline-printing');
      panel.style.display = 'block';
    }
  });
  
  // After print: restore state
  window.addEventListener('afterprint', () => {
    const panel = document.querySelector('.lifeline-float-panel');
    if (panel) {
      panel.classList.remove('lifeline-printing');
    }
  });
}

// Export API methods
window.LifelineWidget.setTheme = setTheme;
window.LifelineWidget.setVariables = setVariables;
window.LifelineWidget.getCurrentTheme = getCurrentTheme;
window.LifelineWidget.setLanguage = setLanguage;
window.LifelineWidget.t = t;
window.LifelineWidget.quickExit = quickExit;
window.LifelineWidget.setPosition = function(position) {
  window.LifelineWidgetConfig = window.LifelineWidgetConfig || {};
  window.LifelineWidgetConfig.position = position;
  applyPositioning();
};

// Enhanced initialization
document.addEventListener('DOMContentLoaded', async () => {
  // Load language first
  await initLanguage();
  
  // Apply configuration
  applyConfiguration();
  
  // Apply positioning
  applyPositioning();
  
  // Enhance accessibility
  enhanceAccessibility();
  
  // Handle reduced motion
  handleReducedMotion();
  
  // Setup print support
  setupPrintSupport();
  
  // Initialize Quick Escape
  initQuickEscape();
  
  // Initialize widgets
  initFloatWidget();
  initBannerWidget();
  
  // Initialize dynamic widget script if available
  if (typeof initDynamicWidgetScript === 'function') {
    setTimeout(() => {
      initDynamicWidgetScript();
    }, 100);
  }
});
