/* Mobile hero replay and swipe-aware discography motion. */
(() => {
  "use strict";
  const mobile = matchMedia("(max-width: 767px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const onChange = (query, handler) => {
    if (query.addEventListener) query.addEventListener("change", handler);
    else if (query.addListener) query.addListener(handler);
  };
  function initMotion() {
    const stage = document.querySelector("#hero .hero-photo-stage");
    if (stage) {
      const banner = stage.querySelector(".hero-responsive-picture img");
      let ready = !banner, visible = false, active = false, generation = 0;
      const inViewport = () => {
        const rect = stage.getBoundingClientRect();
        const height = window.innerHeight || document.documentElement.clientHeight;
        const intersection = Math.max(0, Math.min(rect.bottom,height) - Math.max(rect.top,0));
        return rect.height > 0 && intersection >= Math.min(rect.height * .3,height * .3);
      };
      function reset() {
        generation++;
        active = false;
        stage.classList.remove("hero-motion-ready");
      }
      function sync() {
        if (!mobile.matches || reduced.matches || document.hidden || !visible) {
          if (active) reset();
          return;
        }
        if (!ready || active) return;
        active = true;
        const run = ++generation;
        // Separate the CSS baseline and entrance into different paint frames.
        stage.classList.remove("hero-motion-ready");
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (run === generation && active && !document.hidden && inViewport()) {
            stage.classList.add("hero-motion-ready");
          } else if (run === generation) reset();
        }));
      }
      function refresh() { visible = inViewport(); sync(); }
      function imageReady() {
        if (ready) return;
        // decode() resolves for a cached image as well as a newly fetched one.
        const decoded = banner && banner.decode ? banner.decode() : Promise.resolve();
        Promise.resolve(decoded).catch(() => {}).then(() => { ready = true; refresh(); });
      }
      if (banner) {
        if (banner.complete) imageReady();
        else {
          banner.addEventListener("load", imageReady, {once:true});
          banner.addEventListener("error", imageReady, {once:true});
        }
      }
      if ("IntersectionObserver" in window) {
        const view = new IntersectionObserver(refresh, {threshold:[0,.15,.3,.5,1]});
        view.observe(stage);
      } else {
        window.addEventListener("scroll",refresh,{passive:true});
        window.addEventListener("resize",refresh,{passive:true});
      }
      // Mobile browsers can restore a previous page and scroll position from cache.
      window.addEventListener("pageshow", event => {
        if (event.persisted) reset();
        refresh();
      });
      window.addEventListener("pagehide", reset);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) reset();
        else refresh();
      });
      onChange(mobile, () => { reset(); refresh(); });
      onChange(reduced, () => { reset(); refresh(); });
      refresh();
    }
    const grid = document.getElementById("albums-grid");
    if (!grid || !("IntersectionObserver" in window)) return;
    // Animate only the visible album artwork; never move the track automatically.
    const cards = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("release-in-view", entry.isIntersecting && entry.intersectionRatio >= .65);
      }
    },{root:grid,threshold:[0,.65,1]});
    function observeCards() {
      cards.disconnect();
      for (const card of grid.children) {
        card.classList.remove("release-in-view");
        if (mobile.matches && !reduced.matches) cards.observe(card);
      }
    }
    if ("MutationObserver" in window) {
      new MutationObserver(observeCards).observe(grid,{childList:true});
    }
    onChange(mobile,observeCards);
    onChange(reduced,observeCards);
    observeCards();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",initMotion,{once:true});
  else initMotion();
})();

