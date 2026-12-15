/* ---------- AUDIO : techno générée ---------- */
let ac = null,
  master,
  musicG,
  sfxG,
  mFilter,
  noiseBuf,
  muted = store.get('ecarlate_mute', false),
  musicI = 0,
  nextT = 0,
  step = 0,
  bar = 0;
const kq = [],
  lastS = {};
const BPM = 128,
  SD = 60 / BPM / 4,
  ROOTS = [0, 0, 3, -2];
function initAudio() {
  if (ac) {
    if (ac.state === 'suspended') ac.resume();
    return;
  }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    ac = null;
    return;
  }
  const comp = ac.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.ratio.value = 4;
  comp.connect(ac.destination);
  master = ac.createGain();
  master.gain.value = muted ? 0 : 0.85;
  master.connect(comp);
  mFilter = ac.createBiquadFilter();
  mFilter.type = 'lowpass';
  mFilter.frequency.value = 700;
  mFilter.connect(master);
  musicG = ac.createGain();
  musicG.gain.value = PF.opt.music;
  musicG.connect(mFilter);
  sfxG = ac.createGain();
  sfxG.gain.value = PF.opt.sfx;
  sfxG.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
  nextT = ac.currentTime + 0.08;
  setInterval(sched, 25);
}
function setMuffle(on) {
  if (ac) mFilter.frequency.setTargetAtTime(on ? 650 : 18000, ac.currentTime, 0.12);
}
function toggleMute() {
  muted = !muted;
  store.set('ecarlate_mute', muted);
  if (ac) master.gain.setTargetAtTime(muted ? 0 : 0.85, ac.currentTime, 0.05);
  syncSnd();
}
function syncSnd() {
  document.querySelectorAll('.snd').forEach(b => {
    b.textContent = muted ? 'SON COUPÉ' : 'SON';
    b.classList.toggle('off', muted);
  });
}
function sched() {
  if (!ac) return;
  if (nextT < ac.currentTime - 0.2) nextT = ac.currentTime + 0.02;
  while (nextT < ac.currentTime + 0.12) {
    playStep(step, nextT);
    nextT += SD;
    step = (step + 1) % 16;
    if (!step) bar++;
  }
}
function env(g, t, a, peak, dec) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
}
function osc(type, f, t, dur, dest) {
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.connect(dest);
  o.start(t);
  o.stop(t + dur + 0.02);
  return o;
}
function noise(t, dur, type, freq, gain, dest, q) {
  const s = ac.createBufferSource();
  s.buffer = noiseBuf;
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  if (q) f.Q.value = q;
  const g = ac.createGain();
  env(g, t, 0.002, gain, dur);
  s.connect(f);
  f.connect(g);
  g.connect(dest || musicG);
  s.start(t, R() * 0.5);
  s.stop(t + dur + 0.05);
  return f;
}
function kick(t) {
  const g = ac.createGain();
  g.connect(musicG);
  env(g, t, 0.002, 1, 0.3);
  const o = osc('sine', 165, t, 0.32, g);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
  kq.push(t);
  if (kq.length > 64) kq.shift();
}
function bass(t, f, I) {
  const fl = ac.createBiquadFilter();
  fl.type = 'lowpass';
  fl.Q.value = 9;
  fl.frequency.setValueAtTime(260 + I * 330, t);
  fl.frequency.exponentialRampToValueAtTime(90, t + 0.13);
  const g = ac.createGain();
  env(g, t, 0.004, 0.3, 0.13);
  fl.connect(g);
  g.connect(musicG);
  osc('sawtooth', f, t, 0.16, fl);
}
function stab(t, root) {
  const fl = ac.createBiquadFilter();
  fl.type = 'lowpass';
  fl.frequency.setValueAtTime(2400, t);
  fl.frequency.exponentialRampToValueAtTime(300, t + 0.5);
  const g = ac.createGain();
  env(g, t, 0.005, 0.07, 0.55);
  fl.connect(g);
  g.connect(musicG);
  for (const x of [0, 3, 7, 12])
    for (const dt of [-9, 9]) {
      const o = osc('sawtooth', 220 * 2 ** ((root + x) / 12), t, 0.6, fl);
      o.detune.value = dt;
    }
}
function playStep(s, t) {
  const I = DB.music >= 0 ? DB.music : musicI,
    r = ROOTS[bar % 4];
  if (s % 4 === 0) kick(t);
  if (I >= 1 && (s === 4 || s === 12)) noise(t, 0.16, 'bandpass', 1500, 0.45, null, 1.3);
  if (s % 4 === 2) noise(t, 0.06, 'highpass', 7500, 0.22);
  else if (I >= 2 && s % 2) noise(t, 0.025, 'highpass', 9000, 0.07);
  if (s % 4) bass(t, 55 * 2 ** ((r + (s % 4 === 2 ? 12 : 0)) / 12), I);
  if (I >= 3 && s === 0 && bar % 2 === 0) stab(t, r);
  if (I >= 4 && (s === 3 || s === 11)) noise(t, 0.3, 'bandpass', 600 + (bar % 4) * 300, 0.12, null, 6);
}
const GAP = { shoot: 0.045, hit: 0.03, kill: 0.035, pick: 0.04, zap: 0.06 };
function sfx(k) {
  if (!ac || muted) return;
  const t = ac.currentTime;
  if (GAP[k] && t - (lastS[k] || 0) < GAP[k]) return;
  lastS[k] = t;
  const g = ac.createGain();
  g.connect(sfxG);
  switch (k) {
    case 'shoot': {
      env(g, t, 0.001, 0.05, 0.06);
      const o = osc('square', 900 + R() * 80, t, 0.07, g);
      o.frequency.exponentialRampToValueAtTime(200, t + 0.06);
      break;
    }
    case 'hit':
      noise(t, 0.04, 'highpass', 2500, 0.16, sfxG);
      break;
    case 'kill': {
      env(g, t, 0.002, 0.22, 0.2);
      const o = osc('triangle', 700, t, 0.22, g);
      o.frequency.exponentialRampToValueAtTime(60, t + 0.2);
      noise(t, 0.18, 'lowpass', 1600, 0.3, sfxG);
      break;
    }
    case 'hurt': {
      env(g, t, 0.002, 0.6, 0.35);
      const o = osc('sine', 140, t, 0.4, g);
      o.frequency.exponentialRampToValueAtTime(35, t + 0.35);
      noise(t, 0.25, 'lowpass', 500, 0.5, sfxG);
      break;
    }
    case 'dash': {
      const f = noise(t, 0.22, 'bandpass', 500, 0.45, sfxG, 2);
      f.frequency.exponentialRampToValueAtTime(3500, t + 0.2);
      break;
    }
    case 'lvl':
      [440, 523, 659, 880, 1047].forEach((f, i) => {
        const gg = ac.createGain();
        gg.connect(sfxG);
        env(gg, t + i * 0.06, 0.003, 0.12, 0.25);
        osc('square', f, t + i * 0.06, 0.3, gg);
      });
      break;
    case 'pick': {
      env(g, t, 0.001, 0.06, 0.05);
      osc('sine', 1400 + R() * 400, t, 0.06, g);
      break;
    }
    case 'zap': {
      env(g, t, 0.001, 0.12, 0.12);
      const o = osc('sawtooth', 1800, t, 0.13, g);
      o.frequency.exponentialRampToValueAtTime(300, t + 0.12);
      break;
    }
    case 'lance': {
      env(g, t, 0.003, 0.2, 0.3);
      const o = osc('sawtooth', 90, t, 0.3, g);
      o.frequency.exponentialRampToValueAtTime(400, t + 0.25);
      break;
    }
    case 'pulse': {
      env(g, t, 0.002, 0.35, 0.4);
      const o = osc('sine', 90, t, 0.4, g);
      o.frequency.exponentialRampToValueAtTime(30, t + 0.4);
      break;
    }
    case 'boss': {
      env(g, t, 0.05, 0.45, 1.6);
      const fl = ac.createBiquadFilter();
      fl.type = 'lowpass';
      fl.frequency.setValueAtTime(200, t);
      fl.frequency.exponentialRampToValueAtTime(1800, t + 1.2);
      fl.connect(g);
      osc('sawtooth', 55, t, 1.7, fl);
      osc('sawtooth', 58.3, t, 1.7, fl);
      break;
    }
    case 'boom': {
      env(g, t, 0.002, 0.9, 0.8);
      const o = osc('sine', 90, t, 0.9, g);
      o.frequency.exponentialRampToValueAtTime(25, t + 0.8);
      noise(t, 0.7, 'lowpass', 400, 0.8, sfxG);
      break;
    }
  }
}
