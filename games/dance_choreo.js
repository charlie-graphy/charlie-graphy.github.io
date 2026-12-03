/* Choreography for the 7 dancers, built from the attached reference video (33 s, 1054x550, 30 fps; analysed by reading frames, see the table in the reply).
   - The video's felt tempo measures about 68 BPM (audio autocorrelation 68-70, steps at about twice that), so BPM = 67.5 and the 36-beat loop is 32.0 s: game time == video time.
   - The routine is a timeline of clips (seconds of video time). Each clip gives joint targets; neighbours are cross-faded over 0.3 s.
   - Everything is a pure function of dance-time ds, so releasing freezes the pose and position, and pressing again resumes from the same point.
   - Simplified on purpose: the video's 10 dancers become 7 (4 back + 3 front); their free scrambling paths become three non-overlapping row swaps;
     the video's left-side kneeling cluster is done in place; joints are the 2D puppet's (shoulder, elbow, hip lift, squat, lean, tilt) - no hand shapes, spins or floor work. */
const BPM = 67.5, BEAT = 60 / BPM, BBEAT = 60 / 116, LOOP = 32, PI = Math.PI;
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const sn = Math.sin;
const down = (b) => .5 + .5 * Math.cos(2 * PI * b);
const air = (b) => 1 - down(b);
const mod = (v, m) => ((v % m) + m) % m;
const base = () => ({ kL: 0, kR: 0, aL: .15, aR: .15, eL: .4, eR: .4, lL: .03, lR: -.03, lean: 0, tilt: 0, sh: 0, squat: 0, jump: 0, dx: 0, headUp: 0, mouth: 0 });
const IDLE_POSE = () => Object.assign(base(), { aL: .06, aR: .06, eL: .12, eR: .12, mood: 'idle' });

