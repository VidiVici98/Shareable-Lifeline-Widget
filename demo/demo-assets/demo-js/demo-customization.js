document.addEventListener('DOMContentLoaded', () => {
  const modalContainer = document.getElementById('lifeline-customization-modal-container');
  const modalOverlay = modalContainer?.querySelector('.lifeline-modal-overlay');
  const openModalButton = document.getElementById('customize');
  const closeModalButton = modalContainer?.querySelector('.lifeline-modal-close');

  const controls = {
    preset: document.getElementById('preset-select'),
    theme: document.getElementById('theme-select'),
    style: document.getElementById('style-select'),
    accent: document.getElementById('accent-color'),
    showHeader: document.getElementById('toggle-show-header'),
    showFooter: document.getElementById('toggle-show-footer'),
    compactMode: document.getElementById('toggle-compact-mode'),
    enableAnimations: document.getElementById('toggle-enable-animations'),
    autoExpand: document.getElementById('toggle-auto-expand'),
    floatingAction: document.getElementById('toggle-floating-action')
  };

  const resetButton = document.getElementById('reset-config-btn');
  const exportButton = document.getElementById('export-config-btn');
  const cancelButton = document.getElementById('cancel-config-btn');
  const applyButton = document.getElementById('apply-config-btn');

  if (!modalContainer || !openModalButton || !closeModalButton) {
    return;
  }

  const STORAGE_KEY = 'lifeline-demo-config-v1';
  const DEFAULT_STATE = {
    preset: 'default',
    theme: 'light',
    style: 'modern',
    accent: '#4f7cff',
    showHeader: true,
    showFooter: true,
    compactMode: false,
    enableAnimations: true,
    autoExpand: false,
    floatingAction: true
  };

  const PRESETS = {
    default: {
      theme: 'light',
      style: 'modern',
      accent: '#4f7cff',
      compactMode: false,
      enableAnimations: true,
      autoExpand: false,
      floatingAction: true
    },
    'crisis-calm': {
      theme: 'dark',
      style: 'rounded',
      accent: '#3ec0b7',
      compactMode: false,
      enableAnimations: true,
      autoExpand: true,
      floatingAction: true
    },
    'high-contrast': {
      theme: 'light',
      style: 'flat',
      accent: '#0b5fff',
      compactMode: false,
      enableAnimations: false,
      autoExpand: false,
      floatingAction: true
    },
    'compact-quick': {
      theme: 'light',
      style: 'minimal',
      accent: '#2563eb',
      compactMode: true,
      enableAnimations: false,
      autoExpand: true,
      floatingAction: true
    }
  };

  const targets = {
    header: document.querySelector('.widget-demo-header-area'),
    footer: document.querySelector('footer'),
    floatContainer: document.getElementById('lifeline-float-widget-container'),
    bannerContainer: document.getElementById('lifeline-banner-widget-container')
  };

  let committedState = readStoredState();
  let draftState = { ...committedState };

  syncControlsFromState(draftState);
  applyState(draftState);

  openModalButton.addEventListener('click', () => {
    draftState = { ...committedState };
    syncControlsFromState(draftState);
    modalContainer.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  const closeModal = () => {
    modalContainer.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeModalButton.addEventListener('click', () => {
    draftState = { ...committedState };
    syncControlsFromState(draftState);
    applyState(committedState);
    closeModal();
  });

  modalOverlay?.addEventListener('click', () => {
    draftState = { ...committedState };
    syncControlsFromState(draftState);
    applyState(committedState);
    closeModal();
  });

  cancelButton?.addEventListener('click', () => {
    draftState = { ...committedState };
    syncControlsFromState(draftState);
    applyState(committedState);
    closeModal();
  });

  applyButton?.addEventListener('click', () => {
    committedState = { ...draftState };
    storeState(committedState);
    applyState(committedState);
    closeModal();
  });

  resetButton?.addEventListener('click', () => {
    draftState = { ...DEFAULT_STATE };
    syncControlsFromState(draftState);
    applyState(draftState);
  });

  exportButton?.addEventListener('click', async () => {
    const payload = JSON.stringify(draftState, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      exportButton.textContent = 'Copied';
      window.setTimeout(() => {
        exportButton.textContent = 'Export Configuration';
      }, 1200);
    } catch (error) {
      console.error('Unable to copy configuration to clipboard', error);
      exportButton.textContent = 'Copy Failed';
      window.setTimeout(() => {
        exportButton.textContent = 'Export Configuration';
      }, 1200);
    }
  });

  Object.values(controls).forEach((control) => {
    control?.addEventListener('input', handleControlInput);
    control?.addEventListener('change', handleControlInput);
  });

  function readStoredState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { ...DEFAULT_STATE };
      }

      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    } catch (error) {
      console.error('Unable to read saved widget config', error);
      return { ...DEFAULT_STATE };
    }
  }

  function storeState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Unable to save widget config', error);
    }
  }

  function collectStateFromControls() {
    return {
      preset: controls.preset?.value || DEFAULT_STATE.preset,
      theme: controls.theme?.value || DEFAULT_STATE.theme,
      style: controls.style?.value || DEFAULT_STATE.style,
      accent: controls.accent?.value || DEFAULT_STATE.accent,
      showHeader: Boolean(controls.showHeader?.checked),
      showFooter: Boolean(controls.showFooter?.checked),
      compactMode: Boolean(controls.compactMode?.checked),
      enableAnimations: Boolean(controls.enableAnimations?.checked),
      autoExpand: Boolean(controls.autoExpand?.checked),
      floatingAction: Boolean(controls.floatingAction?.checked)
    };
  }

  function syncControlsFromState(state) {
    if (controls.preset) controls.preset.value = state.preset;
    if (controls.theme) controls.theme.value = state.theme;
    if (controls.style) controls.style.value = state.style;
    if (controls.accent) controls.accent.value = state.accent;
    if (controls.showHeader) controls.showHeader.checked = state.showHeader;
    if (controls.showFooter) controls.showFooter.checked = state.showFooter;
    if (controls.compactMode) controls.compactMode.checked = state.compactMode;
    if (controls.enableAnimations) controls.enableAnimations.checked = state.enableAnimations;
    if (controls.autoExpand) controls.autoExpand.checked = state.autoExpand;
    if (controls.floatingAction) controls.floatingAction.checked = state.floatingAction;
  }

  function handleControlInput(event) {
    if (event?.target === controls.preset) {
      const selectedPreset = controls.preset.value;
      const presetValues = PRESETS[selectedPreset];
      if (presetValues) {
        draftState = {
          ...collectStateFromControls(),
          preset: selectedPreset,
          ...presetValues
        };
        syncControlsFromState(draftState);
        applyState(draftState);
        return;
      }
    }

    draftState = collectStateFromControls();
    applyState(draftState);
  }

  function applyState(state) {
    targets.header?.style.setProperty('display', state.showHeader ? '' : 'none');
    targets.footer?.style.setProperty('display', state.showFooter ? '' : 'none');
    targets.floatContainer?.style.setProperty('display', state.floatingAction ? '' : 'none');

    document.body.classList.toggle('lifeline-demo-compact', state.compactMode);
    document.body.classList.toggle('lifeline-demo-no-motion', !state.enableAnimations);

    applyWidgetVariables(buildVariableMap(state));

    if (state.autoExpand) {
      window.requestAnimationFrame(() => {
        const floatButton = document.querySelector('#lifeline-float-widget-container .lifeline-float-icon');
        const panel = document.querySelector('#lifeline-float-widget-container .lifeline-float-panel');
        if (floatButton && panel && !panel.classList.contains('active')) {
          floatButton.click();
        }
      });
    }
  }

  function buildVariableMap(state) {
    const stylePalette = {
      modern: {
        '--lifeline-global-border-base': '1px',
        '--lifeline-global-border-medium': '2px',
        '--lifeline-global-border-large': '3px',
        '--lifeline-float-panel-bg': 'rgba(175, 176, 177, 0.8)',
        '--lifeline-float-button-border': '3px groove var(--lifeline-global-secondary)'
      },
      minimal: {
        '--lifeline-global-border-base': '1px',
        '--lifeline-global-border-medium': '1px',
        '--lifeline-global-border-large': '1px',
        '--lifeline-float-panel-bg': 'rgba(240, 244, 248, 0.96)',
        '--lifeline-float-button-border': '1px solid var(--lifeline-global-secondary)'
      },
      rounded: {
        '--lifeline-global-border-base': '1px',
        '--lifeline-global-border-medium': '2px',
        '--lifeline-global-border-large': '2px',
        '--lifeline-float-panel-bg': 'rgba(224, 235, 244, 0.88)',
        '--lifeline-float-button-border': '2px solid var(--lifeline-global-secondary)'
      },
      flat: {
        '--lifeline-global-border-base': '1px',
        '--lifeline-global-border-medium': '1px',
        '--lifeline-global-border-large': '1px',
        '--lifeline-float-panel-bg': 'rgba(229, 232, 236, 0.96)',
        '--lifeline-float-button-border': '1px solid rgba(31, 41, 55, 0.5)'
      }
    };

    const lightTheme = {
      '--lifeline-global-primary': state.accent,
      '--lifeline-global-secondary': '#334155',
      '--lifeline-global-accent': '#e5edf5',
      '--lifeline-float-panel-text': '#1f2937'
    };

    const darkTheme = {
      '--lifeline-global-primary': state.accent,
      '--lifeline-global-secondary': '#d7e3f0',
      '--lifeline-global-accent': '#0f172a',
      '--lifeline-float-panel-text': '#e5edf5',
      '--lifeline-float-panel-bg': 'rgba(20, 27, 38, 0.9)',
      '--lifeline-float-bubble-bg': '#111827'
    };

    const selectedTheme = state.theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : state.theme;

    const themeVars = selectedTheme === 'dark' ? darkTheme : lightTheme;
    const styleVars = stylePalette[state.style] || stylePalette.modern;

    return {
      ...styleVars,
      ...themeVars,
      '--lifeline-float-button-bg': state.accent,
      '--lifeline-float-icon-size': state.compactMode ? '4rem' : '5rem',
      '--lifeline-float-panel-width': state.compactMode ? '14.5rem' : '16.25rem',
      '--lifeline-float-panel-margin': state.compactMode ? '5.25rem' : '6.5rem',
      '--lifeline-float-bottom-margin': state.compactMode ? '2rem' : '3rem',
      '--lifeline-float-icon-pulse-interval': state.enableAnimations ? '15s' : '99999s'
    };
  }

  function applyWidgetVariables(variableMap) {
    const widgetNodes = document.querySelectorAll('[class^="lifeline-"], [class*=" lifeline-"]');
    widgetNodes.forEach((node) => {
      Object.entries(variableMap).forEach(([token, value]) => {
        node.style.setProperty(token, value);
      });
    });
  }
});
