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
  <div class="max-w-[1440px] mx-auto px-4 sm:px-8">
    <p class="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#e8a178] mb-4">Live performances</p>
    <h2 class="display-title">Girl Power <em>Live.</em></h2>
    <style>
    #shows .show-photo{animation:showReveal .9s ease both;transition:transform .5s ease}
    #shows .show-photo:hover{transform:scale(1.025)}
    #shows .show-clock{animation:showReveal .9s .15s ease both}
    @keyframes showReveal{from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
    @media(prefers-reduced-motion:reduce){#shows .show-photo,#shows .show-clock{animation:none;transition:none}}
    </style>
    <div class="grid md:grid-cols-2 gap-8 mt-10 items-center border border-[#e8a178]/30 rounded-2xl p-6 sm:p-12">
      <div><img src="./djrink-main-banner.webp" alt="DJ RINK performing — artist promotional image" class="show-photo w-full max-w-sm mx-auto rounded-xl border border-white/15" loading="lazy"><p class="text-xs text-[#c0a79d] mt-3 text-center">Artist promotional image</p></div>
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
fs.writeFileSync(path, html);
console.log('DJ RINK section updates applied');