/* clips: [start s, end s, name, fn(t, i) -> pose overrides]; B = beats, h = half-beats (the step grid) */
const CLIPS = [
  [0, 4, 'entrance', (t) => { const h = t / (BEAT / 2), st = sn(PI * h), up = sm(2.4, 3.4, t);   // 0-4 s: lively crossing steps with pumping arms, one arm rising towards the next section
    return { lL: .6 * Math.max(0, st), lR: .6 * Math.max(0, -st), aL: .55 + .5 * st, aR: lerp(.55 - .5 * st, 2.5, up), eL: .9 - .5 * st, eR: lerp(.9 + .5 * st, 0, up), jump: 7 * Math.abs(st), squat: 4 * (1 - Math.abs(st)), tilt: .09 * st, lean: .08 * sn(PI * h / 2), sh: 5 * st, mouth: .6 }; }],
  [4, 6, 'arm-up point', (t) => { const B = t / BEAT, k = sn(PI * B), r = sm(-.3, .3, k);   // 4-6 s: one arm thrust up while the other drops, swapping every beat, weight shifts side to side
    return { aR: lerp(.5, 2.7, r), eR: lerp(.9, 0, r), aL: lerp(2.7, .5, r), eL: lerp(0, .9, r), dx: 8 * k, lean: .1 * k, tilt: .1 * k, squat: 5 * down(B * 2), lL: .12 * Math.max(0, k), lR: .12 * Math.max(0, -k), mouth: .5 }; }],
  [6, 7.9, 'wings', (t) => { const h = t / (BEAT / 2);   // 6-7.9 s: both arms straight out to the sides, knees bouncing on the beat
    return { aL: 1.5 + .12 * air(h), aR: 1.5 + .12 * air(h), eL: .05, eR: .05, squat: 7 * down(h), lL: .05, lR: -.05, sh: 2 * sn(PI * h), mouth: .3 }; }],
  [7.9, 12, 'step-touch', (t) => { const B = t / BEAT, h = B * 2, st = sn(PI * B);   // 7.9-12 s: step-touch to each side, arms swing in opposition, elbows bent, snap
    return { dx: 18 * st, lL: .35 * Math.max(0, st), lR: .35 * Math.max(0, -st), aL: .55 + .6 * st, aR: .55 - .6 * st, eL: .8, eR: .8, sh: 5 * st, tilt: .13 * st, squat: 7 * down(h) + 4 * Math.abs(st), lean: .05 * st, mouth: .4 }; }],
  [12, 13.5, 'low paws', (t) => { const h = t / (BEAT / 2), up = sm(12.75, 13.15, t);   // 12-13.5 s: deep knee bend, both hands up at the head, then both arms thrown overhead
    return { squat: lerp(18 + 3 * down(h), 8, up), aL: lerp(1.2, 2.7, up), aR: lerp(1.2, 2.7, up), eL: lerp(-1.9, 0, up), eR: lerp(-1.9, 0, up), sh: 3 * sn(PI * h), lL: .2, lR: -.2, tilt: .08 * sn(PI * h), mouth: .8 }; }],
  [13.5, 14.9, 'cross-step', (t) => { const B = t / BEAT, st = sn(PI * B);   // 13.5-14.9 s: low hands, quick side steps along the line
    return { dx: 22 * st, lL: .5 * Math.max(0, st), lR: .5 * Math.max(0, -st), aL: .5 + .5 * st, aR: .5 - .5 * st, eL: .6, eR: .6, lean: .14 * st, tilt: .1 * st, squat: 8 * down(B * 2) + 3 * Math.abs(st), mouth: .5 }; }],
  [14.9, 18, 'hand wave', (t) => { const B = t / BEAT, h = B * 2, st = sn(PI * B);   // 14.9-18 s: one hand up waving at head height, other hand on the hip, knees dipping side to side
    return { aR: 2.0, eR: -.8 + .35 * sn(PI * h * 2), aL: .55, eL: 1.9, squat: 8 + 6 * Math.abs(st), tilt: .1 * st, lL: .15 * Math.max(0, st), lR: .15 * Math.max(0, -st), lean: .06 * st, mouth: .7 }; }],
  [18, 19.9, 'wide punches', (t) => { const B = t / BEAT, h = B * 2, s = sn(PI * h), crouch = sm(19.3, 19.8, t);   // 18-19.9 s: wide stance, arms drive forward and back, then crouch to jump
    return { aL: 1.1 + .6 * s, aR: 1.1 - .6 * s, eL: -.5 * s, eR: .5 * s, squat: 12 + 6 * crouch, lean: .1 * s, dx: 5 * s, lL: .3, lR: -.3, tilt: .08 * s, mouth: .9 }; }],
  [19.9, 20.7, 'jump', (t) => { const u = (t - 19.9) / .8, j = sn(PI * Math.min(1, u));   // 19.9-20.7 s: the big jump, both arms thrown up
    const crouch = 1 - sm(0, .18, u), land = sm(.82, .93, u) * (1 - sm(.93, 1, u) * .5);   // crouch before take-off, soft landing squat, then the rebound in the next clip
    return { jump: 52 * j, aL: lerp(.5, 3.0, sm(0, .35, u)), aR: lerp(.5, 3.0, sm(0, .35, u)), eL: .05, eR: .05, lL: .35 * j, lR: -.35 * j, kL: .75 * j, kR: .75 * j, squat: 20 * crouch + 22 * land, lean: -.05 * j, mouth: 1 }; }],
  [20.7, 21.7, 'scramble', (t) => { const h = t / (BEAT / 2) * 1.4, st = sn(PI * h);   // 20.7-21.7 s: scrambling run into the next spot
    return { lL: .7 * Math.max(0, st), lR: .7 * Math.max(0, -st), aL: .9 + .8 * st, aR: .9 - .8 * st, eL: -.8, eR: -.8, lean: .2, jump: 6 * Math.abs(st), squat: 8, mouth: .8 }; }],
  [21.7, 24.3, 'kneel', (t, i) => { const B = t / BEAT, d = sm(21.7, 22.0, t), clap = t < 22.5 ? sn(PI * B * 2) : 0, reach = sm(22.5, 22.8, t) * (1 - sm(23.4, 23.6, t)), rise = sm(23.5 + i * .09, 23.9 + i * .09, t);   // 21.7-24.3 s: down on one knee, clap, point/reach forward, then arms rise one after another
    return { squat: 30 * d, lL: .6 * d, lR: -.15 * d, lean: .08 * d, aL: lerp(lerp(.9, .35, reach), 2.8, rise), aR: lerp(lerp(.9 + .3 * clap, 1.3, reach), 2.8, rise), eL: lerp(lerp(-1.3, .1, reach), 0, rise), eR: lerp(lerp(-1.3, 0, reach), 0, rise), tilt: .06 * sn(PI * B), mouth: .7 }; }],
  [24.3, 26, 'stand cheer', (t) => { const h = t / (BEAT / 2), up = sm(24.3, 25.0, t), st = sn(PI * h);   // 24.3-26 s: spring back up, arms overhead
    return { squat: 30 * (1 - up) + 4 * (1 - st * st), lL: .6 * (1 - up) + .3 * Math.max(0, st), lR: .3 * Math.max(0, -st), aL: 2.5 + .25 * st, aR: 2.5 - .25 * st, eL: 0, eR: 0, jump: 6 * Math.abs(st) * up, lean: .06 * st, mouth: 1 }; }],
  [26, 31.4, 'leaps', (t, i) => { const B = t / BEAT, h = B * 2, st = sn(PI * h), ph = mod(t - 26 - i * .32, 2 * BEAT) / (2 * BEAT), j = ph < .5 ? sn(PI * ph / .5) : 0;   // 26-31 s: wide leaps passing along the line, arms flung out; between leaps a bouncy step
    return { jump: 46 * j + 5 * Math.abs(st) * (1 - j), squat: 14 * sm(.5, .6, ph) * (1 - sm(.6, .85, ph)), lL: .65 * j + .25 * Math.max(0, st) * (1 - j), lR: -.65 * j - .25 * Math.max(0, -st) * (1 - j), aL: lerp(.9 + .5 * st, 2.3, j), aR: lerp(.9 - .5 * st, 2.3, j), eL: lerp(-.4, 0, j), eR: lerp(-.4, 0, j), lean: .1 * st, tilt: .08 * st, mouth: 1 }; }],
  [31.4, 32, 'hands on hips', (t) => ({ aL: .6, aR: .6, eL: 1.9, eR: 1.9, squat: 2, tilt: 0, lL: .08, lR: -.08, mouth: .6 })],
];
function clipPose(t, i) {   // cross-fade into the next clip over the last .3 s of each clip
  t = mod(t, LOOP); let n = CLIPS.length - 1;
  for (let k = 0; k < CLIPS.length; k++) if (t < CLIPS[k][1]) { n = k; break; }
  const c = CLIPS[n], A = Object.assign(base(), c[3](t, i)), w = sm(c[1] - .3, c[1], t);
  if (w <= 0) return A;
  const nx = (n + 1) % CLIPS.length, N = Object.assign(base(), CLIPS[nx][3](nx === 0 ? t - LOOP : t, i)), p = {};
  for (const key in A) p[key] = lerp(A[key], N[key], w);
  return p;
}

