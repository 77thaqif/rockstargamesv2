'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const external = 'target="_blank" rel="noopener noreferrer"';
const shapes = {
  pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor" stroke="none"/>',
  play:'<path d="M6 4.5a1.3 1.3 0 0 1 2-1.1l12 7.5a1.3 1.3 0 0 1 0 2.2L8 20.6a1.3 1.3 0 0 1-2-1.1z" fill="currentColor" stroke="none"/>',
  prev:'<path d="m15 5-7 7 7 7"/>', next:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="m5 9 7 7 7-7"/>', close:'<path d="m5 5 14 14M5 19 19 5"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  bag:'<path d="M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3"/>',
  account:'<circle cx="12" cy="12" r="9.8"/><circle cx="12" cy="9" r="3.1"/><path d="M5.2 19a7.2 7.2 0 0 1 13.6 0"/>',
  mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM16 9l6 6m0-6-6 6"/>',
  sound:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM15 8q4 4 0 8m3-11q7 7 0 14"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 13h10M7 16.5h6"/>',
  video:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
  wide:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 9h18M3 15h18"/>',
  expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>'
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
function notice(text) {
  const node = $('#notice');
  node.textContent = text;
  node.hidden = false;
  clearTimeout(notice.timer);
  notice.timer = setTimeout(() => node.hidden = true, 3800);
}
function updateURL(key,value) {
  const url = new URL(location.href);
  if(value) url.searchParams.set(key,value);
  else url.searchParams.delete(key);
  try { history.replaceState(null,'',url.href); } catch { /* File viewers may restrict history. */ }
}
function gameById(id) { return GAMES.find(g => g.id === id); }
function cover(g) {
  return `<span class="cover-image"><img loading="lazy" src="art/${g.id}-cover.webp" alt="">${g.id==='online'?'<img class="cover-logo" src="art/gta-online.svg" alt="">':''}</span>`;
}
function masthead() {
  const navLink = (id,title) => `<a href="${id}.html" ${id===page?'aria-current="page"':''}>${title}</a>`;
  $('#header').innerHTML = `<div class="wrap navbar">
    <a class="brand" href="index.html" aria-label="Rockstar Games home"><img alt="" src="images/icon1.jpg"></a>
    <nav id="nav" aria-label="Main">
      ${navLink('index','Home')}
      <div class="games-nav">
        ${navLink('games','Games')}
        <button class="disclose" aria-expanded="false" aria-controls="game-menu" aria-label="Choose a game">${icon('down')}</button>
        <div class="game-menu" id="game-menu" hidden>
          ${GAMES.map(g=>`<a href="${g.id}.html">${cover(g)}${g.title}</a>`).join('')}
          <a href="games.html">All games</a>
        </div>
      </div>
      ${navLink('newswire','Newswire')}
      ${navLink('videos','Videos')}
      ${navLink('gallery','Gallery')}
      
    </nav>
    <div class="utilities">
      <button id="music" class="icon-button" aria-label="Play background music" aria-pressed="false" title="Play background music">${icon('mute')}</button>
      <a href="support.html">Support</a>
      <button class="icon-button burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
    </div>
  </div>`;
  $('footer').innerHTML = `<div class="wrap">
    <div class="foot-row">
      <a class="foot-brand" href="${ROCKSTAR}/" ${external}><img src="images/icon1.jpg" alt="">Rockstar Games</a>
      <nav aria-label="Rockstar resources">
        <a href="${ROCKSTAR}/games" ${external}>Games</a>
        <button type="button" data-downloads aria-haspopup="dialog">Downloads</button>
        <a href="${ROCKSTAR}/newswire/article/89k8a554534523/Download-The-Rockstar-Games-Launcher" ${external}>Games Launcher</a>
        
        <a href="${SUPPORT}" ${external}>Support</a>
        <a href="${ROCKSTAR}/account" ${external}>Account</a>
      </nav>
    </div>
    <p>Independent student showcase. Game artwork and trademarks belong to their respective owners.</p>
  </div>`;
  $$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
  const nav = $('#nav'), mobile = $('.burger'), disclosure = $('.disclose'), menu = $('#game-menu');
  function games(open) {
    menu.hidden = !open;
    disclosure.setAttribute('aria-expanded',String(open));
  }
  function mobileNav(open) {
    if (!open) games(false);
    if (nav.classList.contains('show')===open) return;
    nav.classList.toggle('show',open);
    mobile.setAttribute('aria-expanded',String(open));
    mobile.setAttribute('aria-label',open?'Close menu':'Open menu');
    mobile.innerHTML = icon(open?'close':'menu');
  }
  mobile.onclick = event => {
    event.stopPropagation();
    const open = !nav.classList.contains('show');
    mobileNav(open);
    if(open) $('a',nav).focus({preventScroll:true});
  };
  disclosure.onclick = () => games(menu.hidden);
  document.addEventListener('click',e=>{
    if(!e.target.closest?.('.games-nav')) games(false);
    if(!e.composedPath().includes($('#header')) || e.target.closest?.('#header a')) mobileNav(false);
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest?.('.games-nav')) games(false);
    if(!e.target.closest?.('#header')) mobileNav(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape') return;
    if(!menu.hidden) {games(false); disclosure.focus();}
    else if(nav.classList.contains('show')) {mobileNav(false); mobile.focus();}
  });
  matchMedia('(max-width: 820px)').addEventListener('change',()=>mobileNav(false));
}

// Restore music only if it was explicitly enabled. A trailer always takes priority.
function setupMusic() {
  const button = $('#music'), audio = new Audio();
  audio.preload='none';
  audio.src='bgmusic1.mp3';
  audio.loop=true;
  audio.volume=.25;
  function read(k) {try {return sessionStorage.getItem(k);} catch {return null;}}
  function save(k,v) {try {sessionStorage.setItem(k,v);} catch {}}
  function sync() {
    const active = !audio.paused;
    button.setAttribute('aria-pressed',String(active));
    button.title = active?'Pause background music':'Play background music';
    button.setAttribute('aria-label',button.title);
    button.innerHTML = icon(active?'sound':'mute');
    save('rsMusic',active?'yes':'no');
  }
  audio.onplay = audio.onpause = sync;
  audio.onloadedmetadata = () => {
    const seconds = Number(read('rsTime'));
    if(seconds>0 && seconds<audio.duration) audio.currentTime=seconds;
  };
  async function playMusic(manual) {
    try {await audio.play();}
    catch {sync(); if(manual) notice('Music could not start. Check your browser’s audio settings.');}
  }
  button.onclick = () => {
    if(!audio.paused) {audio.pause(); return;}
    $$('video').forEach(video=>video.pause());
    playMusic(true);
  };
  document.addEventListener('play',e=>{if (e.target.tagName==='VIDEO') audio.pause();},true);
  window.addEventListener('pagehide',()=>{if(audio.readyState) save('rsTime',audio.currentTime);});
  if(read('rsMusic')==='yes') playMusic(false);
}

function setupDialogs() {
  $$('dialog').forEach(d=>{
    $('[data-close]',d).onclick = ()=>d.close();
    d.addEventListener('click',e=>{
      if(e.target!==d) return;
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) d.close();
    });
  });
  const movie = $('#movie'), video = $('#movie-player');
  movie.onclose = ()=>{
    video.pause();
    const player = $('#player');
    if(player && video.readyState) player.currentTime=video.currentTime;
    video.removeAttribute('src');
    video.load();
  };
  video.onerror = ()=>{ if(movie.open && video.hasAttribute('src')) notice('Use the link below the player to open the official page.'); };
}
function sourceLink(anchor,v,sec=0) {
  anchor.href = v.youtube ? `https://www.youtube.com/watch?v=${v.youtube}${sec>0?'&t='+sec+'s':''}` : v.website;
  anchor.innerHTML = v.youtube ? icon('video')+'Watch on YouTube' : 'Max Payne website';
}
function play(video) {
  video.play().catch(err=>{
    if(err.name!=='AbortError' && video.hasAttribute('src')) notice('Press play to start the video, or open the official page.');
  });
}
function showMovie(v,start=0) {
  const modal = $('#movie'), video = $('#movie-player');
  $('#movie-title').textContent=v.game+' · '+v.name;
  sourceLink($('#movie-site'),v);
  $('#more-videos').href='videos.html?clip='+v.id;
  $('#more-videos').hidden = page==='videos';
  video.poster=v.image;
  video.src='videos/'+v.file+'.mp4';
  if(start>0) video.currentTime=start;
  modal.showModal();
  play(video);
}

