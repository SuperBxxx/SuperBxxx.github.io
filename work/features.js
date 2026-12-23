(()=>{
 const plans=[
 ['A 45-second vertical walkthrough.','Entrance → living room → balcony → layout recap','Use location titles, continuous movement and ambient sound.','Check that cuts preserve the real layout.'],
 ['Explain how the living room connects to adjacent spaces in 30 seconds.','Floor plan → living room → dimensions → floor plan','Time figures to narration and mark the corresponding distances in the footage.','Verify dimensions and distinguish diagrams from footage.'],
 ['Highlight event timing and booking in 15 seconds.','Location shot → event → date and venue → booking','Reuse property footage, highlight the theme and hold the final frame for reading.','Verify dates, eligibility and contact details.']
 ];
 function bind(selector,render){
  const buttons=[...document.querySelectorAll(selector+' button')];
  buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(i)});
  buttons[0].click()
 }
 bind('.picker',i=>document.querySelector('.recipeExample').innerHTML='<dl>'+['Goal','Shot sequence','Compositing','Human review'].map((k,j)=>'<dt>'+k+'</dt><dd>'+plans[i][j]+'</dd>').join('')+'</dl>');
 const modal=document.createElement('dialog');
 modal.className='zoomImage';
 modal.innerHTML='<button aria-label="Close image">×</button><img src="../zh/start.png" alt="">';
 document.body.append(modal);
 modal.onclick=()=>modal.close();
 document.querySelectorAll('.screenLink').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();const img=modal.querySelector('img');img.src=a.href;img.alt=a.firstChild.alt;modal.showModal()});
})();
