(() => {
  'use strict';
  const data=window.ROBOTUTOR_FILMS, root=document.getElementById('cards'), params=new URLSearchParams(location.search);
  if(!data||!root)return;
  const tracks=window.ROBOTUTOR_TRACKS?.cases||{},players=new Map();
  const playbackFiles=window.ROBOTUTOR_PLAYBACK||{},previews=window.ROBOTUTOR_PREVIEWS||{};
  const handbackMedia=window.ROBOTUTOR_MEDIA_REV3?.handback?.cases||{};
  let showTrails=false;
  let safetyPlayer=null;
  const fns=['coverage','earlier','handback'], tasks={peg:'Peg insertion',cable:'Cable clipping'};
  const text={
    coverage:['Correction augmentation','Follow the same local start and destination, but take a different path in between. The two command traces should open up mid-window, then meet at frame 12.'],
    earlier:['Earlier correction','At A, six actions remain before the recorded takeover B. In the new branch B′ is closer to the A–C line, so there is less lateral motion to undo after takeover. C is the end of this window, not a task-success label.'],
    handback:['Human–policy handback','Keep the last two human actions identical. At frame 2, compare a short transition into the policy continuation, followed by the original policy suffix. Handback means returning control to the policy; it does not mean opening the gripper.']
  };
  let task=Object.hasOwn(tasks,params.get('task'))?params.get('task'):'peg';
  const aliases={cable_handback_raw054_ee6d358a:'cable_handback_ee6d358ada12_bridge4',cable_handback_t44_5b5b10e2_vis4:'cable_handback_5b5b10e250e6_bridge4',cable_handback_t24_10f058c7_carry5:'cable_handback_10f058c7b121_bridge4'};
  const state={peg:{coverage:'peg_coverage_t71_f39c97e9',handback:'peg_handback_t107_a7368127'},cable:{coverage:"cable_coverage_ep000_t044_closed_lateral_to_fixture_wide_xzpp36",earlier:"cable_earlier_ep009_t038_closed_lateral_correction_early_r12s3j10",handback:"cable_handback_ep010_t027_closed_diagonal_release_bridge4_extend"}};
  if([...fns,'safety'].includes(params.get('family'))){const requested=params.get('segment');state[task][params.get('family')]=aliases[requested]||requested;}
  const peek=data.peg.earlier[0];if(peek){const anchor=document.getElementById('peek-link');anchor.href='?task=peg&family=earlier&segment='+encodeURIComponent(peek.id)+'#earlier';document.getElementById('peek-note').append(' '+peek.note);}
  const el=(tag,cl,content)=>{const n=document.createElement(tag);if(cl)n.className=cl;if(content!=null)n.textContent=content;return n};
  function asset(a,label,download=false){const n=el('a','',label);n.href=a;if(download)n.download='';else{n.target='_blank';n.rel='noopener'}return n;}
  function block(f,rows){
    const card=el('article','card');card.id=f;
    card.append(el('p','kicker','Practice / '+tasks[task]),el('h3','',text[f][0]),el('p','desc',text[f][1]));
    if(!rows.length){card.append(el('p','caption','No visually confirmed examples for this task and family.'));return card}
    const tools=el('div','tools'),lab=el('label','','Recorded segment'),select=el('select');select.id='choice-'+f;lab.htmlFor=select.id;
    const prev=el('button','step','←'),next=el('button','step','→');prev.setAttribute('aria-label','Previous segment');next.setAttribute('aria-label','Next segment');
    rows.forEach((r,i)=>{const o=el('option','',String(i+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0')+' · '+r.label);o.value=r.id;select.append(o)});
    const idx=rows.findIndex(r=>r.id===state[task][f]);select.selectedIndex=Math.max(0,idx);
    tools.append(lab,prev,select,next);card.append(tools);
    const content=el('div');card.append(content);
    function update(push=false){
      players.get(f)?.dispose();content.replaceChildren();const i=select.selectedIndex,r=rows[i];state[task][f]=r.id;card.dataset.case=r.id;
      if(push){const u=new URL(location.href);u.searchParams.set('task',task);u.searchParams.set('family',f);u.searchParams.set('segment',r.id);u.hash=f;history.replaceState(null,'',u)}
      prev.disabled=i===0;next.disabled=i===rows.length-1;
      const preview=previews[r.id]||{},originalMovie=playbackFiles[r.id]?.movie||r.movie;
      const enhanced=handbackMedia[r.id];
      const vid=el('video');vid.controls=true;vid.playsInline=true;vid.preload='metadata';vid.poster=preview.poster||r.poster;vid.src=originalMovie;vid.setAttribute('aria-label',tasks[task]+' · '+text[f][0]+' · '+r.label);
      const fig=el('figure','player');if(enhanced){fig.id='handback-immediate-'+task;fig.dataset.tcpMagnified='true';}fig.append(vid);content.append(fig);
      if(enhanced)content.append(el('p','caption handback-invideo-note',`The full F0–F12 TCP trajectories advance with the video. The red circle marks handback at F${enhanced.boundary_frame??2}.`));
      const tracked=tracks[r.id],status=el('p','caption');status.hidden=true;status.setAttribute('aria-live','polite');content.append(status);
      const feedback=el('p','caption'),message=el('span'),retry=el('button','step','Retry video');feedback.hidden=true;feedback.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;feedback.append(message,' ',retry);content.append(feedback);
      const links=el('div','media-links');links.append(asset(enhanced?.movie||r.movie,'Download comparison MP4',true));
      for(const [role,label] of [['real','Recorded video'],['factual','Original-action prediction'],['constructed','Constructed-action prediction']]){
        if(r.downloads?.[role])links.append(asset(r.downloads[role],label+' · download',true));
      }
      content.append(links);
      const trackedLinks=el('div','media-links');trackedLinks.hidden=true;
      if(tracked){
        trackedLinks.append(asset(enhanced?.tracked_movie||tracked.movie,'Tracked comparison MP4',true));
        for(const [role,label] of [['real','Tracked recording'],['factual','Tracked original-action prediction'],['constructed','Tracked constructed-action prediction']]){
          if(tracked.downloads?.[role])trackedLinks.append(asset(tracked.downloads[role],label+' · download',true));
        }
      }
      content.append(trackedLinks);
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
        const active=Boolean(showTrails&&tracked),desired=active?(playbackFiles[r.id]?.tracked_movie||tracked.movie):originalMovie;
        trackedLinks.hidden=!active;status.hidden=!showTrails;
        status.textContent=active?'Gripper trail view · each dot is an image-based tip-center estimate in the fixed camera.':'A reviewed gripper track is not available for this segment; showing the original video.';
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
      setVersion.dispose=()=>{window.ROBOTUTOR_EVIDENCE_UI?.dispose(content);disposed=true;++swapRevision;detachSwap();clearTimeout(stallTimer);vid.pause();vid.removeAttribute('src');vid.load();};
      players.set(f,setVersion);setVersion(false);
      const strip=el('details','strip'),summary=el('summary','','Frame-by-frame comparison · 3 rows × 13 instants'),scroll=el('div','scroll');
      strip.open=true;
      strip.append(summary,el('p','caption','Top: recorded video. Middle: prediction with recorded actions. Bottom: prediction with constructed actions. Columns align frames 0–12; each image keeps both camera views.'));
      const im=el('img');im.alt='Three aligned rows: real recording, original-action prediction, constructed-action prediction. Thirteen instants from left to right, each showing both cameras.';im.loading='lazy';im.decoding='async';im.fetchPriority='low';im.width=6966;im.height=943;im.src=preview.strip||r.strip;
      scroll.append(im);strip.append(scroll);
      const sequenceLinks=el('div','media-links');sequenceLinks.append(asset(r.strip,'Open full-resolution sequence'),asset(r.strip,'Download sequence PNG',true));strip.append(sequenceLinks);content.append(strip);
      const facts=el('div','fact');r.metrics.forEach(t=>facts.append(el('span','',t)));content.append(facts);
      content.append(el('p','finding',r.note));
      if(r.sourceSplit){const source=r.sourceSplit;content.append(el('p','caption',source==='train'||source==='training'?'Source trajectory used during continued training; shown here to explain the action construction.':source==='held-out trajectory'?'Source trajectory held out from this continued-training dataset.':source));}
      if(r.limitations)content.append(el('p','caption',Array.isArray(r.limitations)?r.limitations.join(' '):r.limitations));
      window.ROBOTUTOR_EVIDENCE_UI?.append(content,{task,family:f,case:r});
    }
    select.onchange=()=>update(true);prev.onclick=()=>{select.selectedIndex--;update(true)};next.onclick=()=>{select.selectedIndex++;update(true)};update();return card;
  }
  function show(){for(const player of players.values())player.dispose();players.clear();safetyPlayer?.dispose();root.replaceChildren();const d=data[task];fns.forEach(f=>root.append(block(f,d[f])));
    safetyPlayer=window.ROBOTUTOR_SAFETY_UI.create({task,selectedId:state[task].safety,onSelect(id){
      state[task].safety=id;
      const url=new URL(location.href);url.searchParams.set('task',task);url.searchParams.set('family','safety');url.searchParams.set('segment',id);url.hash='safety';history.replaceState(null,'',url);
    }});
    root.append(safetyPlayer.element);
    document.querySelectorAll('[data-task]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.task===task)));document.getElementById('count').textContent=fns.reduce((n,f)=>n+d[f].length,0)+' practice comparisons + '+(task==='peg'?window.ROBOTUTOR_SAFETY_COUNTS.peg.current+' fixed-endpoint screening pairs + '+window.ROBOTUTOR_SAFETY_COUNTS.peg.archived+' archived screening pairs · ':window.ROBOTUTOR_SAFETY_COUNTS.cable.current+' endpoint-verified screening pairs · ')+tasks[task];}
  document.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>{if(task===b.dataset.task)return;task=b.dataset.task;const u=new URL(location.href);u.search='?task='+task;u.hash='gallery';history.replaceState(null,'',u);show()});show();
  document.getElementById('toggle-trails').onclick=()=>{
    showTrails=!showTrails;
    const button=document.getElementById('toggle-trails');button.setAttribute('aria-pressed',String(showTrails));button.textContent=showTrails?'Show original videos':'Show gripper trails';
    document.getElementById('trail-legend').hidden=!showTrails;
    for(const change of players.values())change(true);
  };
  if([...fns,'safety'].includes(location.hash.slice(1)))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}));
})();