(()=>{function init(){const grid=document.getElementById('albums-grid');if(!grid||grid.classList.contains('orbit-active'))return;const stage=document.createElement('div');stage.className='orbit-stage';grid.before(stage);const banner=document.createElement('img');banner.className='orbit-banner';banner.src='./djrink-main-banner.webp';banner.alt='DJ RINK';const track=document.createElement("div");track.className="orbit-track";track.setAttribute("aria-hidden","true");stage.append(track,banner,grid);grid.classList.add('orbit-active');if(matchMedia('(pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=.5-(e.clientY-r.top)/r.height;banner.style.animation='none';banner.style.transform='translate(-50%,-50%) rotateX('+y*16+'deg) rotateY('+x*24+'deg) translateZ(40px)'});stage.addEventListener('pointerleave',()=>{banner.style.transform='';banner.style.animation=''})}const controls=document.querySelector('.album-carousel-controls');const toggle=document.createElement('button');toggle.type='button';toggle.className='orbit-toggle';controls.append(toggle);let angle=0,last=0,paused=true,hover=false,focus=false,velocity=0,drag=null,frameId=0;const mobileView=matchMedia('(max-width:767px)');function queueDraw(){if(!mobileView.matches&&!frameId)frameId=requestAnimationFrame(draw);}function label(){toggle.textContent=paused?'Resume rotation':'Pause rotation';toggle.setAttribute('aria-pressed',String(paused))}label();toggle.onclick=()=>{paused=!paused;label()};stage.addEventListener('focusin',()=>focus=true);stage.addEventListener('focusout',e=>{focus=stage.contains(e.relatedTarget)});const prev=document.getElementById('album-prev'),next=document.getElementById('album-next'),pos=document.getElementById('album-position');function step(d){let n=grid.children.length;if(n)angle+=d*2*Math.PI/n;paused=true;label()}prev.onclick=()=>step(1);next.onclick=()=>step(-1);function draw(t){frameId=0;if(mobileView.matches){last=0;return;}const dt=last?Math.min(t-last,50):0;last=t;if(!drag&&Math.abs(velocity)>.000005){angle+=velocity*dt;velocity*=Math.exp(-dt/300)}else if(!drag){velocity=0;}const cards=Array.from(grid.children),n=cards.length,w=stage.clientWidth,h=stage.clientHeight;let front=0,best=-1;cards.forEach((c,i)=>{let a=angle+i*2*Math.PI/n,z=(Math.sin(a)+1)/2,scale=.62+.38*z;let rx=Math.min(w*.38,(w-c.offsetWidth)/2-4),ry=Math.min(h*.36,(h-c.offsetHeight)/2-4);c.style.left=w/2+Math.cos(a)*rx+'px';c.style.top=h/2+Math.sin(a)*ry+'px';c.style.transform='translate(-50%,-50%) scale('+scale+')';c.style.zIndex=2+Math.round(z*100);c.style.opacity=.65+.35*z;if(z>best){best=z;front=i}});prev.disabled=next.disabled=n<2;const value=n?(front+1)+' / '+n:'0 / 0';if(pos.textContent!==value)pos.textContent=value;queueDraw()}stage.addEventListener('pointerdown',e=>{if(matchMedia('(max-width:767px)').matches||e.target.closest('button,a'))return;drag={id:e.pointerId,x:e.clientX,t:performance.now(),moved:false};velocity=0;});stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const now=performance.now(),dx=e.clientX-drag.x,dt=Math.max(8,now-drag.t),factor=0.8*Math.PI/Math.max(stage.clientWidth,320);if(Math.abs(dx)>0){drag.moved=true;angle-=dx*factor;velocity=Math.max(-.0025,Math.min(.0025,-dx*factor/dt));if(!stage.hasPointerCapture(e.pointerId))stage.setPointerCapture(e.pointerId)}drag.x=e.clientX;drag.t=now;});function release(e){if(!drag||drag.id!==e.pointerId)return;if(performance.now()-drag.t>100||matchMedia('(prefers-reduced-motion: reduce)').matches)velocity=0;drag=null;}stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',e=>{release(e);velocity=0});stage.addEventListener('lostpointercapture',release);toggle.hidden=true;const resizeOrbit=()=>{last=0;if(mobileView.matches){if(frameId)cancelAnimationFrame(frameId);frameId=0;velocity=0;drag=null;}else queueDraw()};if(mobileView.addEventListener)mobileView.addEventListener('change',resizeOrbit);else mobileView.addListener(resizeOrbit);queueDraw();const all=document.querySelector('[data-album-filter="all"]');if(all&&typeof ALBUMS!=='undefined')all.textContent='ALL ('+ALBUMS.length+')';}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
