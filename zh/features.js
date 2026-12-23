(()=>{
 const plans=[
 ['45 秒竖屏，带观众走一遍样板间。','玄关引入 → 客厅全景 → 阳台实拍 → 户型回顾','用位置标题提示空间变化，保留连续动线和现场声。','检查镜头衔接是否符合真实空间。'],
 ['30 秒讲清客厅与相邻空间的关系。','户型图定位 → 客厅实拍 → 尺寸标注 → 回到平面图','在旁白读到尺寸时显示数字卡，用标线对应实景位置。','核对尺寸来源，避免把示意图当作实拍。'],
 ['15 秒突出看房活动的时间和预约方式。','实景开场 → 活动主题 → 日期与地点 → 预约提示','沿用楼盘实拍，以关键词强调活动主题，片尾留出读字时间。','核对活动有效期、适用范围和联系方式。']
 ];
 function bind(selector,render){
  const buttons=[...document.querySelectorAll(selector+' button')];
  buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(i)});
  buttons[0].click()
 }
 bind('.picker',i=>document.querySelector('.recipeExample').innerHTML='<dl>'+['目标','镜头顺序','合成方式','人工复核'].map((k,j)=>'<dt>'+k+'</dt><dd>'+plans[i][j]+'</dd>').join('')+'</dl>');
 const modal=document.createElement('dialog');
 modal.className='zoomImage';
 modal.innerHTML='<button aria-label="关闭截图">×</button><img src="start.png" alt="">';
 document.body.append(modal);
 modal.onclick=()=>modal.close();
 document.querySelectorAll('.screenLink').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();const img=modal.querySelector('img');img.src=a.href;img.alt=a.firstChild.alt;modal.showModal()});
})();