/* ---- formation: 4 back + 3 front. Slots 0-3 back row, 4-6 front row. PERMS map slot -> dancer. ---- */
const SLOTS = [[300, 515], [420, 515], [540, 515], [660, 515], [360, 582], [480, 582], [600, 582]];
const PERMS = [[0, 1, 2, 3, 4, 5, 6], [0, 4, 2, 6, 1, 5, 3], [0, 4, 5, 6, 1, 2, 3]];   // 0 start, 1 outer pairs swapped rows, 2 all rows swapped
const INV = PERMS.map((p) => { const inv = []; p.forEach((d, slot) => { inv[d] = slot; }); return inv; });
// row swaps happen where the video has its crossing / scrambling passages; each is 0->1, 1->2, 2->1, 1->0 so neighbouring pairs never move together
const FORM = [[1.0, 3.5, 0, 1], [20.3, 21.8, 1, 2], [24.4, 26.0, 2, 1], [29.0, 31.0, 1, 0]];
function formationAt(ds) {
  const t = mod(ds, LOOP); let from = 0;
  for (const [t0, t1, a, c] of FORM) { if (t < t0) break; if (t < t1) return { from: a, to: c, k: (t - t0) / (t1 - t0), moving: true }; from = c; }
  return { from, to: from, k: 0, moving: false };
}
function dancerPos(d, ds) {
  const f = formationAt(ds), sa = SLOTS[INV[f.from][d]], sb = SLOTS[INV[f.to][d]], e = sm(0, 1, f.k);
  let x = lerp(sa[0], sb[0], e), y = lerp(sa[1], sb[1], e);
  if (f.moving && sa !== sb) x += (sb[1] > sa[1] ? 1 : -1) * 44 * sn(PI * e);   // swapping partners bow out to opposite sides
  return { x: Math.max(285, Math.min(705, x)), y };
}

