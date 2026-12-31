(function(){
 'use strict';
 function localToday(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 function init(){
  const date=document.getElementById('bk-date');
  if(date){
   const refresh=()=>{date.classList.toggle('date-empty',!date.value);date.min=localToday();if(date.value&&date.value<date.min)date.setCustomValidity('Please select today or a future event date.');else date.setCustomValidity('')};
   refresh();date.addEventListener('focus',refresh);date.addEventListener('change',refresh);date.addEventListener('input',refresh);window.addEventListener('pageshow',refresh);
   date.form?.addEventListener('submit',e=>{refresh();if(!date.checkValidity()){e.preventDefault();e.stopImmediatePropagation();date.reportValidity()}},true);
   date.form?.addEventListener('reset',()=>setTimeout(refresh,0));
  }
  const layout=document.querySelector('#shows .show-layout'),front=layout?.querySelector('.show-front'),back=layout?.querySelector('.show-back'),open=layout?.querySelector('.show-open-details'),close=layout?.querySelector('.show-close-details');
  if(!layout||!front||!back||!open||!close)return;
  const mobile=matchMedia('(max-width:767px)');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let flipped=false,focusTimer=0;
  function sync(focus){
   clearTimeout(focusTimer);
   if(!mobile.matches){flipped=false;layout.classList.remove('show-flipped','show-flip-ready');front.inert=false;back.inert=false;front.removeAttribute('aria-hidden');back.removeAttribute('aria-hidden');open.setAttribute('aria-expanded','false');return}
   layout.classList.add('show-flip-ready');layout.classList.toggle('show-flipped',flipped);open.setAttribute('aria-expanded',String(flipped));
   front.inert=flipped;back.inert=!flipped;front.setAttribute('aria-hidden',String(flipped));back.setAttribute('aria-hidden',String(!flipped));
   if(focus)focusTimer=setTimeout(()=>{if(mobile.matches)(flipped?close:open).focus({preventScroll:true})},reduced.matches?0:570);
  }
  open.addEventListener('click',()=>{if(mobile.matches){flipped=true;sync(true)}});
  close.addEventListener('click',()=>{flipped=false;sync(true)});
  layout.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&flipped){flipped=false;sync(true)}});
  if(mobile.addEventListener)mobile.addEventListener('change',()=>sync(false));else mobile.addListener(()=>sync(false));
  window.addEventListener('pageshow',()=>sync(false));sync(false);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
