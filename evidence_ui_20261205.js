(() => {
  'use strict';
  const catalog=window.ROBOTUTOR_EVIDENCE||{},owners=new WeakMap();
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
  function dispose(container){
    for(const v of owners.get(container)||[]){v.pause();v.removeAttribute('src');v.load();}
    owners.delete(container);
  }
  function append(container,context){
    dispose(container);const owned=[];
    let section=null;
    if(context.family==='coverage')section=criticSection(catalog.critic?.[context.task],context.task,owned);
    if(context.family==='handback')section=handbackSection(catalog.handback?.cases?.[context.case.id],context.task,owned);
    if(section){container.append(section);owners.set(container,owned);}
  }
  window.ROBOTUTOR_EVIDENCE_UI=Object.freeze({append,dispose});
})();
