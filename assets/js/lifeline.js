/*Float Button*/
document.addEventListener('DOMContentLoaded', () => {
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
// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
  const float = document.getElementById("lifeline-float-intro");

  // Show intro bubble on load
  setTimeout(() => {
    float.classList.add("show-intro");
  }, 500);

  // Hide intro after a few seconds
  setTimeout(() => {
    float.classList.remove("show-intro");
  }, 5000);
});

/*Banner Expand/Collapse*/

const banner = document.querySelector('.lifeline-banner');
const expandBtn = document.querySelector('.banner-toggle');

expandBtn.addEventListener('click', () => {
  if (banner.classList.contains('expanded')) {
    // collapse to minimized
    banner.classList.remove('expanded');
    banner.classList.add('closed');
  } else if (banner.classList.contains('minimized')) {
    banner.classList.remove('minimized');
    banner.classList.add('expanded');
  }
});

