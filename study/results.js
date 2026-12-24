(() => {
  'use strict';
  const {tasks} = window.RESEARCH.stats;
  const {tasks: inputs, total} = window.ROBOTUTOR_INPUTS;
  const names = {peg:'Peg insertion', cable:'Cable clipping', screw:'Screw assembly', toy:'PutToy', trash:'Trash can'};
  const story = {
    peg:'Human control fell as the robot learned to line up the collar. The final two policies completed 6 and 7 of their 10 unaided trials.',
    cable:'By 25 minutes, the robot seated the cable in all ten tests. It repeated that result at each of the next three checkpoints.',
    screw:'Fewer interventions did not guarantee a successful fit. At 60 minutes the same policy completed 5 of 10 trials in one batch and 3 of 10 in another.',
    toy:'The 40-minute policy has no complete test batch. At 55 minutes, the robot completed both batches of ten unaided trials.',
    trash:'The robot pressed the red patch to close the lid in 19 of 20 unaided trials. The two batches tested the same 40-minute policy, with 9 and 10 successes each.'
  };
  const notes = {
    peg:'Pooled by trial count. The 20, 30 and 35 minute evaluations cover one run each. The other checkpoints cover both runs.',
    cable:'One training run and ten autonomous trials per checkpoint. Each intervention point covers the preceding five minutes.',
    screw:'No complete batch at 25 min. The 50 and 55 min labels need review because the gripper stayed open in trials marked successful.',
    toy:'Complete logs only. The separately entered 40 min rate is omitted. Labels at 35 min need review. The 55 min point stands alone because adjacent checkpoints lack complete tests.',
    trash:'Only the 40-minute policy has complete test batches. The blue square shows that evaluation. The green line shows human control during training.'
  };
  const tracks = ['coverage','errorbook','handback'];
  const labels = ['Correction augmentation','Correction recovery','Handback'];
  const runs = Object.entries(names).flatMap(([key,name]) => tasks[key].usage.history.map(run =>
    ({key,run,label:name+(tasks[key].usage.runs>1?' · '+run.seed:''),
      counts:inputs[key].runs.find(r=>r.seed===run.seed)})));
  const byId = id => document.getElementById(id);
  const pct = n => Number(n.toFixed(1))+'%';
  const num = n => n.toLocaleString('en-US');
  const box = byId('plot'), usage = byId('usage-plot');
  let key = 'peg', current = 0, view = 'shares', selected = 0;
  const stroke = (d,color,extra='') =>
    '<path d="'+d+'" stroke="'+color+'" stroke-width="2.8" fill="none" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>';
  const label = (x,y,text,anchor='middle') =>
    '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+text+'</text>';
  const grid = (x0,x1,y) => '<path d="M'+x0+' '+y+'H'+x1+'" stroke="var(--line)" fill="none"/>';
  const svg = (w,h,title,body) =>
    '<svg class="rt-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+title+'"><title>'+title+'</title>'+body+'</svg>';
  function inspect(i) {
    const task = tasks[key];
    current = Math.min(task.success.length-1, Math.max(0,i));
    const s = task.success[current], a = task.intervention[current];
    const readout = s.review ? 'Under review' : s.percent === null ? 'No full batch' : pct(s.percent)+' · '+s.wins+'/'+s.trials;
    const summary = s.minute+' min, intervention '+pct(a.percent)+', success '+readout;
    const line = box.querySelector('[data-cursor]');
    if (!line) return;
    line.setAttribute('transform','translate('+line.dataset.step*current+' 0)');
    box.setAttribute('aria-valuenow',s.minute);
    box.setAttribute('aria-valuetext',summary);
    box.querySelector('.rt-read').innerHTML = '<strong>'+s.minute+' min</strong><span>Intervention <b>'+pct(a.percent)+'</b></span><span>Success <b>'+readout+'</b></span>';
  }
  function drawResults() {
    const task = tasks[key], end = task.minutes;
    const w = Math.max(248,Math.round(box.clientWidth)), h = w<480?218:252;
    const left=32, right=w-14, y=n=>h-14-(h-30)*n/100;
    const dx=(right-left)/(end/5-1), x=i=>left+i*dx;
    let body=[0,25,50,75,100].map(n=>grid(left,right,y(n))+label(left-7,y(n)+4,n,'end')).join('');
    task.intervention.forEach((r,i)=>{
      if (dx>=30 || r.minute%10===0 || !i) body+=label(x(i),h+6,r.minute);
    });
    body+=label((left+right)/2,h+28,'Training time (min)');
    body+='<path data-cursor data-step="'+dx+'" d="M'+left+' 7V'+(h-10)+'" stroke="var(--ink)" stroke-opacity=".42" stroke-dasharray="3 4"/>';
    for (const [rows,color,round] of [[task.intervention,'var(--green)',true],[task.success,'var(--blue)',false]]) {
      let d='', prev=false, marks='';
      rows.forEach((r,i)=>{
        if (r.percent===null) {prev=false;return;}
        const cx=x(i),cy=y(r.percent);
        d+=(prev?'L':'M')+cx+' '+cy;
        prev=true;
        marks+=round ? '<circle cx="'+cx+'" cy="'+cy+'" r="4"/>' :
          '<rect x="'+(cx-3.8)+'" y="'+(cy-3.8)+'" width="7.6" height="7.6" rx="1"/>';
      });
      body+=stroke(d,color)+'<g fill="'+color+'" stroke="white" stroke-width="1.4">'+marks+'</g>';
    }
    box.innerHTML=svg(w,h+36,names[key]+' · intervention and autonomous success by checkpoint',body)+'<div class="rt-read"></div>';
    box.setAttribute('aria-valuemax',end);
    inspect(current);
  }
  box.tabIndex=0;
  box.setAttribute('role','slider');
  box.setAttribute('aria-label','Inspect a checkpoint in five-minute steps');
  box.setAttribute('aria-valuemin','5');
  box.addEventListener('keydown',e=>{
    const jump={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1,Home:-100,End:100};
    if(!Object.hasOwn(jump,e.key)) return;
    e.preventDefault();inspect(current+jump[e.key]);
  });
  function pick(e){
    const chart=box.querySelector('svg');
    if(!chart) return;
    const b=chart.getBoundingClientRect();
    if(e.clientY>b.bottom) return;
    const px=(e.clientX-b.left)*chart.viewBox.baseVal.width/b.width;
    inspect(Math.round((px-32)/Number(chart.querySelector('[data-cursor]').dataset.step)));
  }
  box.addEventListener('pointerdown',pick);
  box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse' || e.buttons)pick(e);});
  function renderResults(taskKey) {
    if(!Object.hasOwn(names,taskKey)) return;
    key=taskKey;
    const t=tasks[key], end=t.minutes, last=t.latest, first=t.intervention[0], final=t.intervention.at(-1);
    current=last.minute/5-1;
    byId('run-scope').textContent=t.usage.runs+(t.usage.runs===1?' run':' runs')+' · '+end+' min';
    byId('result-name').textContent=names[key];
    byId('result-story').textContent=story[key];
    byId('result-facts').innerHTML='<div><dt>Human control · first and last 5 min shown</dt><dd>'+pct(first.percent)+' → '+pct(final.percent)+'</dd></div>'+
      '<div><dt>Unaided success · '+last.minute+' min</dt><dd>'+last.wins+' / '+last.trials+' <small>('+pct(last.percent)+')</small></dd></div>';
    byId('plot-note').textContent=notes[key];
    byId('checks').innerHTML='<table aria-label="'+names[key]+' checkpoint counts"><thead><tr><th>Minute</th><th>Human steps / all steps</th><th>Successes / trials</th><th>Success rate</th></tr></thead><tbody>'+
      t.success.map((s,i)=>{
        const a=t.intervention[i];
        return '<tr><th scope="row">'+s.minute+'</th><td>'+num(a.humanSteps)+' / '+num(a.steps)+' · '+pct(a.percent)+'</td><td>'+(s.trials?s.wins+' / '+s.trials:'—')+'</td><td>'+(s.review?'Review':s.percent===null?'No full batch':pct(s.percent))+'</td></tr>';
      }).join('')+'</tbody></table>';
    drawResults();
    selected=runs.findIndex(r=>r.key===key);
    if(view==='history') renderUsage();
  }
  const legend = () => '<div class="rt-family">'+tracks.map((k,i)=>'<span><i class="rt-'+k+'"></i>'+labels[i]+'</span>').join('')+'</div>';
  const percent=(n,d)=>(100*n/d).toFixed(2)+'%';
  const taskInputs=Object.keys(names).map(k=>[names[k],inputs[k]]);
  function sharePlot(){
    const axis=[0,2,4,6,8,10];
    const guide=axis.map(t=>'<span>'+t+'%</span>').join('');
    const summary='<div class="share-head share-grid"><span>Task</span>'+
      '<span class="share-key data">All data</span><div class="share-axis" aria-hidden="true">'+guide+'</div>'+
      '<span class="share-key draws">Online training draws</span></div>';
    const metric=(type,n,d,label)=>'<div class="share-stat '+type+'"><span class="share-key">'+label+'</span>'+
      '<strong>'+percent(n,d)+'</strong><small>'+num(n)+' / '+num(d)+'</small></div>';
    const rows=taskInputs.map(([name,d])=>{
      // The plotted domain is 0–10%. Preserve the unrounded ratios for point placement.
      const start=1000*d.generated/d.transitions, end=1000*d.uses/d.online_draws;
      return '<div class="share-row share-grid"><div class="share-name"><strong>'+name+'</strong>'+
        '<small>'+num(d.clips)+' generated clips</small></div>'+
        metric('data',d.generated,d.transitions,'All data')+
        '<div class="share-track" aria-hidden="true"><i style="left:'+start+'%;width:'+(end-start)+'%"></i></div>'+
        metric('draws',d.uses,d.online_draws,'Online training draws')+'</div>';
    }).join('');
    return '<div class="share-plot">'+summary+rows+'</div>';
  }
  function countTable(id,caption,columns,cells){
    const body=[...taskInputs,['All tasks',total]].map(([name,d])=>
      '<tr><th scope="row">'+name+'</th>'+cells(d).map(x=>'<td>'+(typeof x==='number'?num(x):x)+'</td>').join('')+'</tr>').join('');
    byId(id).innerHTML='<table aria-label="'+caption+'"><thead><tr><th scope="col">Task</th>'+
      columns.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
  }
  countTable('source-counts','Logged data by source',
    ['Demos','Real online','Generated','All transitions','Generated share'],
    d=>[d.demos,d.online,d.generated,d.transitions,percent(d.generated,d.transitions)]);
  countTable('draw-counts','Online and all training draws',
    ['Generated draws','Online draws','Online share','Batches with generated data','All draws','All stages share'],
    d=>[d.uses,d.online_draws,percent(d.uses,d.online_draws),
      num(d.with_generated)+' / '+num(d.online_batches)+' ('+percent(d.with_generated,d.online_batches)+')',
      d.all_draws,percent(d.uses,d.all_draws)]);
  function mix() {
    return legend()+'<div class="rt-bars">'+Object.entries(names).map(([k,name])=>{
      const u=tasks[k].usage;
      const parts=tracks.map((track,i)=>{
        const value=pct(u.percent[track]);
        return '<div class="rt-'+track+'" style="width:'+u.percent[track]+'%" title="'+labels[i]+' · '+u.counts[track]+' of '+u.clips+'" aria-label="'+labels[i]+', '+u.counts[track]+' clips, '+value+'"><b>'+value+'</b><span>'+u.counts[track]+'</span></div>';
      }).join('');
      return '<div class="rt-bar"><div><strong>'+name+'</strong><small>'+u.clips+' clips · '+u.runs+(u.runs===1?' run':' runs')+'</small></div><div class="rt-segments">'+parts+'</div><div class="rt-uses"><strong>'+num(inputs[k].uses)+'</strong><small>generated draws</small></div></div>';
    }).join('')+'</div>';
  }
  function timeline(root,run,uses) {
    const w=Math.max(235,Math.floor(root.clientWidth)),h=162,left=45,right=w-12;
    const end=Math.ceil(run.minutes/5)*5, step=w<390?20:10;
    const high=uses ? Math.ceil(Math.max(...run.snapshots.map(r=>r.uses))/100000)*100000 :
      Math.ceil(Math.max(...tracks.map(k=>run.events.filter(e=>e.track===k).length))/4)*4;
    const x=t=>left+t/end*(right-left), y=n=>h-7-(h-22)*n/high;
    const axis=[0,.5,1].map(r=>grid(left,right,y(high*r))+label(left-8,y(high*r)+4,
      uses&&r>0?(r*high/1000)+'k':r*high,'end')).join('');
    let body=axis;
    for(let t=0; t<=end;t+=step) if(t===0||end-t>=step*.55) body+=label(x(t),h+13,t);
    body+=label(right,h+13,end)+label((right+left)/2,h+35,'Training time (min)');
    if(uses){
      const coords=run.snapshots.map(s=>[x(s.minute),y(s.uses),s]);
      body+=stroke('M'+coords.map(r=>r[0]+' '+r[1]).join('L'),'var(--ink)');
      for(const [cx,cy,s] of coords)body+='<circle fill="var(--ink)" cx="'+cx+'" cy="'+cy+'" r="3.1"><title>'+s.minute.toFixed(1)+' min · '+num(s.uses)+' uses</title></circle>';
    }else{
      tracks.forEach((track,i)=>{
        let d='M'+left+' '+y(0), n=0;
        for (const e of run.events) if(e.track===track) d+='H'+x(e.minute)+'V'+y(++n);
        d+='H'+x(run.minutes);
        body+=stroke(d,['var(--green)','var(--orange)','var(--blue)'][i]);
      });
    }
    root.innerHTML=svg(w,h+42,uses?'Cumulative transition uses at recorded milestones':'Cumulative clips by family',body);
  }
  function drawHistory(){
    const {run}=runs[selected];
    usage.querySelectorAll('.rt-history-svg').forEach((node,i)=>timeline(node,run,i===1));
  }
  function renderUsage(){
    const history=view==='history';
    byId('usage-title').textContent={shares:'Generated share by task',clips:'Generated clips by task',history:'One training run at a time'}[view];
    byId('usage-tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    if(view==='shares'){
      usage.innerHTML=sharePlot();
      const c=inputs.cable;
      byId('usage-note').textContent='In cable clipping, the learner drew from just '+num(c.generated)+' generated steps '+num(c.uses)+' times. Across all five tasks, '+num(total.with_generated)+' of '+num(total.online_batches)+' online batches ('+pct(100*total.with_generated/total.online_batches)+') included at least one generated step.';
      return;
    }
    if(!history){
      usage.innerHTML=mix();
      byId('usage-note').textContent='Each bar covers generated clips only. The numbers beneath the percentages count clips. The right column counts repeated draws from all three families during online training.';
      return;
    }
    const {key:k,run,counts}=runs[selected];
    usage.innerHTML='<div class="rt-run-picks" role="group" aria-label="Select a training run">'+runs.map(({label},i)=>'<button type="button" data-run="'+i+'" aria-pressed="'+(i===selected)+'">'+label+'</button>').join('')+'</div>'+
      legend()+'<div class="rt-history"><div><strong>Clips published</strong><div class="rt-history-svg"></div></div><div><strong>Transition uses in training</strong><div class="rt-history-svg"></div></div></div>';
    const detail=k==='trash'?'The learner received 49 clips by minute 40 and 22 more later. ':k==='cable'?'All eight clips arrived within six minutes. Replay continued long after publication stopped. ':k==='toy'||k==='screw'?'Four clips arrived after the 60-minute checkpoint. ':'The two peg runs are shown separately. ';
    byId('usage-note').textContent=detail+'The dots show saved milestones. Across the recorded online batches, '+num(counts.uses)+' of '+num(counts.online_draws)+' draws came from generated steps ('+percent(counts.uses,counts.online_draws)+').';
    drawHistory();
  }
  byId('usage-copy').innerHTML='Across six runs, '+num(total.clips)+' generated clips supplied '+num(total.generated)+' of '+num(total.transitions)+' training steps <b class="data">('+percent(total.generated,total.transitions)+')</b>. The learner sampled these steps repeatedly. They accounted for <b class="draws">'+percent(total.uses,total.online_draws)+'</b> of all draws for online training.';
  usage.addEventListener('click',e=>{
    const target=e.target.closest('button[data-run]');
    if(!target)return;
    selected=Number(target.dataset.run);
    renderUsage();
    usage.querySelector('[data-run="'+selected+'"]').focus({preventScroll:true});
  });
  byId('usage-tabs').addEventListener('click',e=>{
    const tab=e.target.closest('button[data-view]');
    if(!tab)return;
    view=tab.dataset.view;
    renderUsage();
  });
  window.renderResults=renderResults;
  renderUsage();
  let width=0, usageWidth=0;
  const observer=new ResizeObserver(()=>{
    if (width!==box.clientWidth && byId('result-name').textContent) {width=box.clientWidth; drawResults();}
    if (usageWidth!==usage.clientWidth) {usageWidth=usage.clientWidth;if(view==='history')drawHistory();}
  });
  observer.observe(box);
  observer.observe(usage);
})();
