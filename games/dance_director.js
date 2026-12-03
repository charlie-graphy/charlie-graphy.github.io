/* Director: staff spawning, phases, cues, sight rules. The gauge (흥) lives in game.js and reads BALANCE.gauge.
   Judgement: a dangerous teacher can only catch the player once the door is fully open AND sightDelay has passed.
   Releasing at any point before that is always safe. Every tunable number lives in BALANCE. */
const BALANCE = {
  maxDt: .1,                                      // longest time step the game clock accepts per frame (all timers share it)
  firstIn: .8,                                   // seconds of real time before the first visitor
  weights: { principal: .27, female: .25, blue: .25, beige: .23 },   // visitor odds (the same teacher never comes twice in a row)
  // 6-stage difficulty, indexed by accumulated dance seconds (never by survival time). Every row is interpolated linearly between the keyframes `at`, so nothing jumps at a stage border; after the last keyframe (60 s, stage 6) all values stay put.
  // stage 1 adapt 0-10 s | 2 alert 10-20 s | 3 tense 20-30 s | 4 danger 30-45 s | 5 extreme 45-60 s | 6 final 60 s+
  levels: { at: [0, 10, 20, 30, 45, 60],
    gap: [1.05, .9, .75, .6, .48, .42],         // base seconds between visits (+ random 0..gapJitter): 1.05-1.55 at the start ... .6-1.1 at 30 s ... .42-.92 from 60 s
    quiet: [.48, .50, .53, .56, .59, .62],      // quiet-approach chance (dangerous teachers)
    peek: [.40, .42, .45, .48, .52, .55],       // door-crack patrol chance (still needs peek.minDance)
    mix: [0, 0, .2, .5, .85, 1],                // 0 = base `weights`, 1 = `weightsMax`
    look: [0, 0, 0, 0, .12, .15],
    // reaction time: the SHORTEST time between the first clearly visible cue (silhouette on the glass / handle shaking) and the moment the teacher can see the room. Not a timer: it sets when the cues start, the state machine does the rest
    react: [.90, .85, .80, .75, .70, .65],
    warn: [1, 1, .88, .72, .68, .64],           // footstep length multiplier (audio lead-in; never below warnMin)
    idle: [.30, .28, .25, .22, .18, .15],       // quiet approach: seconds of nothing at all before the handle starts to move
    lag: [.06, .07, .08, .09, .10, .11] },      // quiet approach: the silhouette follows the first handle movement by this much             // extra seconds a dangerous teacher keeps looking (from 30 s on)
  weightsMax: { principal: .31, female: .285, blue: .285, beige: .12 },   // stage-6 draw weights (dangerous three = 88 %); beige is reduced, never removed
  // re-check: after a normal exit a dangerous teacher may come back ONCE for the same visit (decided once, at the first normal exit; never after a fake-out, never for beige)
  recheck: { from: 45, full: 60, chance: .2, safe: [.5, .8], idle: .1, openT: .26, look: [.38, .5] },   // chance 0 at `from`, rising linearly to `chance` at `full`; safe = quiet seconds after the exit; warn/openT: a rattle + silhouette cue (quiet-approach style), door opens a little faster, short look
  reactJitter: .1, frameMargin: .03, knobLag: .1, footOnly: .175,       // random extra reaction seconds (so it is never exactly the minimum), safety margin for frame timing (covers >= ~33 fps), normal approach: handle starts knobLag after the silhouette, footsteps alone last at least footOnly (the silhouette now starts earlier relative to the door, so this keeps normal approaches exactly as long as before)
  gapStart: 1.4, gapEnd: .6, gapJitter: .5,                           // (gap now comes from levels.gap below; these two are the stage-1 / stage-4 values)                           // seconds between visits (+ random 0..jitter): 1.4-1.9 early, .6-1.1 late
  warn: { principal: 1.2, female: 1.0, blue: 1.0, beige: 1.3 },      // footsteps before the door opens (+ random 0..warnJitter), x levels.warn
  warnJitter: .1, warnMin: .85,
  rookieVisits: 0, rookieWarnMul: 1,                               // the first visits give extra time to learn the cues
  sight: { open: .5, turn: .12 },                                     // the teacher can see once the door is `open` (50 %) of the way open (of its own doorMax: a door-crack patrol only opens 35 %); the head turns towards the class during the `turn` seconds before that
  openT: .35, sightDelay: .04,                                       // door opening time, then grace before the teacher can see
  peek: { chance: .35, minDance: 6, door: .35, openT: .3 },           // door-crack patrol: dangerous teachers only; door opens 35% and a face leans out
  quiet: { minCue: .65, extraGap: .3 },   // quiet approach (dangerous teachers only): nothing -> handle moves -> silhouette -> click -> door. minCue: absolute floor of the reaction time
  closeT: .3, closeSee: .1,                                          // door closing time; the teacher is still visible (and can still see) for the first closeSee seconds, then is gone
  look: { principal: [.55, .7], female: [.45, .6], blue: [.45, .6] },   // how long a dangerous teacher stays once the door is open
  beige: { stare: .2, walk: .3, dance: [1.5, 1.8], idleLeave: .9, maxStay: 3.0, cool: .25 },   // deadpan stare, solo length, patience, deadpan exit
  relief: { below: 30, extraGap: 1.0, runAfter: 2, runGap: .3 },                              // gauge nearly empty: the next visitor waits a little longer (a chance to recover, no free refill)
  pass: { chance: .15, minDance: 20, cooldown: 3 },                  // fake-outs: a dangerous teacher walks past (at most one per `cooldown` visits)
  gauge: { start: 45, max: 100, charge: [7, 11, 14], chargeAt: [1, 2], drain: 22, drainWatched: 15, low: 40, crit: 20, maxDt: .25 },   // %p per second; charge depends on seconds of unbroken dancing (<1 s, <2 s, longer); drainWatched only while a dangerous teacher is looking
};

