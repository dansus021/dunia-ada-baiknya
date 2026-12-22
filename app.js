const $ = s => document.querySelector(s);
const icons = {
  search:'M20.8 20.8l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  bookmark:'M5.2 21V5a2 2 0 0 1 2-2h9.6a2 2 0 0 1 2 2v16L12 16.5Z',
  down:'M6 9l6 6 6-6', left:'M15 5l-7 7 7 7', right:'M9 5l7 7-7 7',
  shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.5 5-3.5M14 9c1.5-2 2.5-3 4-3h3m-3-3 3 3-3 3',
  menu:'M3 6h18M3 12h18M3 18h18',close:'M6 6l12 12M18 6 6 18',
  out:'M5 19 19 5H7m12 0v12', arrow:'M3 12h18m-7-7 7 7-7 7',
  star:'M12 2l3.1 6.5 7 .9-5.1 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5.1-5 7-.9Z',
  sun:'M2 16h20M6 16a6 6 0 1 1 12 0M12 3v3M4 6l2 2m14-2-2 2M1 11l2 1m20-1-2 1M5 20h14',
  leaf:'M20 3C16 7 3 2 4 14c.6 9 20 10 16-11ZM3 21l11-10',
  heart:'M12 21 3.8 13C-2 6.5 6.5-.8 12 6.4 17.5-.8 26 6.5 20.2 13Z',
  paw:'M7 13q5-7 10 0c5 5 2 9-2 8q-3-1-6 0c-4 1-7-3-2-8ZM4 7a1.6 2.2 0 1 0 .01 0M9 2a1.6 2.4 0 1 0 .01 0M15 2a1.6 2.4 0 1 0 .01 0M20 7a1.6 2.2 0 1 0 .01 0',
  science:'M8 3h8M10 3v6L3 20q-.5 1 1 1h16q1.5 0 1-1L14 9V3M7 14h10',
  all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  youtube:'M12 4Q3 4 2 6T1 12t1 6 10 2 10-2 1-6-1-6-10-2ZM10 9v6l5-3Z',
  pause:'M8 5v14M16 5v14',
  play:'M7 4v16l13-8Z', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2'
};
function icon(name){
  const solid=['youtube','star','play'].includes(name);
  return `<svg class="i ${name}" aria-hidden="true" viewBox="0 0 24 24" fill="${solid?'currentColor':'none'}" fill-rule="evenodd" stroke="currentColor" stroke-width="${solid?1:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));

const topics={Semua:'all',Kebaikan:'heart',Bumi:'leaf',Satwa:'paw',Sains:'science',Inspirasi:'star'};
const stories=[
  ['Satwa','Setelah 13 Tahun, Pelangi Akhirnya Pulang ke Hutan Kalimantan','ANTARA',18,'Pelangi pernah hidup di dalam kandang burung. Setelah 13 tahun menjalani rehabilitasi, ia dan lima orangutan lainnya kembali ke Taman Nasional Bukit Baka Bukit Raya di Kalimantan.','https://kalbar.antaranews.com/berita/728441/91-orangutan-kembali-liar-di-taman-nasional-bukit-raya'],
  ['Bumi','Pantai Dipulihkan, Enam Juta Tukik Tambahan Berhasil Mencapai Laut','Pemerintah Queensland',17,'Di Pulau Raine, Australia, tim konservasi menata ulang pasir pantai dan memasang pagar pengaman. Sejak program dimulai pada 2014, diperkirakan ada enam juta tukik tambahan yang berhasil mencapai laut.','https://statements.qld.gov.au/statements/106670'],
  ['Inspirasi','Anak Muda Maasai Kini Adu Keberanian Lewat Olahraga','Big Life Foundation',15,'Di Kimana, Kenya, komunitas Maasai menggelar kompetisi olahraga sebagai alternatif tradisi berburu singa. Lebih dari dua ribu orang hadir di ajang kedelapan ini.','https://biglife.org/program-updates/big-life-news/the-2026-maasai-olympics-champions-rombo'],
  ['Sains','Teleskop James Webb Temukan Petunjuk tentang Bintang Pertama di Alam Semesta','NASA',18,'Cahaya dari galaksi Hebe membawa petunjuk tentang kemungkinan adanya bintang generasi pertama. Kita melihat galaksi itu saat usia alam semesta baru sekitar 440 juta tahun.','https://science.nasa.gov/missions/webb/evidence-stacks-up-nasas-webb-details-some-of-first-stars-to-form/'],
  ['Bumi','Hampir 1.400 Donatur Patungan untuk Melindungi Tiga Hutan di Lithuania','TASR',8,'Dalam sebulan, warga dan pelaku usaha mengumpulkan lebih dari 151 ribu euro. Dananya cukup untuk membeli tiga kawasan hutan agar pohonnya bisa terus tumbuh tanpa ditebang.','https://www.teraz.sk/import/aktivisti-v-litve-rozsiruju-lesy-so-st/1013824-clanok.html'],
  ['Kebaikan','Hujan Boneka di Arena Hoki Jadi Hadiah untuk Anak-Anak di Rumah Sakit','South Eastern Health Trust',15,'Suporter Belfast Giants melempar ribuan boneka ke lapangan es. Para pemain kemudian membawanya ke rumah sakit untuk dibagikan kepada anak-anak yang sedang dirawat.','https://setrust.hscni.net/teddy-bear-hugs-and-giant-smiles-light-up-ulster-hospitals-childrens-wards/'],
  ['Satwa','Kenalan dengan Tai, Bayi Okapi Pertama di London Zoo Sejak 2020','London Zoo',17,'Baru beberapa menit lahir, Tai sudah mencoba berdiri dan berjalan. Induknya mengandung selama lebih dari empat belas bulan.','https://www.londonzoo.org/zoo-stories/news/london-zoo-welcomes-endangered-okapi-calf-just-time-christmas']
].map(([topic,title,source,day,text,url],id)=>({topic,title,source,date:day+' Des 2026',published:Date.UTC(2026,11,day),text,url,id}));

const slides=[0,4,3,5];
let limit=6;
const archiveSize=stories.length;
let savedUrls=[];
let slide=0, filter='Semua', lastRandom=0, saved=[], timer;
try{
  savedUrls=JSON.parse(localStorage.getItem('dab-saved')||'[]').map(x=>typeof x==='number'?stories[x]?.url:x).filter(x=>typeof x==='string');
}catch{}
function restoreSaved(){
  saved=savedUrls.map(url=>stories.findIndex(s=>s.url===url)).filter(i=>i>=0);
}
restoreSaved();
function photo(id){
  if(id>=archiveSize){
    const topic=stories[id].topic;
    const motif=topic==='Sains'&&/bintang|galaksi|teleskop/i.test(stories[id].title)?3:null;
    if(motif)return photo(motif);
    return `<div class="photo motif" data-label="${topic}" aria-hidden="true">${icon(topics[topic])}</div>`;
  }
  const x=(id-1)%2*100, y=Math.floor((id-1)/2)*50;
  return `<div class="photo ${id?'sheet':'forest'}" style="--x:${x}%;--y:${y}%" aria-hidden="true"></div>`;
}
function saveButton(id){
  return `<button class="round save" data-save="${id}" aria-label="Simpan kabar" aria-pressed="${saved.includes(id)}">${icon('bookmark')}</button>`;
}
function meta(s){
  return `<div class="meta">${s.source}<b>·</b>${s.date}</div>`;
}
function renderHero(){
  const s=stories[slides[slide]];
  $('#feature').innerHTML=photo(s.id)+`<div class="copy">
    <span class="badge">${icon('star')}Kabar Pilihan</span>
    <h1><button data-read="${s.id}">${s.title}</button></h1>
    ${meta(s)}
    <div class="actions"><button class="pill read" data-read="${s.id}">Baca Cerita ${icon('arrow')}</button>${saveButton(s.id)}</div>
  </div>`;
  if(!motion.matches)$('#feature').animate([{opacity:.55,transform:'translateX(12px)'},{opacity:1,transform:'none'}],{duration:360,easing:'ease-out'});
  $('#dots').innerHTML=slides.map((id,i)=>`<button data-dot="${i}" aria-label="Pilihan ${i+1}" aria-pressed="${slide===i}"></button>`).join('');
}
function category(t){
  return `<button data-topic="${t}" aria-pressed="${filter===t}">${icon(topics[t])}${t}</button>`;
}
function renderFeed(){
  $('#filters').innerHTML=$('#topics').innerHTML=Object.keys(topics).map(category).join('');
  const list=stories.filter(s=>filter==='Semua'?s.id!==0:s.topic===filter)
    .sort((a,b)=>b.published-a.published);
  $('#more').hidden=list.length<=limit;
  $('#feed').innerHTML=list.slice(0,limit).map(s=>`<article>
    <button class="card" data-read="${s.id}">
      <div class="cover">${photo(s.id)}</div>
      <span class="tag" data-label="${s.topic}">${icon(topics[s.topic])}${s.topic}</span>
      <h3>${s.title}</h3>${meta(s)}
    </button>${saveButton(s.id)}</article>`).join('');
}
const videos=[
  ['man1_V9ak78','Anak Burung Ini Dibesarkan oleh Boneka!'],
  ['ifiXN7SE868','Tiga Ular Derik Langka Dilepas ke Habitat Asalnya'],
  ['i2Pf9w_HgF0','Dua Anak Bongo Lahir Sehari Berselang di Florida'],
  ['_tHKVKaJXEQ','Uji Fase 3 Terapi Limfoma Tanpa Kemoterapi'],
  ['raEQIKkPyqk','Nelayan Enam Negara Rancang Perikanan Berkelanjutan'],
  ['Ofp2cn1tfKo','Jejak Berang-Berang di 93% Lokasi Survei Wales'],
  ['c9rAnWbUb1g','1.398 Donatur Patungan untuk Tiga Hutan di Lithuania'],
  ['b4L5TGJXuws','Dua Refugia Baru Lindungi Pantanal'],
  ['UKonKzJ3gm4','Albatros Wisdom Kembali ke Midway'],
  ['0j6e40pTV7M','506 Kura-Kura Raksasa Kembali ke Galápagos'],
  ['3SriLZskGSc','Tara Iti 23 Tahun Jadi Ayah Lagi'],
  ['_9PA-T7ciwE','Kolam Renang Dihangatkan dengan Panas dari Udara'],
  ['fHVsptlPuto','Lumba-Lumba Makin Sering Terlihat di Skotlandia'],
  ['qCKPMQX_9i0','Jembatan Satwa Terbesar di Dunia Dibuka di California'],
  ['mO3Spjz8Bu4','Singa Laut Hamil Tidur di Kafe Selandia Baru'],
  ['miCpZonJ58Q','Jumlah Kākā Betina Hampir Menyamai Jantannya'],
  ['wKdk0shNa7U','Foto Pertama Teleskop Roman'],
  ['cuWUWw3kGGE','Beruang Kutub Melahirkan Tiga Anak Sekaligus'],
  ['bEIcs9vl4KQ','Suaka Satwa Australia Bertambah 129 Ribu Hektare'],
  ['4UeECikcUvI','Katak Langka Kembali ke Lahan Basah'],
  ['Ixdrr0EL2Mo','Badak Putih Generasi Keenam Lahir di Luar Afrika'],
  ['rTC1CJmx4rM','Populasi Paus Sei Diperkirakan Naik Tiga Kali Lipat'],
  ['GhjHRf_001g','Brasil Petakan 262 Ribu Hektare Lahan yang Dipulihkan'],
  ['NIE9z9qeDcs','Mahasiswa Kanada Buka Ruang Kampus untuk Belajar'],
  ['aEmo6-8Ao7k','Kawah Sebesar Stadion di Asteroid'],
  ['tKBHnOw5v-4','Lima Baobab Ditanam Kembali di Afrika Selatan'],
  ['DdmvgCTQgdQ','Kotak Penyelamat di Dua Pantai Australia'],
  ['8WhhH925Qag','Perpustakaan yang Rusak karena Gempa Buka Lagi'],
  ['nabL_pSVzjI','Tujuh Orangutan Kalimantan Kembali ke Hutan'],
  ['80V8c49RwGE','Dua Anak Harimau Terekam Kamera Hutan Thailand'],
  ['2qWSjf-JbyU','Bayi Penguin Langka Menetas Berkat Inseminasi Buatan']
];
const rail=$('#shorts');
function renderVideos(){
rail.innerHTML=videos.map(([id,title],i)=>`<button data-video="${i}" aria-label="Putar ${title}">
  <div><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg"><span>${icon('play')}</span></div>${title}</button>`).join('');
}
renderVideos();
function playShort(index){
  const [id,title]=videos[index];
  modal(`<div class="player">
    <h2 id="dialogTitle">${title}</h2>
    <iframe title="${title}" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <div class="videoTools">
      <button class="icon" data-video="${(index+videos.length-1)%videos.length}" aria-label="Putar sebelumnya">${icon('left')}</button>
      <a href="https://www.youtube.com/shorts/${id}" target="_blank" rel="noopener">Buka di YouTube ${icon('out')}</a>
      <button class="icon" data-video="${(index+1)%videos.length}" aria-label="Putar berikutnya">${icon('right')}</button>
    </div></div>`);
}
function moveShorts(direction){
  const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
  const end=rail.scrollWidth-rail.clientWidth;
  let left=(Math.round(rail.scrollLeft/step)+direction)*step;
  if(direction>0 && rail.scrollLeft>=end-2)left=0;
  if(direction<0 && rail.scrollLeft<2)left=end;
  rail.scrollTo({left,behavior:motion.matches?'instant':'smooth'});
}

