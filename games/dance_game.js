/* Game: input, flow, scene composition, render loop. Staff logic lives in director.js, dance logic in choreo.js. */
(() => {
  const $ = (id) => document.getElementById(id);
  const cv = $('cv'), ctx = cv.getContext('2d'), stageEl = $('stage');
  const bg = makeBackground();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const PIANIST = { x: 176, y: 498 };
  // d0-d3 start in the back row, d4-d6 in front. d4 wears horn-rim glasses, d5 is the lead.
  const DANCERS = [
    { blazer: true, vest: true, tie: true, hair: '#14100d', amp: .97, lag: .01, exp: 0 },
    { blazer: true, vest: false, tie: false, hair: '#241811', amp: 1.03, lag: 0, exp: 1 },
    { blazer: true, vest: true, tie: false, hair: '#17120f', amp: .95, lag: .015, exp: 2 },
    { blazer: true, vest: false, tie: true, hair: '#2c2018', amp: 1, lag: .01, exp: 0 },
    { blazer: true, vest: true, tie: true, glasses: true, hair: '#15110e', amp: 1.05, lag: 0, exp: 1 },
    { blazer: true, vest: true, tie: true, main: true, jacketClosed: true, hair: '#14100d', amp: 1.05, lag: 0, exp: 0 },
    { blazer: true, vest: false, tie: true, hair: '#241811', amp: 1, lag: .01, exp: 2 },
  ];
  const KINDS = ['freeze', 'tidy', 'wobble', 'peek', 'slip', 'freeze', 'panic'];   // game-over reactions, one per student
  const persp = (y) => lerp(.92, 1.12, clamp((y - 515) / 67, 0, 1));

  const HOME_URL = '';   // set the page the home button should open; while empty, home just abandons the run and returns to the title card
  let state = 'intro', dancing = false, danceAcc = 0, paused = false;   // danceAcc: ms of real dancing, advanced by the one shared game clock (dt)
  const pointers = new Set(); let spaceDown = false, spaceLock = false;
  let streak = 0, gauge = BALANCE.gauge.start, lowWarned = false, fullFx = 0, lastHitL = -1e9, lastHitR = -1e9, lastTs = 0, lastE = -1, prevDs = 0, lastPose = null, blendFrom = null, blendAt = -1e9, releaseFrom = null, releaseAt = -1e9, nearMiss = false, fresh = true, over = null, shake = 0, notes = [], noteT = 0;

  /* ---------- layout (no overlap: lanes in choreo + a separation pass) ---------- */
  function layout(ds) {
    const P = DANCERS.map((d, i) => dancerPos(i, ds));
    for (let it = 0; it < 2; it++) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const dx = P[i].x - P[j].x, dy = P[i].y - P[j].y;
      if (Math.abs(dy) < 28 && Math.abs(dx) < 50) { const push = (50 - Math.abs(dx)) / 2, sg = dx >= 0 ? 1 : -1; P[i].x += sg * push; P[j].x -= sg * push; }
    }
    return P;
  }

  /* ---------- poses ---------- */
  // freeze frame: every pose that is drawn is remembered; on release it simply stays. Pressing again blends from it into the live dance in ~.14 s, so quick taps never pop.
  const resetPoses = () => { nearMiss = false; releaseAt = -1e9; lastPose = DANCERS.map(() => IDLE_POSE()); blendFrom = null; fresh = true; prevDs = 0; };
  resetPoses();
  // "who, me?": after a sudden stop each student straightens up in a different way (shoulders, arms, head). Pure drawing: input, music and sight checks never wait for it.
  function settlePose(i, tr, near) {
    const tr0 = tr; if (near) tr *= (i === 4 ? 1.5 : 1.25);   // after a close call the tidy-up gestures come a little faster
    const p = IDLE_POSE(), a = sm(.08, .26, tr), act = sm(.1, .22, tr) * (1 - sm(.5, .64, tr)), w = Math.sin(tr * 15); p.mood = 'idle';   // act: a small .4 s gesture that starts after the pose has settled, then the arm drops again
    switch (i) {
      case 0: p.aR = lerp(.1, .9, act); p.eR = lerp(.1, -1.8, act) + .3 * w * act; p.sh = 1.2 * w * act; p.tilt = .03 * a; break;                      // smooths a sleeve (hand rubs across the other arm)
      case 1: p.aL = p.aR = lerp(.1, .3, a); p.eL = p.eR = lerp(.1, -1.1, a); p.squat = 1; break;                                                // hands neatly together, then stays
      case 2: p.tilt = .13 * a; p.aL = p.aR = .08; p.lean = .04 * a; p.mood = 'caught'; p.look = 2 * Math.sin(Math.min(tr, .9) * 3.2) ; p.mouth = 0; break;   // turns his head away, eyes wander (feigned innocence)
      case 3: p.aL = lerp(.1, 1.0, act); p.eL = lerp(.1, -3.1, act) + .18 * w * act; p.sh = -1.5 * act; p.lean = -.03 * a; break;                // straightens his collar
      case 4: p.aR = lerp(.1, 2.2, act); p.eR = lerp(.1, 2.1, act) + .22 * Math.sin(tr * 20) * act; p.gl = lerp(6, 0, sm(.2, .42, tr)); p.tilt = -.05 * act; break;   // pushes his glasses up
      case 5: p.headUp = 2 * a; p.aL = p.aR = .04; p.eL = p.eR = .06; p.squat = -1 * a; break;                                                   // lead in the buttoned jacket: tall, straight, unbothered
      default: p.aL = p.aR = .02; p.eL = p.eR = .1; p.lean = -.03 * a; break;                                                                    // hands behind the back, calm
    }
    if (near) {   // 'that was close': ~.1-.15 s flinch (wide eyes, head sinks between the shoulders, hands jerk up), then it melts into the usual poker face. Pose and face only: no jumping, no shake.
      const dur = [.2, .15, .27, .18, .22, .07, .17][i], sp = sm(0, .02, tr0) * (1 - sm(dur * .55, dur + .1, tr0));
      p.headUp -= 3 * sp; p.lean -= .05 * sp; p.sh += (i % 2 ? 2.5 : -2.5) * sp;
      p.aL = Math.max(p.aL, .4 * sp); p.aR = Math.max(p.aR, .4 * sp);
      if (tr0 < dur) { p.mood = 'caught'; p.look = i === 2 ? lerp(-1.8, 2.0, sm(dur * .55, dur, tr0)) : 0; }
      if (i === 4) p.gl = Math.max(p.gl, 8 * sp);   // the glasses slip in the shock, then get pushed back
    }
    return p;
  }
  function overPose(i, now) {
    const tc = (now - over.t0) / 1000, snap = over.snap[i], kind = KINDS[i];
    if (over.reason === 'cold') { const idle = IDLE_POSE(), k = sm(0, .6, tc), p = {}; for (const key in idle) p[key] = typeof idle[key] === 'number' ? lerp(snap[key], idle[key], k) : idle[key];
      p.squat += 5 * k; p.lean = .16 * k * (i % 2 ? 1 : -1); p.aL = .05; p.aR = .05; p.sh = Math.sin(tc * 1.5 + i) * .8; p.mood = 'idle'; return p; }
    if (kind === 'slip') { const p = Object.assign({}, snap); p.mood = 'caught'; p.dx = snap.dx * Math.max(0, 1 - tc * 6); p.jump = snap.jump * Math.max(0, 1 - tc * 6); p.look = 0; p.gl = sm(.25, 1.0, tc) * 7; p.aL = snap.aL; p.aR = snap.aR; return p; }
    if (kind === 'peek') { const p = Object.assign({}, snap); p.mood = 'caught'; p.jump = snap.jump * Math.max(0, 1 - tc * 6); p.look = (i % 2 ? -1 : 1) * 2.2 * sm(.2, .5, tc); p.tilt = (p.tilt || 0) * .5 + .12 * sm(.2, .6, tc); return p; }
    if (kind === 'tidy') { const idle = IDLE_POSE(), k = sm(0, .5, tc), p = {}; for (const key in idle) p[key] = typeof idle[key] === 'number' ? lerp(snap[key], idle[key], k) : idle[key];
      const f = sm(.3, .6, tc); p.aL = lerp(p.aL, 1.05, f); p.eL = lerp(p.eL, -1.9, f); p.aR = lerp(p.aR, 1.0, f); p.eR = lerp(p.eR, -1.8, f); p.sh = Math.sin(tc * 16) * 1.2 * f; p.mood = 'caught'; p.look = Math.sin(tc * 11) * 1.4; return p; }
    if (kind === 'freeze') { const p = Object.assign({}, snap); p.mood = 'caught'; p.dx = snap.dx + Math.sin(tc * 55) * (tc < 1.6 ? 1.2 : .4); p.look = Math.sin(tc * 9) * 2; p.jump = snap.jump * Math.max(0, 1 - tc * 6); return p; }
    const idle = IDLE_POSE(), k = sm(0, .9, tc), p = {};
    for (const key in idle) p[key] = typeof idle[key] === 'number' ? lerp(snap[key], idle[key], k) : idle[key];
    if (kind === 'wobble') { p.lean = Math.sin(tc * 6 + i) * .28 * (1 - sm(1.5, 2.5, tc) * .5); p.squat += 6; p.aL = .1; p.aR = .1; p.dx += Math.sin(tc * 4) * 6; }
    else { const fl = (1 - k) * .5 + .12; p.aL += Math.sin(tc * 32 + i) * fl; p.aR += Math.sin(tc * 29 + i * 2) * fl; p.lean += Math.sin(tc * 20 + i) * .05; p.dx += Math.sin(tc * 24 + i) * (3 + (1 - k) * 4); }
    p.mood = 'caught'; p.look = Math.sin(tc * 14 + i) * 2.4; return p;
  }
  function pianistPose(now, ds) {
    const b = ds / BEAT, s = Dir.staff, bo = Dir.beigeOut();
    if (state === 'over' && over.reason === 'cold') return { sway: 0, nod: 4, hr: 0, hl: 0, hx: 0, up: 0, mood: 'idle', play: false };
    if (state === 'over') { const tc = (now - over.t0) / 1000; return { sway: Math.sin(tc * 40) * 1.2, nod: 0, hr: 0, hl: 0, hx: 0, up: sm(.05, .3, tc), mood: 'caught', play: false }; }   // both hands fly up
    if (dancing) { const f = bo ? 1.5 : 1, hit = (t) => Math.max(0, 1 - (now - t) / 170);   // hands dip when a note actually sounds
      return { sway: Math.sin(PI * b) * 2.5 * f, nod: Math.abs(Math.sin(PI * b)) * 3.5 * f, hl: hit(lastHitL), hr: hit(lastHitR), hx: Math.sin(PI * b / 2) * 5 * f, up: 0, mood: 'dance', play: true }; }
    const nervous = s && s.T.danger && (s.phase === 'look' || s.phase === 'open');
    return { sway: Math.sin(now / 900) * .6, nod: 0, hl: 0, hr: 0, hx: 0, up: 0, mood: nervous ? 'caught' : bo ? 'dance' : 'idle', play: false };
  }

  /* ---------- input ---------- */
  function refreshDancing() { setDancing(state === 'play' && !paused && (pointers.size > 0 || spaceDown), performance.now()); }
  function setDancing(v, now) {
    if (v === dancing) return;
    if (v) { dancing = true; lastE = -1; fresh = false; blendFrom = lastPose.map((q) => Object.assign({}, q)); blendAt = now; prevDs = danceAcc / 1000; } else { dancing = false; SFX.stopMusic(); releaseFrom = lastPose.map((q) => Object.assign({ gl: 0, look: 0 }, q)); releaseAt = now; const ti = Dir.sightIn(); nearMiss = ti != null && ti <= .25; }   // purely cosmetic: a release this close to being seen gets a startled flinch   // input and sight checks are already OFF; only the drawing eases into the poker-face pose
    if (dancing && Dir.sighted()) caught(now);
  }
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || state !== 'play' || paused) return;
    SFX.init(); pointers.add(e.pointerId); try { document.documentElement.setPointerCapture(e.pointerId); } catch (x) {}
    refreshDancing(); e.preventDefault();
  });
  const up = (e) => { if (pointers.delete(e.pointerId)) refreshDancing(); };
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  window.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && e.buttons === 0 && pointers.has(e.pointerId)) up(e); });
  document.addEventListener('lostpointercapture', up);
  const releaseAll = () => { pointers.clear(); spaceDown = false; refreshDancing(); };
  window.addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', () => { if (document.hidden) releaseAll(); });
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' && e.key !== ' ') return;
    e.preventDefault(); if (e.repeat) return;
    if (state === 'intro') { startGame(); spaceLock = true; return; }
    if (state === 'over') { if (!$('over').hidden) { startGame(); spaceLock = true; } return; }
    if (spaceLock) return; SFX.init(); spaceDown = true; refreshDancing();
  });
  window.addEventListener('keyup', (e) => { if (e.code !== 'Space' && e.key !== ' ') return; e.preventDefault(); spaceLock = false; spaceDown = false; refreshDancing(); });

  /* ---------- flow ---------- */
  function startGame() {
    SFX.init(); const now = performance.now();
    pointers.clear(); spaceDown = false; dancing = false; danceAcc = 0; streak = 0; lastE = -1; resetPoses(); notes = []; Dir.reset(); gauge = BALANCE.gauge.start; lowWarned = false; fullFx = 0; setGauge();
    state = 'play'; over = null; shake = 0;
    $('intro').hidden = true; $('over').hidden = true;
  }
  function goHome() {
    releaseAll(); SFX.stopMusic(); SFX.cut();
    if (HOME_URL) { location.href = HOME_URL; return; }
    Dir.reset(); danceAcc = 0; streak = 0; gauge = BALANCE.gauge.start; lowWarned = false; fullFx = 0; setGauge(); over = null; shake = 0; lastE = -1; resetPoses();
    state = 'intro'; $('over').hidden = true; $('intro').hidden = false;
  }
  $('home').addEventListener('click', () => { goHome(); $('home').blur(); });
  function setGauge() {
    const G = BALANCE.gauge, v = clamp(gauge, 0, G.max), pct = v / G.max * 100, el = $('gauge');
    $('gFill').style.width = pct + '%'; $('gNum').textContent = Math.round(pct) + '%';
    el.classList.toggle('mid', v <= G.low && v > G.crit); el.classList.toggle('crit', v <= G.crit); el.classList.toggle('full', v >= G.max);
  }
  function caught(now) { if (state === 'play' && Dir.staff) endGame(now, 'caught', Dir.staff.T); }
  // one entry point for both endings; the state check makes a same-frame double trigger run only once
  function endGame(now, reason, T) {
    if (state !== 'play') return;
    dancing = false;
    pointers.clear(); spaceDown = false; SFX.stopMusic();
    const ds = danceAcc / 1000, P = layout(ds), cold = reason === 'cold';
    over = { t0: now, snap: DANCERS.map((d, i) => Object.assign({}, lastPose[i])), total: ds, T: cold ? null : T, reason };
    state = 'over';
    if (cold) { shake = 0; SFX.cut(); setTimeout(() => SFX.fizzle(), 60); } else { shake = .6; SFX.cut(); setTimeout(() => SFX.sting(), 60); }
    $('overTitle').textContent = cold ? '흥이 식어버렸다!' : '들켰다!';
    $('overTime').textContent = ds.toFixed(2) + '초';
    $('overMsg').textContent = cold ? '오랫동안 춤을 안췄어요. 선생님이 없을 땐 춤을 열심히 추세요.' : T.name + '에게 들켰어요. ' + T.hint;
    setTimeout(() => { if (state === 'over' && over && over.t0 === now) $('over').hidden = false; }, cold ? 600 : 800);
  }
  $('startBtn').addEventListener('click', () => { if (state === 'intro') startGame(); });
  $('retryBtn').addEventListener('click', () => { if (state === 'over' && !$('over').hidden) startGame(); });
  $('mute').addEventListener('click', () => { const m = $('mute').getAttribute('aria-pressed') !== 'true'; $('mute').setAttribute('aria-pressed', String(m)); $('mute').setAttribute('aria-label', m ? '소리 켜기' : '소리 끄기'); SFX.init(); SFX.setMuted(m); $('mute').blur(); });

  /* ---------- loop ---------- */
  let cssW = 0, cssH = 0, dpr = 1;
  function resize() { dpr = Math.min(window.devicePixelRatio || 1, 2); cssW = stageEl.clientWidth; cssH = stageEl.clientHeight;   // layout size: the stage may be turned 90 degrees on an upright phone, getBoundingClientRect would report the turned box
    cv.width = Math.max(1, Math.round(cssW * dpr)); cv.height = Math.max(1, Math.round(cssH * dpr)); }
  new ResizeObserver(resize).observe(stageEl); window.addEventListener('resize', resize); resize();

  /* ---------- pause: hidden tab (an upright phone shows the game turned 90 degrees, see index.html) ---------- */
  const mqPortrait = window.matchMedia('(orientation: portrait) and (hover: none) and (pointer: coarse)');
  function updatePause() {
    const p = document.hidden;   // an upright phone no longer blocks the game: the screen is turned by CSS instead
    if (p === paused) return;
    paused = p; lastTs = 0;
    if (p) { pointers.clear(); spaceDown = false; refreshDancing(); SFX.stopMusic(); }   // nothing is restored on resume: the player presses again
  }
  mqPortrait.addEventListener ? mqPortrait.addEventListener('change', updatePause) : mqPortrait.addListener(updatePause);
  window.addEventListener('orientationchange', updatePause); window.addEventListener('resize', updatePause);
  document.addEventListener('visibilitychange', updatePause); updatePause();
  if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));

  let lastShown = '';
  function frame() {
    const now = performance.now(), raw = (now - (lastTs || now)) / 1000; lastTs = now;
    // one clock for everything: capped so a stalled frame slows the game down instead of jumping it; zero while paused
    const dt = paused ? 0 : Math.min(BALANCE.maxDt, raw), gdt = dt;
    if (state === 'play' && dancing) danceAcc += dt * 1000;
    const ds = state === 'over' ? over.total : danceAcc / 1000;
    if (state === 'play' && !paused) {
      Dir.g = gauge; Dir.update(dt, ds, dancing);
      SFX.duck(!!(Dir.staff && !Dir.staff.quiet && (Dir.staff.phase === 'warn' || Dir.staff.phase === 'fade')));   // a quiet approach never lowers the music: that is the surprise, the rattle cuts through
      if (dancing && Dir.sighted()) caught(now);
      if (state === 'play') {   // 흥 gauge: real elapsed time, charged only by actual dancing
        const G = BALANCE.gauge, st = Dir.staff, watched = !!(st && st.T.danger && st.phase === 'look');
        const was = gauge; streak = dancing ? streak + gdt : 0;   // unbroken dancing seconds (internal only; not the recorded dance time)
        const rate = dancing ? G.charge[streak < G.chargeAt[0] ? 0 : streak < G.chargeAt[1] ? 1 : 2] : -(watched ? G.drainWatched : G.drain);
        gauge = clamp(gauge + rate * gdt, 0, G.max);
        if (gauge >= G.max && was < G.max) fullFx = .6;
        if (gauge <= G.crit && !lowWarned) { lowWarned = true; SFX.lowWarn(); } else if (gauge > G.crit + 5) lowWarned = false;
        setGauge();
        if (gauge <= 0) endGame(now, 'cold');
      }
    }
    if (fullFx > 0) fullFx = Math.max(0, fullFx - dt);
    if (state === 'play' && dancing && !paused) {
      const e = Math.floor(ds / MSTEP); if (e !== lastE) { lastE = e; SFX.music(e); const pt = pianoPattern(e); if (pt.l) lastHitL = now; if (pt.r) lastHitR = now; }   // music clock (135 BPM grid) is independent of the 67.5 BPM choreography but read off the same dance time
      for (const kind of accentsBetween(prevDs, ds)) SFX.accent(kind);
      noteT -= dt; if (noteT <= 0) { noteT = .55; notes.push({ x: 120 + Math.random() * 90, y: 330, t: 1, txt: Math.random() < .5 ? '♪' : '♫' }); }
      if (Dir.beigeOut() && Dir.staff.phase === 'show' && Math.random() < dt * 5) notes.push({ x: SPOT.x - 30 + Math.random() * 60, y: SPOT.y - 150, t: 1, txt: '♪' });
    }
    prevDs = ds;
    for (const n of notes) { n.t -= dt; n.y -= 46 * dt; } notes = notes.filter((n) => n.t > 0);
    if (shake > 0) shake = Math.max(0, shake - dt); if (Dir.shake > 0) Dir.shake = Math.max(0, Dir.shake - dt);
    const txt = ds.toFixed(2).padStart(5, '0'); if (txt !== lastShown) { lastShown = txt; $('timer').innerHTML = txt + '<small>초</small>'; }
    render(now, ds);
    requestAnimationFrame(frame);
  }

  // each dangerous teacher scans differently; the head is already turned toward the class when the sight check starts (sightT >= SIGHT_DELAY)
  // the teacher's gaze follows the same rule as the sight check: the door opens looking down the corridor, the head turns towards the class during the `sight.turn` seconds before the sight window opens
  // (door `sight.open` of the way open + sightDelay), and from the moment sighted() turns true the teacher is looking at the class (t = seconds since then, continuous across open -> look)
  function staffCheck(s, now) {
    const seeing = s.phase === 'close' || ((s.phase === 'look' || (s.phase === 'open' && s.T.danger)) && s.sightT >= SIGHT_DELAY), t = Math.max(0, s.sightT - SIGHT_DELAY);
    if (!seeing) {
      const TURN = BALANCE.sight.turn, u = s.phase === 'open' && s.T.danger ? sm(0, 1, (s.t - (s.sightAt + SIGHT_DELAY - TURN)) / TURN) : 0;
      if (u <= 0) return { look: 1.4, pose: { lean: 0, tilt: .05 }, smile: false };   // eyes and head turned away from the class (towards the corridor) until the head starts to turn
      const c = styleCheck(s, now, 0);   // blend the away-pose into the first frame of the look-in pose, so nothing pops when detection starts
      return { look: lerp(1.4, c.look, u), pose: { lean: (c.pose.lean || 0) * u, tilt: lerp(.05, c.pose.tilt || 0, u), dx: (c.pose.dx || 0) * u }, smile: false };
    }
    return styleCheck(s, now, t);
  }
  function styleCheck(s, now, t) {
    if (s.type === 'principal') { const l = t < .26 ? -2 : 1.9; return { look: l, pose: { lean: .04, tilt: l * .05 }, smile: false }; }   // short, hard turns
    if (s.type === 'female') return { look: -1.4 + .3 * Math.sin(now / 260), pose: { lean: .09 * sm(0, .1, t), dx: -7 * sm(0, .25, t), tilt: .12 * sm(0, .1, t) }, smile: true };   // leans in, head poked round the door
    if (s.type === 'blue') return { look: -2 * Math.cos(t * 12), pose: { lean: .03, tilt: Math.sin(t * 12) * -.03 }, smile: false };   // quick sweep
    return { look: 0, pose: {}, smile: false };
  }
  function drawBeige(s, now) {
    const walking = s.phase === 'out' || s.phase === 'back', sw = Math.sin(now / 105);
    let bold = false, pose;
    if (walking) pose = { lL: sw * .5, lR: -sw * .5, aL: -sw * .3 + .15, aR: sw * .3 + .15, eL: .3, eR: .3, jump: Math.abs(sw) * 2, tilt: sw * .04 };
    else if (s.phase === 'cool') pose = beigeCoolPose(now, s.t);
    else if (dancing) { const r = beigeRoutine(s.danceT, now); pose = r.pose; bold = r.bold; }
    else pose = beigeWaitPose(now);
    const k = lerp(1.08, 1.16, clamp((s.y - DOORFOOT.y) / (SPOT.y - DOORFOOT.y), 0, 1));
    ctx.save(); ctx.globalAlpha = s.alpha; ctx.translate(s.x, s.y); ctx.scale(k, k);
    drawStaff(ctx, 'beige', { pose, smile: bold, look: 0 }); ctx.restore();   // wide grin only while dancing; calm face otherwise
  }

  function render(now, ds) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#0a1110'; ctx.fillRect(0, 0, cssW, cssH);
    const sc = Math.min(cssW / W, cssH / H), ox = (cssW - W * sc) / 2, oy = (cssH - H * sc) / 2;
    ctx.save(); ctx.translate(ox, oy); ctx.scale(sc, sc); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    const sh = Math.max(shake, Dir.shake * 1.2); if (sh > 0) ctx.translate((Math.random() - .5) * sh * 14, (Math.random() - .5) * sh * 14);
    ctx.drawImage(bg, 0, 0, W, H);
    const s = Dir.staff, ex = s && s.phase === 'close' && s.T.danger && state === 'play' ? sm(0, BALANCE.closeSee + .02, s.t) : 0;   // exit: the teacher steps back through the door and is gone as detection ends
    // teacher standing in the doorway
    if (s && s.peek && s.door > .03 && (s.phase === 'open' || s.phase === 'look' || s.phase === 'close')) {   // door-crack patrol: a face leans out of the narrow gap
      const gap = DOOR.w * .82 * s.door, o = sm(.03, .2, s.door), ck = staffCheck(s, now), pk = Object.assign({}, ck.pose, { dx: -(ck.pose.dx || 0) * .5 - 28 * o, lean: (ck.pose.lean || 0) + .2 * o });
      ctx.save(); ctx.globalAlpha = o * (1 - ex); ctx.translate(DOOR.x + gap * .6 + 4 + 12 * ex, DOOR.y + DOOR.h + 6); ctx.scale(.98, .98);
      drawStaff(ctx, s.type, { alert: state === 'over', look: ck.look - .3, smile: ck.smile && state === 'play', pose: pk }); ctx.restore();
    } else if (s && s.door > (s.T.danger ? .12 : .25) && (s.phase === 'look' || s.phase === 'close' || s.phase === 'open' || s.phase === 'stare') && (s.T.danger || s.phase === 'open' || s.phase === 'stare')) {
      const o = s.T.danger ? sm(.12, .5, s.door) : sm(.25, 1, s.door), isB = s.type === 'beige', scanning = s.phase === 'look' && state === 'play';
      ctx.save(); ctx.globalAlpha = o * (1 - ex); ctx.translate(CXD - o * 34 + 26 * ex, DOOR.y + DOOR.h + o * 12); const k = .88 + o * .2; ctx.scale(k, k);
      const ck = staffCheck(s, now); drawStaff(ctx, s.type, { alert: state === 'over', look: ck.look, smile: ck.smile && state === 'play', pose: ck.pose });
      ctx.restore();
    }
    drawDoorPanel(ctx, s ? s.door : 0, s && s.shadow && s.phase === 'warn' ? s.type : s && s.phase === 'fade' ? s.type : null, s && s.knobOn && s.phase === 'warn' ? s.knobT : 0, s ? s.ap : 0);
    drawPianist(ctx, PIANIST.x, PIANIST.y, pianistPose(now, ds));
    // students and beige teacher, sorted by depth
    const P = layout(ds), danger = s && s.T.danger && (s.phase === 'look' || s.phase === 'open') && state === 'play', bo = Dir.beigeOut();
    const ents = P.map((p, i) => ({ y: p.y, i }));
    if (bo) ents.push({ y: s.y, beige: true });
    ents.sort((a, b) => a.y - b.y);
    for (const en of ents) {
      if (en.beige) { drawBeige(s, now); continue; }
      const i = en.i, d = DANCERS[i], pos = P[i];
      let p;
      if (state === 'over') p = overPose(i, now);
      else if (dancing) { p = dancerPose(d, ds, pos.x, i, streak); const bk = clamp((now - blendAt) / 110, 0, 1); if (blendFrom && bk < 1) p = lerpPose(blendFrom[i], p, bk * bk * (3 - 2 * bk)); lastPose[i] = p; p = Object.assign({}, p); p.jump += 7 * Math.sin(PI * clamp((now - blendAt) / 190, 0, 1)); }   // pressing again kicks off with a bright little hop
      else if (fresh) { p = IDLE_POSE(); p.sh = Math.sin(now / 900 + i) * .8; p.squat = Math.sin(now / 1100 + i) * .6; if (danger) { p.mood = 'caught'; p.look = -1.6; } }
      else {   // stopped: the dance pose settles into this student's own poker-face pose within ~.16 s (jumpers land, positions stay where the formation was)
        const tr = (now - releaseAt) / 1000, tg = settlePose(i, tr, nearMiss); if (bo) tg.mood = 'dance';
        p = lerpPose(releaseFrom[i], tg, nearMiss ? sm(0, .07, tr) : sm(0, .16, tr));   // a flinch snaps in faster than a calm stop
        p.squat += 4 * Math.sin(PI * clamp(tr / .22, 0, 1)); lastPose[i] = p; p = Object.assign({}, p);   // remember what is on screen: resume and game over start from this exact pose
      }
      drawStudent(ctx, Object.assign({}, d, { x: pos.x, y: pos.y, scale: persp(pos.y) * (d.sz || 1) }), p);
      if (state === 'over') { const tc = (now - over.t0) / 1000, sc2 = persp(pos.y); ctx.fillStyle = '#6ec6ff';
        for (let q = 0; q < 2; q++) { const dy = ((tc * 1.4 + q * .5 + i * .2) % 1) * 22; ctx.beginPath(); ctx.ellipse(pos.x + (q ? 24 : -26) * sc2, pos.y - 150 * sc2 + dy, 3.2, 5, 0, 0, 7); ctx.fill(); } }
    }
    if (state === 'over') { const tc = (now - over.t0) / 1000; ctx.fillStyle = '#6ec6ff';
      for (let q = 0; q < 2; q++) { ctx.beginPath(); ctx.ellipse(PIANIST.x - 14 - q * 18, PIANIST.y - 150 + ((tc * 1.4 + q * .5) % 1) * 22, 3.2, 5, 0, 0, 7); ctx.fill(); } }
    drawBackdropLight(ctx);
    ctx.font = '700 26px "Black Han Sans",sans-serif'; ctx.textAlign = 'center';
    for (const n of notes) { ctx.globalAlpha = clamp(n.t, 0, 1); ctx.fillStyle = '#ffd36b'; ctx.fillText(n.txt, n.x, n.y); } ctx.globalAlpha = 1;
    if (s && s.bubble && (s.phase === 'warn' || s.phase === 'fade')) {   // faint sound caption for muted play; no bubble, no colour code
      ctx.globalAlpha = clamp(s.bubble.t * 3, 0, .75); ctx.font = '700 20px "Black Han Sans",sans-serif'; ctx.fillStyle = '#f4ecd6'; ctx.fillText(s.bubble.txt, DOOR.x - 10, DOOR.y + 214); ctx.globalAlpha = 1;
    }
    if (state === 'over') { const tc = (now - over.t0) / 1000; if (tc > .3 && over.T) drawBubble(ctx, DOOR.x - 30, DOOR.y + 20, over.T.shout || '!!', '#d12c1f');
      if (tc < .18 && over.T) { ctx.fillStyle = 'rgba(255,255,255,' + (.8 * (1 - tc / .18)) + ')'; ctx.fillRect(0, 0, W, H); } }
    ctx.restore();
  }
  requestAnimationFrame(frame);
})();
