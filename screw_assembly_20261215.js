(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const task = params.get('task');
  const screw = window.ROBOTUTOR_SCREW;
  const peg = window.ROBOTUTOR_FILMS.peg.earlier[0];
  const teaser = document.querySelector('.teaser');
  const original = {
    copy: teaser.querySelector('#peek-note').textContent + ' ' + peg.note,
    title: teaser.querySelector('h2').textContent,
    images: Array.from(teaser.querySelectorAll('.triptych img'), image => [image.getAttribute('src'), image.alt])
  };
  function mark(buttons, field, value) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset[field] === value)));
  }
  const teaserButtons = teaser.querySelectorAll('[data-peek]');
  function preview(key) {
    const sample = key === 'screw' ? screw.teaser : null;
    mark(teaserButtons, 'peek', key);
    teaser.querySelector('.kicker').textContent = 'A closer look · ' + (sample ? 'Screw assembly' : 'Peg insertion');
    teaser.querySelector('h2').textContent = sample ? sample.title : original.title;
    teaser.querySelector('#peek-note').textContent = sample ? sample.note : original.copy;
    teaser.querySelector('#peek-link').href = '?task=' + key + '&family=earlier&segment=' + encodeURIComponent(sample ? sample.id : peg.id) + '#earlier';
    teaser.querySelectorAll('.triptych img').forEach((image, i) => {
      const [src, alt] = (sample ? sample.images : original.images)[i];
      image.src = src;
      image.alt = alt;
    });
  }
  teaserButtons.forEach(button => button.addEventListener('click', () => preview(button.dataset.peek)));
  if (screw?.teaser) preview(task === 'peg' || task === 'cable' ? 'peg' : 'screw');
  else {
    teaser.querySelector('.peek-picker').hidden = true;
    preview('peg');
  }

  const examples = document.querySelector('.method-window');
  const families = ['coverage', 'earlier', 'handback'];
  if (families.every(family => screw?.[family]?.[0]?.method)) {
    const title = document.createElement('div');
    title.className = 'method-heading';
    const legend = document.createElement('div');
    legend.className = 'method-key';
    for (const name of ['Original', 'RoboTutor']) {
      const item = document.createElement('span');
      item.textContent = name;
      legend.append(item);
    }
    title.append(examples.querySelector('strong'), legend);
    const screen = examples.querySelector('a[href$="#safety"]');
    const panels = document.createElement('div');
    panels.className = 'method-panels';
    for (const family of families) {
      const entry = screw[family][0];
      const link = document.createElement('a');
      link.href = '?task=screw&family=' + family + '&segment=' + encodeURIComponent(entry.id) + '#' + family;
      const image = document.createElement('img');
      Object.assign(image, {width:624, height:240, loading:'lazy', src:entry.method.src, alt:entry.method.alt});
      const label = document.createElement('strong');
      label.textContent = entry.method.label + ' →';
      const metric = document.createElement('span');
      metric.textContent = entry.method.metric;
      link.append(image, label, metric);
      panels.append(link);
    }
    const caption = document.createElement('div');
    caption.className = 'caption';
    screen.textContent = 'See which predictions pass the screen →';
    caption.append('Each recording is paired with its own TCP plot. The red circle marks handback. ', screen);
    examples.replaceChildren(title, panels, caption);
    examples.classList.add('illustrated');
  }

  const resultButtons = document.querySelectorAll('[data-result]');
  const result = document.querySelector('#screw-result');
  const video = result.querySelector('video');
  function chooseResult(key) {
    mark(resultButtons, 'result', key);
    result.hidden = key !== 'screw';
    if (result.hidden) video.pause();
    document.querySelector('#cable-result').hidden = key !== 'cable';
    document.querySelector('#result-title').textContent = result.hidden ? 'Policy learning on cable clipping.' : 'Screw assembly on the real robot.';
  }
  resultButtons.forEach(button => button.addEventListener('click', () => chooseResult(button.dataset.result)));
  chooseResult(task === 'cable' ? 'cable' : 'screw');

  const recordings = {
    '68': {steps:204, assisted:0, times:[0,8,16,22.3], text:'At 45.2 minutes of training, the policy completed all 204 steps without a human takeover.'},
    '01': {steps:190, assisted:185, times:[0,7.6,14.2,20], text:'In the first episode, the operator took over after three policy steps and returned control for the last two.'}
  };
  const chapters = ['Lift plate', 'Seat plate', 'Pick up screw', 'Align screw'];
  const episodeButtons = result.querySelectorAll('[data-episode]');
  const chapterList = result.querySelector('.chapter-list');
  const file = result.querySelector('#episode-download');
  let key = '68';
  function highlight() {
    const times = recordings[key].times;
    for (const [i, button] of Array.from(chapterList.children).entries()) {
      button.setAttribute('aria-current', String(times[i] <= video.currentTime && video.currentTime < (times[i+1] ?? Infinity)));
    }
  }
  function episode(next) {
    const active = !video.paused && !video.ended;
    if (next !== key) {
      video.pause();
      key = next;
      const base = 'media/screw_20261215/episodes/episode_' + key;
      video.poster = base + '.webp';
      video.src = base + '.mp4';
      video.load();
      if (active) video.play().catch(() => {});
    }
    const current = recordings[key];
    mark(episodeButtons, 'episode', key);
    result.querySelector('.episode-count').textContent = current.assisted + ' of ' + current.steps + ' steps under human control';
    result.querySelector('#episode-context').textContent = current.text;
    file.href = video.getAttribute('src');
    file.textContent = 'Download episode ' + Number(key);
    video.setAttribute('aria-label', 'Screw assembly, episode ' + Number(key) + ', recorded wrist and fixed views');
    chapterList.replaceChildren();
    current.times.forEach((start, i) => {
      const button = document.createElement('button');
      const time = document.createElement('time');
      time.textContent = '0:' + String(Math.floor(start)).padStart(2, '0');
      button.type = 'button';
      button.append(time, chapters[i]);
      button.addEventListener('click', () => {
        video.currentTime = start;
        video.play().catch(() => {});
      });
      chapterList.append(button);
    });
    highlight();
  }
  episodeButtons.forEach(button => button.addEventListener('click', () => episode(button.dataset.episode)));
  video.addEventListener('timeupdate', highlight);
  episode(key);

  const archive = document.getElementById('screw-archive');
  const player = archive.querySelector('video');
  const types = archive.querySelectorAll('[data-archive]');
  const captions = {
    coverage: 'Clip 85. Watch the fingers approach the upright screw. This clip reached replay at 60.16 minutes, after the 60-minute checkpoint.',
    errorbook: 'Clip 38. The gripper carries the plate by its yellow handle. In training, RECOVER_0 began at takeover. The film room shows an alternative that begins six steps earlier.',
    handback: 'Clip 76. The operator returns control as the gripper aligns the screw above the hole. Watch the tip in the wrist view.'
  };
  let visible = 'coverage';
  function changeClip(next) {
    const stacked = window.matchMedia('(max-width:540px)').matches;
    const layout = stacked ? 'stacked' : 'wide';
    if (visible !== next || archive.dataset.layout !== layout) {
      const active = !player.paused && !player.ended;
      player.pause();
      visible = next;
      archive.dataset.layout = layout;
      const base = 'media/screw_20261215/archive/' + next;
      const film = base + (stacked ? '_stack' : '');
      player.poster = film + '.webp';
      player.src = film + '.mp4';
      player.load();
      if (active) player.play().catch(() => {});
      for (const link of archive.querySelectorAll('[data-file]')) {
        link.href = link.dataset.file ? base + link.dataset.file + '.mp4' : film + '.mp4';
      }
    }
    mark(types, 'archive', next);
    player.setAttribute('aria-label', archive.querySelector('[data-archive][aria-pressed=true]').textContent + ' in screw assembly, recording and training prediction');
    archive.querySelector('#archive-context').textContent = captions[next];
  }
  types.forEach(button => button.addEventListener('click', () => changeClip(button.dataset.archive)));
  archive.addEventListener('toggle', () => {
    if (archive.open) changeClip(visible);
    else player.pause();
  });
  changeClip(visible);
  function openArchive() {
    if (location.hash === '#screw-archive') archive.open = true;
  }
  window.addEventListener('hashchange', openArchive);
  openArchive();
})();
