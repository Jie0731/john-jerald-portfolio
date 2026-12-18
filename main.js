// VIDEO LINKS: Paste your YouTube URL between the empty quotes in each row.
// Example: ['https://youtu.be/VIDEO_ID', 'VSL Sample 01']
// Supports youtube.com/watch?v=..., youtu.be/..., and youtube.com/shorts/...
// Leave a link empty to display “Video coming soon”.

const groups=[
{
  n:'01',
  k:'VSL',
  t:'VSL',
  d:'Video sales letters that walk a cold viewer from problem to product to offer, built around hooks, pacing, and conversion-focused sequences.',
  v:[
    ['https://youtu.be/dZSePu2uzd8', 'VSL Sample 14'],
    ['https://youtu.be/s1aDoxKyIfk', 'VSL Sample 15'],
    ['https://youtu.be/OIz5s4TnUOU', 'VSL Sample 12'],
    ['https://youtube.com/shorts/ecDVYdRDzgM', 'VSL Sample 13'],
    ['https://youtube.com/shorts/6G_5bIG-GMM', 'VSL Sample 01'],
    ['https://youtube.com/shorts/JBem3JV-QEE', 'VSL Sample 02'],
    ['https://youtube.com/shorts/c6WkYlh93G4', 'VSL Sample 03'],
    ['https://youtube.com/shorts/38EWO50-poY', 'VSL Sample 04'],
    ['https://youtube.com/shorts/96xvASrtwK4', 'VSL Sample 05'],
    ['https://youtube.com/shorts/xEsqEgKkH2M', 'VSL Sample 06'],
    ['https://youtube.com/shorts/FjcUtP4oJFY', 'VSL Sample 07'],
    ['https://youtube.com/shorts/lkqYSMw9LR4', 'VSL Sample 08'],
    ['https://youtube.com/shorts/gxmW8kYb83Q', 'VSL Sample 09'],
    ['https://youtu.be/uxBVLGOz1yI', 'VSL Sample 10'],
    ['https://youtube.com/shorts/NFY3EHzzA1c', 'VSL Sample 11']
  ]
},
{
  n:'02',
  k:'UGC / SOCIAL ADS',
  t:'AI UGC',
  d:'Creator-style vertical ads designed to feel native in the feed: conversational, realistic, and ready for TikTok, Reels, Shorts, and paid social.',
  v:[
    ['https://youtube.com/shorts/Gk_ktF_UE6Q', 'UGC Sample 12'],
    ['https://youtube.com/shorts/Q6Q5rtNr7PU', 'UGC Sample 11'],
    ['https://youtube.com/shorts/WT6e9NGI0I8', 'UGC Sample 10'],
    ['https://youtube.com/shorts/IENeRNB2TTE', 'UGC Sample 09'],
    ['https://youtube.com/shorts/emSVs_tf62o', 'UGC Sample 08'],
    ['https://youtube.com/shorts/t-7-M-4uorM', 'UGC Sample 07'],
    ['https://youtube.com/shorts/mjOlUYx_V5s', 'UGC Sample 06'],
    ['https://youtube.com/shorts/6x0dQGLCMOY', 'UGC Sample 05'],
    ['https://youtube.com/shorts/spEOiN7VWY8', 'UGC Sample 04'],
    ['https://youtube.com/shorts/VMUBOZkoepI', 'UGC Sample 03'],
    ['https://youtube.com/shorts/BeVzC80jvkY', 'UGC Sample 02'],
    ['https://youtube.com/shorts/IHHz6sZhd1Y?feature=share', 'UGC Sample 01']
  ]
},
{
  n:'03',
  k:'STYLIZED 3D',
  t:'Pixar-Style AI Videos',
  d:'Character-driven stylized 3D storytelling with consistent art direction, cinematic framing, expressive motion, and scene continuity.',
  v:[
    ['https://youtube.com/shorts/GW5OaWMyB7A', 'Stylized 3D Sample 06'],
    ['https://youtube.com/shorts/8TRVbMOZWII', 'Stylized 3D Sample 05'],
    ['https://youtube.com/shorts/PAz03gyk0ec', 'Stylized 3D Sample 04'],
    ['https://youtube.com/shorts/vQ6bT4794FY', 'Stylized 3D Sample 01'],
    ['https://youtube.com/shorts/tZprSGiWiYI', 'Stylized 3D Sample 02'],
    ['https://youtube.com/shorts/eERZxmckjDA', 'Stylized 3D Sample 03']
  ]
},
{
  n:'04',
  k:'ANIMATION',
  t:'Animated Storytelling',
  d:'Stylized narrative videos combining visual identity, character consistency, pacing, motion, and cinematic composition.',
  v:[
    ['https://youtube.com/shorts/bLtIPGX8oXo', 'Animated Story 02'],
    ['https://youtube.com/shorts/phGjDNnTJqU', 'Animated Story 03'],
    ['https://youtube.com/shorts/nuqR70I9MZo', 'The Nonchalant Man Nobody Can Read']
  ]
},
  {
  n:'05',
  k:'CLAYMATION',
  t:'Claymation AI Videos',
  d:'Clay-style AI videos with handcrafted textures, expressive motion, stop-motion-inspired animation, and consistent visual storytelling.',
  v:[
    ['https://youtube.com/shorts/nTm7ya52FSc', 'Claymation Sample 01'],
    ['https://youtube.com/shorts/So6jA_8UPaU', 'Claymation Sample 02'],
    ['https://youtube.com/shorts/Qv4xDQgXYBQ', 'Claymation Sample 03']
  ]
},
{
  n:'06',
  k:'AI MUSIC',
  t:'AI Song / Suno',
  d:'AI-generated songs created with Suno, paired with video storytelling.',
  v:[
    ['https://youtu.be/hOtrx5cbhHw', 'AI Song / Suno Sample 02'],
    ['https://youtube.com/shorts/w0Rb7vcZKoM', 'AI Song / Suno Sample 01']
  ]
},
{
  n:'07',
  k:'AI DRAMA',
  t:'AI Drama',
  d:'Short AI drama stories with character-driven scenes, emotional hooks, and episodic pacing that keep viewers watching to the end.',
  v:[
    ['https://youtu.be/wM-a7KDN2sE', 'AI Drama Sample 04'],
    ['https://youtu.be/PKRRoDoB5Wo', 'AI Drama Sample 02'],
    ['https://youtu.be/rY0pjzZ7fLA', 'AI Drama Sample 03'],
    ['https://youtu.be/-05WsT-_xSA', 'AI Drama Sample 01']
  ]
}
];

