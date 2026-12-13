/* MUSEUM MUSIC: plays music.mp3 if you add one, otherwise an original soft tune. Load after script.js */
(() => {
const song = new Audio('music.mp3'); song.loop = true; song.volume = .18;
let hasFile = false, ac, out, muted = false, playing = false, next = 0, step = 0, primed = false;
song.addEventListener('canplaythrough', () => hasFile = true, { once: true });

/* original progression and melody (MIDI note numbers) */
const CHORDS = [[41, 48, 57, 64], [40, 47, 55, 62], [38, 45, 53, 60], [36, 43, 52, 59]];
const TUNE = [[72, 0, 0, 0, 76, 0, 0, 0], [74, 0, 0, 0, 71, 0, 0, 0], [69, 0, 0, 0, 72, 0, 74, 0], [71, 0, 0, 0, 67, 0, 0, 0]];
function note(m, at, len, vol) {
  [[1, 1], [2, .25]].forEach(([mul, v]) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12) * mul;
    g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol * v, at + .12); g.gain.exponentialRampToValueAtTime(.0001, at + len);
    o.connect(g); g.connect(out); o.start(at); o.stop(at + len + .05);
  });
}
function schedule() {
  while (next < ac.currentTime + .4) {
    const bar = Math.floor(step / 8) % 4, i = step % 8, c = CHORDS[bar];
    note(c[[0, 1, 2, 3, 2, 1, 2, 1][i]], next, 3.2, .03);
    if (TUNE[bar][i]) note(TUNE[bar][i], next, 3.6, .045);
    next += .8; step++;
  }
}

/* phones only allow sound after a tap */
addEventListener('pointerdown', () => {
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.connect(ac.destination); }
  if (ac.state === 'suspended') ac.resume();
  if (!primed) { song.muted = true; song.play().then(() => { primed = true; if (!playing) song.pause(); song.muted = false; }).catch(() => song.muted = false); }
}, true);

const btn = document.createElement('button');
btn.style.cssText = 'position:fixed;top:12px;right:12px;z-index:8;width:46px;height:46px;border-radius:50%;border:0;background:var(--glass);font-size:20px;cursor:pointer;display:none';
btn.textContent = '🔊'; btn.setAttribute('aria-label', 'Music on or off'); document.body.appendChild(btn);
btn.onclick = () => { muted = !muted; btn.textContent = muted ? '🔇' : '🔊'; };

setInterval(() => {
  const inside = cur === ID; btn.style.display = inside ? 'block' : 'none';
  const want = inside && !muted && !document.hidden && !!ac;
  if (want !== playing) {
    playing = want;
    if (hasFile) { want ? song.play().catch(() => playing = false) : song.pause(); }
    if (ac) { out.gain.value = want && !hasFile ? 1 : 0; next = ac.currentTime + .1; }
  }
  if (playing && !hasFile) schedule();
}, 100);
})();