function renderGames() {
  const grid = $('#games-grid');
  if(!grid) return;
  grid.innerHTML = GAMES.map(g=>`<article class="game-item">
    <a class="cover" href="${g.id}.html" aria-label="Visit ${g.title}">${cover(g)}</a>
    <div class="game-info">
      <h3><a href="${g.id}.html">${g.title}</a></h3>
      ${page==='games'?`<p class="platforms">${g.platforms}</p><p>${g.story}</p>`:''}
      <div class="game-links">
        <a class="text-link" href="${g.id}.html" aria-label="Enter world of ${g.title}">Enter World</a>
        <a href="${g.shop}" ${external} class="shop" aria-label="Shop ${g.title}" title="Shop ${g.title}">${icon('bag')}</a>
      </div>
    </div>
  </article>`).join('');
}

function spotlight() {
  const hero=$('#spotlight'), art=$('#hero-art'), content=$('#hero-content');
  let current=0;
  $('.hero-dots').innerHTML=GAMES.map(g=>`<button aria-label="Show ${g.title}" title="${g.title}" data-select="${g.id}"></button>`).join('');
  function select(id,remember=true) {
    const g=gameById(id)||gameById('vi');
    current=GAMES.indexOf(g);
    hero.dataset.game=g.id;
    art.innerHTML=`<img class="hero-photo" src="art/${g.id}.webp" fetchpriority="high" alt="">`;
    const action=icon('play')+(g.id==='online'?'Watch Gameplay':g.id==='v'?'Official game site':'Watch Trailer');
    content.innerHTML=`<div class="hero-group">
      ${g.id==='vi'?'<span class="hero-kicker">ROCKSTAR GAMES PRESENTS</span>':''}
      <h2 class="game-logo"><a href="${g.id}.html">${g.id==='v'?`<img class="official-v" alt="Grand Theft Auto V" src="art/gta-v.png" data-remote-logo="https://gtwfilesie.grandtheftwiki.com/GTAV-logo.png"><span class="v-title" hidden>Grand Theft Auto V</span>`:`<img alt="${g.title}" src="art/${g.logo}">`}</a></h2>
      ${g.id==='vi'?'<p class="hero-tagline">Welcome to Leonida.</p>':''}
      <div class="hero-actions">
        ${g.clip?`<button class="pill light" id="watch">${action}</button>`:`<a class="pill light" id="watch" href="${g.trailer}" ${external}>${action}</a>`}
        <a class="pill glass" id="explore" href="${g.id}.html">Explore Game</a>
      </div>
    </div>`;
    if(g.id==='v'){const logo=$('.official-v'); const fallback=()=>{if(logo.dataset.remoteLogo){logo.src=logo.dataset.remoteLogo;delete logo.dataset.remoteLogo;}else{logo.hidden=true;$('.v-title').hidden=false;}};logo.addEventListener('error',fallback);if(logo.complete&&!logo.naturalWidth)fallback();}
    if(g.clip) $('#watch').onclick=()=>showMovie(VIDEOS.find(v=>v.id===g.clip));
    $$('[data-select]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.select===g.id)));
    if(remember) updateURL('game',g.id);
  }
  const step=amount=>select(GAMES[(current+amount+GAMES.length)%GAMES.length].id);
  $$('[data-step]').forEach(btn=>btn.onclick=()=>step(Number(btn.dataset.step)));
  $$('[data-select]').forEach(btn=>btn.onclick=()=>select(btn.dataset.select));
  $$('[data-world]').forEach(link=>link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0) return;
    e.preventDefault();
    select(link.dataset.world);
    $('#watch').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }));
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||$('dialog[open]')||e.target.closest?.('input,textarea,select')) return;
    if(/^[1-6]$/.test(e.key)) select(GAMES[Number(e.key)-1].id);
    if(e.target.closest?.('#spotlight') && ['ArrowLeft','ArrowRight'].includes(e.key)) {
      const returnFocus=e.target.closest?.('#hero-content');
      step(e.key==='ArrowLeft'?-1:1);
      if(returnFocus) $('[aria-pressed="true"]',hero).focus({preventScroll:true});
    }
  });
  let touch;
  hero.addEventListener('touchstart',e=>{
    touch=e.touches.length===1?e.touches[0]:null;
  },{passive:true});
  hero.addEventListener('touchend',e=>{
    if(!touch) return;
    const end=e.changedTouches[0], dx=touch.clientX-end.clientX;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(end.clientY-touch.clientY)*1.4) step(dx>0?1:-1);
    touch=null;
  },{passive:true});
  select(params.get('game'),false);
}

