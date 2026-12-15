(() => {
  'use strict';
  const data=window.ROBOTUTOR_FILMS, root=document.getElementById('cards'), params=new URLSearchParams(location.search);
  if(!data||!root)return;
  const tracks=window.ROBOTUTOR_TRACKS?.cases||{},players=new Map();
  const playbackFiles=window.ROBOTUTOR_PLAYBACK||{},previews=window.ROBOTUTOR_PREVIEWS||{};
  const handbackMedia=window.ROBOTUTOR_MEDIA_REV3?.handback?.cases||{};
  let showTrails=params.get('trails')==='1';
  let safetyPlayer=null;
  const fns=['coverage','earlier','handback'], tasks={peg:'Peg insertion',cable:'Cable clipping'};
  const sections=[...fns,'safety'];
  const navigation=document.querySelector('#gallery .links');
  const links=Array.from(navigation.querySelectorAll('a'));
  const trails=document.getElementById('toggle-trails');
  navigation.setAttribute('role','navigation');
  navigation.setAttribute('aria-label','Choose a comparison');
  const taskButtons=document.querySelectorAll('#gallery .toolbar button[data-task]');
  const screw=window.ROBOTUTOR_SCREW;
  if(screw?.safety?.length && fns.every(f=>Array.isArray(screw[f]))){
    data.screw=Object.fromEntries(fns.map(f=>[f,screw[f]]));
    tasks.screw='Screw assembly';
  }
  const legend=document.getElementById('trail-legend'),defaultLegend=legend.textContent;
  const text={
    coverage:['Correction augmentation','Follow the same local start and destination, but take a different path in between. The two command traces should open up mid-window, then meet at frame 12.'],
    earlier:['Earlier correction','At A, six actions remain before the recorded takeover B. In the new branch B′ is closer to the A–C line, so there is less lateral motion to undo after takeover. C is the end of this window, not a task-success label.'],
    handback:['Human–policy handback','Keep the last two human actions identical. At frame 2, compare a short transition into the policy continuation, followed by the original policy suffix. Handback means returning control to the policy; it does not mean opening the gripper.']
  };
  const screwDescriptions={
    coverage:'Compare two routes between the same TCP command positions. Their paths separate in the middle of the window and meet again at frame 12.',
    earlier:'The operator took over at frame 6. The alternative starts correcting the sideways motion before that point and rejoins the recorded command path before the window ends.',
    handback:'The first two human actions are identical. The alternative eases the change in direction and speed as the policy resumes. It applies the final recorded commands from a different position, so the endpoints can differ.',
    ...screw?.descriptions
  };
  function initialTask(){
    const requested=params.get('task');
    if(requested)return Object.hasOwn(tasks,requested)?requested:'peg';
    // Some previously shared links specify only a segment or a section.
    const segmentTask=params.get('segment')?.split('_')[0];
    if(Object.hasOwn(tasks,segmentTask))return segmentTask;
    const anchor=location.hash.slice(1);
    if(anchor.endsWith('-cable'))return 'cable';
    if(params.has('family')||params.has('segment')||sections.includes(anchor)||anchor==='safety-previous'||anchor.endsWith('-peg'))return 'peg';
    return tasks.screw&&fns.every(f=>screw[f].length)?'screw':'peg';
  }
  const openingTask=initialTask();
  let task=openingTask;
  function sectionOf(anchor){
    if(sections.includes(anchor))return anchor;
    if(/^(safety-previous|visual-consistency-|visual-threshold-|critic-evidence-|rejected-comparison-)/.test(anchor))return 'safety';
    if(anchor.startsWith('handback-'))return 'handback';
    return null;
  }
  let family=sectionOf(location.hash.slice(1))||sectionOf(params.get('family')||'')||'coverage';
  const aliases={cable_handback_raw054_ee6d358a:'cable_handback_ee6d358ada12_bridge4',cable_handback_t44_5b5b10e2_vis4:'cable_handback_5b5b10e250e6_bridge4',cable_handback_t24_10f058c7_carry5:'cable_handback_10f058c7b121_bridge4'};
  const state={peg:{coverage:'peg_coverage_t71_f39c97e9',handback:'peg_handback_t107_a7368127'},cable:{coverage:"cable_coverage_ep000_t044_closed_lateral_to_fixture_wide_xzpp36",earlier:"cable_earlier_ep009_t038_closed_lateral_correction_early_r12s3j10",handback:"cable_handback_ep010_t027_closed_diagonal_release_bridge4_extend"}};
  state.screw={};
  const requested=params.get('segment');
  if(requested)state[task][sectionOf(params.get('family')||'')||family]=aliases[requested]||requested;
  const el=(tag,cl,content)=>{const n=document.createElement(tag);if(cl)n.className=cl;if(content!=null)n.textContent=content;return n};
  function disclosure(title,cls){
    const details=el('details','film-detail '+cls);
    details.append(el('summary','',title));
    return details;
  }
  const trailInfo=disclosure('How to read gripper trails','trail-info');
  legend.before(trailInfo);
  trailInfo.append(legend);
  function sectionUrl(name){
    const url=new URL(location.href);
    const id=state[task][name]||document.getElementById(name)?.dataset.case;
    url.searchParams.set('task',task);
    url.searchParams.set('family',name);
    if(id)url.searchParams.set('segment',id);
    else url.searchParams.delete('segment');
    url.hash=name;
    return url;
  }
  function updateLinks(){
    for(const link of links){
      const name=link.hash.slice(1);
      link.href=sectionUrl(name);
      link.setAttribute('aria-controls',name);
      if(name===family)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  function remember(name,id){
    state[task][name]=id;
    history.replaceState(history.state,'',sectionUrl(name));
    updateLinks();
  }
  function asset(a,label,download=false){const n=el('a','',label);n.href=a;if(download)n.download='';else{n.target='_blank';n.rel='noopener'}return n;}
  function block(f,rows){
    const card=el('article','card');card.id=f;
    const description=task==='screw'?screwDescriptions[f]:text[f][1];
    card.append(el('p','kicker','Practice / '+tasks[task]),el('h3','',text[f][0]));
    if(!rows.length){card.append(el('p','caption','No visually confirmed examples for this task and family.'));return card}
    const tools=el('div','tools'),lab=el('label','','Recorded segment'),select=el('select');select.id='choice-'+f;lab.htmlFor=select.id;
    const prev=el('button','step','←'),next=el('button','step','→');prev.setAttribute('aria-label','Previous segment');next.setAttribute('aria-label','Next segment');
    rows.forEach((r,i)=>{const o=el('option','',String(i+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0')+' · '+r.label);o.value=r.id;select.append(o)});
    const idx=rows.findIndex(r=>r.id===state[task][f]);select.selectedIndex=Math.max(0,idx);
    tools.append(lab,prev,select,next);card.append(tools);
    const content=el('div');card.append(content);
    function update(push=false){
      players.get(f)?.dispose();content.replaceChildren();const i=select.selectedIndex,r=rows[i];state[task][f]=r.id;card.dataset.case=r.id;
      if(push)remember(f,r.id);
      prev.disabled=i===0;next.disabled=i===rows.length-1;
      const preview=previews[r.id]||{},originalMovie=playbackFiles[r.id]?.movie||r.movie;
      const enhanced=handbackMedia[r.id];
      const tracked=r.tracked||tracks[r.id],trackedMovie=playbackFiles[r.id]?.tracked_movie||tracked?.movie;
      const startTracked=family===f&&showTrails&&tracked;
      const vid=el('video');vid.controls=true;vid.playsInline=true;vid.preload=family===f?'metadata':'none';
      vid.poster=startTracked?(preview.trackedPoster||tracked.poster):(preview.poster||r.poster);
      vid.src=startTracked?trackedMovie:originalMovie;
      vid.setAttribute('aria-label',tasks[task]+' · '+text[f][0]+' · '+r.label);
      const fig=el('figure','player');if(enhanced){fig.id='handback-immediate-'+task;fig.dataset.tcpMagnified='true';}fig.append(vid);content.append(fig);
      if(enhanced)content.append(el('p','caption handback-invideo-note',`The full F0–F12 TCP trajectories advance with the video. The red circle marks handback at F${enhanced.boundary_frame??2}.`));
      if(f==='handback'&&Number.isInteger(r.boundary_frame))content.append(el('p','caption handback-invideo-note',`Control returns to the policy at frame ${r.boundary_frame}. Compare the two commanded paths at that point.`));
      const status=el('p','caption');status.hidden=true;status.setAttribute('aria-live','polite');content.append(status);
      const feedback=el('p','caption'),message=el('span'),retry=el('button','step','Retry video');feedback.hidden=true;feedback.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;feedback.append(message,' ',retry);content.append(feedback);
      const downloads=disclosure('Download videos and data','film-downloads');
      const links=el('div','media-links');links.append(asset(enhanced?.movie||r.movie,'Download comparison MP4',true));
      for(const [role,label] of [['real','Recorded video'],['factual','Original-action prediction'],['constructed','Constructed-action prediction']]){
        if(r.downloads?.[role])links.append(asset(r.downloads[role],label+' · download',true));
      }
      if(r.downloads?.tcp)links.append(asset(r.downloads.tcp,'TCP paths · download',true));
      if(r.evidence_json)links.append(asset(r.evidence_json,'Download segment evidence',true));
      downloads.append(links);
      const trackedLinks=el('div','media-links');trackedLinks.hidden=true;
      if(tracked){
        trackedLinks.append(asset(enhanced?.tracked_movie||tracked.movie,'Tracked comparison MP4',true));
        for(const [role,label] of [['real','Tracked recording'],['factual','Tracked original-action prediction'],['constructed','Tracked constructed-action prediction']]){
          if(tracked.downloads?.[role])trackedLinks.append(asset(tracked.downloads[role],label+' · download',true));
        }
      }
      downloads.append(trackedLinks);
      const notes=disclosure('How this example works','film-notes');
      notes.append(el('p','desc',description));
      let swapRevision=0,pendingPlayback=null,detachSwap=()=>{},stallTimer=0,disposed=false;
      function clearFeedback(){clearTimeout(stallTimer);feedback.hidden=true;retry.hidden=true;}
      function waiting(){
        if(disposed||(vid.paused&&!pendingPlayback?.playing))return;
        feedback.hidden=false;message.textContent='Loading video…';clearTimeout(stallTimer);
        stallTimer=setTimeout(()=>{if(disposed)return;message.textContent='Video is still loading. You can retry if it does not start.';retry.hidden=false;},8000);
      }
      vid.addEventListener('waiting',waiting);
      vid.addEventListener('stalled',waiting);
      vid.addEventListener('play',()=>{if(vid.readyState<3)waiting();});
      vid.addEventListener('playing',clearFeedback);
      vid.addEventListener('canplay',clearFeedback);
      vid.addEventListener('error',()=>{if(disposed)return;clearTimeout(stallTimer);feedback.hidden=false;message.textContent='The video could not load. Retry, or use the download link below.';retry.hidden=false;});
      function setVersion(preserve=true,force=false){
        const active=Boolean(showTrails&&tracked),desired=active?trackedMovie:originalMovie;
        trackedLinks.hidden=!active;status.hidden=!showTrails;
        status.textContent=active?(r.tracked?.description||'Gripper trail view · each dot is an image-based tip-center estimate in the fixed camera.'):'A reviewed gripper track is not available for this segment. Showing the original video.';
        card.dataset.view=active?'tracked':'original';
        const currentPath=new URL(vid.getAttribute('src'),location.href).href;
        if(!force&&currentPath===new URL(desired,location.href).href)return;
        const playback=preserve?(pendingPlayback||{at:Number.isFinite(vid.currentTime)?vid.currentTime:0,playing:!vid.paused&&!vid.ended,rate:vid.playbackRate}):{at:0,playing:false,rate:vid.playbackRate};
        pendingPlayback=preserve?playback:null;
        const {at,playing,rate}=playback;
        const revision=++swapRevision;
        detachSwap();clearFeedback();vid.dataset.switching=preserve?'true':'false';
        let restoring=false;
        const finish=()=>{
          if(disposed||revision!==swapRevision||!content.contains(vid))return;
          detachSwap();pendingPlayback=null;vid.dataset.switching='false';
        };
        const restore=()=>{
          if(disposed||restoring||revision!==swapRevision||!content.contains(vid))return;
          // Playback copies expose their full duration in the initial MP4 header.
          // Restore from metadata without waiting for all video frames to download.
          if(vid.readyState<1||!Number.isFinite(vid.duration)||vid.duration<=0)return;
          restoring=true;vid.playbackRate=rate;
          const target=Math.min(at,Math.max(0,vid.duration-.001));
          if(Math.abs(vid.currentTime-target)>.001){vid.addEventListener('seeked',finish,{once:true});vid.currentTime=target;}
          else finish();
        };
        const loadEvents=['loadedmetadata','loadeddata','durationchange','canplay'];
        detachSwap=()=>{for(const event of loadEvents)vid.removeEventListener(event,restore);vid.removeEventListener('seeked',finish);};
        for(const event of loadEvents)vid.addEventListener(event,restore);
        vid.pause();vid.preload=playing||at>0?'auto':'metadata';vid.src=desired;vid.poster=active?(preview.trackedPoster||tracked.poster):(preview.poster||r.poster);vid.load();
        if(playing){
          // Request play within the user's click, including on mobile browsers.
          waiting();
          vid.play().catch(error=>{if(disposed||revision!==swapRevision||error.name==='AbortError')return;clearTimeout(stallTimer);feedback.hidden=false;message.textContent='Press play to continue this video.';retry.hidden=false;});
        }
      }
      retry.onclick=()=>{pendingPlayback={...(pendingPlayback||{at:Number.isFinite(vid.currentTime)?vid.currentTime:0,rate:vid.playbackRate}),playing:true};setVersion(true,true);};
      setVersion.pause=()=>{if(pendingPlayback)pendingPlayback.playing=false;vid.pause();};
      setVersion.dispose=()=>{window.ROBOTUTOR_EVIDENCE_UI?.dispose(notes);disposed=true;++swapRevision;detachSwap();clearTimeout(stallTimer);vid.pause();vid.removeAttribute('src');vid.load();};
      players.set(f,setVersion);if(family===f)setVersion(false);
      const strip=disclosure('Frame by frame · 3 rows × 13 instants','strip'),scroll=el('div','scroll');
      strip.append(el('p','caption','Top: recorded video. Middle: prediction with recorded actions. Bottom: prediction with constructed actions. Columns align frames 0–12; each image keeps both camera views.'));
      const im=el('img');im.alt='Three aligned rows: real recording, original-action prediction, constructed-action prediction. Thirteen instants from left to right, each showing both cameras.';im.loading='lazy';im.decoding='async';im.fetchPriority='low';im.width=r.stripWidth||6966;im.height=r.stripHeight||943;im.src=preview.strip||r.strip;
      scroll.append(im);strip.append(scroll);
      const sequenceLinks=el('div','media-links');sequenceLinks.append(asset(r.strip,'Open full-resolution sequence'),asset(r.strip,/\.png$/i.test(r.strip)?'Download sequence PNG':'Download sequence',true));strip.append(sequenceLinks);
      const facts=el('div','fact');r.metrics.forEach(t=>facts.append(el('span','',t)));notes.append(facts);
      notes.append(el('p','finding',r.note));
      if(r.sourceSplit){const source=r.sourceSplit;notes.append(el('p','caption',source==='train'||source==='training'?'Source trajectory used during continued training; shown here to explain the action construction.':source==='held-out trajectory'?'Source trajectory held out from this continued-training dataset.':source));}
      if(r.limitations)notes.append(el('p','caption',Array.isArray(r.limitations)?r.limitations.join(' '):r.limitations));
      window.ROBOTUTOR_EVIDENCE_UI?.append(notes,{task,family:f,case:r});
      content.append(notes,strip,downloads);
    }
    select.onchange=()=>update(true);prev.onclick=()=>{select.selectedIndex--;update(true)};next.onclick=()=>{select.selectedIndex++;update(true)};update();return card;
  }
  function activate(name){
    family=name;
    for(const card of root.children){
      card.hidden=card.id!==family;
      if(card.hidden){
        players.get(card.id)?.pause();
        for(const video of card.querySelectorAll('video'))video.pause();
      }else{
        const main=card.querySelector('.player video');
        if(main?.preload==='none')main.preload='metadata';
        players.get(family)?.(true);
      }
    }
    trails.parentElement.hidden=family==='safety';
    trails.setAttribute('aria-pressed',String(showTrails));
    trails.textContent=showTrails?'Show original videos':'Show gripper trails';
    trailInfo.hidden=legend.hidden=family==='safety'||!showTrails;
    updateLinks();
  }
  function show(){for(const player of players.values())player.dispose();players.clear();safetyPlayer?.dispose();root.replaceChildren();const d=data[task];fns.forEach(f=>root.append(block(f,d[f])));
    safetyPlayer=window.ROBOTUTOR_SAFETY_UI.create({task,selectedId:state[task].safety,visible:family==='safety',onSelect:id=>remember('safety',id)});
    root.append(safetyPlayer.element);
    state[task].safety=safetyPlayer.element.querySelector('.endpoint-archive[open] .safety-card')?.dataset.case||safetyPlayer.element.dataset.case;
    taskButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.task===task)));
    legend.textContent=task==='screw'&&screw.trailLegend?screw.trailLegend:defaultLegend;
    const {current,archived}=window.ROBOTUTOR_SAFETY_COUNTS[task];
    const kind=task==='cable'?'endpoint-verified':'fixed-endpoint';
    const count=fns.reduce((n,f)=>n+d[f].length,0);
    const archive=archived?` + ${archived} archived screening pairs`:'';
    const total=document.getElementById('count');
    total.title=`${count} practice comparisons + ${current} ${kind} screening ${current===1?'pair':'pairs'}${archive} · ${tasks[task]}`;
    const compact=el('span','film-count-short',`${count} comparisons · ${current} ${current===1?'pair':'pairs'}${archived?' + '+archived+' archived':''}`);
    compact.setAttribute('aria-hidden','true');
    total.replaceChildren(el('span','film-count-full',total.title),compact);
    activate(family);
  }
  taskButtons.forEach(b=>{
    if(!Object.hasOwn(tasks,b.dataset.task)){b.hidden=true;return;}
    b.onclick=()=>{
      if(task===b.dataset.task)return;
      task=b.dataset.task;
      show();
      history.replaceState(history.state,'',sectionUrl(family));
    };
  });
  for(const link of links)link.addEventListener('click',event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    const name=link.hash.slice(1);
    if(name===family){history.replaceState(history.state,'',sectionUrl(name));return;}
    history.pushState(null,'',sectionUrl(name));
    activate(name);
  });
  trails.onclick=()=>{
    showTrails=!showTrails;
    const url=new URL(location.href);
    if(showTrails)url.searchParams.set('trails','1');
    else url.searchParams.delete('trails');
    history.replaceState(history.state,'',url);
    activate(family);
  };
  root.addEventListener('toggle',event=>{
    if(event.target.matches('details:not([open])')){
      for(const video of event.target.querySelectorAll('video'))video.pause();
    }
  },true);
  function revealTarget(scroll){
    const anchor=location.hash.slice(1);
    const node=document.getElementById(anchor);
    const toolbar=document.querySelector('#gallery .toolbar');
    if(node&&root.contains(node)){
      for(let parent=node.parentElement;parent!==root;parent=parent.parentElement){
        if(parent.matches('details'))parent.open=true;
      }
      const archive=anchor==='safety'&&node.querySelector('.endpoint-archive[open]');
      if(scroll)(archive||(sections.includes(anchor)?toolbar:node)).scrollIntoView({behavior:'instant'});
    }else if(scroll&&!anchor&&params.has('family'))toolbar.scrollIntoView({behavior:'instant'});
  }
  function restoreRoute(){
    const query=new URLSearchParams(location.search);
    const anchor=location.hash.slice(1);
    const name=sectionOf(anchor)||sectionOf(query.get('family')||'')||'coverage';
    const nextTask=query.get('task')||openingTask;
    const changedTrails=showTrails!==(query.get('trails')==='1');
    showTrails=query.get('trails')==='1';
    const requested=query.get('family')===name&&query.get('segment');
    const id=aliases[requested]||requested;
    const rebuild=(Object.hasOwn(tasks,nextTask)&&nextTask!==task)||(id&&id!==state[task][name]);
    if(rebuild){
      if(Object.hasOwn(tasks,nextTask))task=nextTask;
      if(id)state[task][name]=id;
      family=name;
      show();
    }else if(family!==name||changedTrails)activate(name);
    revealTarget(false);
  }
  window.addEventListener('popstate',restoreRoute);
  window.addEventListener('hashchange',()=>{
    const anchor=location.hash.slice(1);
    if(!sectionOf(anchor))return;
    restoreRoute();
    if(sections.includes(anchor))history.replaceState(history.state,'',sectionUrl(family));
    requestAnimationFrame(()=>revealTarget(true));
  });
  show();
  requestAnimationFrame(()=>revealTarget(true));
})();
