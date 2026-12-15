(() => {
  'use strict';

  const catalog = window.ROBOTUTOR_SAFETY_SCREENING;
  const taskNames = {peg: 'Peg insertion', cable: 'Cable clipping', screw: 'Screw assembly'};

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function download(path, label) {
    const link = element('a', '', label);
    link.href = path;
    link.download = '';
    return link;
  }

  function create({task, selectedId, onSelect, catalogRows, idPrefix = 'safety', heading = 'Safety filtering', description, evidenceMode = 'legacy', visible=true, endpointBadge}) {
    const allRows = catalogRows ?? catalog?.tasks?.[task] ?? [];
    const rowKind = row => row.kind === 'stage' ? 'stage' : 'matched';
    const requested = allRows.find(row => row.id === selectedId);
    let mode = requested ? rowKind(requested) : (allRows.some(row => rowKind(row) === 'stage') ? 'stage' : 'matched');
    let rows = allRows.filter(row => rowKind(row) === mode);
    const remembered = {[mode]: selectedId};
    const card = element('article', 'card safety-card');
    card.id = idPrefix;
    card.append(
      element('p', 'kicker', 'Screening / ' + taskNames[task]),
      element('h3', '', heading)
    );

    const modes = element('div', 'tabs safety-modes');
    modes.setAttribute('role', 'group');
    modes.setAttribute('aria-label', 'Choose the safety comparison');
    const modeButtons = new Map();
    for (const [kind, title] of [['stage', 'Across task stages'], ['matched', 'Same starting window']]) {
      if (!allRows.some(row => rowKind(row) === kind)) continue;
      const button = element('button', '', title);
      button.type = 'button';
      button.dataset.safetyMode = kind;
      button.setAttribute('aria-pressed', String(kind === mode));
      modes.append(button);
      modeButtons.set(kind, button);
    }
    card.append(modes);
    const controls = element('div', 'tools');
    const label = element('label', '', 'Sample pair');
    const select = element('select');
    select.id = 'choice-' + idPrefix;
    label.htmlFor = select.id;
    const previous = element('button', 'step', '←');
    const next = element('button', 'step', '→');
    previous.type = next.type = 'button';
    previous.setAttribute('aria-label', 'Previous screening pair');
    next.setAttribute('aria-label', 'Next screening pair');
    function setOptions(identity) {
      select.replaceChildren();
      rows.forEach((row, index) => {
        const option = element('option', '', `${index + 1} / ${rows.length} · ${row.label}`);
        option.value = row.id;
        select.append(option);
      });
      select.selectedIndex = Math.max(0, rows.findIndex(row => row.id === identity));
    }
    setOptions(selectedId);
    controls.append(label, previous, select, next);
    card.append(controls);
    const content = element('div', 'safety-content');
    card.append(content);
    let disposeCurrent = () => {};

    function update(remember = false) {
      disposeCurrent();
      content.replaceChildren();
      const row = rows[select.selectedIndex];
      if (!row) return;
      card.dataset.case = row.id;
      card.dataset.comparison = mode;
      remembered[mode] = row.id;
      for (const [kind, button] of modeButtons) button.setAttribute('aria-pressed', String(kind === mode));
      previous.disabled = select.selectedIndex === 0;
      next.disabled = select.selectedIndex === rows.length - 1;
      if (remember) onSelect(row.id);

      const details = element('details', 'film-detail safety-method-details');
      details.append(element('summary', '', 'Filtering rule, endpoints and evidence'));
      details.append(element('p', 'desc', description || 'Keep useful trajectory diversity, and screen out large predicted deviations. Compare these outcomes across task stages or within one starting window.'));
      if (endpointBadge) details.append(endpointBadge);
      if (row.endpoint_checks) {
        const endpoint = element('div', 'endpoint-checked safety-pair-endpoints');
        endpoint.append(element('strong', '', task === 'screw' ? 'TCP command endpoints verified' : 'Shared start and end · verified for both rows'));
        for (const [key, label] of [['retained', 'Retained'], ['rejected', 'Rejected']]) {
          const error = row.endpoint_checks[key];
          const format = value => value === 0 ? '0' : value < 0.001 ? '<0.001' : value.toFixed(3);
          endpoint.append(element('p', 'endpoint-error-line', label + ': start error ' + format(error.start_error_mm) + ' mm · end error ' + format(error.end_error_mm) + ' mm.'));
        }
        const tolerance = row.endpoint_tolerance_mm ?? 0.001;
        endpoint.append(element('p', 'caption', task === 'screw'
          ? `Each constructed path preserves the start and end of its original TCP commands within ${tolerance} mm.`
          : `Each constructed path is checked against its own original path (tolerance ${tolerance} mm). The two rows may use different recorded windows.`));
        details.append(endpoint);
      }

      if (rowKind(row) === 'stage') {
        const context = element('div', 'safety-stage-context');
        for (const [outcome, title, stage, explanation] of [
          ['retained', 'Retained', row.retained_stage, row.retained_explanation],
          ['rejected', 'Rejected', row.rejected_stage, row.rejected_explanation]
        ]) {
          const paragraph = element('p', 'safety-stage-' + outcome);
          paragraph.append(element('strong', '', title + ' · ' + stage), document.createTextNode(' ' + explanation));
          context.append(paragraph);
        }
        details.append(context);
        details.append(element('p', 'caption safety-peak-deviation', `Peak TCP deviation from original commands: retained ${row.peak_tcp_deviation_mm.retained.toFixed(1)} mm · rejected ${row.peak_tcp_deviation_mm.rejected.toFixed(1)} mm.`));
      }
      const figure = element('figure', 'player safety-player');
      const video = element('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = (visible || remember) ? 'metadata' : 'none';
      video.src = row.movie;
      video.poster = row.poster;
      video.setAttribute('aria-label', `${taskNames[task]} safety filtering, retained above rejected, recorded video and generated video and TCP comparison`);
      figure.append(video);
      content.append(figure);
      const acrossStages = rowKind(row) === 'stage';
      const gridReading = acrossStages
        ? 'Top: retained during earlier motion. Bottom: rejected during a later precise interaction. The rows start from different recorded observations; each shows its own recording, generated video and full TCP comparison.'
        : 'Top row: retained. Bottom row: rejected. Both alternatives share the same recorded window. Each row shows the recorded video, generated video and full TCP comparison.';
      const windowNote = acrossStages ? 'The two rows use different recorded windows.' : 'Both rows use the same recorded window.';
      details.append(element('p', 'caption safety-grid-reading', task === 'screw'
        ? `The top row passed the screen. The bottom row exceeded the threshold. ${windowNote} Read each row from left to right for the recording, prediction and TCP command paths.`
        : gridReading));

      const scores = element('div', 'safety-scores');
      scores.append(
        element('span', 'caption safety-cutoff', `Offline image deviation · ${Number((row.threshold * 100).toFixed(2))}% cutoff`),
        element('span', 'safety-score safety-kept', `Retained · ${(row.retained_score * 100).toFixed(2)}%`),
        element('span', 'safety-score safety-rejected', `Rejected · ${(row.rejected_score * 100).toFixed(2)}%`)
      );
      content.append(scores);
      const referenceNames = {
        recorded_video: 'that row’s recorded video',
        original_action_prediction: 'that row’s original-action prediction'
      };
      const referenceName = row.score_reference_label || referenceNames[row.score_reference || 'original_action_prediction'];
      const criterion = row.criterion_text || `Image-deviation threshold: ${(row.threshold * 100).toFixed(0)}%.`;
      const scoreCaption = row.criterion_text || row.score_reference
        ? criterion + ' Reference: ' + referenceName + '.'
        : `Each image-deviation score uses that row’s original-action prediction (${(row.threshold * 100).toFixed(0)}% threshold).`;
      details.append(element('p', 'caption safety-score-reference', scoreCaption));

      const feedback = element('p', 'caption safety-feedback');
      const feedbackText = element('span');
      const retry = element('button', 'step', 'Retry video');
      retry.type = 'button';
      feedback.hidden = true;
      retry.hidden = true;
      feedback.setAttribute('aria-live', 'polite');
      feedback.append(feedbackText, ' ', retry);
      content.append(feedback);
      let timer = 0;
      let disposed = false;
      function clearFeedback() {
        clearTimeout(timer);
        feedback.hidden = true;
        retry.hidden = true;
      }
      function loading() {
        if (disposed || video.paused) return;
        clearTimeout(timer);
        feedback.hidden = false;
        feedbackText.textContent = 'Loading video…';
        timer = setTimeout(() => {
          if (disposed) return;
          feedbackText.textContent = 'Video is still loading. Retry or use the download below.';
          retry.hidden = false;
        }, 8000);
      }
      video.addEventListener('waiting', loading);
      video.addEventListener('stalled', loading);
      video.addEventListener('playing', clearFeedback);
      video.addEventListener('canplay', clearFeedback);
      video.addEventListener('error', () => {
        if (disposed) return;
        clearTimeout(timer);
        feedback.hidden = false;
        retry.hidden = false;
        feedbackText.textContent = 'The video could not load. Retry or use the download below.';
      });
      retry.addEventListener('click', () => {
        clearFeedback();
        video.src = row.movie;
        video.preload = 'auto';
        video.load();
        video.play().catch(() => {
          if (disposed) return;
          feedback.hidden = false;
          retry.hidden = false;
          feedbackText.textContent = 'Press play to continue.';
        });
      });

      const links = element('div', 'media-links safety-downloads');
      links.append(download(row.movie, 'Download complete comparison MP4'));
      const sources = element('details', 'film-detail safety-source-downloads');
      sources.append(element('summary', '', 'Download comparison and individual videos'));
      sources.append(links);
      const sourceLinks = element('div', 'media-links');
      for (const item of row.downloads || []) sourceLinks.append(download(item.path, item.label));
      sources.append(sourceLinks);
      if (row.source_note) details.append(element('p', 'caption', row.source_note));
      if (row.evidence_json) details.append(download(row.evidence_json, 'Download pair evidence'));
      const method = element('div');
      details.append(method);
      content.append(details,sources);
      if (evidenceMode === 'legacy') {
        window.ROBOTUTOR_EVIDENCE_UI?.append(method, {task, family: 'safety', case: row});
      } else {
        for (const note of row.evidence_notes || []) method.append(element('p', 'caption', note));
        if (row.factual_diagnostic) {
          const diagnostic = element('details', 'safety-factual-diagnostic');
          diagnostic.append(element('summary', '', 'Original-action model error · diagnostic'));
          if (row.factual_diagnostic.text) diagnostic.append(element('p', 'caption', row.factual_diagnostic.text));
          const links = element('div', 'media-links');
          for (const item of row.factual_diagnostic.downloads || []) links.append(download(item.path, item.label));
          diagnostic.append(links);
          method.append(diagnostic);
        }
      }
      details.addEventListener('toggle', () => {
        if (!details.open) for (const player of details.querySelectorAll('video')) player.pause();
      });
      if (/^#(visual-consistency|critic-evidence|rejected-comparison)-/.test(location.hash)) details.open = true;

      disposeCurrent = () => {
        disposed = true;
        clearTimeout(timer);
        video.pause();
        video.removeAttribute('src');
        video.load();
        if (evidenceMode === 'legacy') window.ROBOTUTOR_EVIDENCE_UI?.dispose(method);
      };
    }

    for (const [kind, button] of modeButtons) {
      button.addEventListener('click', () => {
        if (mode === kind) return;
        mode = kind;
        rows = allRows.filter(row => rowKind(row) === mode);
        setOptions(remembered[mode]);
        update(true);
      });
    }
    select.addEventListener('change', () => update(true));
    previous.addEventListener('click', () => { select.selectedIndex--; update(true); });
    next.addEventListener('click', () => { select.selectedIndex++; update(true); });
    update();
    return {element: card, dispose: () => disposeCurrent()};
  }

  window.ROBOTUTOR_SAFETY_UI = Object.freeze({create});
})();

