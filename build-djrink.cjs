const fs = require('node:fs');
const path = 'DJ-RINK-website-source/index.html';
let html = fs.readFileSync(path, 'utf8');
function replaceOnce(old, next) {
  if (!html.includes(old)) throw new Error('Missing expected markup: ' + old);
  html = html.replace(old, next);
}
replaceOnce('STEP UP TO THE DECKS.', "Mix DJ Rink’s Tracks Live");
replaceOnce('Awards and <em>achievements.</em>', 'Awards and <em>Achievements</em>');
if (!/id=["']shows["']/.test(html)) {
  const shows = `<section id="shows" class="py-20 sm:py-28 border-b border-[#e8a178]/20 bg-[#140d0e]">
  <div class="show-shell max-w-[1440px] mx-auto px-4 sm:px-8">
    <p class="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#e8a178] mb-4">Live performances</p>
    <h2 class="display-title">Girl Power <em>Live.</em></h2>
    <style>
    #shows .show-layout{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(1rem,3vw,4rem);align-items:center} #shows .show-photo{display:block;width:100%;height:auto;max-height:85vh;object-fit:contain;margin:auto;animation:showReveal .9s ease both;transition:transform .5s ease}
    @media(min-width:768px){#shows .show-layout{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}} @media(min-width:1600px){#shows .show-shell{max-width:1800px}} #shows .show-photo:hover{transform:scale(1.025)}
    #shows .show-clock{animation:showReveal .9s .15s ease both}
    @keyframes showReveal{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
    @media(prefers-reduced-motion:reduce){#shows .show-photo,#shows .show-clock{animation:none;transition:none}}
    </style>
    <div class="show-layout mt-10 border border-[#e8a178]/30 rounded-2xl p-6 sm:p-12">
      <div><img src="./girl-power-roycee%20(1).jpg" alt="Girl Power Live — Roycee Kolkata event poster" class="show-photo rounded-xl border border-white/15" loading="lazy" onerror="this.onerror=null;this.src='./djrink-main-banner.webp';this.alt='DJ RINK promotional image (poster unavailable)'"></div>
      <div><p class="font-mono-tech text-xs tracking-widest text-[#e8a178] mb-4" id="show-status">PAST EVENT / 21 NOV 2026</p>
      <h3 class="text-3xl sm:text-5xl font-bold mb-4">Girl Power — Roycee Kolkata</h3>
      <p class="text-[#c0a79d] mb-4">Hyatt Regency, Kolkata • 10 PM – 4 AM</p>
      <p class="text-[#c0a79d] mb-6">Lineup: Ritika and DJ Rink.</p>
      <div class="show-clock grid grid-cols-4 gap-2 mb-6" aria-label="Event countdown">
      ${['Days','Hours','Minutes','Seconds'].map((label,i)=>'<div class="border border-[#e8a178]/30 rounded-xl p-2 sm:p-4 text-center"><div id="show-count-'+i+'" class="text-xl sm:text-3xl font-bold text-[#e8a178]">00</div><div class="text-[10px] uppercase">'+label+'</div></div>').join('')}
      </div>
      <p id="show-count-label" class="text-sm text-[#c0a79d] mb-5">Event completed. Future dates to be announced.</p>
      <button type="button" id="show-calendar" class="rounded-full bg-[#e8a178] text-black px-5 py-3 font-bold">Add to Calendar</button>
      <a href="#booking" class="inline-block rounded-full border border-[#e8a178] px-5 py-3 text-[#e8a178]">Book for your city</a>
      </div>
    </div>
    <script>
    (function(){
      const start=Date.parse('2026-11-21T22:00:00+05:30');
      function tick(){let n=Math.max(0,Math.floor((start-Date.now())/1000));const values=[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60];values.forEach((v,i)=>document.getElementById('show-count-'+i).textContent=String(v).padStart(2,'0'));if(n>0){document.getElementById('show-status').textContent='NEXT SHOW';document.getElementById('show-count-label').textContent='Time until show';}else{document.getElementById('show-count-label').textContent='Event completed. Future dates to be announced.';}}
      tick();if(Date.now()<start)setInterval(tick,1000);
      document.getElementById('show-calendar').addEventListener('click',function(){const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DJ RINK//Shows//EN','BEGIN:VEVENT','UID:roycee-20261121@djrink','DTSTAMP:20261231T000000Z','DTSTART:20261121T163000Z','DTEND:20261121T223000Z','SUMMARY:Girl Power - Roycee Kolkata','LOCATION:Hyatt Regency Kolkata','END:VEVENT','END:VCALENDAR'];const url=URL.createObjectURL(new Blob([lines.join(String.fromCharCode(13,10))],{type:'text/calendar'}));const a=document.createElement('a');a.href=url;a.download='girl-power-kolkata.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
    })();
    </script>
  </div>
</section>
`;
  replaceOnce('<section id="riders"', shows + '<section id="riders"');
  replaceOnce('<a href="#riders" class="hover:text-white transition-colors">RIDERS</a>', '<a href="#shows" class="hover:text-white transition-colors">SHOWS</a>\n          <a href="#riders" class="hover:text-white transition-colors">RIDERS</a>');
}
// The booth is a responsive grid, not a swipe carousel; preserve every control ID.
html = html.replace('xl:grid-cols-12 gap-4 mobile-swipe-track" data-carousel-label="Mixer decks"', 'xl:grid-cols-12 gap-4" data-carousel-label="Mixer decks"');
if (!html.includes('album-orbit.css')) {
  replaceOnce('</head>', '<link rel="stylesheet" href="./album-orbit.css">\n</head>');
  replaceOnce('</body>', '<script src="./album-orbit.js"></script>\n</body>');
}
html = html.replace(/(\.\/album-orbit\.(?:js|css))(?:\?[^"']*)?(?=["'])/g, '$1?v=responsive-motion-20261231');
// Add photo-first cards to every rider tab.
if (!html.includes('rider-equipment.css')) {
  replaceOnce('</head>', '<link rel="stylesheet" href="./rider-equipment.css?v=rider-clean-copy-20261231">\n</head>');
  replaceOnce('</head>', '<script src="./rider-equipment.js?v=rider-clean-copy-20261231"></script>\n</head>');
  replaceOnce('const r = RIDERS[idx];', "const r = RIDERS[idx];\n const panel = document.getElementById('rider-panel');\n const technical = typeof window.renderTechnicalRider === 'function';\n panel.classList.toggle('technical-rider-active', technical);\n if (technical) { window.renderTechnicalRider(panel, r); return; }");
}
// Remove redundant section copy and make the existing achievement images native disclosures.
function editSection(id, edit) {
  const pattern = new RegExp('<section\\s+id="' + id + '"[\\s\\S]*?<\\/section>');
  const match = html.match(pattern);
  if (!match) throw new Error('Missing section: ' + id);
  html = html.replace(pattern, () => edit(match[0]));
}
function removeRequired(markup, pattern, label) {
  if (!pattern.test(markup)) throw new Error('Missing copy: ' + label);
  return markup.replace(pattern, '');
}
editSection('achievements', section => {
  section = removeRequired(section, /<h3 class="ach-sub">\s*Broadcast media\s*<\/h3>/i, 'Broadcast media');
  section = removeRequired(section, /<h3 class="ach-sub">\s*Awards and rankings\s*<\/h3>/i, 'Awards and rankings');
  let count = 0;
  section = section.replace(/<figure class="ach-card">([\s\S]*?)<figcaption><strong>([\s\S]*?)<\/strong>([\s\S]*?)<\/figcaption><\/figure>/g, (_, image, title, detail) => {
    count++;
    return '<details class="ach-card"><summary>' + image + '<div class="achievement-caption"><strong>' + title + '</strong><span class="equipment-chevron" aria-hidden="true"></span></div></summary><div class="achievement-description">' + detail + '</div></details>';
  });
  if (count !== 12) throw new Error('Expected 12 achievement cards; converted ' + count);
  return section;
});
editSection('booth', section => removeRequired(section, /<p\b[^>]*>\s*Interactive mixer demo using synthesized practice sounds, not the original recordings\.\s*<\/p>/i, 'mixer description'));
editSection('albums', section => removeRequired(section, /<p\b[^>]*>\s*Official singles, Times Music releases, and signature Bollywood &amp; Punjabi remixes\. Browse the releases and visit the original release pages\.\s*<\/p>/i, 'discography description'));
editSection('riders', section => {
  section = removeRequired(section, /<p\b[^>]*>\s*Four records, four requirements\. Hospitality applies to all domestic &amp; international bookings\.\s*<\/p>/i, 'rider description');
  return removeRequired(section, /<div class="font-mono-tech text-xs uppercase tracking-\[0\.2em\] text-\[#c0a79d\] mb-4">\s*RIDERS\s*<\/div>/i, 'riders eyebrow');
});
// Keep the fallback rider renderer consistent with the photo-first cards.
html = html.replace(/<p\b[^>]*>\s*Hospitality &amp; technical specs apply to all domestic &amp; international bookings\.\s*<\/p>/g, '');
// Load the lightweight typography enhancements separately from the mixer and rider logic.
if (!html.includes('dj-typography.css')) {
  replaceOnce('</head>', '<link rel="stylesheet" href="./dj-typography.css?v=stage-type-clean-hero-20261231">\n</head>');
  replaceOnce('</body>', '<script src="./dj-typography.js?v=stage-type-clean-hero-20261231"></script>\n</body>');
}
// Booking form cleanup: retain required input IDs and payload fields.
editSection('booking', section => {
  section = section.replace(/(<(?:input|textarea)\b[^>]*\bid="bk-(?:name|venue|city|budget|phone|notes)"[^>]*?)\s+placeholder="[^"]*"/g, '$1');
  section = section.replace('YOUR NAME *', 'NAME *').replace('YOUR PHONE / WHATSAPP *', 'PHONE *').replace('ANYTHING ELSE — GENRE, SET TIME, LINEUP','NOTES (OPTIONAL)');
  // Associate existing labels with their fields for empty-input accessibility.
  section = section.replace(/<label\b([^>]*)>([\s\S]*?)<\/label>(\s*<(?:input|select|textarea)\b[^>]*?id="(bk-[^"]+)")/g, '<label$1 for="$4">$2</label>$3');
  return section;
});
html = removeRequired(html, /<span class="hidden sm:inline font-mono-tech[^"]*">\s*#5 ASIA DJANE\s*<\/span>/, 'logo ranking label');
editSection('booth', section => removeRequired(section, /<div class="font-mono-tech text-xs uppercase tracking-\[0\.2em\] text-zinc-400 mb-4">\s*THE BOOTH\s*<\/div>/, 'booth eyebrow'));
html = html.replace(/<footer\b[\s\S]*?<\/footer>/, footer => removeRequired(footer, /<div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">[\s\S]*?<a href="#booking" class="hover:text-white">BOOKING<\/a>\s*<\/div>\s*<\/div>/, 'footer heading and links'));
// Preserve the original poster and event details. Mobile uses two faces; desktop remains a two-column layout.
editSection('shows', section => {
  section = section.replace(/<div>(<img src="\.\/girl-power-roycee%20\(1\)\.jpg"[\s\S]*?<\/?div>)/, '<div class="show-front">$1');
  // Use an explicit replacement for the existing image-only container.
  if (!section.includes('class="show-front"')) throw new Error('Missing Girl Power poster');
  section = section.replace(/(<div class="show-front">[\s\S]*?<img\b[^>]*>)(<\/div>)/, '$1<button type="button" class="show-open-details" aria-controls="show-details" aria-expanded="false"><span>View details</span><span aria-hidden="true">↻</span></button>$2');
  section = section.replace('<div><p class="font-mono-tech text-xs tracking-widest', '<div class="show-back" id="show-details"><button type="button" class="show-close-details" aria-label="Back to event poster">← Poster</button><p class="font-mono-tech text-xs tracking-widest');
  if (!section.includes('id="show-details"') || !section.includes('class="show-open-details"')) throw new Error('Missing Girl Power details panel');
  return section;
});
// A past date cannot be submitted, even if the native picker is bypassed.
replaceOnce("      if ([payload.name,payload.venue,payload.city]", "      const nowDate = new Date();\n      const minDate = nowDate.getFullYear()+'-'+String(nowDate.getMonth()+1).padStart(2,'0')+'-'+String(nowDate.getDate()).padStart(2,'0');\n      if (payload.date && payload.date < minDate) { feedback.textContent='Please select today or a future event date.'; return; }\n      if ([payload.name,payload.venue,payload.city]");
if (!html.includes('dj-final-layout.css')) {
  replaceOnce('</head>', '<link rel="stylesheet" href="./dj-final-layout.css?v=clean-date-hint-20261231">\n</head>');
  replaceOnce('</body>', '<script src="./dj-final-layout.js?v=clean-date-hint-20261231"></script>\n</body>');
}
// Remove the redundant hero metadata strip, preserving the banner, posters and genre marquee.
editSection('hero', section => removeRequired(section, /<!-- Hero Bottom Meta Strip -->[\s\S]*?(?=<!-- Genre Marquee -->)/, 'hero metadata strip'));
// Bollygram audio previews: external MP3s, one small cover and no initial media request.
if (!html.includes('id="bollygram"')) {
  const bollygram = "<section id=\"bollygram\" aria-labelledby=\"bollygram-title\">\n  <div class=\"bolly-shell\">\n    <header class=\"bolly-heading\">\n      <h2 id=\"bollygram-title\" class=\"display-title\">Bollygram <em>23</em></h2>\n      <p>Emraan Hashmi Edition</p>\n    </header>\n    <div class=\"bolly-player\">\n      <div class=\"bolly-art\" id=\"bolly-art\">\n        <img src=\"./bollygram-23-cover.webp\" alt=\"DJ Rink on the original Bollygram 23 cover\" width=\"348\" height=\"278\" loading=\"lazy\" decoding=\"async\">\n      </div>\n      <div class=\"bolly-controls\">\n        <div class=\"bolly-track-wrap\">\n          <p class=\"bolly-edition\" id=\"bolly-edition\">DJ RINK · 2026 MASHUP</p>\n          <h3 id=\"bolly-track\" aria-live=\"polite\">Woh Lamhe</h3>\n        </div>\n        <audio id=\"bolly-audio\" preload=\"none\"></audio>\n        <div class=\"bolly-progress\">\n          <label class=\"sr-only\" for=\"bolly-seek\">Preview playback position</label>\n          <input id=\"bolly-seek\" type=\"range\" min=\"0\" max=\"53\" step=\"0.1\" value=\"0\" disabled>\n          <div><span id=\"bolly-elapsed\">0:00</span><span id=\"bolly-duration\">0:53</span></div>\n        </div>\n        <div class=\"bolly-buttons\">\n          <button type=\"button\" id=\"bolly-prev\" aria-label=\"Previous track\" title=\"Previous track\"><span aria-hidden=\"true\">⏮</span></button>\n          <button type=\"button\" id=\"bolly-play\" aria-label=\"Play preview\" title=\"Play preview\"><span aria-hidden=\"true\">▶</span></button>\n          <button type=\"button\" id=\"bolly-next\" aria-label=\"Next track\" title=\"Next track\"><span aria-hidden=\"true\">⏭</span></button>\n        </div>\n        <div id=\"bolly-dots\" class=\"bolly-dots\" aria-label=\"Choose a track\"></div>\n        <p id=\"bolly-status\" class=\"bolly-status\" role=\"status\" aria-live=\"polite\">Tap play to listen to the preview.</p>\n      </div>\n    </div>\n  </div>\n</section>";
  replaceOnce('<section id="shows"', bollygram+'\n<section id="shows"');
  replaceOnce('<a href="#albums" class="hover:text-white transition-colors">RELEASES</a>', '<a href="#albums" class="hover:text-white transition-colors">RELEASES</a>\n          <a href="#bollygram" class="hover:text-white transition-colors">BOLLYGRAM</a>');
  replaceOnce('</head>', '<link rel="stylesheet" href="./bollygram.css?v=bollygram-23-20261231">\n</head>');
  replaceOnce('</body>', '<script src="./bollygram.js?v=bollygram-23-20261231"></script>\n</body>');
}

// Keep the brand visible and move the existing section links into one accessible hamburger menu.
if (!html.includes('id="rink-menu-toggle"')) {
  const navPattern = /(<header\b[^>]*>[\s\S]*?)(<nav\b)([^>]*>)([\s\S]*?<\/nav>)/i;
  if (!navPattern.test(html)) throw new Error('Missing header navigation for hamburger menu');
  html = html.replace(navPattern, (_, before, tag, attrs, links) =>
    before + '<button type="button" id="rink-menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="rink-site-menu"><span></span><span></span><span></span></button>\n        ' +
    tag + ' id="rink-site-menu" aria-label="Main navigation" hidden' + attrs + links);
  replaceOnce('</head>', '<style id="rink-menu-style">\n' + 
    'header #nav-now-playing{display:none!important}' +
    '#rink-menu-toggle{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:46px;height:46px;padding:8px;border:1px solid rgba(255,255,255,.16);border-radius:9px;color:#fdf5f0;background:rgba(255,255,255,.035);cursor:pointer;flex-shrink:0}' +
    '#rink-menu-toggle span{width:21px;height:2px;border-radius:2px;background:currentColor;transition:transform .22s ease,opacity .22s ease}' +
    '#rink-menu-toggle[aria-expanded="true"] span:nth-child(1){transform:translateY(7px) rotate(45deg)}' +
    '#rink-menu-toggle[aria-expanded="true"] span:nth-child(2){opacity:0}' +
    '#rink-menu-toggle[aria-expanded="true"] span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
    '#rink-menu-toggle:focus-visible,#rink-site-menu a:focus-visible{outline:2px solid #ff1680;outline-offset:3px}' +
    'header #rink-site-menu[hidden]{display:none!important}' +
    'header #rink-site-menu:not([hidden]){position:absolute;top:calc(100% + 8px);right:clamp(12px,3vw,48px);display:flex;flex-direction:column;align-items:stretch;gap:0;width:min(320px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 78px);overflow:auto;white-space:normal;padding:8px 15px;border:1px solid rgba(255,255,255,.15);border-radius:14px;background:#130d10;box-shadow:0 18px 48px rgba(0,0,0,.6);font-size:13px;animation:rinkMenuIn .18s ease-out both}' +
    '#rink-site-menu a{display:block;padding:14px 12px;border-bottom:1px solid rgba(255,255,255,.08);text-decoration:none;color:#fdf5f0;line-height:1.4}' +
    '#rink-site-menu a:last-child{border-bottom:0;color:#ff428b}' +
    '#rink-site-menu a:hover,#rink-site-menu a:focus-visible{color:#ff428b;background:rgba(255,255,255,.04)}' +
    '@keyframes rinkMenuIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}' +
    '@media(prefers-reduced-motion:reduce){#rink-menu-toggle span,#rink-site-menu{transition:none!important;animation:none!important}}' +
    '\n</style>\n</head>');
  replaceOnce('</body>', '<script id="rink-menu-script">\n' +
    '(function(){const button=document.getElementById("rink-menu-toggle"),menu=document.getElementById("rink-site-menu");if(!button||!menu)return;function setOpen(open,focus){menu.hidden=!open;button.setAttribute("aria-expanded",String(open));button.setAttribute("aria-label",open?"Close navigation":"Open navigation");if(focus)button.focus();}button.addEventListener("click",()=>setOpen(menu.hidden));menu.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false,true)});document.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target)&&!button.contains(e.target))setOpen(false)});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!menu.hidden)setOpen(false,true)});})();' +
    '\n</script>\n</body>');
}


// Stream the two licensed user-supplied recordings without requesting audio on page load.
if (!html.includes('id="rink-mixer-recordings"')) {
  const recordingScript = "<script id=\"rink-mixer-recordings\">\n(function(){\n  const mediaBase='https://djrink-bollygram-media.vercel.app/';\n  const recordings={\n    1:{name:'SAKHIYAAN',sub:'MANINDER BUTTAR • DJ RINK REMIX',duration:'3:06',url:mediaBase+'track-08.mp3?v=2'},\n    2:{name:'LAMBORGHINI',sub:'THE DOORBEEN FEAT. RAGINI • DJ RINK REMIX',duration:'4:29',url:mediaBase+'track-09.mp3?v=2'}\n  };\n  const players={}, graphs={}, tokens={1:0,2:0}, nativeOnly={1:false,2:false}, waitTimers={};\n  const old={toggle:toggleDeck,cue:cueDeck,nudge:nudgeDeck,tempo:updateDeckTempo,load:loadTrackObjectToFreeDeck,channel:updateChannelGain,cross:updateCrossfader,knob:applyKnobValue};\n  function isRecording(n){return !!decks[n].track.url;}\n  function paint(n,on){\n    const d=decks[n],btn=document.getElementById('deck'+n+'-play-btn');\n    d.playing=on;btn.textContent=on?'❚❚':'▶';\n    btn.classList.toggle('bg-emerald-500/30',on);\n    btn.setAttribute('aria-label',(on?'Pause':'Play')+' deck '+n);\n  }\n  function stop(n){\n    tokens[n]++;clearTimeout(waitTimers[n]);\n    const d=decks[n],a=players[n];if(a&&!a.paused)a.pause();\n    clearInterval(d.timer);d.timer=null;paint(n,false);\n  }\n  function syncMix(n){\n    const d=decks[n],g=graphs[n],a=players[n];if(!a)return;\n    const level=Math.max(0,Math.min(1,getDeckOutputGain(n)));\n    if(!g){try{a.volume=level}catch(e){}return;}\n    g.gain.gain.value=level;\n    g.low.gain.value=12*(d.low-1);g.mid.gain.value=12*(d.mid-1);g.high.gain.value=12*(d.hi-1);\n    if(d.filter<.45){g.color.type='lowpass';g.color.frequency.value=180+d.filter/.45*16000}\n    else if(d.filter>.55){g.color.type='highpass';g.color.frequency.value=25+(d.filter-.55)/.45*3000}\n    else {g.color.type='allpass';g.color.frequency.value=1000;}\n  }\n  function connect(n,a){\n    if(graphs[n])return;\n    const ctx=getAudioCtx(),source=ctx.createMediaElementSource(a);\n    const low=ctx.createBiquadFilter();low.type='lowshelf';low.frequency.value=250;\n    const mid=ctx.createBiquadFilter();mid.type='peaking';mid.frequency.value=1100;mid.Q.value=.7;\n    const high=ctx.createBiquadFilter();high.type='highshelf';high.frequency.value=4500;\n    const color=ctx.createBiquadFilter(),gain=ctx.createGain();\n    source.connect(low).connect(mid).connect(high).connect(color).connect(gain).connect(ctx.destination);\n    graphs[n]={source,low,mid,high,color,gain};syncMix(n);\n  }\n  function discardPlayer(n){\n    const a=players[n],g=graphs[n];stop(n);delete players[n];delete graphs[n];\n    if(g){for(const node of Object.values(g)){try{node.disconnect()}catch(e){}}}\n    if(a){a.removeAttribute('src');a.load();a.remove();}\n  }\n  function getPlayer(n){\n    if(players[n])return players[n];\n    const a=document.createElement('audio');a.id='rink-deck-audio-'+n;a.preload='none';a.playsInline=true;\n    if(!nativeOnly[n])a.crossOrigin='anonymous';\n    a.setAttribute('aria-hidden','true');a.setAttribute('playsinline','');document.getElementById('booth').append(a);players[n]=a;\n    a.addEventListener('ended',()=>{if(players[n]===a&&isRecording(n))stop(n)});\n    a.addEventListener('playing',()=>{if(players[n]===a)clearTimeout(waitTimers[n]);});\n    a.addEventListener('error',()=>{if(players[n]===a&&isRecording(n)&&decks[n].playing&&a.getAttribute('src'))failOrFallback(n,a);});\n    return a;\n  }\n  function failOrFallback(n,a){\n    if(players[n]!==a||!decks[n].playing)return;\n    if(!nativeOnly[n]){\n      nativeOnly[n]=true;discardPlayer(n);startRecording(n);return;\n    }\n    stop(n);showToast('Deck '+n+' could not load audio. Check your connection and tap play to retry.');\n  }\n  function visualTick(n){\n    const d=decks[n],a=players[n];if(!d.playing||!a||a.paused||a.readyState<2)return;\n    d.angle=(d.angle+5*d.tempo)%360;d.step++;\n    const jog=document.getElementById('deck'+n+'-jog');if(jog)jog.style.transform='rotate('+d.angle+'deg)';\n    drawDeckWave(n);\n  }\n  function startRecording(n){\n    const d=decks[n];let a=getPlayer(n);\n    if(!nativeOnly[n]){\n      try{getAudioCtx();connect(n,a)}catch(e){nativeOnly[n]=true;discardPlayer(n);a=getPlayer(n);}\n    }\n    if(a.getAttribute('src')!==d.track.url||a.error){a.src=d.track.url;}\n    a.playbackRate=d.tempo;if('preservesPitch' in a)a.preservesPitch=true;\n    syncMix(n);\n    if(a.ended)a.currentTime=0;\n    const token=++tokens[n];paint(n,true);\n    document.getElementById('nav-genre-label').textContent=d.track.name;\n    clearInterval(d.timer);d.timer=setInterval(()=>visualTick(n),70);\n    clearTimeout(waitTimers[n]);waitTimers[n]=setTimeout(()=>{if(tokens[n]===token&&a.readyState<2)showToast('Deck '+n+' is buffering audio…');},2500);\n    a.play().then(()=>{\n      if(tokens[n]!==token||nativeOnly[n]||!audioCtx)return;\n      if(audioCtx.state!=='running'){\n        audioCtx.resume().catch(()=>{});\n        setTimeout(()=>{if(tokens[n]===token&&audioCtx.state!=='running')failOrFallback(n,a);},1800);\n      }\n    }).catch(e=>{\n      if(tokens[n]!==token||players[n]!==a)return;\n      if(e.name==='NotAllowedError'){stop(n);showToast('Tap the deck play button again to enable audio.');return;}\n      failOrFallback(n,a);\n    });\n  }\n  toggleDeck=function(n){\n    if(!isRecording(n))return old.toggle(n);\n    if(decks[n].playing){stop(n);return;}\n    startRecording(n);\n  };\n  cueDeck=function(n){if(isRecording(n)&&players[n]&&players[n].readyState>0)players[n].currentTime=0;return old.cue(n)};\n  nudgeDeck=function(n){const a=players[n];if(isRecording(n)&&a&&a.readyState>0&&Number.isFinite(a.duration))a.currentTime=Math.min(a.duration,a.currentTime+.15);return old.nudge(n)};\n  updateDeckTempo=function(n,val){\n    if(!isRecording(n))return old.tempo(n,val);\n    const d=decks[n];d.tempo=Number(val);const a=players[n];if(a)a.playbackRate=d.tempo;\n    const pct=(d.tempo-1)*100;document.getElementById('deck'+n+'-tempo-val').textContent=(pct>0?'+':'')+pct.toFixed(1)+'%';\n  };\n  loadTrackObjectToFreeDeck=function(track){\n    const n=!decks[1].playing?1:(!decks[2].playing?2:1);\n    if(isRecording(n)){stop(n);const a=players[n];if(a){a.removeAttribute('src');a.load();}}\n    return old.load(track);\n  };\n  updateChannelGain=function(n,val){old.channel(n,val);syncMix(n)};\n  updateCrossfader=function(val){old.cross(val);syncMix(1);syncMix(2)};\n  applyKnobValue=function(knob,val){old.knob(knob,val);syncMix(1);syncMix(2)};\n  for(const n of [1,2]){\n    const t=recordings[n];decks[n].track=t;\n    document.getElementById('deck'+n+'-title').textContent=t.name;\n    document.getElementById('deck'+n+'-sub').textContent=t.sub;\n    document.getElementById('deck'+n+'-bpm').textContent=t.duration+' • REMIX';\n    paint(n,false);\n  }\n})();\n</script>\n";
  replaceOnce('</body>', recordingScript + '</body>');
}

// The retired DAW section no longer exists; retain only the two mixer decks in the master meter.
replaceOnce('decks[1].playing || decks[2].playing || dawPlaying', 'decks[1].playing || decks[2].playing');

// Replace mouse-only knob dragging with touch/pointer control and a turning-hand cue.
const knobInitPattern = /function initKnobs\(\) \{[\s\S]*?(?=\n    function resetKnob\()/;
if (!knobInitPattern.test(html)) throw new Error('Missing mixer knob controls');
html = html.replace(knobInitPattern, "function initKnobs() {\n      document.querySelectorAll('#booth .knob-ring').forEach(knob => {\n        const [deck,kind]=knob.dataset.knob.split('-');\n        knob.tabIndex=0;\n        knob.setAttribute('role','slider');\n        knob.setAttribute('aria-label','Channel '+deck.slice(1)+' '+(kind==='filter'?'Color':kind.toUpperCase()));\n        knob.setAttribute('aria-valuemin','0');\n        knob.setAttribute('aria-valuemax','100');\n        knob.setAttribute('aria-orientation','horizontal');\n        const hand=document.createElement('span');\n        hand.className='rink-knob-hand';\n        hand.setAttribute('aria-hidden','true');\n        hand.textContent='🤏';\n        knob.append(hand);\n        updateKnobVisual(knob,Number(knob.dataset.val));\n        let drag=null,hideTimer=null;\n        const showHand=()=>{clearTimeout(hideTimer);knob.classList.add('rink-knob-active')};\n        const hideHand=()=>{clearTimeout(hideTimer);hideTimer=setTimeout(()=>knob.classList.remove('rink-knob-active'),180)};\n        const change=delta=>applyKnobValue(knob,Math.max(0,Math.min(1,Number(knob.dataset.val)+delta)));\n        knob.addEventListener('pointerdown',e=>{\n          if(e.button!==0||drag)return;\n          e.preventDefault();\n          knob.focus({preventScroll:true});\n          drag={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null};\n          try{knob.setPointerCapture(e.pointerId)}catch(err){}\n          showHand();\n        });\n        knob.addEventListener('pointermove',e=>{\n          if(!drag||drag.id!==e.pointerId)return;\n          const dx=e.clientX-drag.x,dy=e.clientY-drag.y;\n          if(!drag.axis){\n            if(Math.max(Math.abs(dx),Math.abs(dy))<3)return;\n            drag.axis=Math.abs(dx)>=Math.abs(dy)?'x':'y';\n          }\n          e.preventDefault();\n          // Dragging right increases the value (clockwise); left decreases it (counter-clockwise).\n          // Vertical dragging is also supported: up increases and down decreases.\n          change((drag.axis==='x'?dx:-dy)/140);\n          drag.x=e.clientX;drag.y=e.clientY;\n        });\n        const end=e=>{\n          if(!drag||drag.id!==e.pointerId)return;\n          drag=null;hideHand();\n          if(knob.hasPointerCapture(e.pointerId))knob.releasePointerCapture(e.pointerId);\n        };\n        knob.addEventListener('pointerup',end);\n        knob.addEventListener('pointercancel',end);\n        knob.addEventListener('lostpointercapture',end);\n        knob.addEventListener('keydown',e=>{\n          const deltas={ArrowLeft:-.035,ArrowDown:-.035,ArrowRight:.035,ArrowUp:.035,PageDown:-.1,PageUp:.1};\n          if(e.key==='Home'||e.key==='End'){e.preventDefault();applyKnobValue(knob,e.key==='Home'?0:1);}\n          else if(Object.prototype.hasOwnProperty.call(deltas,e.key)){e.preventDefault();change(deltas[e.key]);}\n          else return;\n          showHand();hideHand();\n        });\n        knob.addEventListener('blur',()=>{if(!drag)hideHand()});\n      });\n    }\n    ");
replaceOnce('knob.dataset.val = val;', 'knob.dataset.val = val;\n      knob.setAttribute(\'aria-valuenow\', String(Math.round(val * 100)));\n      knob.style.setProperty(\'--rink-knob-angle\', ((val - 0.5) * 260) + \'deg\');');
replaceOnce('</head>', "<style id=\"rink-knob-interaction\">\n#booth .knob-ring{touch-action:none;cursor:grab;overflow:visible;isolation:isolate}\n#booth .knob-ring.rink-knob-active{cursor:grabbing;z-index:2;box-shadow:0 0 0 2px rgba(244,63,94,.38),0 0 14px rgba(244,63,94,.32)}\n#booth .knob-ring:focus-visible{outline:2px solid #f43f5e;outline-offset:4px}\n#booth .rink-knob-hand{position:absolute;left:50%;top:50%;width:0;height:0;z-index:4;pointer-events:none;user-select:none;opacity:0;transform:rotate(var(--rink-knob-angle,0deg));transition:opacity .16s ease}\n#booth .rink-knob-hand::before{content:'';position:absolute;width:2px;height:2px;left:0;top:0}\n#booth .rink-knob-hand{font-size:0}\n#booth .rink-knob-hand::after{content:'🤏';position:absolute;left:5px;top:-30px;width:33px;height:33px;font-size:29px;line-height:33px;transform:rotate(12deg);filter:drop-shadow(0 2px 4px #000)}\n#booth .knob-ring.rink-knob-active .rink-knob-hand{opacity:1}\n#booth #crossfader,#booth #ch1-fader,#booth #ch2-fader{direction:ltr}\n@media(prefers-reduced-motion:reduce){#booth .rink-knob-hand{transition:none}}\n</style>\n" + '</head>');
// Wider layouts for large desktop and ultra-wide screens.
replaceOnce('</head>', "<style id=\"rink-wide-screen\">\n/* Match the full-width discography without changing narrow/tablet layouts. */\n@media (min-width:1280px) {\n  #achievements>div,#booth>div,#bollygram .bolly-shell{\n    width:96%!important; max-width:none!important; margin-inline:auto;\n    padding-inline:0!important; min-width:0; box-sizing:border-box;\n  }\n  #achievements .display-title,#booth h2,#bollygram .bolly-heading h2{\n    font-size:clamp(3.5rem,4.2vw,6.5rem);line-height:1.04;\n  }\n  #achievements .ach-row{\n    --ach-gap:clamp(14px,1.25vw,30px);\n    width:100%;gap:var(--ach-gap);\n    grid-auto-columns:calc((100% - 3 * var(--ach-gap)) / 4);\n    scroll-padding-inline:0;\n  }\n  #achievements .ach-card img{\n    height:clamp(280px,21vw,520px);object-fit:contain;\n  }\n  #achievements .achievement-caption strong{font-size:clamp(1rem,1.1vw,1.5rem)}\n  #achievements .achievement-description{font-size:clamp(.85rem,.88vw,1.12rem)}\n  #booth #mixer-carousel{\n    gap:clamp(16px,1.35vw,34px);\n    grid-template-columns:minmax(0,1fr) minmax(0,1.06fr) minmax(0,1fr)!important;\n    width:100%;max-width:none;\n  }\n  #booth #mixer-carousel>div{\n    padding:clamp(18px,1.55vw,40px);\n    gap:clamp(6px,.65vw,18px);\n  }\n  #booth #mixer-carousel>div>.gap-4{\n    grid-template-columns:minmax(48px,.72fr) minmax(0,1.85fr) minmax(54px,.86fr);\n    gap:clamp(8px,.9vw,24px);\n  }\n  #booth #mixer-carousel [id$=\"-jog\"]{max-width:clamp(160px,16vw,365px)}\n  #booth #mixer-carousel canvas{height:clamp(44px,3.4vw,88px)}\n  #booth #mixer-carousel [id$=\"-tempo\"]{max-width:clamp(60px,5vw,115px)}\n  #booth #mixer-carousel>div>.grid-cols-3{padding:clamp(10px,1vw,25px);gap:clamp(8px,1vw,24px)}\n  #booth #mixer-carousel>div>.grid-cols-3>div{gap:clamp(10px,.75vw,20px)}\n  #booth #mixer-carousel .knob-ring{\n    --rink-knob-size:clamp(40px,3.1vw,82px);\n    --rink-indicator-top:clamp(4px,.32vw,8px);\n    width:var(--rink-knob-size);height:var(--rink-knob-size);\n  }\n  #booth #mixer-carousel .knob-indicator{\n    top:var(--rink-indicator-top);height:clamp(11px,.94vw,22px);\n    width:clamp(2px,.15vw,4px);margin-left:calc(clamp(2px,.15vw,4px) / -2);\n    transform-origin:50% calc(var(--rink-knob-size) / 2 - var(--rink-indicator-top) - 1px);\n  }\n  #booth #mixer-carousel .rink-knob-hand::after{\n    top:calc(var(--rink-knob-size) / -2 - 12px);left:clamp(5px,.5vw,12px);\n    font-size:clamp(29px,2vw,44px);\n  }\n  #booth #mixer-carousel>div>.grid-cols-3>div:nth-child(2)>div{height:clamp(150px,13vw,330px)}\n  #booth #meter-l,#booth #meter-r{width:clamp(10px,.8vw,20px)}\n  #booth #mixer-carousel .font-mono-tech{font-size:clamp(10px,.8vw,17px)}\n  #booth #deck1-title,#booth #deck2-title{font-size:clamp(14px,1.2vw,24px)}\n  #booth #deck1-sub,#booth #deck2-sub{font-size:clamp(10px,.8vw,16px)}\n  #booth #deck1-play-btn,#booth #deck2-play-btn{width:clamp(48px,3.7vw,86px);height:clamp(48px,3.7vw,86px)}\n  #booth .genre-pill{font-size:clamp(12px,.86vw,17px);padding:clamp(8px,.6vw,13px) clamp(14px,1vw,24px)}\n  #bollygram .bolly-player{\n    grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);\n    width:100%;min-height:clamp(380px,28vw,720px);\n    padding:clamp(32px,3.1vw,80px);gap:clamp(32px,4vw,100px);\n  }\n  #bollygram .bolly-art{max-width:clamp(480px,31vw,680px)}\n  #bollygram .bolly-controls{gap:clamp(24px,2.2vw,50px)}\n  #bollygram #bolly-track{font-size:clamp(44px,4vw,98px)}\n  #bollygram .bolly-track-wrap{min-height:clamp(130px,10vw,260px)}\n  #bollygram .bolly-edition,#bollygram .bolly-status,#bollygram .bolly-progress>div{font-size:clamp(12px,.87vw,18px)}\n  #bollygram .bolly-buttons button{width:clamp(48px,3.1vw,78px);height:clamp(48px,3.1vw,78px)}\n  #bollygram .bolly-buttons button#bolly-play{width:clamp(66px,4.3vw,106px);height:clamp(66px,4.3vw,106px)}\n}\n/* Ultra-wide awards remain a single navigable row; show more originals without duplicating cards. */\n@media (min-width:2400px) {\n  #achievements #awards-carousel{grid-auto-columns:calc((100% - 4 * var(--ach-gap)) / 5)}\n}\n@media (min-width:3000px) {\n  #achievements #awards-carousel{grid-auto-columns:calc((100% - 5 * var(--ach-gap)) / 6)}\n}\n</style>\n" + '</head>');
fs.writeFileSync(path, html);
console.log('DJ RINK section updates applied');
