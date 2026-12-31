/* Native disclosure controls keep rider requirements available without visual clutter. */
(function(){
  'use strict';
  const equipment = [
    {qty:'2 units', images:[['cdj-3000.jpg','Pioneer DJ CDJ-3000','https://moogaudio.com/products/pioneer-dj-cdj-3000-professional-dj-multi-player']]},
    {qty:'1 unit · either model', images:[['djm-a9.jpg','Pioneer DJ DJM-A9','https://www.pioneerdj.com/zh-cn/product/dj-mixers/djm-a9/'],['djm-v10.jpg','Pioneer DJ DJM-V10','https://www.profesionaldj.es/pioneer-dj-djm-v10']]},
    {qty:'2 units', example:true, images:[['booth-monitors.jpg','Example stereo booth monitor pair','https://www.sweetwater.com/store/detail/1032CPair--genelec-1032c-sam-10-inch-powered-studio-monitor-pair']]},
    {qty:'1 unit', example:true, images:[['microphone.jpg','Example handheld dynamic microphone','https://www.lojaconstelacao.com.br/microfone-audio-technica-ae6100-hypercardioid-dinamico-de-mao-artist-elite-com-rejeicao-superior-de-feedback-pop-filter-integrado-e-alta-saida']]}
  ];
  // The three other tabs use illustrative images, not specific venues or providers.
  const scenes = {
    '02': [
      {qty:'Round trip',tile:0},
      {qty:'Airport · hotel · venue',tile:1},
      {qty:'Dedicated SUV',tile:2}
    ],
    '03': [
      {qty:'Private backstage',tile:3},
      {qty:'Water · juice · tea · coffee',tile:4},
      {qty:'2 clean towels',tile:5}
    ],
    '04': [
      {qty:'5-star hotel',tile:6},
      {qty:'Breakfast · post-show',tile:7},
      {qty:'Flexible check-in / out',tile:8}
    ]
  };
  const esc = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  window.renderTechnicalRider = function(panel,r){
    const technical=r.num==='01';
    const data=technical?equipment:scenes[r.num];
    if(!data) return;
    const cards = r.items.map(function(item,i){
      const e=data[i];
      if(!e) return '';
      const photos=technical?e.images.map(([file,alt])=>'<img src="./rider-equipment/'+esc(file)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">').join(''):'<div class="equipment-scene scene-'+e.tile+'" aria-hidden="true"></div>';
      const credits=technical?e.images.map(([,alt,url],j)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+(e.images.length>1?esc(alt)+' photo':'Image source')+'</a>').join(''):'';
      return '<details class="technical-equipment"><summary><div class="equipment-visual'+(technical?(e.images.length>1?' equipment-pair':''):' equipment-visual-scene')+'">'+photos+'</div><div class="equipment-caption"><div><strong>'+esc(item.label)+'</strong><span class="equipment-qty">'+esc(e.qty)+'</span></div><span class="equipment-chevron" aria-hidden="true"></span></div></summary><div class="equipment-specs"><p>'+esc(item.detail)+'</p>'+(e.example?'<p class="equipment-example">Example equipment shown; no specific model required.</p>':(!technical?'<p class="equipment-example">Illustrative image; actual arrangements follow the rider requirements.</p>':''))+'<div class="equipment-credit">'+credits+'</div></div></details>';
    }).join('');
    panel.innerHTML='<header class="technical-rider-heading"><span class="technical-rider-eyebrow font-mono-tech">'+esc(r.sub)+'</span><h3>'+esc(r.title)+'</h3><p>Hospitality &amp; technical specs apply to all domestic &amp; international bookings.</p></header><div class="technical-equipment-grid'+(technical?'':' rider-three-cards')+'" aria-label="'+esc(r.sub)+'">'+cards+'</div>';
  };
})();
