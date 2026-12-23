const ribbon = document.querySelector('.ribbon');
if(ribbon){
 const paths=Array.from({length:36},()=>{
  const p=document.createElementNS(ribbon.namespaceURI,'path');
  ribbon.append(p);return p;
 });
 let x=0,y=0,dx=0,dy=0,frame;
 function draw(){
  x+=(dx-x)*.105;y+=(dy-y)*.105;
  paths.forEach((p,i)=>{
   const t=i/35;
   p.setAttribute('d',`M 6 ${105+42*t} C ${82+x} ${105-240*t+y} ${99+x} ${-75+272*t} 190 ${76+25*t+y} S ${304+x} ${248-278*t-y} 374 ${37+37*t}`);
  });
  frame=Math.abs(dx-x)+Math.abs(dy-y)>.05?requestAnimationFrame(draw):null;
 }
 draw();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  ribbon.onpointermove=e=>{
   const r=ribbon.getBoundingClientRect();
   dx=((e.clientX-r.left)/r.width-.5)*84;dy=((e.clientY-r.top)/r.height-.5)*52;
   if(!frame)draw();
  };
  ribbon.onpointerleave=()=>{dx=dy=0;if(!frame)draw()};
 }
}
document.querySelectorAll('.screen video').forEach(v=>{
 const btn=document.createElement('button');
 btn.className='watch';btn.textContent='▶　Play demo　00:24';
 v.controls=false;v.after(btn);
 btn.onclick=()=>{v.controls=true;btn.hidden=true;v.focus();v.play().catch(()=>{v.controls=true})};
 v.onended=()=>{btn.hidden=false;v.controls=false;v.load()};
});
document.querySelectorAll('.toc a').forEach((a,i)=>a.dataset.num=String(i+1).padStart(2,'0'));
