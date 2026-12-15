(() => {
  'use strict';
  const views = window.ROBOTUTOR_TRAINING_USAGE?.views;
  const section = document.getElementById('training-usage');
  if (!views || !section) return;
  const image = document.getElementById('usage-figure-image');
  const open = document.getElementById('usage-figure-open');
  const caption = document.getElementById('usage-figure-caption');
  function select(key) {
    const view = views[key];
    if (!view) return;
    document.getElementById("usage-figure-narrow").srcset = view.narrow;
    image.src = view.paths.svg;
    image.alt = view.alt;
    open.href = view.paths.svg;
    caption.textContent = view.caption;
    for (const ext of ['svg','png','pdf']) document.getElementById('usage-download-' + ext).href = view.paths[ext];
    for (const button of section.querySelectorAll('[data-usage-view]')) button.setAttribute('aria-pressed', String(button.dataset.usageView === key));
    section.dataset.view = key;
  }
  for (const button of section.querySelectorAll('[data-usage-view]')) button.addEventListener('click', () => select(button.dataset.usageView));
  select('composition');
})();
