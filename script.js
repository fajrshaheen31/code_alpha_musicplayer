const tracks = [
  {
    title:  "Golden Hour",
    artist: "JVKE",
    // CC-licensed warm acoustic track
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Tours/Enthusiast/Tours_-_01_-_Enthusiast.mp3",
    c1: "#c47f20",
    c2: "#5a3210"
  },
  {
    title:  "Blinding Lights",
    artist: "The Weeknd",
    // CC-licensed synth/retro vibe
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Kai_Engel/Satin/Kai_Engel_-_04_-_Sentinel.mp3",
    c1: "#a01535",
    c2: "#3d0815"
  },
  {
    title:  "Levitating",
    artist: "Dua Lipa",
    // CC-licensed upbeat pop feel
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/WFMU/Broke_For_Free/Directionless_EP/Broke_For_Free_-_01_-_Night_Owl.mp3",
    c1: "#6030b0",
    c2: "#200a50"
  },
  {
    title:  "Stay With Me",
    artist: "Sam Smith",
    // CC-licensed soulful ballad feel
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Kai_Engel/Satin/Kai_Engel_-_07_-_Intermezzo.mp3",
    c1: "#1a5ab0",
    c2: "#071a40"
  },
  {
    title:  "Sunflower",
    artist: "Post Malone",
    // CC-licensed light, breezy feel
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/WFMU/Broke_For_Free/Directionless_EP/Broke_For_Free_-_04_-_Murmur.mp3",
    c1: "#b09a10",
    c2: "#404004"
  },
  {
    title:  "Watermelon Sugar",
    artist: "Harry Styles",
    // CC-licensed fun, energetic vibe
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/WFMU/Broke_For_Free/Directionless_EP/Broke_For_Free_-_05_-_As_Colorful_As_Ever.mp3",
    c1: "#c03030",
    c2: "#500a0a"
  },
  {
    title:  "Cruel Summer",
    artist: "Taylor Swift",
    // CC-licensed upbeat summer feel
    src:    "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Tours/Enthusiast/Tours_-_02_-_Enthusiast_(Instrumental).mp3",
    c1: "#20a060",
    c2: "#083020"
  }
];
let currentIndex = 0;   // which track is loaded
let isPlaying    = false;
let isShuffle    = false;
let isRepeat     = false;
let isAutoplay   = true;
let volume       = 0.7;
let likedTracks  = new Set();
let isDragProg   = false;  // dragging progress bar
let isDragVol    = false;  // dragging volume bar

const aud        = document.getElementById('aud');
const playIco    = document.getElementById('playIco');
const pauseIco   = document.getElementById('pauseIco');
const btnPlay    = document.getElementById('btnPlay');
const btnPrev    = document.getElementById('btnPrev');
const btnNext    = document.getElementById('btnNext');
const btnShuffle = document.getElementById('btnShuffle');
const btnRepeat  = document.getElementById('btnRepeat');
const btnLike    = document.getElementById('btnLike');
const heartPath  = document.getElementById('heartPath');
const progRail   = document.getElementById('progRail');
const progFill   = document.getElementById('progFill');
const timeNow    = document.getElementById('timeNow');
const timeTot    = document.getElementById('timeTot');
const volRail    = document.getElementById('volRail');
const volFill    = document.getElementById('volFill');
const songName   = document.getElementById('songName');
const songBy     = document.getElementById('songBy');
const listScroll = document.getElementById('listScroll');
const trackBadge = document.getElementById('trackBadge');
const artShell   = document.getElementById('artShell');
const artInner   = document.getElementById('artInner');
const sceneLayer = document.getElementById('sceneLayer');
const apToggle   = document.getElementById('apToggle');

function fmt(s) {
  if (isNaN(s) || s === Infinity) return '0:00';
  const m   = Math.floor(s / 60);
  const sec = String(Math.floor(s % 60)).padStart(2, '0');
  return `${m}:${sec}`;
}
function renderList() {
  listScroll.innerHTML = '';
  trackBadge.textContent = `${tracks.length} songs`;

  tracks.forEach((t, i) => {
    const isActive  = i === currentIndex;
    const isPlayNow = isActive && isPlaying;

    const row = document.createElement('div');
    row.className = `t-row${isActive ? ' active' : ''}${isPlayNow ? ' playing' : ''}`;

    row.innerHTML = `
      <div class="t-thumb"
        style="background: linear-gradient(135deg, ${t.c1}55, ${t.c2}44)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M9 18V5l12-2v13"
            stroke="rgba(255,255,255,0.4)" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="6"  cy="18" r="3"
            stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
          <circle cx="18" cy="16" r="3"
            stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
        </svg>
        <div class="live-bars">
          <div class="lb"></div>
          <div class="lb"></div>
          <div class="lb"></div>
        </div>
      </div>
      <div class="t-info">
        <div class="t-name">${t.title}</div>
        <div class="t-artist">${t.artist}</div>
      </div>
      <div class="t-dur">${t.dur || '--'}</div>
    `;

    row.addEventListener('click', () => loadTrack(i, true));
    listScroll.appendChild(row);
  });
}
function loadTrack(i, doPlay = false) {
  currentIndex = i;
  const t = tracks[i];

  // Set audio source
  aud.src    = t.src;
  aud.volume = volume;
  songName.textContent = t.title;
  songBy.textContent   = t.artist;
  progFill.style.width = '0%';
  timeNow.textContent  = '0:00';
  timeTot.textContent  = '0:00';
  sceneLayer.style.background =
    `radial-gradient(ellipse at 40% 40%, ${t.c1} 0%, ${t.c2} 55%, #050508 100%)`;
  sceneLayer.classList.add('visible');

  // Update album art color
  artInner.style.background =
    `linear-gradient(145deg, ${t.c1}50 0%, ${t.c2}30 100%)`;
  const liked = likedTracks.has(i);
  btnLike.classList.toggle('liked', liked);
  heartPath.setAttribute('fill', liked ? 'currentColor' : 'none');
  renderList();
  if (doPlay) {
    aud.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  } else {
    setPlaying(false);
  }
}
function setPlaying(state) {
  isPlaying = state;
  playIco.style.display  = state ? 'none'  : 'block';
  pauseIco.style.display = state ? 'block' : 'none';
  artShell.classList.toggle('playing', state);
  renderList();
}
function playNext(doPlay = true) {
  let n;
  if (isShuffle) {
    do {
      n = Math.floor(Math.random() * tracks.length);
    } while (n === currentIndex && tracks.length > 1);
  } else {
    n = (currentIndex + 1) % tracks.length;
  }
  loadTrack(n, doPlay);
}

