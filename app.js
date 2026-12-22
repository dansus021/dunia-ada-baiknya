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
].map(([topic,title,source,day,text,url],id)=>({topic,title,source,date:day+' Des 2026',text,url,id}));

const slides=[0,4,3,5];
let slide=0, filter='Semua', lastRandom=0, saved=[], timer;
try{ saved=JSON.parse(localStorage.getItem('dab-saved')||'[]').filter(i=>stories[i]); }catch{}
function photo(id){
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
  $('#dots').innerHTML=slides.map((id,i)=>`<button data-dot="${i}" aria-label="Pilihan ${i+1}" aria-pressed="${slide===i}"></button>`).join('');
}
function category(t){
  return `<button data-topic="${t}" aria-pressed="${filter===t}">${icon(topics[t])}${t}</button>`;
}
function renderFeed(){
  $('#filters').innerHTML=$('#topics').innerHTML=Object.keys(topics).map(category).join('');
  const list=filter==='Semua'?[1,2,3,6,5,4].map(i=>stories[i]):stories.filter(s=>s.topic===filter);
  $('#feed').innerHTML=list.map(s=>`<article>
    <button class="card" data-read="${s.id}">
      <div class="cover">${photo(s.id)}</div>
      <span class="tag" data-label="${s.topic}">${icon(topics[s.topic])}${s.topic}</span>
      <h3>${s.title}</h3>${meta(s)}
    </button>${saveButton(s.id)}</article>`).join('');
}
const videos=['Anak Camar Ini Disuapi Boneka','Pelangi Kembali ke Hutan','Bhutan Bebas Malaria','Emas Pencak Silat di Uzbekistan','Bintang Pertama di Galaksi Hebe','Bayi Okapi di London Zoo'];
const youtube=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent('Dunia Ada Baiknya '+q);
$('#channel').href=youtube('');
$('#shorts').innerHTML=videos.map((v,i)=>`<a target="_blank" rel="noopener" href="${youtube(v)}" title="Cari di YouTube">
  <div style="background-position:${i*20}% 0"><span>${icon('play')}</span></div>${v}</a>`).join('');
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
    <small>Ilustrasi AI · ${s.topic}</small>
    <h2 id="dialogTitle">${s.title}</h2>${meta(s)}<p>${s.text}</p>
    <div class="actions"><a class="blue pill" href="${s.url}" target="_blank" rel="noopener">Baca di sumber asli ${icon('out')}</a>${saveButton(id)}</div></div>`);
}
function results(list,empty){
  $('#results').innerHTML=list.map(s=>`<button class="row" data-read="${s.id}"><div class="cover">${photo(s.id)}</div><div>${s.title}${meta(s)}</div></button>`).join('')||`<p>${empty}</p>`;
}
function openPanel(name){
  if(name==='about'){
    modal(`<div class="info"><img src="assets/logo.svg" width="65" alt=""><h2 id="dialogTitle">Dunia Ada Baiknya</h2><p>Kami mengumpulkan kabar baik dari berbagai belahan dunia. Temukan cerita yang menarik buatmu, lalu baca liputan lengkapnya langsung di media asal.</p><p>Di versi pratinjau ini, cerita diambil dari arsip produksi kami. Gambar berita adalah ilustrasi AI. Kartu video membuka pencarian judul di YouTube.</p></div>`);
    return;
  }
  const search=name==='search';
  modal(`<div class="info"><h2 id="dialogTitle">${search?'Cari kabar':'Kabar tersimpan'}</h2>
    ${search?'<input type="search" placeholder="Coba cari penyu atau Kalimantan" aria-label="Kata kunci">':''}<div id="results"></div></div>`);
  if(search){
    const input=$('input');
    input.focus();
    input.oninput=()=>results(stories.filter(s=>Object.values(s).slice(0,5).join(' ').toLowerCase().includes(input.value.toLowerCase().trim())),'Belum ada kabar yang cocok. Coba kata lain.');
    input.oninput();
  }else results(saved.map(id=>stories[id]),'Belum ada kabar tersimpan. Tekan ikon penanda di foto untuk menyimpan cerita.');
}
function toggleSave(id){
  const has=saved.includes(id);
  saved=has?saved.filter(i=>i!==id):[id,...saved];
  try{ localStorage.setItem('dab-saved',JSON.stringify(saved)); }catch{}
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
  if(d.topic){
    const jump=b.closest('#topics');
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
  if(b.getAttribute('href')==='#beranda'){filter='Semua';slide=0;renderHero();renderFeed()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menus()});
renderHero();
renderFeed();
