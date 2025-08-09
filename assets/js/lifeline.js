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