/* Tiny WebAudio sound kit: footsteps, knob, cough, creak, beat, sting. Created on first user gesture. */
const SFX = (() => {
  let ctx = null, master = null, mb = null, muted = false, noiseBuf = null, ml = 1;   // ml: music level, lowered while footsteps approach
  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : .7; master.connect(ctx.destination); newBus();
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ctx = null; }
  }
  function newBus() { mb = ctx.createGain(); mb.gain.value = 1; mb.connect(master); }
  // music bus: every accompaniment note goes through it, so release can fade them all out at once
  function fadeBus(tc) { if (!ctx || !mb) return; const old = mb, t = ctx.currentTime; old.gain.cancelScheduledValues(t); old.gain.setValueAtTime(old.gain.value, t); old.gain.linearRampToValueAtTime(0, t + tc); newBus(); setTimeout(() => { try { old.disconnect(); } catch (e) {} }, tc * 1000 + 250); }
  function tone(f, dur, type, vol, delay, f2, bus) {
    if (!ctx || muted) return; const t = ctx.currentTime + (delay || 0);
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus || master); o.start(t); o.stop(t + dur + .02);
  }
  function noise(dur, vol, freq, type, delay, bus) {
    if (!ctx || muted) return; const t = ctx.currentTime + (delay || 0);
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type || 'lowpass'; f.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(bus || master); s.start(t); s.stop(t + dur + .02);
  }
  const CH = [[262, 330, 392], [247, 294, 392], [220, 262, 330], [262, 349, 440]], BS = [131, 98, 110, 87.3], PROG = [0, 1, 2, 3, 0, 1, 3, 1];   // C - G - Am - F, twice, the second time ending on G
  const BASS_STEPS = [0, 3, 6, 8, 10, 12, 14], STAB_STEPS = [0, 3, 6, 10, 12], PENT = [523, 587, 659, 784, 880, 1047], MEL16 = [2, -1, 3, -1, 4, 3, -1, 2, -1, 3, 4, -1, 5, 4, 3, -1];
  return {
    init,
    setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : .7; },
    // kinds: heavy (principal), heel (female), brisk (blue), shuffle (beige)
    step(kind) {
      if (kind === 'heavy') { tone(62, .24, 'sine', .9, 0, 38); noise(.12, .5, 300); }
      else if (kind === 'heel') { tone(1500, .035, 'square', .09); noise(.04, .35, 3500, 'highpass'); }
      else if (kind === 'brisk') { tone(110, .1, 'sine', .5, 0, 70); noise(.05, .3, 1200); }
      else { tone(190, .07, 'triangle', .25, 0, 130); noise(.09, .12, 700, 'bandpass'); }
    },
    hum(i) { const n = [392, 440, 494, 523, 494, 440][i % 6]; tone(n, .22, 'triangle', .13); tone(n * 2.01, .2, 'sine', .04); },
    // original accompaniment on its own 135 BPM sixteenth grid (n = step index, read off dance time). Full band from the very first step.
    music(n) {
      const k = n & 15, bar = n >> 4, ph = bar % 4, ci = PROG[bar % 8], ch = CH[ci], root = BS[ci], dyn = (.84 + .05 * ph + (k % 4 === 0 ? .06 : 0)) * ml;
      if (k % 4 === 0 || k === 10) tone(155, .13, 'sine', (k % 4 ? .32 : .6) * dyn, 0, 46, mb);                                  // kick: four on the floor + a push
      if (k === 4 || k === 12) { noise(.11, .34 * dyn, 2600, 'bandpass', 0, mb); tone(200, .07, 'triangle', .14 * dyn, 0, 120, mb); }   // clap on 2 and 4
      if (ph === 3 && k >= 13) noise(.04, .16 * dyn, 3000, 'bandpass', 0, mb);                                                    // fill into the next phrase
      if (ph === 0 && k === 0 && bar > 0) noise(.45, .13 * dyn, 5200, 'highpass', 0, mb);                                         // crash on the phrase start
      if (k % 2 === 0) noise(.03, (k % 4 === 2 ? .13 : .08) * dyn, 7600, 'highpass', 0, mb); else noise(.015, .045 * dyn, 9200, 'highpass', 0, mb);
      if (k === 6 || k === 14) noise(.11, .08 * dyn, 6400, 'highpass', 0, mb);                                                    // open hat
      if (BASS_STEPS.includes(k)) tone(root * (k === 6 || k === 14 ? 2 : k === 10 ? 1.5 : 1), .2, 'triangle', .36 * dyn, 0, 0, mb);   // bouncing bass
      if (STAB_STEPS.includes(k)) { for (const f of ch) tone(f * (k === 6 ? 2 : 1), .17, 'triangle', .1 * dyn, 0, 0, mb); tone(ch[0] * 2, .14, 'sine', .05 * dyn, 0, 0, mb); }   // chord stabs
      if (k % 2 === 1) tone(ch[(k >> 1) % 3] * 2, .1, 'sine', .05 * dyn, 0, 0, mb);                                               // sparkling arpeggio on the off-sixteenths
      const m = MEL16[k]; if (m >= 0) tone(PENT[m] * (ph === 3 && bar % 8 > 3 ? 1.122 : 1), .17, 'square', .045 * dyn, 0, 0, mb);   // hook
    },
    // accents that line up with the students' big moves
    accent(kind) {
      if (kind === 'rise') { noise(.6, .05 * ml, 900, 'bandpass', 0, mb); tone(300, .6, 'sawtooth', .05 * ml, 0, 1200, mb); }
      else if (kind === 'jump') { tone(120, .2, 'sine', .55 * ml, 0, 40, mb); noise(.3, .2 * ml, 5000, 'highpass', 0, mb); for (const f of CH[0]) tone(f * 2, .3, 'triangle', .1 * ml, 0, 0, mb); }
      else if (kind === 'land') { tone(100, .25, 'sine', .6 * ml, 0, 36, mb); noise(.18, .24 * ml, 1200, 'lowpass', 0, mb); for (const f of CH[3]) tone(f, .28, 'triangle', .1 * ml, 0, 0, mb); }
      else if (kind === 'leap') { tone(140, .16, 'sine', .45 * ml, 0, 50, mb); noise(.2, .16 * ml, 4800, 'highpass', 0, mb); tone(784, .18, 'triangle', .08 * ml, 0, 1046, mb); }
      else { tone(135, .16, 'sine', .45 * ml, 0, 45, mb); noise(.25, .14 * ml, 5200, 'highpass', 0, mb); for (const f of CH[0]) tone(f * 2, .22, 'triangle', .08 * ml, 0, 0, mb); }
    },
    knob() { for (let i = 0; i < 4; i++) tone(1100 - i * 120, .04, 'square', .12, i * .07); },
    // metal handle rattling: bright clicks with a noisy edge, loud enough to cut through the music (it is not on the music bus)
    rattle() { for (let i = 0; i < 5; i++) { tone(1900 - (i % 2) * 400, .035, 'square', .13, i * .055); noise(.03, .3, 4200, 'bandpass', i * .055); } },
    softStep() { tone(150, .06, 'sine', .1, 0, 90); noise(.05, .05, 600); },   // the one faint footfall of a quiet approach
    latch() { tone(900, .03, 'square', .1); tone(520, .05, 'square', .1, .04); noise(.05, .25, 1800, 'bandpass', .04); },
    cough() { noise(.16, .5, 700, 'bandpass'); noise(.2, .5, 600, 'bandpass', .22); tone(180, .3, 'sawtooth', .08, 0, 120); },
    creak() { tone(220, .5, 'sawtooth', .07, 0, 120); },
    lowWarn() { tone(660, .09, 'triangle', .07); tone(494, .12, 'triangle', .07, .1); },
    fizzle() { tone(330, .7, 'triangle', .22, 0, 80); noise(.35, .12, 500, 'lowpass'); },
    stopMusic() { fadeBus(.14); },
    cut() { fadeBus(.02); },
    duck(on) { ml = on ? .45 : 1; },
    sting() { tone(520, .18, 'square', .18, 0, 480); tone(380, .22, 'square', .18, .12, 300); tone(160, .6, 'sawtooth', .22, .26, 70); noise(.3, .3, 500, 'lowpass', .26); },
  };
})();

/* which hand plays on sixteenth step n; shared by the audio and the pianist's hand animation */
function pianoPattern(n) { const k = n & 15; return { l: [0, 3, 6, 8, 10, 12, 14].includes(k), r: [0, 3, 6, 10, 12].includes(k) }; }