/* streak = seconds of unbroken dancing. The routine itself (which move, where in the loop) depends only on ds;
   streak only scales how big it is: <1 s lively, 1-2 s bigger arms and torso, 2 s+ bigger hops and full-body motion. */
function dancerPose(s, ds, x, i, streak) {
  const amp = s.amp || 1, f = formationAt(ds), t = ds - (s.lag || 0), k = streak == null ? 3 : streak, s1 = sm(0, 1, k), s2 = sm(1, 2.2, k);
  const p = clipPose(t, i || 0), h = ds / (BEAT / 2), st = sn(PI * h), hit = Math.abs(st), bs = sn(PI * ds / BEAT);   // st: half-beat step (alternating feet), hit: 0 on every footfall, 1 at the apex, bs: beat-long side sway
  if (f.moving) {   // keep dancing while changing rows: a beat-locked step on top of the clip's own arms
    const w = sn(PI * f.k);
    p.lL = Math.max(p.lL, .4 * Math.max(0, st) * w); p.lR = Math.min(p.lR, -.4 * Math.max(0, -st) * w); p.jump = Math.max(p.jump, 8 * hit * w);
  }
  // fun from the very first press (s1 = s2 = 0 is already a full bounce); streak only adds energy on top
  const room = 1 - Math.min(1, p.squat / 26), lift = (.5 + .3 * s1 + .2 * s2) * room;   // knees lift higher, but not while the clip itself is down on the floor
  p.kL = Math.max(p.kL || 0, lift * Math.max(0, st)); p.kR = Math.max(p.kR || 0, lift * Math.max(0, -st));
  p.lL += (.14 + .12 * s1) * Math.max(0, st); p.lR -= (.14 + .12 * s1) * Math.max(0, -st);
  p.tilt += (.08 + .08 * s1) * bs; p.sh += (3.2 + 3 * s1 + 2 * s2) * st; p.lean += .03 * s2 * sn(PI * ds / BEAT / 2);
  p.dx += (4 + 4 * s1) * bs;   // weight shifts from foot to foot
  p.jump += (5 + 3 * s1 + 8 * s2) * hit;   // each footfall is a little hop: take-off, apex, landing
  p.squat += (3 + 3 * s1) * Math.pow(1 - hit, 4);   // landing compression, springs back before the next hop
  const gA = .98 + .2 * s1 + .1 * s2, gB = 1 + .3 * s1 + .25 * s2, gJ = .95 + .2 * s1 + .6 * s2;
  p.jump = Math.min(78, p.jump * amp * gJ); p.dx *= amp * gB; p.squat *= amp * gB; p.lean *= amp * gB; p.sh *= amp * gB; p.tilt *= amp * gB;
  const arm = (.8 + .2 * amp) * gA;
  p.aL = Math.max(-.25, Math.min(3.05, .15 + (p.aL - .15) * arm)); p.aR = Math.max(-.25, Math.min(3.05, .15 + (p.aR - .15) * arm));
  p.eL = Math.max(-2.2, Math.min(2.1, p.eL)); p.eR = Math.max(-2.2, Math.min(2.1, p.eR));
  p.kL = Math.min(1, p.kL); p.kR = Math.min(1, p.kR);
  p.tilt += ((i || 0) % 3 - 1) * .012; p.mood = 'dance'; return p;   // small per-student lean so the line is not a copy
}

/* ---- music clock: separate from the choreography clock. The accompaniment runs at its own tempo (MBPM, sixteenth-note grid)
   but is still read off dance time, so release stops it and a new press picks it up at the matching spot. ---- */
