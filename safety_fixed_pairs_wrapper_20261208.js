(() => {
  'use strict';
  const player = window.ROBOTUTOR_SAFETY_UI;
  const legacy = window.ROBOTUTOR_SAFETY_SCREENING;
  const current = window.ROBOTUTOR_FIXED_SAFETY;
  const screwPairs = window.ROBOTUTOR_SCREW?.safety || [];
  const endpointEvidence = window.ROBOTUTOR_ENDPOINT_VALIDATION;

  function node(tag, className, text) {
    const value = document.createElement(tag);
    if (className) value.className = className;
    if (text != null) value.textContent = text;
    return value;
  }
  function download(path, text) {
    const value = node('a', '', text);
    value.href = path;
    value.download = '';
    return value;
  }
  function validate(row) {
    const required = ['id', 'task', 'label', 'movie', 'poster', 'evidence_json', 'criterion_text'];
    for (const field of required) {
      if (typeof row[field] !== 'string' || !row[field].trim()) throw new Error(`Fixed safety pair ${row.id || '(unnamed)'}: missing ${field}`);
    }
    if (!['recorded_video', 'original_action_prediction'].includes(row.score_reference)) throw new Error(`Fixed safety pair ${row.id}: unsupported score reference`);
    if (![row.retained_score, row.rejected_score, row.threshold].every(x => Number.isFinite(x) && x >= 0 && x <= 1)) throw new Error(`Fixed safety pair ${row.id}: scores must be fractions`);
    if (!(row.retained_score <= row.threshold && row.rejected_score > row.threshold)) throw new Error(`Fixed safety pair ${row.id}: labels do not match the supplied criterion`);
    const tolerance = row.endpoint_tolerance_mm ?? 0.001;
    if (!Number.isFinite(tolerance) || tolerance <= 0) throw new Error(`Fixed safety pair ${row.id}: invalid endpoint tolerance`);
    for (const key of ['retained', 'rejected']) {
      const error = row.endpoint_checks?.[key];
      if (!error || ![error.start_error_mm, error.end_error_mm].every(x => Number.isFinite(x) && x >= 0 && x <= tolerance)) throw new Error(`Fixed safety pair ${row.id}: ${key} endpoint check failed`);
    }
    if (row.kind === 'stage') {
      for (const key of ['retained_stage', 'rejected_stage', 'retained_explanation', 'rejected_explanation']) {
        if (typeof row[key] !== 'string' || !row[key]) throw new Error(`Fixed safety pair ${row.id}: missing ${key}`);
      }
      if (!['retained', 'rejected'].every(key => Number.isFinite(row.peak_tcp_deviation_mm?.[key]))) throw new Error(`Fixed safety pair ${row.id}: missing path deviation`);
    }
    for (const role of ['retained_recorded', 'retained_prediction', 'retained_tcp', 'rejected_recorded', 'rejected_prediction', 'rejected_tcp']) {
      if (!row.downloads?.some(item => item.role === role && item.path)) throw new Error(`Fixed safety pair ${row.id}: missing ${role} download`);
    }
  }

  function create(options) {
    if (options.task === 'cable') {
      const badge = node('div', 'endpoint-checked');
      badge.append(node('strong', '', 'Shared start and end · verified'));
      badge.append(node('p', '', 'Both retained and rejected action sequences preserve the original TCP start and end. Only the intermediate path changes; rotation and gripper commands are unchanged.'));
      badge.append(download(endpointEvidence.audit_file, 'Download endpoint verification'));
      return player.create({...options, endpointBadge:badge});
    }

    const screw = options.task === 'screw';
    const rows = screw ? screwPairs : current?.tasks?.peg || [];
    if (!rows.length) throw new Error(`No fixed-endpoint pairs for ${options.task}.`);
    for (const row of rows) {
      validate(row);
      if (row.task !== options.task) throw new Error(`Fixed safety pair ${row.id}: incorrect task`);
    }
    const previous = screw ? [] : legacy.tasks.peg;
    const allIds = [...rows, ...previous].map(row => row.id);
    if (new Set(allIds).size !== allIds.length) throw new Error('New safety pair IDs must be distinct from archived pair IDs.');
    const currentSelected = rows.some(row => row.id === options.selectedId);
    const oldSelected = previous.some(row => row.id === options.selectedId);
    const main = player.create({
      ...options,
      selectedId: currentSelected ? options.selectedId : undefined,
      catalogRows: rows,
      evidenceMode: 'pair',
      description: screw
        ? 'This offline screen retains predictions at or below the image-deviation threshold and rejects those above it. Visual agreement cannot establish physical safety or task success.'
        : 'Useful path diversity passes the screen; larger predicted deviations are rejected. Each row preserves its own original TCP start and end while changing the intermediate path.'
    });
    main.element.classList.add('safety-fixed-pairs');
    if (!previous.length) return main;
    const historical = player.create({
      ...options,
      selectedId: oldSelected ? options.selectedId : undefined,
      visible: oldSelected && options.visible,
      catalogRows: previous,
      idPrefix: 'safety-previous',
      heading: 'Previous illustrations',
      description: 'Original videos and downloads are preserved. These earlier Peg examples do not satisfy the fixed-endpoint construction requirement.',
      evidenceMode: 'legacy'
    });
    historical.element.classList.add('endpoint-archived-card');
    historical.element.querySelector('.kicker').textContent = 'Archive / original materials retained';
    const archive = node('details', 'endpoint-archive');
    archive.append(node('summary', '', 'Previous Peg illustrations · endpoints differ'));
    archive.append(node('p', 'endpoint-archive-note', 'These earlier retained/rejected labels use the earlier original-action-prediction reference. Their videos, evidence and individual downloads remain available here.'));
    archive.append(historical.element);
    archive.open = oldSelected;
    archive.addEventListener('toggle', () => {
      if (!archive.open) for (const video of archive.querySelectorAll('video')) video.pause();
    });
    main.element.append(archive);
    return {element: main.element, dispose() {main.dispose();historical.dispose();}};
  }
  window.ROBOTUTOR_SAFETY_UI = Object.freeze({create});
  window.ROBOTUTOR_SAFETY_COUNTS = Object.freeze({
    peg: {current: current?.tasks?.peg?.length || 0, archived: legacy.tasks.peg.length},
    cable: {current: legacy.tasks.cable.length, archived: 0},
    screw: {current: screwPairs.length, archived: 0}
  });
})();