function filters(options,render) {
  const bar=$('.filter');
  bar.innerHTML=options.map(([id,label])=>`<button data-filter="${id}">${label}</button>`).join('');
  const choose=id=>{
    $$('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===id)));
    render(id);
  };
  $$('[data-filter]').forEach(btn=>btn.onclick=()=>{
    choose(btn.dataset.filter);
    updateURL('filter',btn.dataset.filter==='all'?'':btn.dataset.filter);
  });
  choose(options.some(([id])=>id===params.get('filter'))?params.get('filter'):'all');
}
function stories(id='all') {
  const news=page==='index'?NEWS.slice(0,3):NEWS.filter(item=>id==='all'||item.game===id);
  $('#stories').innerHTML=news.map(item=>`<article>
    <a class="story" href="article.html?story=${NEWS.indexOf(item)}">
      <div class="landscape"><img loading="lazy" src="${item.photo}" alt=""></div>
      <div class="byline">${gameById(item.game).label}<span>${item.year}</span></div>
      <h3>${item.headline}</h3>
      <span class="read">Read story</span>
    </a>
  </article>`).join('');
}

function videos() {
  const player=$('#player'),playlist=$('#playlist');
  let current=VIDEOS[0];
  playlist.innerHTML=VIDEOS.map(v=>`<button data-video="${v.id}">
    <span class="landscape"><img src="${v.image}" alt=""><small>${v.time}</small></span>
    <span><strong>${v.game}</strong><span>${v.name}</span></span>
  </button>`).join('');
  function change(v,autoplay) {
    current=v;
    player.pause();
    $('.media-error').textContent='';
    player.poster=v.image;
    player.src='videos/'+v.file+'.mp4';
    $('#now').textContent=v.game+' · '+v.name;
    sourceLink($('#source'),v);
    $$('[data-video]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.video===v.id)));
    $('.chapters').innerHTML=v.chapters.map(([sec,name])=>`<button data-sec="${sec}"><b>${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}</b>${name}</button>`).join('');
    $$('[data-sec]').forEach(btn=>btn.onclick=()=>{
      const sec=Number(btn.dataset.sec);
      player.currentTime=sec;
      sourceLink($('#source'),current,sec);
      play(player);
    });
    if(autoplay) {
      updateURL('clip',v.id);
      if(window.matchMedia('(max-width: 920px)').matches) $('#screen').scrollIntoView({block:'start'});
      play(player);
    }
  }
  player.ontimeupdate=()=>{
    const t=player.currentTime;
    $$('[data-sec]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(t>=+btn.dataset.sec && t<(current.chapters[i+1]?.[0]??Infinity))));
  };
  player.onerror=()=>$('.media-error').textContent='This browser could not play the file. Open the linked original page instead.';
  $$('[data-video]').forEach((btn,i)=>btn.onclick=()=>change(VIDEOS[i],true));
  $('#wide').onclick=()=>{
    const wide=$('#screen').classList.toggle('wide');
    $('#wide').setAttribute('aria-pressed',String(wide));
  };
  $('#cinema').onclick=()=>{
    player.pause();
    showMovie(current,player.currentTime);
  };
  $('#external-videos').innerHTML=GAMES.filter(g=>g.trailer).map(g=>`<a class="story" href="${g.trailer}" ${external}>
    <div class="landscape"><img loading="lazy" src="art/${g.id==='iv'?'ivvid':'maxvid'}.webp" alt=""></div>
    <h3>${g.title}</h3><span class="read">${g.id==='iv'?'Watch on YouTube':'Watch on Rockstar Games'}</span>
  </a>`).join('');
  change(VIDEOS.find(v=>v.id===params.get('clip'))||VIDEOS[0],false);
}

function gallery() {
  const box=$('#lightbox'), photo=$('#photo'), original=$('#original'), save=$('#export');
  let visible=[],active;
  function openItem(item) {
    active=item;
    $('#image-game').textContent=item.game;
    $('#image-title').textContent=item.title;
    $('#dimensions').textContent='Loading…';
    original.href=(window.offlineArt[item.image]||item.image);
    original.download=item.image.split('/').pop();
    save.hidden=true;
    save.disabled=false;
    save.textContent='Save 4K PNG';
    photo.alt=item.game+' · '+item.title;
    photo.src=(window.offlineArt[item.image]||item.image);
    if(!box.open) box.showModal();
  }
  photo.onload=()=>{
    $('#dimensions').textContent=photo.naturalWidth+' × '+photo.naturalHeight+' px';
    // The ZIP includes local image data so canvas exports work under file:// too.
    save.hidden=!window.offlineArt[active.image];
    save.title='Fit a 3840 × 2160 wallpaper by cropping from the centre. Smaller images are upscaled.';
  };
  photo.onerror=()=>$('#dimensions').textContent='Image unavailable';
  function step(amount) {
    openItem(visible[(visible.indexOf(active)+amount+visible.length)%visible.length]);
  }
  $$('[data-photo]').forEach(btn=>btn.onclick=()=>step(Number(btn.dataset.photo)));
  box.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight') step(e.key==='ArrowLeft'?-1:1);
  };
  save.onclick=async()=>{
    const item=active;
    save.disabled=true;
    save.textContent='Preparing…';
    try {
      const canvas=document.createElement('canvas');
      canvas.width=3840; canvas.height=2160;
      const ctx=canvas.getContext('2d');
      const scale=Math.max(canvas.width/photo.naturalWidth,canvas.height/photo.naturalHeight);
      const w=photo.naturalWidth*scale, h=photo.naturalHeight*scale;
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(photo,(canvas.width-w)/2,(canvas.height-h)/2,w,h);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob) throw new Error('No image data');
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.href=url;
      link.download=item.image.split('/').pop().split('.')[0]+'-3840x2160.png';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    } catch {
      $('#dimensions').textContent='4K export unavailable. Download the original instead.';
    } finally {
      if(item===active) {save.disabled=false;save.textContent='Save 4K PNG';}
    }
  };
  const game=$('#game-filter'), kind=$('#kind-filter'); game.innerHTML='<option value=all>All games</option>'+[...new Set([...GALLERY.map(x=>x.game),...VIDEOS.map(x=>x.game)])].map(x=>`<option>${x}</option>`).join(''); if([...game.options].some(x=>x.value===params.get('game')))game.value=params.get('game'); function draw(){
    visible=GALLERY.filter(item=>(game.value==='all'||item.game===game.value)&&kind.value!=='video');
    $('#gallery').innerHTML=visible.map(item=>`<button class="gallery-item" data-image="${item.index}">
      <span class="landscape"><img src="${(window.offlineArt[item.image]||item.image)}" loading="lazy" alt=""><span class="zoom">${icon('expand')}</span></span>
      <strong>${item.title}</strong><small>${item.game}</small>
    </button>`).join('');
    if(kind.value!=='picture') $('#gallery').insertAdjacentHTML('beforeend',VIDEOS.filter(v=>game.value==='all'||v.game===game.value).map(v=>`<button class=gallery-item data-clip=${v.id}><span class=landscape><img src=${v.image} alt=""></span><strong>${v.name} · Video</strong><small>${v.game}</small></button>`).join('')); $$('[data-clip]').forEach(b=>b.onclick=()=>showMovie(VIDEOS.find(v=>v.id===b.dataset.clip))); $$('[data-image]').forEach(btn=>btn.onclick=()=>openItem(GALLERY[btn.dataset.image])); if(!$('#gallery').children.length)$('#gallery').textContent='No media for this selection.'; } game.onchange=kind.onchange=draw;draw();
}

// The same download menu works from the heading and from the footer.
// The extractable package omits the link to its own ZIP.
function setupDownloads() {
  const siteZip = '';
  const project = siteZip ? `<a class="download-item" href="${siteZip}" download="Rockstar.zip">
        <span class="download-symbol">${icon('grid')}</span>
        <span><strong>Website ZIP</strong><small>All five pages, music and videos</small></span>${icon('download')}</a>` : '';
  document.body.insertAdjacentHTML('beforeend',`<dialog class="viewer download-panel" id="downloads" aria-labelledby="downloads-title">
    <div class="modal-head"><h2 id="downloads-title">Downloads</h2>
      <button class="circle" data-close aria-label="Close downloads" autofocus>${icon('close')}</button>
    </div>
    <div class="download-list">
      ${project}
      <a class="download-item" href="GTA_VI_Intro.mp4" download="GTA_VI_Intro.mp4">
        <span class="download-symbol">${icon('play')}</span>
        <span><strong>GTA VI cinematic intro</strong><small>MP4 · 11 seconds · Sound included</small></span>${icon('download')}
      </a>
      <a class="download-item" href="gallery.html">
        <span class="download-symbol">${icon('expand')}</span>
        <span><strong>Wallpapers</strong><small>Choose an image from the gallery</small></span>
      </a>
      <a class="download-item" href="${ROCKSTAR}/downloads" ${external}>
        <img class="download-symbol" src="images/icon1.jpg" alt="">
        <span><strong>Rockstar Downloads</strong><small>Open the official downloads page</small></span>
      </a>
    </div>
  </dialog>`);
  $$('[data-downloads]').forEach(button=>button.onclick=()=>$('#downloads').showModal());
}

// First visit starts muted to respect browser autoplay settings.
// A deliberate replay starts with the trailer audio enabled.
function setupIntro(){const modal=$('#intro');let timer;function show(){if(modal.open)return;modal.showModal();clearTimeout(timer);timer=setTimeout(()=>modal.close(),4500);try{sessionStorage.setItem('logoSeen','1')}catch{}}$('#replay').onclick=show;modal.addEventListener('close',()=>clearTimeout(timer));try{if(!sessionStorage.getItem('logoSeen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)show()}catch{}}

masthead();
setupDownloads();
setupMusic();
setupDialogs();
renderGames();
switch(page) {
  case 'index': spotlight(); stories(); setupIntro(); break;
  case 'newswire': filters([['all','All stories'],...GAMES.map(g=>[g.id,g.label])],stories); break;
  case 'videos': videos(); break;
  case 'gallery': gallery(); break;
  case 'detail': detail(); break;
  case 'article': article(); break;
}

function detail(){const g=gameById(document.body.dataset.game);const platforms=g.platforms.split(' · ');$('#detail').innerHTML=`<section class="detail-hero"><div><small>ROCKSTAR GAMES PRESENTS</small><h1>${g.title}</h1><p>${g.story}</p><p class="detail-label">Select platform</p><div class="platform-select">${platforms.map((x,i)=>`<button aria-pressed="${i===0}">${x}</button>`).join('')}</div><a id="buy" class="pill dark" href="${g.id==='vi'?g.website:g.shop}" ${external}>${g.id==='vi'?'Official game information':'Purchase at official store'} ↗</a> <a class="pill quiet" href="gallery.html?game=${encodeURIComponent(g.title)}">Gallery</a></div><img src="art/${g.id}.webp" alt="${g.title} promotional imagery"></section><section class=block><h2>Explore the world</h2><p>${g.story}</p></section>`; $$('.platform-select button').forEach(b=>b.onclick=()=>{$$('.platform-select button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#buy').href=b.textContent.includes('PlayStation')?'https://store.playstation.com/search/'+encodeURIComponent(g.title):b.textContent.includes('Xbox')?'https://www.xbox.com/search?q='+encodeURIComponent(g.title):g.id==='vi'?g.website:g.shop;});}
function article(){const n=NEWS[Number(params.get('story'))]||NEWS[0];const g=gameById(n.game);$('#detail').innerHTML=`<section class=block><small>${g.title} · ${n.year}</small><h1>${n.headline}</h1><img class=article-art src="${n.photo}" alt=""><p>${g.story}</p><p>This feature highlights the game's world and promotional material. Read the original announcement for full details.</p><a class="pill dark" href="${ROCKSTAR}/newswire/article/${n.slug}" ${external}>Original announcement ↗</a> <a class="pill quiet" href="${g.id}.html">Explore game</a></section>`;}