const TYPES = {
  principal: { shout: '여러분!', name: '교장 선생님', danger: true, step: 'heavy', gap: .74, bub: '쿵', hint: '' },
  female: { shout: '어머!', name: '여자 선생님', danger: true, step: 'heel', gap: .34, bub: '또각', hint: '' },
  blue: { shout: '어?!', name: '남자 선생님', danger: true, step: 'brisk', gap: .42, bub: '뚜벅', hint: '' },
  beige: { name: '선생님', danger: false, step: 'shuffle', gap: .62, bub: '♪', hint: '' },
};
const OPEN_T = BALANCE.openT, SIGHT_DELAY = BALANCE.sightDelay;
const CXD = DOOR.x + DOOR.w / 2;
const SPOT = { x: 780, y: 522 }, DOORFOOT = { x: CXD - 34, y: DOOR.y + DOOR.h + 12 };
const clampD = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);

const Dir = {
  g: null, staff: null, nextIn: BALANCE.firstIn, count: 0, prev: null, shake: 0, sincePass: 99, dangerRun: 0, rechecks: 0,
  reset() { this.rechecks = 0; this.staff = null; this.nextIn = BALANCE.firstIn; this.count = 0; this.prev = null; this.shake = 0; this.sincePass = 99; this.dangerRun = 0; },
  // piecewise-linear lookup in BALANCE.levels, clamped at both ends
  tune(key, ds) { const L = BALANCE.levels, a = L.at, v = L[key]; if (ds <= a[0]) return v[0]; for (let i = 1; i < a.length; i++) if (ds <= a[i]) return lerp(v[i - 1], v[i], (ds - a[i - 1]) / (a[i] - a[i - 1])); return v[v.length - 1]; },
  stage(ds) { const a = BALANCE.levels.at; for (let i = a.length - 1; i > 0; i--) if (ds >= a[i]) return i + 1; return 1; },
  recheckChance(ds) { const R = BALANCE.recheck; return R.chance * clampD((ds - R.from) / (R.full - R.from), 0, 1); },
  // called when a dangerous teacher has closed the door normally; rolls the dice once per visit
  tryRecheck(s, ds) {
    if (!s.T.danger || s.pass || s.rechecked || s.rcRolled) return false;
    s.rcRolled = true; if (!(Math.random() < this.recheckChance(ds))) return false;
    const R = BALANCE.recheck; s.rechecked = true; this.rechecks++;
    s.phase = 'gone'; s.t = 0; s.goneT = rand(R.safe[0], R.safe[1]); s.door = 0; s.shadow = false; s.ap = 0; s.knobOn = false; s.knobT = 0; s.bubble = null; s.sightT = 0; return true;
  },
  // the same teacher comes back: handle rattle + silhouette + click (the quiet-approach cues, so it also reads with the sound off), then a slightly faster door
  beginRecheck(s, ds) {
    const R = BALANCE.recheck, B = BALANCE;
    s.phase = 'warn'; s.t = 0; s.quiet = true; s.peek = false; s.doorMax = 1; s.openT = R.openT; s.sightAt = R.openT * BALANCE.sight.open; s.sightAfter = this.sightAfter(R.openT);
    s.lead = this.lead(ds, R.openT); s.knobAt = Math.max(0, R.idle - (R.openT - this.sightAfter(R.openT))); s.warn = s.knobAt + s.lead; s.shadowAt = s.knobAt + Math.min(this.tune('lag', ds), Math.max(0, s.lead - .15)); s.stepped = false; s.rattles = 0; s.clicked = false; s.knobOn = false; s.knobT = 0; s.shadow = false; s.ap = 0; s.sightT = 0;
    s.lookDur = rand(R.look[0], R.look[1]);
  },
  // lead = seconds the first visible cue shows before the teacher can first see (door open + sightDelay). react (row) is the guaranteed minimum; the margin and a little jitter are added on top
  // sightAfter = seconds from the moment the door starts to open until the teacher can see = openT * sight.open + sightDelay (NOT the whole opening time any more)
  sightAfter(oT) { return oT * BALANCE.sight.open + SIGHT_DELAY; },
  lead(ds, oT, floor) { const B = BALANCE; return Math.max(this.tune('react', ds), floor || 0, B.quiet.minCue) + B.frameMargin + Math.random() * B.reactJitter - this.sightAfter(oT); },
  gap(ds) { return this.tune('gap', ds) + Math.random() * BALANCE.gapJitter; },
  spawn(ds) {
    const B = BALANCE, mix = this.tune('mix', ds), w = {}; for (const k in B.weights) w[k] = lerp(B.weights[k], B.weightsMax[k], mix); if (this.prev) delete w[this.prev];
    let r = Math.random() * Object.values(w).reduce((a, b) => a + b, 0), type = 'blue';
    for (const k in w) { r -= w[k]; if (r <= 0) { type = k; break; } }
    const T = TYPES[type], f2 = 1;
    this.prev = type; this.count++; this.sincePass++;
    const rookie = this.count <= B.rookieVisits;
    const pass = T.danger && !rookie && ds > B.pass.minDance && this.sincePass >= B.pass.cooldown && Math.random() < B.pass.chance;
    if (pass) this.sincePass = 0;
    const peek = T.danger && !pass && ds > B.peek.minDance && Math.random() < this.tune('peek', ds);
    const quiet = T.danger && !pass && Math.random() < this.tune('quiet', ds);
    if (T.danger && !pass) this.dangerRun++; else if (!T.danger) this.dangerRun = 0;
    const look = B.look[type] || [0, 0], oT = peek ? B.peek.openT : OPEN_T;
    const lead = this.lead(ds, oT);
    let warn, shadowAt, knobAt;
    if (quiet) {   // nothing at all for `idle`, then the handle moves, the silhouette follows a moment later
      knobAt = Math.max(0, this.tune('idle', ds) - (oT - this.sightAfter(oT))); warn = knobAt + lead;   // the door now gets "seen through" earlier, so the silent lead-in gives back that much time: a quiet visit lasts exactly as long as before shadowAt = knobAt + Math.min(this.tune('lag', ds), Math.max(0, lead - .15));
    } else {       // footsteps first, then the silhouette, then the handle
      warn = Math.max(B.warnMin, (B.warn[type] + Math.random() * B.warnJitter) * this.tune('warn', ds), lead + B.footOnly);
      shadowAt = warn - lead; knobAt = shadowAt + Math.min(B.knobLag, Math.max(0, lead - .15));
    }
    this.staff = { type, T, phase: 'warn', t: 0, warn, pass, peek, quiet, openT: peek ? B.peek.openT : OPEN_T, sightAt: oT * B.sight.open, sightAfter: this.sightAfter(oT), rcRolled: false, rechecked: false, doorMax: peek ? B.peek.door : 1, rattles: 0, clicked: false,
      shadowAt, knobAt, lead, stepped: false, stepT: 0, hum: 0, knobOn: false, knobT: 0, bubble: null, door: 0, ap: 0, shadow: false, sightT: 0,
      lookDur: Math.max(.35, lerp(look[0], look[1], Math.random()) * f2 - B.closeSee + this.tune('look', ds)), danceT: 0, idle: 0, target: rand(B.beige.dance[0], B.beige.dance[1]),
      x: DOORFOOT.x, y: DOORFOOT.y, alpha: 0 };
  },
  // recovery is handled by the gap, never by the visitor's type: after a run of dangerous visits (or a quiet one) the next one just takes a little longer
  end(ds) { const q = this.staff && this.staff.quiet, R = BALANCE.relief; this.staff = null; this.nextIn = this.gap(ds) + (this.g != null && this.g < R.below ? R.extraGap : 0) + (q ? BALANCE.quiet.extraGap : 0) + (this.dangerRun >= R.runAfter ? R.runGap : 0); },
  // sight window: door open + sightDelay ... until the closing teacher has stepped back out of view (closeSee); the exit animation uses the same number
  // phases: warn / gone / fade / beige = never; open + look = from the moment the door is `sight.open` of the way open (+ sightDelay) (sightT counts from there, door-relative, carried across open -> look); close = until the teacher has stepped back (closeSee)
  sighted() { const s = this.staff; return !!(s && s.T.danger && (((s.phase === 'open' || s.phase === 'look') && s.sightT >= SIGHT_DELAY) || (s.phase === 'close' && s.t < BALANCE.closeSee))); },
  // seconds until this dangerous teacher could first see the room (door open + sightDelay); null when nobody real is coming (beige, fake-out, already looking)
  // contract: seconds until sighted() turns true (same moment, same variables); null once the teacher can already see (or never will: beige, fake-out, gone, look, close)
  sightIn() { const s = this.staff; if (!s || !s.T.danger || s.pass) return null;
    if (s.phase === 'warn') return (s.warn - s.t) + s.sightAfter; if (s.phase === 'open' && s.sightT < SIGHT_DELAY) return s.sightAfter - s.t; return null; },
  beigeOut() { const s = this.staff; return !!(s && s.type === 'beige' && (s.phase === 'out' || s.phase === 'show' || s.phase === 'cool' || s.phase === 'back')); },
  update(dt, ds, dancing) {
    const s = this.staff, B = BALANCE;
    if (!s) { this.nextIn -= dt; if (this.nextIn <= 0) this.spawn(ds); return; }   // the countdown runs on real time: stopping neither speeds it up nor slows it down
    const T = s.T; s.t += dt;
    if (s.bubble) { s.bubble.t -= dt; if (s.bubble.t <= 0) s.bubble = null; }
    switch (s.phase) {
      case 'warn':
        if (s.quiet) {   // quiet approach: no footsteps (one faint one), the handle rattles first, the silhouette follows, a short click warns, then the door
          if (!s.stepped) { s.stepped = true; SFX.softStep(); }
          if (!s.knobOn && s.t >= s.knobAt) s.knobOn = true;   // the handle is the first visible cue
          if (s.knobOn) s.knobT += dt; if (s.t >= s.shadowAt) s.shadow = true;
          if (s.rattles === 0 && s.knobOn) { s.rattles = 1; SFX.rattle(); }
          if (s.rattles === 1 && s.t >= s.knobAt + .4 && s.warn - s.t > .3) { s.rattles = 2; SFX.rattle(); }
          if (!s.clicked && s.t >= s.warn - .22) { s.clicked = true; SFX.knob(); }
          s.ap = s.shadow ? Math.max(.08, Math.min(1, (s.t - s.shadowAt) / Math.max(.1, s.warn - s.shadowAt))) : 0;
          if (s.t >= s.warn) { s.t = 0; s.phase = 'open'; SFX.creak(); }
          break;
        }
        // footsteps first; the silhouette starts at shadowAt (warn - lead, set in spawn), the handle follows
        if (s.t >= s.shadowAt) s.shadow = true;
        s.ap = s.shadow ? Math.max(.08, Math.min(1, (s.t - s.shadowAt) / Math.max(.1, s.warn - s.shadowAt))) : 0; s.stepT -= dt;
        if (s.stepT <= 0 && s.t < s.warn - .15) {
          s.stepT = T.gap; SFX.step(T.step); if (T.step === 'heavy') this.shake = .09;
          s.bubble = { txt: T.bub, t: .28 };
          if (s.type === 'beige') { SFX.hum(s.hum); s.hum++; }
        }
        if (s.t >= s.knobAt) { if (!s.knobOn && !s.pass) { s.knobOn = true; SFX.knob(); } if (s.knobOn) s.knobT += dt; }
        if (s.t >= s.warn) { s.t = 0; if (s.pass) s.phase = 'fade'; else { s.phase = 'open'; SFX.creak(); } }
        break;
      case 'fade':   // same footsteps, drifting away; the knob never rattles and the door never opens
        s.ap = Math.max(.1, .8 - s.t * .7); s.stepT -= dt;
        if (s.stepT <= 0) { s.stepT = T.gap; SFX.step(T.step); s.bubble = { txt: T.bub, t: .28 }; }
        if (s.t >= 1.1) this.end(ds);
        break;
      case 'gone':   // between the exit and the return: nobody is visible and nobody can see; the player may dance freely
        s.door = 0; s.ap = 0; s.shadow = false; if (s.t >= s.goneT) this.beginRecheck(s, ds);
        break;
      case 'open':
        { const oT = s.openT; s.door = s.doorMax * Math.min(1, s.t / oT); s.sightT = Math.max(0, s.t - s.sightAt);   // sight is a function of the door: progress s.door / s.doorMax = s.t / oT
        if (s.t >= oT) { s.door = s.doorMax; s.t -= oT; s.phase = T.danger ? 'look' : 'stare'; if (!T.danger) s.t = 0; } }
        break;
      case 'look':
        s.door = s.doorMax; s.sightT = s.openT - s.sightAt + s.t;
        if (s.t >= s.lookDur) { s.t = 0; s.phase = 'close'; }
        break;
      case 'stare':   // beige: stands in the doorway and studies the class with a straight face
        s.door = 1; if (s.t >= B.beige.stare) { s.t = 0; s.phase = 'out'; }
        break;
      case 'out': {
        s.door = 1; const e = sm(0, 1, s.t / B.beige.walk); s.x = lerp(DOORFOOT.x, SPOT.x, e); s.y = lerp(DOORFOOT.y, SPOT.y, e); s.alpha = 1;
        if (s.t >= B.beige.walk) { s.t = 0; s.phase = 'show'; }
        break; }
      case 'show':   // the solo clock (danceT) only runs while the player dances
        s.door = 1; s.x = SPOT.x; s.y = SPOT.y;
        if (dancing) s.danceT += dt; else s.idle += dt;
        if (s.danceT >= s.target || s.idle >= B.beige.idleLeave || s.t > B.beige.maxStay) {
          s.t = 0; s.phase = 'cool';
        }
        break;
      case 'cool':   // back to a straight face, tidy the lapels
        s.door = 1; if (s.t >= B.beige.cool) { s.t = 0; s.phase = 'back'; }
        break;
      case 'back': {
        s.door = 1; const w = B.beige.walk, e = sm(0, 1, s.t / w); s.x = lerp(SPOT.x, DOORFOOT.x, e); s.y = lerp(SPOT.y, DOORFOOT.y, e); s.alpha = 1 - sm(.65, 1, s.t / w);
        if (s.t >= w) { s.t = 0; s.phase = 'close'; }
        break; }
      case 'close':
        s.door = s.doorMax * Math.max(0, 1 - s.t / B.closeT);
        if (s.t >= B.closeT) { if (s.T.danger) SFX.latch(); if (!this.tryRecheck(s, ds)) this.end(ds); }
        break;
    }
  },
};
