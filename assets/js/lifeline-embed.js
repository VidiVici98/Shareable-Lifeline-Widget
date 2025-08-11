// Wait until DOM is loaded before running anything
document.addEventListener('DOMContentLoaded', async () => {
  
  // List of widgets to embed: container ID and path to widget HTML file
  const widgets = [
    { containerId: 'lifeline-float-container', widgetHTMLUrl: '/widget/lifeline-float.html' },
    { containerId: 'lifeline-banner-container', widgetHTMLUrl: '/widget/lifeline-banner.html' },
    { containerId: 'lifeline-footer-container', widgetHTMLUrl: '/widget/lifeline-footer.html' },
    { containerId: 'lifeline-nav-item-container', widgetHTMLUrl: '/widget/lifeline-nav-item.html' },
    // Add more widgets here as needed
  ];

  // Function to fetch widget HTML and inject into container div
  async function fetchAndInjectWidget(containerId, widgetHTMLUrl) {
    const container = document.getElementById(containerId);
    if (!container) return; // No container? Skip.
    try {
      const response = await fetch(widgetHTMLUrl);
      if (!response.ok) throw new Error(`Failed to load widget from ${widgetHTMLUrl}`);
      const htmlText = await response.text();
      container.innerHTML = htmlText;
    } catch (error) {
      console.error(`Error embedding widget in container '${containerId}':`, error);
    }
  }

  // Loop over each widget: fetch & inject, then init the widget
  for (const widget of widgets) {
    await fetchAndInjectWidget(widget.containerId, widget.widgetHTMLUrl);

    // Call your widget-specific init functions here:
    if (widget.containerId === 'lifeline-float-container') {
      initFloatWidget();
    } else if (widget.containerId === 'lifeline-banner-container') {
      initBannerWidget();
    }
    // Add more 'else if' cases for other widgets as needed
  }
});
// ===== Your widget initialization functions below =====

function initFloatWidget() {
      /*Float Button*/
  const btn = document.querySelector('.lifeline-float-btn');
  const panel = document.querySelector('.lifeline-float-panel');
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent click from bubbling up
    panel.classList.toggle('active');
    panel.setAttribute('aria-hidden', !panel.classList.contains('active'));
  });
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) {
      panel.classList.remove('active');
      panel.setAttribute('aria-hidden', 'true');
    }
});
/*Float Content*/
  document.querySelectorAll('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => {
    const nextStep = btn.getAttribute('data-next');
    document.querySelectorAll('.lifeline-step').forEach(step => step.classList.remove('active'));
    document.querySelector(`.lifeline-step[data-step="${nextStep}"]`).classList.add('active');
  });
});
/*Float Intro Bubble*/
  const float = document.getElementById("lifeline-float-bubble");
  if (float) {
   // Show intro bubble on load
  setTimeout(() =>
    float.classList.add("show-intro"), 500);
  // Hide intro after a few seconds
  setTimeout(() => 
    float.classList.remove("show-intro"), 5000);
}
  console.log('Float widget initialized');
}

function initBannerWidget() {
  const banner = document.querySelector('.lifeline-banner');
  const toggleBtn = document.querySelector('.banner-toggle');
  const idleTimeout = 12000; // 8 seconds before auto-close
  let idleTimer;

  // Set banner state helpers
  function setExpanded() {
    banner.classList.add('expanded');
    banner.classList.remove('minimized', 'closed');
    toggleBtn.style.display = 'block';
  }

  function setMinimized() {
    banner.classList.add('minimized');
    banner.classList.remove('expanded', 'closed');
    toggleBtn.style.display = 'block';
  }

  function setClosed() {
    banner.classList.add('closed');
    banner.classList.remove('expanded', 'minimized');
    toggleBtn.style.display = 'block';
  }

  // Auto-close banner after idleTimeout
  function resetIdleTimer() {
    clearTimeout(idleTimer);
    if (!banner.classList.contains('closed')) {
      idleTimer = setTimeout(() => {
        setClosed();
      }, idleTimeout);
    }
  }

  // Scroll closes banner immediately
  function onScroll() {
    if (!banner.classList.contains('closed')) {
      setClosed();
      clearTimeout(idleTimer);
    }
  }

  // Toggle button cycles through states
  toggleBtn.addEventListener('click', () => {
    if (banner.classList.contains('expanded')) {
      setClosed();
    } else if (banner.classList.contains('minimized')) {
      setExpanded();
    } else if (banner.classList.contains('closed')) {
      setExpanded();
    } else {
      // Fallback to expanded if no state
      setMinimized();
    }
    resetIdleTimer();
  });

  // Reset timer on user interaction with banner
  ['mouseenter', 'mousemove', 'click', 'touchstart'].forEach(evt => {
    banner.addEventListener(evt, resetIdleTimer);
  });

  // Throttle scroll event to avoid firing too often
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(onScroll, 3000);
  });

  // Initialize: start minimized and start timer
  setMinimized();
  resetIdleTimer();
};