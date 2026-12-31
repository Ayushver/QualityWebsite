(function(){
 'use strict';
 const tracks=[
  {title:'Woh Lamhe',file:'track-01.mp3',duration:53,mix:'DJ RINK · 2026 MASHUP'},
  {title:'Tu Hi Meri Shab Hai',file:'track-02.mp3',duration:47,mix:'DJ RINK · 2026 MASHUP'},
  {title:'Maahi',file:'track-03.mp3',duration:46,mix:'DJ RINK · 2026 MASHUP'},
  {title:'Kaho Na Kaho',file:'track-04.mp3',duration:49,mix:'DJ RINK · 2026 MASHUP'},
  {title:'Lamha Lamha × Tum Mile',file:'track-05.mp3',duration:55,mix:'DJ RINK · 2026 MASHUP'},
  {title:'Ya Ali',file:'track-06.mp3',duration:55,mix:'DJ RINK · TECH HOUSE REMIX'},
  {title:'Zara Si',file:'track-07.mp3',duration:58,mix:'DJ RINK · 2026 MASHUP'}
 ];
 const mediaBase='https://djrink-bollygram-media.vercel.app/';
 function init(){
  const q=id=>document.getElementById(id);
  const audio=q('bolly-audio'),title=q('bolly-track'),edition=q('bolly-edition'),play=q('bolly-play'),prev=q('bolly-prev'),next=q('bolly-next'),seek=q('bolly-seek'),elapsed=q('bolly-elapsed'),duration=q('bolly-duration'),dots=q('bolly-dots'),status=q('bolly-status'),art=q('bolly-art');
  if(!audio||!title||!play||!prev||!next||!seek||!dots||!status)return;
  let index=0,loadedIndex=-1,playRequest=0;
  const time=n=>{const s=Math.max(0,Math.floor(Number.isFinite(n)?n:0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  function setPlay(active){play.setAttribute('aria-label',active?'Pause preview':'Play preview');play.title=active?'Pause preview':'Play preview';play.firstElementChild.textContent=active?'Ⅱ':'▶'}
  function updateClock(){
   const t=tracks[index],length=loadedIndex===index&&Number.isFinite(audio.duration)?audio.duration:t.duration;
   seek.max=String(length);seek.value=String(loadedIndex===index?audio.currentTime||0:0);elapsed.textContent=time(Number(seek.value));duration.textContent=time(length);
   seek.disabled=loadedIndex!==index||!Number.isFinite(audio.duration)||audio.readyState<1;
  }
  function render(animate){
   const t=tracks[index];title.textContent=t.title;edition.textContent=t.mix;
   if(animate){title.classList.remove('bolly-reveal');void title.offsetWidth;title.classList.add('bolly-reveal')}
   [...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));updateClock();
  }
  function start(){
   const request=++playRequest;
   if(loadedIndex!==index||audio.error){audio.src=mediaBase+tracks[index].file;loadedIndex=index}if(audio.ended)audio.currentTime=0;
   status.textContent='Loading preview…';
   audio.play().then(()=>{if(request===playRequest)status.textContent=''}).catch(()=>{if(request===playRequest){setPlay(false);status.textContent='Preview could not play. Tap play to retry.'}});
  }
  function select(i){
   i=(i+tracks.length)%tracks.length;if(i===index)return;
   const wasPlaying=!audio.paused;playRequest++;audio.pause();audio.removeAttribute('src');audio.load();loadedIndex=-1;index=i;setPlay(false);render(true);
   status.textContent='Tap play to listen to the preview.';if(wasPlaying)start();
  }
  tracks.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Select '+t.title);b.title=t.title;b.addEventListener('click',()=>select(i));dots.append(b)});
  prev.addEventListener('click',()=>select(index-1));next.addEventListener('click',()=>select(index+1));
  play.addEventListener('click',()=>{if(!audio.paused){playRequest++;audio.pause();status.textContent='Paused'}else start()});
  audio.addEventListener('play',()=>setPlay(true));audio.addEventListener('pause',()=>setPlay(false));
  audio.addEventListener('loadedmetadata',updateClock);audio.addEventListener('timeupdate',updateClock);audio.addEventListener('durationchange',updateClock);
  audio.addEventListener('waiting',()=>{if(loadedIndex===index&&!audio.paused)status.textContent='Buffering…'});
  audio.addEventListener('playing',()=>{status.textContent=''});
  audio.addEventListener('ended',()=>{setPlay(false);status.textContent='Preview finished. Choose another track or replay.'});
  audio.addEventListener('error',()=>{if(loadedIndex===index){setPlay(false);status.textContent='Preview unavailable. Tap play to retry.'}});
  seek.addEventListener('input',()=>{if(loadedIndex===index&&Number.isFinite(audio.duration)){audio.currentTime=Number(seek.value);updateClock()}});
  if(art){let startPoint=null;art.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;startPoint={x:e.clientX,y:e.clientY};});art.addEventListener('pointerup',e=>{if(!startPoint)return;const dx=e.clientX-startPoint.x,dy=e.clientY-startPoint.y;startPoint=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)select(index+(dx<0?1:-1))});art.addEventListener('pointercancel',()=>{startPoint=null})}
  render(false);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
