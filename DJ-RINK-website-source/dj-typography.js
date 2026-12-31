/* Typography is a progressive enhancement; no changes to the site's audio or booking logic. */
(function(){
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const targets=new Map();
 let observer=null, meterObserver=null;
 const q=s=>document.querySelector(s);
 function prepare(el,fx){
  if(!el||el.dataset.djFx)return;
  el.dataset.djFx=fx;
  if(fx==='chrome'){
   const words=el.textContent.trim().split(/\s+/); const fragment=document.createDocumentFragment();
   words.forEach((word,i)=>{if(i)fragment.append(document.createTextNode(' '));const span=document.createElement('span');span.className='dj-word';span.style.setProperty('--dj-i',String(i));span.textContent=word;fragment.append(span)});
   el.replaceChildren(fragment);
   el.addEventListener('pointermove',e=>{if(!fine.matches||reduced.matches)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/Math.max(1,r.width)-.5;const y=(e.clientY-r.top)/Math.max(1,r.height)-.5;el.style.setProperty('--dj-ry',(x*5).toFixed(2)+'deg');el.style.setProperty('--dj-rx',(-y*5).toFixed(2)+'deg')});
   el.addEventListener('pointerleave',()=>{el.style.removeProperty('--dj-rx');el.style.removeProperty('--dj-ry')});
  }
  if(fx==='split'){
   for(const node of [...el.childNodes])if(node.nodeType===3&&node.textContent.trim()){const span=document.createElement('span');span.className='dj-split';span.textContent=node.textContent.trim();node.replaceWith(span,document.createTextNode(' '))}
  }
  if(fx==='vinyl'){
   const value=el.textContent.trim(),i=value.toUpperCase().indexOf('O');
   if(i>=0){const span=document.createElement('span');span.className='dj-vinyl-letter';span.textContent=value[i];el.replaceChildren(document.createTextNode(value.slice(0,i)),span,document.createTextNode(value.slice(i+1)))}
  }
  targets.set(el,fx);
  if(observer)observer.observe(el);else if(!reduced.matches)el.classList.add('dj-fx-play');
 }
 function scan(){
  prepare(q('.site-brand-logo'),'logo');
  prepare(q('#hero .hero-photo-stage + div > div > span:first-child'),'cinematic');
  prepare(q('#booth h2'),'chrome');
  prepare(q('#achievements h2'),'split');
  prepare(q('#albums h2'),'vinyl');
  prepare(q('#shows h2'),'spotlight');
  prepare(q('#riders h2'),'laser');
  prepare(q('#rider-panel h3'),'laser');
 }
 function reobserve(){
  if(observer)observer.disconnect();
  observer=null;
  for(const el of targets.keys()){if(!el.isConnected)targets.delete(el);else el.classList.remove('dj-fx-play')}
  if(reduced.matches)return;
  if('IntersectionObserver' in window){
   observer=new IntersectionObserver((entries,obs)=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('dj-fx-play');obs.unobserve(entry.target)}},{threshold:.18,rootMargin:'0px 0px -3% 0px'});
   for(const el of targets.keys())observer.observe(el);
  }else for(const el of targets.keys())el.classList.add('dj-fx-play');
 }
 function init(){
  scan();reobserve();
  const rider=q('#rider-panel');
  if(rider&&'MutationObserver' in window)new MutationObserver(()=>{for(const el of targets.keys())if(!el.isConnected){if(observer)observer.unobserve(el);targets.delete(el)}prepare(q('#rider-panel h3'),'laser')}).observe(rider,{childList:true});
  const btn=q('#booking-submit');
  if(btn){btn.classList.add('dj-magnetic');btn.addEventListener('pointermove',e=>{if(!fine.matches||reduced.matches||btn.disabled)return;const r=btn.getBoundingClientRect();btn.style.setProperty('--dj-mx',((e.clientX-r.left-r.width/2)*.035).toFixed(2)+'px');btn.style.setProperty('--dj-my',((e.clientY-r.top-r.height/2)*.035).toFixed(2)+'px')});btn.addEventListener('pointerleave',()=>{btn.style.removeProperty('--dj-mx');btn.style.removeProperty('--dj-my')})}
  // Read the existing mixer visual meter; this is not a new audio source or audio analyser.
  const meter=q('#meter-l'),heading=q('#booth h2');
  if(meter&&heading&&'MutationObserver' in window){
   let last=0;
   meterObserver=new MutationObserver(()=>{const now=performance.now();if(now-last<300||document.hidden||reduced.matches)return;last=now;const leds=[...meter.children];const active=leds.filter(el=>el.style.backgroundColor&&el.style.backgroundColor!=='rgb(39, 39, 42)').length;heading.style.setProperty('--dj-level',String(active/Math.max(1,leds.length)))});
   meterObserver.observe(meter,{attributes:true,attributeFilter:['style'],subtree:true,childList:true});
  }
  const onMotionChange=()=>{if(reduced.matches&&heading)heading.style.removeProperty('--dj-level');reobserve()};
  if(reduced.addEventListener)reduced.addEventListener('change',onMotionChange);
  window.addEventListener('pageshow',e=>{if(e.persisted){scan();reobserve()}});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
