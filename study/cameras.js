(() => {
  'use strict';
  const byId=id=>document.getElementById(id);
  const cases=Array.from(document.querySelectorAll('#cameras .camera-case'));
  const dialog=byId('camera-dialog');
  let active=0;
  function showPair(index){
    active=(index+cases.length)%cases.length;
    const item=cases[active];
    byId('camera-title').textContent=item.querySelector('h3').textContent;
    byId('camera-record').textContent=item.querySelector('.camera-case-title span').textContent;
    byId('camera-caption').textContent=item.querySelector('.camera-action').textContent;
    byId('camera-index').textContent=(active+1)+' / '+cases.length;
    const enlarged=byId('camera-enlarged');
    const photos=Array.from(item.querySelectorAll('figure'),figure=>{
      const copy=figure.cloneNode(true);
      const photo=copy.querySelector('.camera-photo'),img=photo.querySelector('img');
      img.loading='eager';
      photo.replaceWith(img);
      return copy;
    });
    enlarged.replaceChildren(...photos);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  cases.forEach((item,i)=>item.querySelectorAll('.camera-photo').forEach(link=>{
    link.addEventListener('click',event=>{
      if(!dialog.showModal||event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
      event.preventDefault();
      showPair(i);
    });
  }));
  byId('camera-prev').onclick=()=>showPair(active-1);
  byId('camera-next').onclick=()=>showPair(active+1);
  byId('camera-close').onclick=()=>dialog.close();
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      showPair(active+(e.key==='ArrowRight'?1:-1));
    }
  });
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });

  // Store the existing JPEG bytes in a ZIP in memory. No second set of images on Pages.
  function pack(files){
    const crcTable=Uint32Array.from({length:256},(_,value)=>{
      for(let j=0;j<8;j++)value=(value>>>1)^((value&1)?0xedb88320:0);
      return value;
    });
    const le16=n=>new Uint8Array([n,n>>>8]);
    const le32=n=>new Uint8Array([n,n>>>8,n>>>16,n>>>24]);
    const records=[],index=[];
    let offset=0;
    const now=new Date();
    const day=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate();
    for(const {filename,data} of files){
      let crc=0xffffffff;
      for(const b of data)crc=(crc>>>8)^crcTable[(crc^b)&255];
      const name=new TextEncoder().encode(filename);
      const common=[le16(20),le16(0),le16(0),le16(0),le16(day),le32(~crc),
        le32(data.length),le32(data.length),le16(name.length),le16(0)];
      records.push(le32(0x04034b50),...common,name,data);
      index.push(le32(0x02014b50),le16(20),...common,le16(0),le16(0),le16(0),le32(0),le32(offset),name);
      offset+=30+name.length+data.length;
    }
    const directory=new Blob(index);
    return new Blob([...records,directory,le32(0x06054b50),le32(0),le16(files.length),
      le16(files.length),le32(directory.size),le32(offset),le16(0)],{type:'application/zip'});
  }
  const bundle=byId('camera-zip'),status=byId('camera-status');
  bundle.hidden=location.protocol==='file:';
  bundle.onclick=async()=>{
    bundle.disabled=true;
    status.textContent='Preparing original JPEGs…';
    try{
      const links=Array.from(document.querySelectorAll('#cameras a[download]'));
      const files=await Promise.all(links.map(async link=>{
        const response=await fetch(link.href);
        if(!response.ok)throw Error('Image unavailable');
        const data=new Uint8Array(await response.arrayBuffer());
        if(data[0]!==255||data[1]!==216||data.at(-2)!==255||data.at(-1)!==217)throw Error('Incomplete JPEG');
        return {filename:link.href.split('/').pop(),data};
      }));
      const anchor=document.createElement('a');
      anchor.href=URL.createObjectURL(pack(files));
      anchor.download='RoboTutor-camera-views.zip';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(()=>URL.revokeObjectURL(anchor.href),60000);
      status.textContent='ZIP ready · '+files.length+' original JPEGs';
    }catch{
      status.textContent='Could not prepare the ZIP. Retry or use the individual JPG links.';
    }finally{bundle.disabled=false}
  };
})();