const motion=matchMedia('(prefers-reduced-motion: reduce)');
function carousel(area,toggle,label,advance){
  let paused=motion.matches, visible=false, touching=false, timeout;
  function schedule(){
    clearTimeout(timeout);
    if(paused||!visible||touching||document.hidden||dialog.open)return;
    timeout=setTimeout(()=>{
      if(!area.querySelector(':focus-visible') || document.activeElement===toggle)advance();
      schedule();
    },7000);
  }
  function update(){
    const action=(paused?'Lanjutkan':'Jeda')+' slide '+label;
    toggle.title=action;
    toggle.setAttribute('aria-label',action);
    toggle.innerHTML=icon(paused?'play':'pause');
    if(area.id==='hero')$('#feature').setAttribute('aria-live',paused?'polite':'off');
    schedule();
  }
  toggle.onclick=()=>{paused=!paused;update()};
  motion.addEventListener('change',()=>{paused=motion.matches;update()});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    schedule();
  }).observe(area);
  area.addEventListener('pointerdown',()=>{touching=true;schedule()});
  const release=()=>{if(touching){touching=false;schedule()}};
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  area.addEventListener('click',schedule);
  area.addEventListener('scroll',schedule,true);
  document.addEventListener('visibilitychange',schedule);
  new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']});
  update();
}
const dialog=$('dialog');
function modal(html){
  $('#body').innerHTML=html;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('.close').focus();
}
function detail(id){
  const s=stories[id];
  modal(`<div class="cover">${photo(id)}</div><div class="info">
    <small>${id>=archiveSize?'Ringkasan AI':'Ilustrasi AI'} · ${s.topic}</small>
    <h2 id="dialogTitle">${s.title}</h2>${meta(s)}<p>${s.text}</p>
    <div class="actions"><a class="blue pill" href="${s.url}" target="_blank" rel="noopener">Baca di sumber asli ${icon('out')}</a>${saveButton(id)}</div></div>`);
}
function results(list,empty){
  $('#results').innerHTML=list.map(s=>`<button class="row" data-read="${s.id}"><div class="cover">${photo(s.id)}</div><div>${s.title}${meta(s)}</div></button>`).join('')||`<p>${empty}</p>`;
}
function openPanel(name){
  if(name==='about'){
    modal(`<div class="info"><img src="assets/logo.svg" width="65" alt=""><h2 id="dialogTitle">Dunia Ada Baiknya</h2><p>Kami mengumpulkan kabar baik dari berbagai belahan dunia. Temukan cerita yang menarik buatmu, lalu baca liputan lengkapnya langsung di media asal.</p><p>Setiap jam, sistem kami memeriksa umpan berita dan Shorts terbaru. AI membantu memilih dan meringkas kabar. Buka sumber asli untuk memeriksa detailnya. Gambar dan ikon adalah ilustrasi. Shorts dari channel Dunia Ada Baiknya bisa ditonton langsung di sini.</p></div>`);
    return;
  }
  const search=name==='search';
  modal(`<div class="info"><h2 id="dialogTitle">${search?'Cari kabar':'Kabar tersimpan'}</h2>
    ${search?'<input type="search" placeholder="Coba cari penyu atau Kalimantan" aria-label="Kata kunci">':''}<div id="results"></div></div>`);
  if(search){
    const input=$('input');
    input.focus();
    input.oninput=()=>results(stories.filter(s=>[s.title,s.text,s.topic,s.source,s.date].join(' ').toLowerCase().includes(input.value.toLowerCase().trim())),'Belum ada kabar yang cocok. Coba kata lain.');
    input.oninput();
  }else results(saved.map(id=>stories[id]),'Belum ada kabar tersimpan. Tekan ikon penanda di foto untuk menyimpan cerita.');
}
function toggleSave(id){
  const has=saved.includes(id);
  saved=has?saved.filter(i=>i!==id):[id,...saved];
  savedUrls=has?savedUrls.filter(url=>url!==stories[id].url):[stories[id].url,...savedUrls];
  try{ localStorage.setItem('dab-saved',JSON.stringify(savedUrls)); }catch{}
  document.querySelectorAll('[data-save="'+id+'"]').forEach(b=>b.setAttribute('aria-pressed',!has));
  $('#toast').textContent=has?'Dihapus dari simpanan':'Kabar tersimpan';
  clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').textContent='',1900);
}
function menus(nav=false,topics=false){
  $('#nav').classList.toggle('visible',nav);
  $('#menu').setAttribute('aria-expanded',nav);
  $('#topics').hidden=!topics;
  $('#categories').setAttribute('aria-expanded',topics);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(b?.id==='menu')return menus(!$('#nav').classList.contains('visible'));
  if(b?.id==='categories')return menus(true,$('#topics').hidden);
  menus();
  if(e.target===dialog||b?.classList.contains('close'))return dialog.close();
  if(!b)return;
  const d=b.dataset;
  if(d.step||d.dot){
    slide=d.dot?+d.dot:(slide+slides.length+Number(d.step))%slides.length;
    renderHero();
    if(d.dot)$('#dots [aria-pressed=true]').focus({preventScroll:true});
  }
  if(d.video!==undefined)playShort(+d.video);
  if(d.topic){
    const jump=b.closest('#topics');
    limit=6;
    filter=d.topic;
    renderFeed();
    if(jump)$('#kabar').scrollIntoView();
    $('#filters [aria-pressed=true]').focus({preventScroll:true});
  }
  if(d.read)detail(+d.read);
  if(d.save)toggleSave(+d.save);
  if(d.open)openPanel(d.open);
  if(b.id==='shuffle'){
    lastRandom=(lastRandom+1+Math.floor(Math.random()*(stories.length-1)))%stories.length;
    detail(lastRandom);
  }
  if(b.getAttribute('href')==='#beranda'){filter='Semua';limit=6;slide=0;renderHero();renderFeed()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menus()});
