(() => {
  'use strict';
  const original = window.ROBOTUTOR_SAFETY_UI;
  const evidence = window.ROBOTUTOR_ENDPOINT_VALIDATION;
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }
  function link(path, text, download = false) {
    const a = node('a', '', text);
    a.href = path;
    if (download) a.download = '';
    return a;
  }
  function create(options) {
    const prior = original.create(options);
    if (options.task === 'cable') {
      const checked = node('div', 'endpoint-checked');
      checked.append(node('strong', '', 'Shared start and end · verified'));
      checked.append(node('p', '', 'Both retained and rejected action sequences preserve the original TCP start and end. Only the intermediate path changes; rotation and gripper commands are unchanged.'));
      checked.append(link(evidence.audit_file, 'Download endpoint verification', true));
      const before = prior.element.querySelector('.safety-modes');
      prior.element.insertBefore(checked, before);
      return prior;
    }

    const card = node('article', 'card safety-card endpoint-peg');
    card.id = 'safety';
    card.append(node('p', 'kicker', 'Screening / Peg insertion'));
    card.append(node('h3', '', 'Safety filtering'));
    card.append(node('p', 'desc', 'Retained and rejected alternatives must both preserve the original TCP start and end. A different intermediate route is the only intended change.'));

    const pending = node('div', 'endpoint-pending');
    pending.append(node('strong', '', 'Fixed-endpoint actions prepared; prediction pending'));
    pending.append(node('p', '', 'The action construction below satisfies the endpoint constraint. It is an action diagram, not a new world-model rollout or a verified rejection. Existing endpoint-matched Peg predictions pass the current image gate, so a matching rejected example is not yet available.'));
    card.append(pending);
    if (evidence.peg.prepared_figure) {
      const figure = node('figure', 'endpoint-figure');
      const a = link(evidence.peg.prepared_figure, '');
      const img = node('img');
      img.src = evidence.peg.prepared_figure;
      img.alt = 'Original and newly constructed command trajectories share their start and end, with a different intermediate path. World-model prediction is pending.';
      img.loading = 'lazy';
      a.append(img);
      figure.append(a);
      figure.append(node('figcaption', 'caption', 'Command-derived TCP only. Both trajectories share A and B; neither trajectory is required to return to its own starting position.'));
      card.append(figure);
      const downloads = node('div', 'media-links');
      downloads.append(link(evidence.peg.prepared_figure, 'Download action diagram', true));
      downloads.append(link(evidence.peg.prepared_candidate, 'Download endpoint-constrained actions', true));
      downloads.append(link(evidence.audit_file, 'Download endpoint verification', true));
      card.append(downloads);
    }

    const archive = node('details', 'endpoint-archive');
    archive.append(node('summary', '', 'Previous Peg illustrations · endpoints differ'));
    archive.append(node('p', 'endpoint-archive-note', 'These earlier videos are preserved for reference. Their retained/rejected labels describe the earlier image-only screening. Their final command positions differ, so they are excluded from the fixed-endpoint comparison.'));
    prior.element.removeAttribute('id');
    prior.element.classList.add('endpoint-archived-card');
    prior.element.querySelector('.kicker').textContent = 'Archive / original materials retained';
    prior.element.querySelector('h3').textContent = 'Archived comparisons';
    prior.element.querySelector('.desc').textContent = 'Original videos and downloads remain available. These examples do not satisfy the fixed-endpoint construction requirement.';
    archive.append(prior.element);
    archive.open = Boolean(options.selectedId);
    archive.addEventListener('toggle', () => {
      if (!archive.open) for (const video of archive.querySelectorAll('video')) video.pause();
    });
    card.append(archive);
    return {element: card, dispose: () => prior.dispose()};
  }
  window.ROBOTUTOR_SAFETY_UI = Object.freeze({create});
})();
