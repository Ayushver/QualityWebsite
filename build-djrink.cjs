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
fs.writeFileSync(path, html);
console.log('DJ RINK section updates applied');