renderHero();
renderFeed();
dialog.addEventListener('close',()=>{ if(!dialog.open)$('#body').replaceChildren() });
$('#prevShort').onclick=()=>moveShorts(-1);
$('#nextShort').onclick=()=>moveShorts(1);
carousel($('#hero'),$('#heroToggle'),'kabar',()=>{
  slide=(slide+1)%slides.length;
  renderHero();
});
carousel($('#video'),$('#shortsToggle'),'Shorts',()=>moveShorts(1));
$('#more').onclick=()=>{limit+=6;renderFeed()};
function escapeHTML(value){
  return value.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
}
const publishers={'www.nasa.gov':'NASA','www.antaranews.com':'ANTARA','www.goodnewsnetwork.org':'Good News Network'};
const originals=videos.slice();
const formatDate=new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Jakarta'});
function applyFeed(data){
  const valid=[];
  for(const row of data.news.slice(0,80)){
    if(!row||!['title','text','url','topic','published'].every(key=>typeof row[key]==='string'))continue;
    if(!Object.hasOwn(topics,row.topic)||row.topic==='Semua'||!Number.isFinite(Date.parse(row.published)))continue;
    let url;
    try{url=new URL(row.url)}catch{continue}
    if(url.protocol!=='https:'||url.username||url.password||url.port||!Object.hasOwn(publishers,url.hostname))continue;
    valid.push({title:escapeHTML(row.title),text:escapeHTML(row.text),url:escapeHTML(url.href),
      source:publishers[url.hostname],published:Date.parse(row.published),date:formatDate.format(new Date(row.published)),topic:row.topic,id:archiveSize+valid.length});
  }
  stories.splice(archiveSize,Infinity,...valid);
  const seen=new Set();
  const next=[];
  for(const v of [...data.videos,...originals]){
    if(!Array.isArray(v)||typeof v[0]!=='string'||!/^[\w-]{11}$/.test(v[0])||typeof v[1]!=='string'||seen.has(v[0]))continue;
    seen.add(v[0]);
    next.push([v[0],escapeHTML(v[1])]);
  }
  videos.splice(0,Infinity,...next);
  renderVideos();
  restoreSaved();
  renderFeed();
}
async function refresh(){
  const endpoint=location.hostname==='dansus021.github.io'||location.protocol==='file:'?'https://dab-curator.kelompokseni.workers.dev/feed.json':'./feed.json';
  try{
    const response=await fetch(endpoint,{cache:'no-cache',signal:AbortSignal.timeout(12000)});
    if(!response.ok)return;
    const data=await response.json();
    if(!Array.isArray(data.news)||!Array.isArray(data.videos))return;
    if(dialog.open)dialog.addEventListener('close',()=>applyFeed(data),{once:true});
    else applyFeed(data);
  }catch{ /* Keep the current stories and the original Shorts if offline. */ }
}
refresh();
setInterval(()=>{if(!document.hidden&&!dialog.open)refresh()},3600000);