// Play / Pause
btnPlay.addEventListener('click', () => {
  if (!aud.src) {
    loadTrack(0, true);
    return;
  }
  if (isPlaying) {
    aud.pause();
    setPlaying(false);
  } else {
    aud.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  }
});

btnPrev.addEventListener('click', () => {
  if (aud.currentTime > 3) {
    aud.currentTime = 0;
    return;
  }
  const prev = (currentIndex - 1 + tracks.length) % tracks.length;
  loadTrack(prev, isPlaying);
});

// Next
btnNext.addEventListener('click', () => playNext(isPlaying));

btnShuffle.addEventListener('click', () => {
  isShuffle = !isShuffle;
  btnShuffle.classList.toggle('on', isShuffle);
});

btnRepeat.addEventListener('click', () => {
  isRepeat = !isRepeat;
  btnRepeat.classList.toggle('on', isRepeat);
});

btnLike.addEventListener('click', () => {
  if (likedTracks.has(currentIndex)) {
    likedTracks.delete(currentIndex);
  } else {
    likedTracks.add(currentIndex);
  }
  const liked = likedTracks.has(currentIndex);
  btnLike.classList.toggle('liked', liked);
  heartPath.setAttribute('fill', liked ? 'currentColor' : 'none');
});

// Autoplay toggle
apToggle.addEventListener('click', () => {
  isAutoplay = !isAutoplay;
  apToggle.classList.toggle('on', isAutoplay);
});

aud.addEventListener('timeupdate', () => {
  if (isDragProg || isNaN(aud.duration)) return;
  const pct = (aud.currentTime / aud.duration) * 100;
  progFill.style.width = pct + '%';
  timeNow.textContent  = fmt(aud.currentTime);
});

aud.addEventListener('loadedmetadata', () => {
  timeTot.textContent = fmt(aud.duration);
  if (tracks[currentIndex]) {
    tracks[currentIndex].dur = fmt(aud.duration);
  }
  renderList();
});

aud.addEventListener('ended', () => {
  if (isRepeat) {
    aud.currentTime = 0;
    aud.play().then(() => setPlaying(true));
  } else if (isAutoplay) {
    playNext(true);
  } else {
    setPlaying(false);
    progFill.style.width = '0%';
  }
});

aud.addEventListener('play',  () => setPlaying(true));
aud.addEventListener('pause', () => setPlaying(false));

// ── PROGRESS BAR SCRUBBING 
function scrubProgress(e) {
  const rect = progRail.getBoundingClientRect();
  const pct  = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  progFill.style.width = (pct * 100) + '%';
  if (!isNaN(aud.duration)) {
    aud.currentTime     = pct * aud.duration;
    timeNow.textContent = fmt(aud.currentTime);
  }
}

progRail.addEventListener('mousedown', (e) => {
  isDragProg = true;
  scrubProgress(e);
});

progRail.addEventListener('click', scrubProgress);

// ── VOLUME BAR SCRUBBING 
function scrubVolume(e) {
  const rect = volRail.getBoundingClientRect();
  volume     = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  aud.volume = volume;
  volFill.style.width = (volume * 100) + '%';
}

volRail.addEventListener('mousedown', (e) => {
  isDragVol = true;
  scrubVolume(e);
});

volRail.addEventListener('click', scrubVolume);


document.addEventListener('mousemove', (e) => {
  if (isDragProg) scrubProgress(e);
  if (isDragVol)  scrubVolume(e);
});

document.addEventListener('mouseup', () => {
  isDragProg = false;
  isDragVol  = false;
});

// ── KEYBOARD SHORTCUTS ─
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;

  switch (e.code) {
    case 'Space':
      e.preventDefault();
      btnPlay.click();
      break;
    case 'ArrowRight':
      btnNext.click();
      break;
    case 'ArrowLeft':
      btnPrev.click();
      break;
    case 'ArrowUp':
      volume = Math.min(1, volume + 0.05);
      aud.volume = volume;
      volFill.style.width = (volume * 100) + '%';
      break;
    case 'ArrowDown':
      volume = Math.max(0, volume - 0.05);
      aud.volume = volume;
      volFill.style.width = (volume * 100) + '%';
      break;
  }
});

volFill.style.width = (volume * 100) + '%';
renderList();
loadTrack(0, false);