function youtubeEmbed(link) {
  try {
    const url = new URL(link);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    let id;
    if (host === 'youtu.be') {
      id = url.pathname.split('/')[1];
    } else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      const parts = url.pathname.split('/').filter(Boolean);
      id = parts[0] === 'watch' ? url.searchParams.get('v')
        : ['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : null;
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id || '')
      ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderPlayer(link, title) {
  const embed = youtubeEmbed(link);
  if (!embed) {
    return '<div class="video-placeholder"><span aria-hidden="true">▶</span><p>Video coming soon</p></div>';
  }
  return `<iframe src="${embed}?enablejsapi=1&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&origin=${encodeURIComponent(window.location.origin)}" title="${escapeHTML(title)}"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
}


const host = document.querySelector('#sections');
host.innerHTML = groups.map(g => `
<section class="category" data-category="${g.n}" aria-label="${escapeHTML(g.t)}">
  <div class="wrap category-head reveal"><b>${g.n}</b><div><small>${escapeHTML(g.k)}</small><h3>${escapeHTML(g.t)}</h3></div><p>${escapeHTML(g.d)}</p></div>
  <div class="carousel-shell">
    <button type="button" class="carousel-prev carousel-side" ${g.v.length < 2 ? 'hidden' : ''} aria-label="Previous ${escapeHTML(g.t)} videos" aria-controls="carousel-${g.n}">←</button>
  <div class="wrap video-grid video-carousel" id="carousel-${g.n}" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${escapeHTML(g.t)} videos">
    ${g.v.map(([src,title]) => `
      <article class="video-card reveal"><div class="player">${renderPlayer(src,title)}</div>
      <div class="video-meta"><small>${escapeHTML(g.k.split('/')[0])}<span aria-hidden="true">↗</span></small><b>${escapeHTML(title)}</b></div></article>
    `).join('')}
  </div>
    <button type="button" class="carousel-next carousel-side" ${g.v.length < 2 ? 'hidden' : ''} aria-label="Next ${escapeHTML(g.t)} videos" aria-controls="carousel-${g.n}">→</button>
  </div>
  <div class="wrap carousel-footer" ${g.v.length < 2 ? 'hidden' : ''}><span class="carousel-hint">Swipe or drag below the videos to explore <span aria-hidden="true">↔</span></span><div class="carousel-navigation"><span class="carousel-position" aria-live="polite"></span></div></div>
</section>`).join('');

// Each element reveals once and stays visible on return visits.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    revealObserver.unobserve(entry.target);
  });
}, {threshold: .08});
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const filterLabels = ['VSL', 'AI UGC', 'Pixar-style', 'Animation', 'Claymation', 'AI Song / Suno', 'AI Drama'];
const filters = document.querySelector('.work-filters');
filters.innerHTML = '<button type="button" data-filter="all" aria-pressed="true">All work</button>' +
  groups.map((g,i) => `<button type="button" data-filter="${g.n}" aria-pressed="false">${filterLabels[i] || escapeHTML(g.t)}</button>`).join('');
function filterWork(value) {
  document.querySelectorAll('.category').forEach(section => {
    section.hidden = value !== 'all' && section.dataset.category !== value;
  });
  filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
  const count = groups.filter(g => value === 'all' || g.n === value).reduce((sum,g) => sum + g.v.length, 0);
  document.querySelector('.work-count').textContent = `${count} video${count === 1 ? '' : 's'}`;
  document.dispatchEvent(new Event('portfoliofilter'));
}
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (button) filterWork(button.dataset.filter);
});
filterWork('all');

// Pause previews when visitors jump to the inline inquiry.
document.querySelectorAll('a[href="#contact"]').forEach(link => {
  link.addEventListener('click', () => document.dispatchEvent(new Event('portfoliofilter')));
});

const theme = document.querySelector('#theme');
function setTheme(light) {
  document.body.classList.toggle('light',light);
  document.querySelectorAll('.portrait-stage img, [data-theme-portrait]').forEach(portrait => {
    portrait.src = light ? './assets/profile-light.webp' : './assets/profile.png';
  });
  theme.textContent = light ? '☾' : '☼';
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
}
try { setTheme(localStorage.getItem('portfolio-theme') === 'light'); } catch {}
theme.addEventListener('click', () => {
  const light = !document.body.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch {}
});

/* Custom YouTube players: YouTube's own UI is hidden; visitors get play / pause and sound only. */
function setupCustomPlayers() {
  const boxes = [...document.querySelectorAll('.player, .win-video')].filter(box => box.querySelector('iframe'));
  if (!boxes.length) return;
  const all = [];
  const soundIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w-on" d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="w-off" d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const playing = c => c.ready && c.player.getPlayerState() === window.YT.PlayerState.PLAYING;
  const label = (c, on) => c.play.setAttribute('aria-label', (on ? 'Pause ' : 'Play ') + c.title);
  function applySound(c) {
    c.box.classList.toggle('is-muted', c.muted);
    c.sound.setAttribute('aria-label', c.muted ? 'Turn sound on' : 'Turn sound off');
    c.sound.setAttribute('aria-pressed', String(c.muted));
    if (!c.ready) return;
    if (c.muted) c.player.mute();
    else { c.player.unMute(); c.player.setVolume(100); }
  }
  function pause(c) { if (playing(c)) c.player.pauseVideo(); }
  function stop(c) {
    clearInterval(c.timer);
    c.player.stopVideo();
    c.box.classList.remove('is-playing');
    label(c, false);
  }
  function toggle(c) {
    if (!c.ready) {
      // The YouTube API did not load: fall back to YouTube's own player.
      c.play.remove(); c.sound.remove(); c.box.classList.remove('vbox');
      return;
    }
    if (playing(c)) { c.player.pauseVideo(); return; }
    all.forEach(other => { if (other !== c) pause(other); });
    applySound(c);
    c.player.playVideo();
  }
  function watch(c) {
    clearInterval(c.timer);
    c.timer = setInterval(() => { if (c.player.getCurrentTime() >= c.limit) stop(c); }, 250);
  }
  boxes.forEach(box => {
    const frame = box.querySelector('iframe');
    box.querySelectorAll('.win-play, .win-sound').forEach(old => old.remove());
    box.classList.add('vbox');
    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'vplay';
    play.innerHTML = '<i aria-hidden="true"></i>';
    const sound = document.createElement('button');
    sound.type = 'button';
    sound.className = 'vsound';
    sound.innerHTML = soundIcon;
    box.append(play, sound);
    const c = {
      box, frame, play, sound,
      title: frame.getAttribute('title') || 'video',
      limit: box.classList.contains('win-video') ? 30 : 0,
      player: null, ready: false, muted: false, timer: null
    };
    all.push(c);
    label(c, false);
    applySound(c);
    play.addEventListener('click', () => toggle(c));
    sound.addEventListener('click', () => { c.muted = !c.muted; applySound(c); });
  });
  function connect() {
    all.forEach(c => {
      c.player = new window.YT.Player(c.frame, {
        events: {
          onReady: event => { c.player = event.target; c.ready = true; applySound(c); },
          onStateChange: event => {
            const state = window.YT.PlayerState;
            const on = event.data === state.PLAYING;
            c.box.classList.toggle('is-playing', on);
            label(c, on);
            if (on) {
              c.box.classList.add('has-started');
              all.forEach(other => { if (other !== c) pause(other); });
              if (c.limit) watch(c);
            } else if (event.data !== state.BUFFERING) clearInterval(c.timer);
            if (event.data === state.ENDED) stop(c);
          }
        }
      });
    });
  }
  // Pause a video once it leaves the screen, is filtered away, or the tab is hidden.
  const visibility = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) return;
      const c = all.find(item => item.box === entry.target);
      if (c) pause(c);
    });
  }, { threshold: 0 });
  all.forEach(c => visibility.observe(c.box));
  document.addEventListener('visibilitychange', () => { if (document.hidden) all.forEach(pause); });
  if (window.YT?.Player) connect();
  else {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (previous) previous(); connect(); };
    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  }
}
setupCustomPlayers();


/* Horizontal video browsing: native touch scrolling, arrows and keyboard. */
document.querySelectorAll('.video-carousel').forEach(track => {
  const section = track.closest('.category');
  const previous = section.querySelector('.carousel-prev');
  const next = section.querySelector('.carousel-next');
  const position = section.querySelector('.carousel-position');
  const cards = [...track.querySelectorAll('.video-card')];
  function step() { return cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0); }
  function update() {
    if (!track.clientWidth) return;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    const first = Math.min(cards.length, Math.round(track.scrollLeft / step()) + 1);
    position.textContent = first + ' / ' + cards.length;
  }
  function move(direction) {
    track.scrollBy({left: step() * direction, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let drag = null;
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('iframe,button,a')) return;
    drag = {x:event.clientX, left:track.scrollLeft};
    track.setPointerCapture(event.pointerId);
    track.classList.add('dragging');
  });
  track.addEventListener('pointermove', event => {
    if (drag) track.scrollLeft = drag.left - (event.clientX - drag.x);
  });
  function endDrag() { drag = null; track.classList.remove('dragging'); }
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);
  track.addEventListener('scroll', () => {
    update();
    document.dispatchEvent(new Event('portfoliofilter'));
  }, {passive:true});
  new ResizeObserver(update).observe(track);
  update();
});


// Visitors review their brief in WhatsApp before sending it.
document.querySelector('#project-inquiry').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const fields = [['name','Name'],['email','Email'],['brand','Brand'],['type','Project type'],['budget','Budget'],['platform','Platform'],['deadline','Deadline'],['link','Project link'],['details','Project details']];
  const brief = ['Hi John Jerald! I’d like to discuss a project.', '', ...fields.map(([key,label]) => {
    const value = String(data.get(key) || '').trim();
    return value ? `${label}: ${value}` : null;
  }).filter(Boolean)].join('\n');
  window.open('https://wa.me/639205362516?text=' + encodeURIComponent(brief), '_blank', 'noopener,noreferrer');
});

