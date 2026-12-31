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
    <div class="grid md:grid-cols-2 gap-8 mt-10 items-center border border-[#e8a178]/30 rounded-2xl p-6 sm:p-12">
      <div><p class="font-mono-tech text-xs tracking-widest text-[#e8a178] mb-4">PAST EVENT / 21 NOV 2026</p>
      <h3 class="text-3xl sm:text-5xl font-bold mb-4">Girl Power — Roycee Kolkata</h3>
      <p class="text-[#c0a79d]">Hyatt Regency, Kolkata</p></div>
      <div><p class="text-lg text-[#c0a79d] mb-6">Future show dates will be announced through the official artist channels.</p>
      <a href="#booking" class="inline-block rounded-full border border-[#e8a178] px-6 py-3 text-[#e8a178] hover:bg-white/10">Book for your city</a>
      <a href="https://www.instagram.com/djrinkindia/" class="inline-block px-4 py-3 text-[#c0a79d]">Official updates</a></div>
    </div>
  </div>
</section>
`;
  replaceOnce('<section id="riders"', shows + '<section id="riders"');
  replaceOnce('<a href="#riders" class="hover:text-white transition-colors">RIDERS</a>', '<a href="#shows" class="hover:text-white transition-colors">SHOWS</a>\n          <a href="#riders" class="hover:text-white transition-colors">RIDERS</a>');
}
fs.writeFileSync(path, html);
console.log('DJ RINK section updates applied');