const MBPM = 135, MSTEP = 60 / MBPM / 4;
const ACCENTS = [[0, 'hit'], [12.75, 'hit'], [19.2, 'rise'], [19.9, 'jump'], [20.35, 'hit'], [20.7, 'land'], [24.3, 'hit'], [26, 'leap'], [27.78, 'leap'], [29.56, 'leap'], [31.35, 'hit']];   // the students' big moves
function accentsBetween(a, b) {   // accent kinds whose loop time falls in (a, b] of dance time
  const out = [];
  for (let n = Math.floor(a / LOOP); n <= Math.floor(b / LOOP); n++) for (const [t, kind] of ACCENTS) { const at = n * LOOP + t; if (at > a && at <= b) out.push(kind); }
  return out;
}
function lerpPose(a, b, k) { const p = {}; for (const key in b) p[key] = typeof b[key] === 'number' && typeof a[key] === 'number' ? a[key] + (b[key] - a[key]) * k : b[key]; return p; }

/* ---- beige teacher: short solo routine in front of the door, never joins the line ---- */
const BEIGE_MOVES = [
  (b) => ({ aR: 2.6 + .2 * sn(2 * PI * b), aL: .5, eR: .2, eL: .9, lean: .14 * sn(PI * b), squat: 5 * down(b), lL: .1 * sn(PI * b), lR: -.1 * sn(PI * b), tilt: .1 * sn(PI * b) }),
  (b) => ({ aL: 1.0, aR: 1.0, eL: -.9, eR: -.9, sh: 7 * sn(2 * PI * b), squat: 3 * down(b), tilt: .12 * sn(PI * b) }),
  (b) => ({ lL: .9 * Math.max(0, sn(PI * b)), lR: .9 * Math.max(0, -sn(PI * b)), aL: .3 - .5 * sn(PI * b), aR: .3 + .5 * sn(PI * b), eL: .8, eR: .8, jump: 4 * air(b) }),
  (b) => ({ jump: 16 * air(b), aL: 1.7, aR: 1.7, eL: .2, eR: .2, tilt: .25 * sn(PI * b), lean: .1 * sn(PI * b), lL: .25 * air(b), lR: -.25 * air(b) }),
];
function beigeSoloPose(t) {
  const b = t / BBEAT, i = Math.floor(b / 2), c = mod(b, 2), k = sm(1.6, 2, c);
  const A = Object.assign(base(), BEIGE_MOVES[i % 4](b)), B = Object.assign(base(), BEIGE_MOVES[(i + 1) % 4](b)), p = {};
  for (const key in A) p[key] = lerp(A[key], B[key], k);
  return p;
}
function beigeWaitPose(now) { const s = sn(now / 300); return Object.assign(base(), { aL: .25, aR: .25, eL: .6, eR: .6, sh: 3 * s, squat: 2 * Math.abs(s), lL: Math.max(0, s) * .12, tilt: .04 * s }); }

/* ---- beige comic routine (original): deadpan look -> toe-tap -> shoulder shake -> bold short dance -> deadpan ----
   t = seconds of solo time (only advances while the player dances). Returns { pose, bold }. */
function beigeRoutine(t, now) {
  const b = t / BBEAT;
  if (t < .3) return { bold: false, pose: Object.assign(base(), { aL: .2, aR: .2, eL: .5, eR: .5, lL: Math.max(0, sn(PI * b * 2)) * .28, tilt: .03 * sn(PI * b) }) };                                           // toe tap on the beat
  if (t < .65) return { bold: false, pose: Object.assign(base(), { aL: .9, aR: .9, eL: -.9, eR: -.9, sh: 6 * sn(4 * PI * b), squat: 2 * Math.abs(sn(2 * PI * b)), tilt: .08 * sn(2 * PI * b) }) };       // shoulder shake
  return { bold: true, pose: beigeSoloPose(t - .65) };                                                                                                                                                 // bold dance
}
function beigeCoolPose(now, tc) { const tug = sm(.2, .5, tc) * (1 - sm(1.0, 1.3, tc)); return Object.assign(base(), { aL: .2 + tug * .8, aR: .2, eL: .5 + tug * 1.2, eR: .5, tilt: .02 * sn(now / 500) }); }
