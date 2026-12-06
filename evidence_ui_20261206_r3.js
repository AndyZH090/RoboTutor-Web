(() => {
  'use strict';
  const archive=window.ROBOTUTOR_EVIDENCE||{},catalog=window.ROBOTUTOR_EVIDENCE_REV2||{},additions=window.ROBOTUTOR_MEDIA_REV3||{},owners=new WeakMap();
  const mediaCleanup=new WeakMap();
  const reviewed=value=>value&&['reviewed','accepted_with_limitations'].includes(value.review_status);
  const node=(tag,className,text)=>{const n=document.createElement(tag);if(className)n.className=className;if(text!=null)n.textContent=text;return n;};
  function link(path,label,download=false){
    const a=node('a','',label);a.href=path;
    if(download)a.download='';else{a.target='_blank';a.rel='noopener';}
    return a;
  }
  function valueText(row){
    const value=typeof row.value==='number'?new Intl.NumberFormat('en-US',{maximumSignificantDigits:7}).format(row.value):String(row.value);
    return value+(row.unit?' '+row.unit:'');
  }
  function values(rows){
    const dl=node('dl','evidence-values');
    for(const row of rows||[]){const item=node('div');item.append(node('dt','',row.label),node('dd','',valueText(row)));dl.append(item);}
    return dl;
  }
  function downloads(rows){
    const links=node('div','media-links evidence-downloads');
    for(const row of rows||[])links.append(link(row.path,row.label,row.download!==false));
    return links;
  }
  function video(media,label,owned){
    const v=node('video','evidence-video');v.controls=true;v.playsInline=true;v.preload='none';v.src=media.video;
    if(media.poster)v.poster=media.poster;
    v.setAttribute('aria-label',label);owned.push(v);return v;
  }
  function pauseWhenClosed(details){details.addEventListener('toggle',()=>{if(!details.open)for(const v of details.querySelectorAll('video'))v.pause();});}
  function image(media,label){
    const im=node('img','evidence-image');im.src=media.image;im.alt=media.alt||label;im.loading='lazy';im.decoding='async';
    if(media.width&&media.height){im.width=media.width;im.height=media.height;}
    return im;
  }
  function exampleGrid(examples,owned){
    const grid=node('div','evidence-pair');
    for(const example of examples||[]){
      if(!reviewed(example))continue;
      const item=node('article','evidence-example');item.dataset.decision=example.decision;
      item.append(node('p','evidence-decision',example.decision_label),node('h5','',example.label));
      if(example.scope)item.append(node('p','caption',example.scope));
      if(example.media?.video)item.append(video(example.media,example.label,owned));
      else if(example.media?.image)item.append(image(example.media,example.label));
      if(example.score_values?.length)item.append(values(example.score_values));
      if(example.reason)item.append(node('p','evidence-copy',example.reason));
      if(example.source_note)item.append(node('p','caption',example.source_note));
      if(example.scoring_details){const details=node('details','evidence-details');details.append(node('summary','','Scoring details'));for(const text of example.scoring_details.text||[])details.append(node('p','caption',text));if(example.scoring_details.downloads?.length)details.append(downloads(example.scoring_details.downloads));item.append(details);}
      if(example.downloads?.length)item.append(downloads(example.downloads));
      grid.append(item);
    }
    return grid;
  }
  function criticSection(entry,task,owned){
    if(!reviewed(entry)||!entry.examples?.length)return null;
    const section=node('section','evidence-section evidence-critic');section.dataset.evidence='critic';
    const title=node('h4','evidence-title',entry.title||'How the critic selects practice');title.id='critic-evidence-'+task;
    section.setAttribute('aria-labelledby',title.id);section.append(title);
    if(entry.explanation)section.append(node('p','evidence-copy',entry.explanation));
    if(entry.evidence_scope)section.append(node('p','caption',entry.evidence_scope));
    if(entry.rule_text)section.append(node('p','evidence-rule',entry.rule_text));
    const model=entry.model;
    if(model){const text=[model.label,model.scope].filter(Boolean).join(' · ');if(text)section.append(node('p','caption evidence-model',text));}
    const grid=exampleGrid(entry.examples,owned);
    if(!grid.childElementCount)return null;
    section.append(grid);
    if(entry.recorded_examples?.length){const details=node('details','evidence-details evidence-recorded');details.append(node('summary','',entry.recorded_title||'Recorded training-batch decisions'));if(entry.recorded_scope)details.append(node('p','caption',entry.recorded_scope));details.append(exampleGrid(entry.recorded_examples,owned));section.append(details);}
    if(reviewed(entry.stress_test)){const details=node('details','evidence-details evidence-stress');details.append(node('summary','',entry.stress_title||'Inspect an offline contact stress test'));if(entry.contact_note)details.append(node('p','evidence-copy',entry.contact_note));details.append(exampleGrid([entry.stress_test],owned));pauseWhenClosed(details);section.append(details);}
    if(entry.score_values?.length||model?.checkpoint_label||entry.limitations?.length){const details=node('details','evidence-details');details.append(node('summary','','Scoring details'));if(entry.score_values?.length)details.append(values(entry.score_values));if(model?.checkpoint_label)details.append(node('p','caption evidence-model',model.checkpoint_label));if(entry.limitations?.length)details.append(node('p','caption',entry.limitations.join(' ')));section.append(details);}
    if(entry.downloads?.length)section.append(downloads(entry.downloads));
    section.append(node('p','caption evidence-caveat',entry.caveat||'Offline examples of sample screening, not a collision-safety guarantee.'));
    return section;
  }
  function handbackSection(entry,task,owned){
    if(!reviewed(entry)||!entry.image)return null;
    const section=node('section','evidence-section evidence-handback');section.dataset.evidence='handback';
    const title=node('h4','evidence-title',entry.title||'A closer look at the control handback');title.id='handback-evidence-'+task;
    section.setAttribute('aria-labelledby',title.id);section.append(title);
    section.append(node('p','evidence-copy',entry.summary||'Command-derived TCP estimates; the red circle marks control handback.'));
    if(entry.visible_note)section.append(node('p','caption',entry.visible_note));
    const figure=node('figure','evidence-zoom'),open=link(entry.image,'');open.append(image(entry,entry.alt||'Enlarged command-space TCP comparison around the human-to-policy boundary.'));
    figure.append(open);figure.append(node('figcaption','caption',`Red circle: F${entry.boundary_frame}, where human control ends and the first policy command begins.`));section.append(figure);
    if(entry.score_values?.length)section.append(values(entry.score_values));
    if(entry.video){const details=node('details','evidence-details');details.append(node('summary','','Play the TCP close-up'),video({video:entry.video,poster:entry.image},'Animated command-space TCP close-up around handback',owned));pauseWhenClosed(details);section.append(details);}
    if(entry.downloads?.length)section.append(downloads(entry.downloads));
    const reading=node('details','evidence-details evidence-reading');reading.append(node('summary','','How to read this plot'));
    for(const text of [entry.caption,entry.circle_meaning,entry.trajectory_source,...entry.limitations||[]])if(text)reading.append(node('p','caption',text));section.append(reading);
    return section;
  }

  function expandable(title,className){const d=node('details','evidence-details '+className);d.append(node('summary','',title));pauseWhenClosed(d);return d;}
  function linkedFigure(media,label,className){
    const f=node('figure','evidence-visual '+(className||'')),a=link(media.image,'');a.append(image(media,label));f.append(a);return f;
  }

  function rejectedComparison(entry,task,owned){
    if(!reviewed(entry)||!entry.movie)return null;
    const section=node('section','evidence-rejected-comparison');section.dataset.case=entry.id;
    const title=node('h5','evidence-rejected-title','Rejected candidate: full comparison');title.id='rejected-comparison-'+task;section.setAttribute('aria-labelledby',title.id);section.append(title);
    section.append(node('p','caption',`Excluded by the offline image-deviation rule: ${(entry.score*100).toFixed(2)}% > ${(entry.threshold*100).toFixed(1)}%.`));
    const fig=node('figure','player'),v=video({video:entry.movie,poster:entry.poster},'Recorded video, original-action prediction and rejected constructed-action prediction',owned);v.classList.add('evidence-rejected-video');v.preload='metadata';fig.append(v);section.append(fig);
    const feedback=node('p','caption evidence-rejected-feedback'),message=node('span'),retry=node('button','step evidence-rejected-retry','Retry video');feedback.hidden=true;feedback.setAttribute('aria-live','polite');retry.type='button';retry.hidden=true;feedback.append(message,' ',retry);section.append(feedback);
    let timer=0,disposed=false;const clear=()=>{clearTimeout(timer);feedback.hidden=true;retry.hidden=true;};
    const waiting=()=>{if(disposed||v.paused)return;clearTimeout(timer);feedback.hidden=false;message.textContent='Loading video…';timer=setTimeout(()=>{if(disposed)return;message.textContent='Video is still loading. Retry, or use the download links below.';retry.hidden=false;},8000);};
    v.addEventListener('waiting',waiting);v.addEventListener('stalled',waiting);v.addEventListener('playing',clear);v.addEventListener('canplay',clear);
    v.addEventListener('error',()=>{if(disposed)return;clearTimeout(timer);feedback.hidden=false;retry.hidden=false;message.textContent='The video could not load. Retry, or use the download links below.';});
    retry.addEventListener('click',()=>{clear();v.src=entry.movie;v.preload='auto';v.load();v.play().catch(()=>{if(disposed)return;feedback.hidden=false;retry.hidden=false;message.textContent='Press play to continue, or use the download links below.';});});
    mediaCleanup.set(v,()=>{disposed=true;clearTimeout(timer);});
    const rows=[{path:entry.movie,label:'Download comparison MP4'}];
    for(const [role,label] of [['real','Recorded video'],['factual','Original-action prediction'],['constructed','Rejected constructed prediction']])if(entry.downloads?.[role])rows.push({path:entry.downloads[role],label:label+' · download'});
    section.append(downloads(rows));
    const strip=node('details','strip evidence-rejected-strip'),scroll=node('div','scroll');strip.open=true;strip.append(node('summary','','Frame-by-frame comparison · 3 rows × 13 instants'),node('p','caption','Top: recorded video. Middle: original-action prediction. Bottom: rejected constructed-action prediction. Columns align frames 0–12; each image keeps both cameras.'));
    const im=image({image:entry.strip_preview||entry.strip,width:entry.strip_width||6966,height:entry.strip_height||943},'Three aligned rows: recorded video, original-action prediction, rejected constructed-action prediction.');im.fetchPriority='low';scroll.append(im);strip.append(scroll,downloads([{path:entry.strip,label:'Open full-resolution sequence',download:false},{path:entry.strip,label:'Download sequence PNG'}]));section.append(strip);
    const provenance=expandable('Sample details','evidence-rejected-details');
    if(entry.source_note)provenance.append(node('p','caption',entry.source_note));
    provenance.append(node('p','caption','Rejected means excluded by this illustrative offline image rule. It does not establish a collision or an incorrect physical outcome.'));
    if(entry.evidence_json)provenance.append(downloads([{path:entry.evidence_json,label:'Download sample evidence'}]));section.append(provenance);
    return section;
  }
  function handbackDetails(entry,task,ident,owned){
    const media=additions.handback?.cases?.[ident];if(!media)return null;
    const section=node('section','evidence-section evidence-handback-compact');
    const details=expandable('Handback details and previous files','evidence-handback-extra');
    const prior=[];if(media.original_movie)prior.push({path:media.original_movie,label:'Previous comparison MP4'});if(media.original_tracked_movie)prior.push({path:media.original_tracked_movie,label:'Previous tracked comparison MP4'});if(media.evidence_json)prior.push({path:media.evidence_json,label:'Download in-video TCP evidence'});
    if(prior.length)details.append(downloads(prior));
    const hero=immediateHandbackSection(entry,task,owned);if(hero)details.append(hero);
    section.append(details);return section;
  }

  function visualSection(entry,task,owned){
    if(!reviewed(entry)||!entry.figure?.image)return null;
    const section=node('section','evidence-section evidence-revision2 evidence-visual-screening');section.dataset.evidence='visual-consistency';
    const heading=node('div','evidence-visual-heading'),h=node('h4','evidence-title','Visual consistency screening');h.id='visual-consistency-'+task;
    heading.append(h,node('span','evidence-offline','Offline demonstration'));section.setAttribute('aria-labelledby',h.id);section.append(heading);
    section.append(node('p','evidence-visual-intro',entry.summary||'Keep visually consistent alternatives; filter large deviations from the reference prediction.'));
    section.append(linkedFigure(entry.figure,entry.figure.alt||'Image comparisons and a visual-deviation threshold separate retained and excluded imagined alternatives.','evidence-screening-figure'));
    if(entry.figure.caption)section.append(node('p','caption',entry.figure.caption));
    const rejected=rejectedComparison(additions.rejected?.[task],task,owned);if(rejected)section.append(rejected);
    const outcomes=node('div','evidence-outcomes');
    for(const row of entry.examples||[]){
      if(!reviewed(row))continue;
      const item=node('article','evidence-outcome');item.dataset.decision=row.decision;
      item.append(node('p','evidence-outcome-label',row.decision==='retained'?'KEEP':'REJECT'),node('h5','',row.title));
      if(row.mobile_pair){const pair=node('div','evidence-mobile-pair');for(const [key,label] of [['reference','Reference'],['candidate','Candidate']]){const f=linkedFigure(row.mobile_pair[key],label+' prediction');f.append(node('figcaption','caption',label));pair.append(f);}item.append(pair);}
      if(row.comparison?.image&&!entry.figure.includes_examples)item.append(linkedFigure(row.comparison,row.title));
      if(row.reason)item.append(node('p','evidence-copy',row.reason));
      if(typeof row.score==='number'&&typeof entry.rule?.threshold==='number')item.append(node('p','caption evidence-inline-score',`Image deviation ${(row.score*100).toFixed(2)}% ${row.decision==='retained'?'≤':'>'} ${(entry.rule.threshold*100).toFixed(1)}%`));
      outcomes.append(item);
    }
    section.append(outcomes);
    if(entry.pool_scores?.length){
      const details=expandable('Explore the image threshold','evidence-threshold-explore'),controls=node('div','evidence-threshold-preview'),label=node('label','', 'Try a threshold'),range=node('input'),output=node('output','evidence-threshold-result'),reset=node('button','evidence-threshold-reset','Reset to 5%'),cases=node('div','evidence-threshold-cases');
      range.type='range';range.min='0';range.max='0.08';range.step='0.001';range.value=String(entry.rule.threshold);range.id='visual-threshold-'+task;label.htmlFor=range.id;range.setAttribute('aria-label','Preview visual-deviation threshold');reset.type='button';output.setAttribute('aria-live','polite');
      const update=()=>{const threshold=Number(range.value),kept=entry.pool_scores.filter(x=>x.score<=threshold).length;output.textContent=`${(threshold*100).toFixed(1)}% · ${kept}/${entry.pool_scores.length} retained`;cases.replaceChildren();for(const row of entry.examples){const keep=row.score<=threshold,n=node('p','caption evidence-preview-outcome',`${row.title}: ${(row.score*100).toFixed(2)}% — ${keep?'retained':'excluded'} in this preview`);n.dataset.decision=keep?'retained':'excluded';cases.append(n);}};
      range.addEventListener('input',update);reset.addEventListener('click',()=>{range.value=String(entry.rule.threshold);update();});controls.append(label,range,output,reset,cases,node('p','caption evidence-threshold-note','Interactive preview of the same measured scores. The figure above remains the 5% example.'));details.append(controls);section.append(details);update();
    }
    if(entry.downloads?.length)section.append(downloads(entry.downloads));
    const how=expandable('How this filter works','evidence-filter-method');
    if(entry.rule?.description)how.append(node('p','evidence-copy',entry.rule.description));
    for(const text of entry.details||[])how.append(node('p','caption',text));
    if(entry.rule?.formula)how.append(node('p','evidence-rule',entry.rule.formula));
    if(entry.method_downloads?.length)how.append(downloads(entry.method_downloads));
    section.append(how);
    const old=criticSection(archive.critic?.[task],task,owned);
    if(old){const d=expandable('Earlier value-based screening evidence','evidence-archive evidence-value-archive');d.append(node('p','caption','Recorded Q-based batch decisions and offline value diagnostics are separate from the image-based demonstration above.'),old);section.append(d);}
    section.append(node('p','caption evidence-caveat',entry.caveat||'Visual agreement does not certify collision safety.'));
    return section;
  }
  function immediateHandbackSection(entry,task,owned){
    if(!reviewed(entry)||!entry.hero?.image)return null;
    const section=node('section','evidence-section evidence-revision2 evidence-handback-immediate');section.dataset.evidence='handback-immediate';section.dataset.case=entry.id;
    const h=node('h4','evidence-title',entry.title||'A smoother return to autonomous control');h.id='handback-explanation-'+task;section.setAttribute('aria-labelledby',h.id);section.append(h);
    section.append(node('p','evidence-visual-intro',entry.caption||'A short bridge softens the abrupt turn when control returns to the policy.'));
    const featured=catalog.featured_handback?.[task];
    if(featured&&featured.id!==entry.id&&(window.ROBOTUTOR_FILMS?.[task]?.handback||[]).some(r=>r.id===featured.id)){
      const b=node('button','evidence-featured-example',featured.label||'See another handback example');b.type='button';b.addEventListener('click',()=>{const s=document.getElementById('choice-handback');s.value=featured.id;s.dispatchEvent(new Event('change',{bubbles:true}));requestAnimationFrame(()=>document.getElementById('handback-immediate-'+task)?.scrollIntoView({block:'start'}));});section.append(b);
    }
    if(entry.panels?.length===2){const panels=node('div','evidence-handback-panels');for(const panel of entry.panels)panels.append(linkedFigure(panel,panel.alt||entry.title));section.append(panels);}
    else section.append(linkedFigure(entry.hero,entry.hero.alt||'Direct policy handback compared with the RoboTutor bridge, with the same human-motion prefix.','evidence-handback-hero'));
    if(entry.angle_label)section.append(node('p','evidence-angle',entry.angle_label));
    section.append(node('p','caption evidence-handback-caption',entry.reading_hint||'Red circle: control returns to the policy. Both panels use the same scale; lines are command-derived TCP estimates.'));
    if(entry.downloads?.length)section.append(downloads(entry.downloads));
    if(entry.video){const d=expandable('Play the handback comparison','evidence-handback-animation');d.append(video({video:entry.video,poster:entry.hero.image},'Direct handback and the RoboTutor bridge',owned));section.append(d);}
    const old=handbackSection(archive.handback?.cases?.[entry.id],task,owned);
    if(old){const d=expandable('Trajectory details','evidence-archive evidence-handback-archive');d.append(old);section.append(d);}
    if(entry.details?.length){const d=expandable('How to read this comparison','evidence-handback-method');for(const text of entry.details)d.append(node('p','caption',text));if(entry.method_downloads?.length)d.append(downloads(entry.method_downloads));section.append(d);}
    return section;
  }

  function dispose(container){
    for(const v of owners.get(container)||[]){mediaCleanup.get(v)?.();mediaCleanup.delete(v);v.pause();v.removeAttribute('src');v.load();}
    owners.delete(container);
  }
  function append(container,context){
    dispose(container);const owned=[];
    let section=null;
    if(context.family==='coverage')section=visualSection(catalog.visual_screening?.[context.task],context.task,owned)||criticSection(archive.critic?.[context.task],context.task,owned);
    if(context.family==='handback')section=handbackDetails(catalog.handback?.cases?.[context.case.id],context.task,context.case.id,owned)||immediateHandbackSection(catalog.handback?.cases?.[context.case.id],context.task,owned)||handbackSection(archive.handback?.cases?.[context.case.id],context.task,owned);
    if(section){container.append(section);owners.set(container,owned);}
  }
  window.ROBOTUTOR_EVIDENCE_UI=Object.freeze({append,dispose});
})();
