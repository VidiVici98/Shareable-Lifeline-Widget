/*====================================================

JS Fetch And Embed For Lifeline Widget

====================================================*/

// ===== Wait until DOM is loaded before running anything =====
document.addEventListener('DOMContentLoaded', async () => {
  
  // ===== List of widgets to embed: container ID and path to widget HTML file =====
  const widgets = [
    { containerId: 'lifeline-float-widget-container', widgetHTMLUrl: '/widget/shareable-lifeline-float-widget.html' },
    { containerId: 'lifeline-banner-widget-container', widgetHTMLUrl: '/widget/shareable-lifeline-banner-widget.html' },
  ];

  // ===== Function to fetch widget HTML and inject into container div =====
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

  // ===== Loop over each widget: fetch & inject, then init the widget =====
  for (const widget of widgets) {
    await fetchAndInjectWidget(widget.containerId, widget.widgetHTMLUrl);

    // Call widget-specific init functions here:
    if (widget.containerId === 'lifeline-float-widget-container') {
      initFloatWidget();
    } else if (widget.containerId === 'lifeline-banner-widget-container') {
      initBannerWidget();
    }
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
  const closePanelBtn = document.getElementById('lifeline-float-panel-close-btn')

  closePanelBtn.addEventListener('click', () => {
    panel.classList.remove('active');
  })
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent click from bubbling up
    floatBubble.style.display = "none";
    panel.classList.toggle('active');
    panel.setAttribute('aria-hidden', !panel.classList.contains('active'));
  });
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) {
      panel.classList.remove('active');
      panel.setAttribute('aria-hidden', 'true');
    }
});
// ===== Float Content =====
  document.querySelectorAll('[data-next]').forEach(btn => {
  btn.addEventListener('click', () => {
    const nextStep = btn.getAttribute('data-next');
    document.querySelectorAll('.lifeline-float-step').forEach(step => step.classList.remove('active'));
    document.querySelector(`.lifeline-float-step[data-step="${nextStep}"]`).classList.add('active');
  });
});
// ===== Float Intro Bubble =====
// Typewriter + Backspace cycling
const float = document.getElementById("lifeline-float-bubble");
const messageElem = document.getElementById("lifeline-float-bubble-message");
const closeBubbleBtn = document.getElementById('lifeline-float-bubble-dismiss-btn');

  closeBubbleBtn.addEventListener('click', () =>
  {float.style.display = "none";
  });

if (float && messageElem) {
  const messages = [
    "You don’t have to struggle alone.",
    "Help is available 24/7.",
    ];

  let msgIndex = 0;
  const delayBeforeStart = 10000;   // 10s before first show
  const typeSpeed = 70;             // 70 ms per char typing
  const backspaceSpeed = 70;        // 70 ms per char backspace
  const pauseAfterType = 2000;      // 2s pause after fully typed
  const pauseBetweenMessages = 1200; // 1.2s pause after backspace before next
  const cyclesToRun = 1;            // 1 full pass through messages

function wait(ms) {
    return new Promise(resolve => 
      setTimeout(resolve, ms))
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
          // finished typing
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
    // finished: hide bubble
    float.classList.remove("show-intro");
  }

  // Start after delay: show bubble, then run type/backspace cycle
  setTimeout(() => {
    float.classList.add("show-intro");
    // ensure message starts empty and visible
    messageElem.textContent = "";
    wait(pauseBetweenMessages).then(() => 
    {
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
  const idleTimeout = 3000; // 3 seconds before auto-close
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

  // Remove Both Widgets Helper Function
  function setRemoved() {
    banner.style.display = 'none'
    float.style.display = 'none'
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

  // ===== Toggle button cycles through states =====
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

//Banner And Float Dismiss-All Buttons
  bannerdismissallBtn.addEventListener('click', () => {
  {
      setRemoved();
    } 
  });

 floatdismissallBtn.addEventListener('click', () => {
  {
      setRemoved();
    } 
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

  // Reset timer on user interaction with banner
  ['mouseenter', 'mousemove', 'click', 'touchstart'].forEach(evt => {
    banner.addEventListener(evt, resetIdleTimer);
  });

  // Throttle scroll event to avoid firing too often
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(onScroll, 500);
  });

  // ===== Initialize: start minimized and start timer =====
  setMinimized();
  resetIdleTimer();
};