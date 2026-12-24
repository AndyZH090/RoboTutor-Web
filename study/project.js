(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const qa = selector => Array.from(document.querySelectorAll(selector));
  const set = (id, text) => $(id).textContent = text;
  const {replay, films} = window.RESEARCH;
  films.toy = window.ROBOTUTOR_TOY;
  films.trash = window.ROBOTUTOR_TRASH;
  const tasks = ['peg','cable','screw','toy','trash'];
  const title = k => k === 'toy' ? 'PutToy' : replay[k].title;
  const challenges = {peg:'Precision alignment',cable:'Deformable cable',screw:'Multi-stage assembly',toy:'Soft grasp and placement',trash:'Hinged lid closure'};
  const covers={cable:'grasp.jpg',toy:'rabbit.jpg'};
  const featured={
    peg:['earlier','See the turn before takeover'],
    cable:['coverage','Compare two cable routes'],
    screw:['handback','Watch control return near the hole'],
    toy:['handback','Inspect the drawer push'],
    trash:['earlier','See the two-step head start']
  };
  const modes = {
    coverage: ['Correction augmentation','Vary the route','M4 27 Q27 -13 51 27','M4 27 L51 27'],
    earlier: ['Earlier correction','Act before takeover','M4 27 Q13 8 26 10 L51 9','M4 27 H28 L39 9 H51'],
    handback: ['Handback','Return control smoothly','M4 29 L17 19 Q28 10 51 9','M4 29 L17 19 L30 28 L51 27'],
    safety: ['Safety filtering','Screen the prediction','M4 11 Q24 1 42 11 M43 9 l3 3 6 -8','M4 26 Q24 14 40 26 M45 22 l6 6 M51 22 l-6 6']
  };
  const headings = {
    coverage:'How far can the route change?',
    earlier:'What if the turn starts earlier?',
    handback:'What happens at release?',
    safety:'Which prediction should we keep?'
  };
  const highlights = {
    peg:[
      'Watch the red collar travel toward the peg. The alternative bows away in the middle, then returns to the same commanded endpoint. The gripper stays closed.',
      'As the robot lifts the collar, the original path needs a return move. Compare both paths at frame 6, when the operator takes over. The earlier turn halves the offset.',
      'The collar surrounds the peg. At the red circle, the operator releases control. Follow the first orange step after frame 2. It continues the last human motion before turning.'
    ],
    cable:[
      'Follow the blue cable as it turns toward the orange clip. The alternative takes a wider arc while holding the cable. Both command paths finish together.',
      'The approach drifts sideways before the operator takes over at frame 6. Starting the turn earlier keeps the cable closer to the approach line.',
      'The cable is moving diagonally when control changes at frame 2. Follow the orange path through the red circle. Four adjusted commands soften the turn while the gripper keeps moving.'
    ]
  };
  const modeKeys = Object.keys(modes);
  const query = new URLSearchParams(location.search);
  const anchor = location.hash.slice(1);
  const legacyMode = modeKeys.find(k=>anchor === k || anchor.startsWith(k+'-')) ||
    (/^(visual-consistency|visual-threshold|critic-evidence|rejected-comparison)-/.test(anchor) ? 'safety' : null);
  let task = tasks.includes(query.get('task')) ? query.get('task') : anchor.endsWith('-cable') ? 'cable' : legacyMode || query.has('segment') ? 'peg' : 'trash';
  let mode = legacyMode || (modeKeys.includes(query.get('family')) ? query.get('family') : 'coverage');
  let trails = query.get('trails') === '1';
  const selected = {};
  const group = () => task + '-' + mode;
  const list = () => films[task][mode];
  const oldIds={
    cable_handback_raw054_ee6d358a:'cable_handback_ee6d358ada12_bridge4',
    cable_handback_t44_5b5b10e2_vis4:'cable_handback_5b5b10e250e6_bridge4',
    cable_handback_t24_10f058c7_carry5:'cable_handback_10f058c7b121_bridge4'
  };
  const segment=query.get('segment');
  selected[group()] = Math.max(0,list().findIndex(item=>item.id === (oldIds[segment]||segment)));
  const current = () => list()[selected[group()] || 0];

  // Keep the outcome, local counterfactual and evaluation on the same task.
  $('task-reel').innerHTML = tasks.map(k=>`<button class="task" data-task="${k}" aria-expanded="false" aria-controls="episodes">
    <span class="shot"><img src="study/replays/${covers[k]||replay[k].late.poster}" alt=""><span class="playicon" aria-hidden="true"></span></span>
    <strong>${title(k)}</strong><small>${challenges[k]}</small></button>`).join('');
  for (const id of ['film-tasks','result-tasks']) {
    $(id).innerHTML = tasks.map(k=>`<button data-task="${k}">${title(k)}</button>`).join('');
    $(id).onclick = e=>{
      const key=e.target.closest('button')?.dataset.task;
      if(key && key!==task) choose(key,id==='film-tasks'?'gallery':'results');
    };
  }
  $('modes').innerHTML=Object.entries(modes).map(([k,[label,sub,path,baseline]])=>`
    <button class="mode" data-mode="${k}"><svg viewBox="0 0 56 35" fill="none" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="${baseline}" stroke="#bc5d40" stroke-dasharray="${k==='safety'?'none':'2 4'}"/><path d="${path}" stroke="#00796b"/>
    ${k==='handback'?'<circle cx="17" cy="19" r="6" stroke="#cf4e43" stroke-width="1.8"/>':''}
    </svg><span><strong>${label}</strong><small>${sub}</small></span></button>`).join('');
  function urlFor(hash) {
    const url=new URL(location.href);
    url.searchParams.set('task',task);
    url.searchParams.set('family',mode);
    url.searchParams.set('segment',current().id);
    if(trails && current().tracked) url.searchParams.set('trails',1);
    else url.searchParams.delete('trails');
    url.hash=hash;
    return url;
  }
  function syncUrl(hash='gallery') {
    if(location.protocol!=='file:') history.replaceState(null,'',urlFor(hash));
  }
  const pairVideos=()=>qa('#pair video');
  function updatePlay(){
    set('play-pair',pairVideos().some(v=>!v.paused) ? 'Pause both' : 'Play both');
  }
  function pausePair(){pairVideos().forEach(v=>v.pause())}
  function releasePair(){
    // A paused, detached video can keep its range request open in Firefox.
    for(const v of pairVideos()){
      v.onplay=v.onpause=v.onended=v.onerror=v.ontimeupdate=v.onseeked=null;
      v.pause();
      v.removeAttribute('src');
      v.load();
    }
  }
  function drawPair(){
    releasePair();
    const record=replay[task];
    $('episodes').hidden=false;
    qa('.task').forEach(b=>b.setAttribute('aria-expanded',b.dataset.task===task));
    set('challenge',title(task)+' · '+challenges[task]);
    set('epTitle',record.description);
    set('to-demo',featured[task][1]+' ↓');
    const root='study/replays/';
    $('pair').innerHTML=['early','late'].map((when,i)=>{
      const ep=record[when];
      const subtitle=i?'Later · Policy alone':'Early · With human help';
      const marks=ep.intervention_intervals_inclusive.map(([a,b])=>`<b style="left:${a*100/ep.steps}%;width:${(b-a+1)*100/ep.steps}%"></b>`).join('');
      return `<figure><figcaption class="line">${subtitle}<span>Episode ${ep.episode} · ${ep.training_minutes.toFixed(1)} min</span></figcaption>
      <video controls muted playsinline preload="none" aria-label="${title(task)} · ${subtitle}" poster="${root+ep.poster}" src="${root+ep.video}"></video>
      <div class="rail" aria-hidden="true">${marks}<i></i></div>
      <div class="line fine"><span>${ep.intervention_steps} of ${ep.steps} steps under human control</span><a href="${root+ep.video}" download>MP4 ↓</a></div></figure>`;
    }).join('');
    set('episode-note','Two selected successful training episodes. Each bar covers one complete episode, with frames spaced by control step. '+record.camera);
    pairVideos().forEach(v=>{
      v.defaultPlaybackRate=v.playbackRate=Number($('rate').value);
      const cursor=v.nextElementSibling.querySelector('i');
      function advance(){
        if(v.duration)cursor.style.left='calc('+(100*v.currentTime/v.duration)+'% - 2px)';
      }
      v.ontimeupdate=v.onseeked=advance;
      v.onplay=()=>{$('movie').pause();updatePlay()};
      v.onpause=v.onended=updatePlay;
      v.onerror=()=>set('episode-note','This clip could not load. Try the individual MP4 link below the video.');
    });
    updatePlay();
  }
  function showPair(){
    $('movie').pause();
    drawPair();
    syncUrl('episodes');
    $('episodes').scrollIntoView();
  }
  $('task-reel').onclick=e=>{
    const key=e.target.closest('button')?.dataset.task;
    if(!key)return;
    if(key!==task)choose(key,'episodes',false);
    showPair();
  };
  $('collapse').onclick=()=>{
    releasePair();
    $('episodes').hidden=true;
    qa('.task').forEach(b=>b.setAttribute('aria-expanded','false'));
    document.querySelector('.task[data-task="'+task+'"]').focus({preventScroll:true});
    syncUrl('tasks');
    $('tasks').scrollIntoView();
  };
  $('watch-run').onclick=e=>{e.preventDefault();showPair()};
  function jumpToMode(e,m){
    e.preventDefault();
    pausePair();
    mode=m;
    selected[group()]=0;
    renderFilm();
    syncUrl();
    $('film-tasks').scrollIntoView();
  }
  $('to-demo').onclick=e=>jumpToMode(e,featured[task][0]);
  $('to-result').onclick=pausePair;
  qa('[data-window]').forEach(a=>a.onclick=e=>jumpToMode(e,a.dataset.window));
  $('rate').onchange=()=>pairVideos().forEach(v=>v.playbackRate=Number($('rate').value));
  $('play-pair').onclick=()=>{
    const videos=pairVideos();
    if(videos.some(v=>!v.paused)){pausePair();return}
    if(videos.some(v=>v.ended))videos.forEach(v=>v.currentTime=0);
    for(const v of videos)v.play().catch(e=>{
      if(e.name!=='AbortError')set('episode-note','Use the play control on each clip to start it individually.');
    });
  };

  // Preserve playback position when switching between synchronized overlays.
  const movie=$('movie');
  let pending,revision=0,requestedFrame=null;
  function pauseAt(frame){
    movie.pause();
    if(!movie.readyState || !Number.isFinite(movie.duration)){
      requestedFrame=frame;
      if(movie.preload==='none'){
        movie.preload='auto';
        movie.load();
      }
      return;
    }
    // Each comparison has 13 equally timed frames including the initial observation.
    movie.currentTime=(frame+0.25)*movie.duration/13;
    requestedFrame=null;
  }
  $('frames').onclick=e=>{
    const b=e.target.closest('[data-frame]');
    if(b)pauseAt(Number(b.dataset.frame));
  };
  // Bound the wait for a stalled first frame. Keep the chosen video, playback
  // time and speed on a retry, and ignore events from a superseded choice.
  let startupTimer;
  function setVideo(preserve=false,retried=false){
    clearTimeout(startupTimer);
    const item=current(), video=trails&&item.tracked?item.tracked:item;
    const rev=++revision;
    requestedFrame=null;
    const state=preserve ? pending||{time:movie.currentTime,playing:!movie.paused && !movie.ended,rate:movie.playbackRate}
                         : {time:0,playing:false,rate:1};
    pending=preserve?state:null;
    movie.pause();
    $('feedback').hidden=true;
    movie.onplay=()=>{
      pausePair();
      clearTimeout(startupTimer);
      if(movie.readyState>=3)return;
      const start=movie.currentTime;
      startupTimer=setTimeout(()=>{
        if(rev!==revision || movie.paused || movie.error || movie.readyState>=3 || movie.currentTime>start+0.25)return;
        if(!retried){setVideo(true,true);return}
        $('feedback').querySelector('span').textContent='Still waiting for the video.';
        $('feedback').hidden=false;
      },8500);
    };
    movie.onplaying=()=>{
      clearTimeout(startupTimer);
      $('feedback').hidden=true;
    };
    movie.onerror=()=>{
      if(rev!==revision||!movie.error)return;
      $('feedback').hidden=false;
      $('feedback').querySelector('span').textContent='Video unavailable. Retry or use an individual download below.';
    };
    movie.onloadedmetadata=()=>{
      if(rev!==revision)return;
      movie.playbackRate=state.rate;
      if(requestedFrame!==null)pauseAt(requestedFrame);
      else if(state.time>0)movie.currentTime=Math.min(state.time,Math.max(0,movie.duration-0.05));
      pending=null;
    };
    movie.preload=preserve?'auto':'none';
    movie.poster=video.poster||item.poster;
    movie.src=video.movie;
    movie.setAttribute('aria-label',[title(task),modes[mode][0],item.label,trails&&item.tracked?'with trails':''].join(' '));
    // Setting src already starts resource selection. Calling load() here can
    // override preload="none" and fetch each movie as the user switches tasks.
    if(retried)movie.load();
    if(state.playing)movie.play().catch(()=>{});
    $('trails').hidden=!item.tracked;
    $('trails').setAttribute('aria-pressed',!!(trails&&item.tracked));
    const trailName=task==='trash' && mode==='earlier' ? 'Lid trails' : 'Gripper trails';
    set('trails',trails&&item.tracked?'Hide trails':trailName);
    const trailNote=trails&&item.tracked ? item.tracked.description || 'The dots estimate gripper position in the camera view.' : '';
    set('key',[$('key').dataset.layout,trailNote].filter(Boolean).join(' '));
  }
  $('retry').onclick=()=>{setVideo();movie.play().catch(()=>{})};
  $('trails').onclick=()=>{trails=!trails;setVideo(true);syncUrl()};
  function downloads(item){
    const box=$('download-list'),seen=new Set();
    box.replaceChildren();
    function add(path,name){
      if(!path||seen.has(path))return;
      seen.add(path);
      const link=document.createElement('a');
      link.href=path;link.download='';link.textContent=name+' ↓';box.append(link);
    }
    const labels={real:'Recorded video',factual:'Original-action prediction',constructed:'Constructed-action prediction',tcp:'TCP comparison',detail:'Side-by-side detail'};
    for(const part of [item,item.tracked]){
      if(!part)continue;
      const label=part===item?'':'Trails · ';
      add(part.full||part.movie,label+'Complete comparison');
      if(Array.isArray(part.downloads))part.downloads.forEach(d=>add(d.path,d.label));
      else for(const [key,path] of Object.entries(part.downloads||{}))add(path,label+(labels[key]||key));
    }
    add(item.method?.src,'Key frame and TCP paths · WebP');
    add(item.evidence_json,'Example data · JSON');
  }
  function describe(item,idx){
    const safety=mode==='safety', training=item.source==='training_archive'||(task==='toy'&&mode==='coverage');
    const peak=mode==='coverage' && task==='trash' && item.method?.frame;
    const frame=peak || (item.boundary_frame ?? (mode==='handback' ? 2 : 6));
    const point={handback:'Handback',earlier:'Takeover',coverage:peak?'Peak gap':'Midpoint',safety:'Peak gap'};
    $('moment').dataset.frame=frame;
    set('moment','F'+frame+' · '+point[mode]);
    set('source',safety?'Offline image check':training?'Training sample':'Offline prediction');
    set('caseTitle',headings[mode]);
    const metrics=$('metrics');
    metrics.replaceChildren();
    if(safety){
      const pct=n=>(100*n).toFixed(2)+'%';
      const reference=task==='cable'?'the prediction with the original actions':'its own recording';
      set('guide','Compare each prediction with '+reference+'. Discard it above '+(100*item.threshold).toFixed(0)+'% mean image deviation. Both routes rejoin within 0.01 mm.');
      for(const key of ['retained','rejected']){
        const row=document.createElement('div'),label=document.createElement('b');
        if(key==='rejected')label.className='declined';
        const gap=window.SCREEN_PATHS[item.id][key==='retained'?0:1].peak;
        label.textContent=(key==='retained'?'Keep':'Reject')+' · '+pct(item[key+'_score'])+' · '+(item[key+'_stage']||item.label);
        row.append(label,document.createElement('br'),item[key+'_explanation']||'The detour reaches '+gap.toFixed(2)+' mm at frame 6 and returns to the same endpoint.');
        metrics.append(row);
      }
      set('scope','Training used a learned Q-value filter. This offline image check flags unreliable predictions. It cannot confirm a collision or guarantee safety.');
      set('key','Top row retained · Bottom row rejected. Read each row from the recording to the prediction and the full TCP paths.');
    }else{
      const lead=idx===0 && highlights[task]?.[modeKeys.indexOf(mode)];
      set('guide',lead || item.note);
      for(const text of item.metrics){
        const row=document.createElement('div');
        row.textContent=text.replace(/: /g,' · ').replace(/; /g,' · ').replace(/  +/g,' · ');
        metrics.append(row);
      }
      set('scope',training && task==='trash' ? (mode==='coverage'?'The learner received this prediction. Only the recorded motion ran on the robot.':'Step change compares the movement vectors just before and after F2. A lower value means a smoother local transition.'):
          training?'The learner received this prediction. Only the alternative was generated, so the detail panel compares it directly with the recording.':
          mode==='handback'?'The red circle marks the return to policy control. A smaller command jump describes local continuity. The final positions can differ.':
          mode==='earlier'?'This offline example moves the correction earlier. Recovery practice for this task began at takeover in the logged runs.':
          'The robot executed the recorded actions. Both predictions start from the same observation.');
      set('key',training?'Top row · Recording and training prediction. Bottom row · Detail and TCP paths.':
        'Top row · Recording and prediction with original actions. Bottom row · Alternative prediction and TCP paths.');
    }
    $('key').dataset.layout=$('key').textContent;
    $('sequence').hidden=!item.strip;
    if(item.strip){
      $('frame-strip').src=item.preview||item.strip;
      $('frame-strip').alt=title(task)+' · '+item.label+' · aligned frames 0 to 12';
      $('strip-file').href=item.strip;
      set('sequence-note',training?'Read across from frame 0 to frame 12 to compare the recording, the alternative and their details.':
        'Read across from the starting observation to frame 12. Each column compares the recording and both predictions at the same step.');
      $('frame-strip').parentElement.scrollLeft=0;
    }
    downloads(item);
  }
  function renderFilm(){
    const idx=selected[group()]||0;
    const records=list();
    qa('.mode').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
    $('example').replaceChildren(...records.map((r,i)=>new Option(String(i+1).padStart(2,'0')+'  ·  '+r.label.replace(/: /g,' · '),String(i))));
    $('example').value=String(idx);
    $('example').disabled=records.length===1;
    $('prev').parentElement.hidden=records.length===1;
    set('indexLabel',(idx+1)+' / '+records.length);
    describe(current(),idx);
    setVideo();
  }
  function choose(k,section,refresh=true){
    task=k;
    set('event-task',title(task)+' · Choose a moment below');
    qa('.choices [data-task]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.task===task));
    if(refresh && !$('episodes').hidden)drawPair();
    renderFilm();
    window.renderResults(task);
    if(section)syncUrl(section);
  }
  $('modes').onclick=e=>{
    const m=e.target.closest('button')?.dataset.mode;
    if(!m||m===mode)return;
    mode=m;renderFilm();syncUrl();
  };
  function sample(index){
    selected[group()]=(index+list().length)%list().length;
    renderFilm();syncUrl();
  }
  $('example').onchange=e=>sample(Number(e.target.value));
  $('next').onclick=()=>sample($('example').selectedIndex+1);
  $('prev').onclick=()=>sample($('example').selectedIndex-1);
  let linkTimer;
  $('share').onclick=async()=>{
    const url=urlFor('gallery').href;
    try{
      await navigator.clipboard.writeText(url);
      set('share','Copied ✓');
      clearTimeout(linkTimer);
      linkTimer=setTimeout(()=>set('share','Copy link ↗'),1800);
    }catch{window.prompt('Copy this example link',url)}
  };
  choose(task);
  if(anchor==='episodes')showPair();
  else if(legacyMode||anchor==='gallery')requestAnimationFrame(()=>$('film-tasks').scrollIntoView());
  const nav=qa('.mast nav a');
  function mark(){
    const edge=$('main').getBoundingClientRect().top+window.scrollY+105;
    const active=nav.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<=edge).at(-1);
    nav.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  }
  addEventListener('scroll',mark,{passive:true});
  mark();
})();
