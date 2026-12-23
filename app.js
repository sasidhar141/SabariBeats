import { songs } from './songs.js';
const paths = {
 home:'<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 bookmark:'<path d="M6 3.5h12v17l-6-4-6 4z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 left:'<path d="m15 5-7 7 7 7"/>',
 right:'<path d="m9 5 7 7-7 7"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 moon:'<path d="M19 15A8.5 8.5 0 0 1 9 4a9 9 0 1 0 10 11Z"/><path d="m17 3 .7 2.3L20 6l-2.3.7L17 9l-.7-2.3L14 6l2.3-.7z"/>',
 mountain:'<path d="m2 19 7-12 4 7 3-5 6 10z"/><path d="m6 12 3 2 3-2M14 12l2 2 2-2"/>',
 flame:'<path d="M12 2c2 5 7 7 7 13a7 7 0 0 1-14 0c0-4 3-7 5-9 0 4 1 5 2 6 2-3 2-6 0-10Z"/>',
 lamp:'<path d="M3 14q9 4 18 0-2 6-9 6t-9-6Zm6 7h6M12 3c-4 5-4 7 0 9 4-2 4-4 0-9Z"/>',
 music:'<path d="M9 18V6l11-3v12M9 9l11-3"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="15" rx="3" ry="2"/>',
 share:'<path d="M12 15V3m-5 5 5-5 5 5M4 14v6h16v-6"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 check:'<path d="m4 12 5 5L20 6"/>'
};
const icon = (name, cls='') => '<svg class="icon '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||'')+'</svg>';
const categories = [
 {name:'All bhajans', icon:'music', color:0},
 {name:'Pilgrimage', icon:'mountain', color:3},
 {name:'Saranam', icon:'flame', color:4},
 {name:'Devotional songs', icon:'lamp', color:1},
 {name:'Audio', icon:'music', color:2}
];
const app = document.querySelector('#app');
let favorites = [];
try { favorites = JSON.parse(localStorage.getItem('sabari-favorites') || '[]'); if (!Array.isArray(favorites)) favorites=[]; } catch {}
let featureIndex=0, query='', language='te', size=0, currentRoute='', toastTimer;
const featured = [0,1,4,2];
const isFav = id => favorites.includes(id);
function saveFavorite(id) {
  favorites = isFav(id) ? favorites.filter(x=>x!==id) : [...favorites,id];
  try { localStorage.setItem('sabari-favorites', JSON.stringify(favorites)); } catch {}
  toast(isFav(id) ? 'Saved to favorites' : 'Removed from favorites');
}
function toast(message) {
  let el=document.querySelector('.toast');
  if (!el) { el=document.createElement('div'); el.className='toast'; el.setAttribute('role','status'); document.body.append(el); }
  el.textContent=message; el.classList.add('visible');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('visible'),2200);
}
function navLink(route,label,ico,active) {
 return '<a class="nav-link '+(active?'active':'')+'" href="#'+route+'" '+(active?'aria-current="page"':'')+'>'+icon(ico)+'<span>'+label+'</span></a>';
}
function header(active) {
 const links=navLink('library','Library','home',active==='library')+navLink('collections','Collections','grid',active==='collections')+navLink('saved','Favorites','bookmark',active==='saved');
 return '<header class="topbar"><div class="top-inner"><a class="brand" href="#library"><img src="./assets/logo.png" alt=""/><span><strong>Sabari Beats</strong><small>DEVOTIONAL LIBRARY</small></span></a><nav class="desktop-nav" aria-label="Main navigation">'+links+'</nav><button class="search-trigger" data-action="search" aria-label="Search bhajans">'+icon('search')+'<span>Search</span><kbd>/</kbd></button></div></header><nav class="bottom-nav" aria-label="Mobile navigation">'+links+'</nav>';
}
function medallion(cat, extra='') {
 return '<span class="medallion c'+cat.color+' '+extra+'"><span class="medallion-ring">'+icon(cat.icon)+'</span></span>';
}
function collectionsStrip() {
 return '<section class="collections-strip"><div class="section-head"><div><p class="eyebrow">EXPLORE BY THEME</p><h2>Collections</h2></div><a class="text-link" href="#collections">View all '+icon('arrow')+'</a></div><div class="collection-scroll">'+categories.map(c=>'<a class="collection-item" href="'+(c.name==='All bhajans'?'#library':'#collection/'+encodeURIComponent(c.name))+'">'+medallion(c)+'<span>'+c.name+'</span></a>').join('')+'</div></section>';
}
function hero() {
 const s=songs[featured[featureIndex]];
 const description=s.audio?'Listen to the devotional rendition.':'Explore the lyrics in Telugu, English and Tamil.';
 return '<section class="hero" aria-label="Featured prayer"><div class="hero-art" aria-hidden="true"></div><div class="hero-shade"></div><div class="hero-content"><div class="hero-label"><span class="spark">✦</span> FEATURED PRAYER</div><h1>'+s.title+'</h1><p>'+description+'</p><div class="hero-actions"><a class="primary-btn" href="#song/'+s.id+'">'+icon('music')+(s.audio?' Listen now ':' Read lyrics ')+icon('arrow')+'</a><button class="outline-btn '+(isFav(s.id)?'selected':'')+'" data-fav="'+s.id+'" aria-label="'+(isFav(s.id)?'Remove from favorites':'Save to favorites')+'">'+icon('bookmark')+'</button></div></div><div class="slide-controls"><span>0'+(featureIndex+1)+' <i>/</i> 0'+featured.length+'</span><button data-action="prev" aria-label="Previous featured prayer">'+icon('left')+'</button><button data-action="next" aria-label="Next featured prayer">'+icon('right')+'</button></div></section>';
}
function songRows(list) {
 if (!list.length) return '<div class="empty">'+icon('music')+'<h3>No bhajans found</h3><p>Try a different title or explore the library.</p><a class="text-link" href="#library">Browse library '+icon('arrow')+'</a></div>';
 return list.map(s=>{
  const cat=categories.find(c=>c.name===s.category)||categories[0];
  return '<div class="song-row"><a class="song-main" href="#song/'+s.id+'">'+medallion(cat,'mini')+'<span class="song-title"><strong>'+s.title+'</strong><small lang="te">'+s.native+'</small></span></a><span class="category-tag">'+s.category+'</span><button class="save-btn '+(isFav(s.id)?'selected':'')+'" data-fav="'+s.id+'" aria-label="'+(isFav(s.id)?'Remove '+s.title+' from favorites':'Save '+s.title)+'" aria-pressed="'+isFav(s.id)+'">'+icon('bookmark')+'</button><a class="row-arrow" href="#song/'+s.id+'" aria-label="Open '+s.title+'">'+icon('right')+'</a></div>';
 }).join('');
}
function normalize(s) { return s.toLocaleLowerCase().normalize('NFC').trim(); }
function updateList(list) {
 const filtered=list.filter(s=>[s.title,s.native,s.tamil].some(t=>normalize(t).includes(normalize(query))));
 document.querySelector('#song-list').innerHTML=songRows(filtered);
 document.querySelector('#result-count').textContent=filtered.length+' '+(filtered.length===1?'bhajan':'bhajans');
}
function librarySection(title, list, eyebrow='THE LIBRARY') {
 return '<section class="library-section" id="library-section"><div class="section-head"><div><p class="eyebrow">'+eyebrow+'</p><h2>'+title+'</h2></div><span class="count" id="result-count"></span></div><label class="list-search">'+icon('search')+'<input id="filter" type="search" placeholder="Search bhajans by title..." autocomplete="off" aria-label="Search bhajans" /></label><div class="song-list" id="song-list"></div></section>';
}
function collectionsPage() {
 return '<div class="page-intro"><p class="eyebrow">EXPLORE BY THEME</p><h1>Collections</h1><p>Find a prayer for every moment of the journey.</p></div><div class="collection-grid">'+categories.map(c=>'<a class="collection-card" href="'+(c.name==='All bhajans'?'#library':'#collection/'+encodeURIComponent(c.name))+'">'+medallion(c)+'<strong>'+c.name+'</strong><small>'+(c.name==='All bhajans'?songs.length:songs.filter(s=>s.category===c.name).length)+' bhajans</small>'+icon('arrow')+'</a>').join('')+'</div>';
}
const escapeHtml = text => String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function audioViewer(s) {
 const bars=(s.peaks||[]).map(peak=>'<i style="height:'+Math.round(peak*64)+'px"></i>').join('');
 return '<a href="#library" class="back-link">'+icon('left')+' Back to library</a><article class="reader audio-reader"><div class="reader-heading"><img class="audio-cover" src="./assets/logo.png" alt="Sabari Beats devotional artwork"/><p class="eyebrow">DEVOTIONAL AUDIO</p><h1>'+s.title+'</h1><p class="native-title" lang="te">'+s.native+'</p><div class="reader-actions"><button class="outline-btn wide '+(isFav(s.id)?'selected':'')+'" data-fav="'+s.id+'" aria-pressed="'+isFav(s.id)+'">'+icon('bookmark')+' '+(isFav(s.id)?'Saved':'Save')+'</button><button class="outline-btn wide" data-action="share">'+icon('share')+' Share</button></div></div><div class="audio-panel"><div class="waveform" aria-hidden="true">'+bars+'</div><audio controls preload="metadata" src="'+s.audio+'">Your browser does not support audio playback.</audio></div></article>';
}
function viewer(s) {
 if (s.audio) return audioViewer(s);
 const labels={te:'తెలుగు',en:'English',ta:'தமிழ்'};
 const note='Phonetic lyrics · '+({te:'Telugu script',en:'English transliteration',ta:'Tamil script'}[language]);
 return '<a href="#library" class="back-link">'+icon('left')+' Back to library</a><article class="reader"><div class="reader-heading"><div class="reader-emblem">'+icon('lamp')+'</div><p class="eyebrow">DEVOTIONAL LYRICS · '+s.category.toUpperCase()+'</p><h1>'+s.title+'</h1><p class="native-title" lang="te">'+s.native+'</p><div class="reader-actions"><button class="outline-btn wide '+(isFav(s.id)?'selected':'')+'" data-fav="'+s.id+'" aria-pressed="'+isFav(s.id)+'">'+icon('bookmark')+' '+(isFav(s.id)?'Saved':'Save')+'</button><button class="outline-btn wide" data-action="share">'+icon('share')+' Share</button></div></div><div class="reader-body"><div class="reader-toolbar"><div class="lang-tabs" role="group" aria-label="Lyrics language">'+Object.keys(labels).map(k=>'<button data-lang="'+k+'" class="'+(language===k?'chosen':'')+'" aria-pressed="'+(language===k)+'">'+labels[k]+'</button>').join('')+'</div><div class="size-controls" aria-label="Text size"><button data-size="-1" aria-label="Decrease text size">A−</button><button data-size="1" aria-label="Increase text size">A+</button></div></div><div class="lyrics" lang="'+language+'" style="--size-step:'+size+'">'+s.verses[language].split('\n').map(line=>'<div>'+escapeHtml(line)+'</div>').join('')+'</div><p class="verse-note">'+note+'</p></div></article>';
}
let currentList=songs;
function render() {
 const route=location.hash.slice(1)||'library';
 if (route!==currentRoute) { query=''; language='te'; size=0; currentRoute=route; }
 let active='library', content='';
 if (route.startsWith('song/')) {
  const s=songs.find(x=>x.id===route.slice(5));
  content=s?viewer(s):'<p>Bhajan not found. <a href="#library">Return to library</a></p>';
 } else if (route==='collections') {
  active='collections'; content=collectionsPage();
 } else if (route==='saved') {
  active='saved'; currentList=songs.filter(s=>isFav(s.id));
  content=librarySection('Favorites',currentList,'YOUR SAVED BHAJANS');
 } else if (route.startsWith('collection/')) {
  active='collections';
  let name; try { name=decodeURIComponent(route.slice(11)); } catch { name=''; }
  if (!categories.some(c=>c.name===name)) name='';
  currentList=songs.filter(s=>s.category===name);
  content='<a href="#collections" class="back-link">'+icon('left')+' All collections</a>'+librarySection(name||'Collection',currentList,'COLLECTION');
 } else {
  currentList=songs; content=hero()+collectionsStrip()+librarySection('Bhajan library',songs);
 }
 app.innerHTML=header(active)+'<main class="page">'+content+'</main><footer class="footer"><img src="./assets/logo.png" alt=""/><span>Swamy Saranam Ayyappa</span><small>Made by Sasi D.</small></footer>';
 const audio=app.querySelector('audio');
 if(audio) {
  audio.setAttribute('aria-label','Play '+(songs.find(s=>s.audio===audio.getAttribute('src'))?.title||'devotional audio'));
  const bars=[...app.querySelectorAll('.waveform i')];
  audio.addEventListener('timeupdate',()=>{
   const progress=audio.duration ? audio.currentTime/audio.duration : 0;
   bars.forEach((bar,i)=>bar.classList.toggle('played',i/bars.length<progress));
  });
 }
 if (document.querySelector('#filter')) {
  const input=document.querySelector('#filter'); input.value=query;
  input.addEventListener('input',e=>{query=e.target.value;updateList(currentList);});
  updateList(currentList);
 }
}
function refreshKeepingScroll() { const y=window.scrollY; render(); window.scrollTo(0,y); }
document.addEventListener('click',async e=>{
 const fav=e.target.closest('[data-fav]');
 if(fav) {
  const id=fav.dataset.fav;
  saveFavorite(id);
  if(document.querySelector('audio')) {
   document.querySelectorAll('[data-fav="'+id+'"]').forEach(button=>{
    button.classList.toggle('selected',isFav(id));
    button.setAttribute('aria-pressed',String(isFav(id)));
    button.innerHTML=icon('bookmark')+' '+(isFav(id)?'Saved':'Save');
   });
   return;
  }
  refreshKeepingScroll();
  document.querySelector('[data-fav="'+id+'"]')?.focus({preventScroll:true});
  return;
 }
 const lang=e.target.closest('[data-lang]');
 if(lang) { language=lang.dataset.lang; refreshKeepingScroll(); document.querySelector('[data-lang="'+language+'"]')?.focus({preventScroll:true}); return; }
 const sz=e.target.closest('[data-size]');
 if(sz) { size=Math.max(-2,Math.min(4,size+Number(sz.dataset.size))); refreshKeepingScroll(); return; }
 const action=e.target.closest('[data-action]')?.dataset.action;
 if(action==='prev'||action==='next') { featureIndex=(featureIndex+(action==='next'?1:-1)+featured.length)%featured.length; refreshKeepingScroll(); document.querySelector('[data-action="'+action+'"]')?.focus({preventScroll:true}); }
 if(action==='search') {
   if(currentRoute!=='library' && currentRoute!=='') { location.hash='library'; setTimeout(focusSearch,50); } else focusSearch();
 }
 if(action==='share') {
   try { if(navigator.share) { await navigator.share({title:'Sabari Beats',url:location.href}); } else { await navigator.clipboard.writeText(location.href); toast('Link copied'); } }
   catch(err) { if(err.name!=='AbortError') toast('Sharing is unavailable on this device'); }
 }
});
function focusSearch() { const input=document.querySelector('#filter'); input?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'}); input?.focus({preventScroll:true}); }
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();document.querySelector('[data-action="search"]').click();}});
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'instant'});});
window.addEventListener('storage',e=>{if(e.key==='sabari-favorites'){try{favorites=JSON.parse(e.newValue||'[]');refreshKeepingScroll();}catch{}}});
let ticking=false;
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{const art=document.querySelector('.hero-art'); if(art&&!matchMedia('(prefers-reduced-motion: reduce)').matches) art.style.transform='translateY('+Math.min(window.scrollY*.12,35)+'px) scale(1.04)'; ticking=false;});ticking=true;}},{passive:true});
render();
setTimeout(()=>{const splash=document.querySelector('#splash');splash.classList.add('done');setTimeout(()=>splash.remove(),450);},850);


