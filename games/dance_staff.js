/* Staff (4 types) and the side-view pianist. Staff origin = feet. Designed from clothing/hair cues only, simplified for the game. */
function lerp(a, b, t) { return a + (b - a) * t; }
const STAFF_CFG = {
  principal: { suit: '#454a52', pants: '#3a3e45', shirt: '#f0f0ee', hair: '#14161a', skin: '#e3b891', w: 26, h: 1.08 },
  female:    { suit: '#7d8188', pants: '#18181b', shirt: '#17171a', hair: '#0b0b0d', skin: '#f2d4bd', w: 22, h: .95 },
  blue:      { suit: '#2a5db0', pants: '#244f98', shirt: '#121214', hair: '#1a1612', skin: '#efcaa8', w: 22, h: 1.02 },
  beige:     { suit: '#bab1a3', pants: '#a99f90', shirt: '#cde3f1', hair: '#454243', skin: '#e4b991', w: 23, h: .98 },
};

function hound(c, x, y, wd, ht) {
  c.fillStyle = '#2c2f34'; c.fillRect(x, y, wd, ht);
  c.fillStyle = '#c9ccd0'; const q = 3.3;
  for (let j = 0; j * q < ht; j++) for (let i = 0; i * q < wd; i++) if ((i + j) % 2 === 0) c.fillRect(x + i * q, y + j * q, Math.min(q, wd - i * q), Math.min(q, ht - j * q));
}

function outfit(c, type, cfg, w, torso, hem) {
  if (type === 'principal') {
    c.save(); torso(); c.clip(); c.strokeStyle = 'rgba(200,205,214,.33)'; c.lineWidth = 1;
    for (let x = -w - 4; x <= w + 4; x += 5) { c.beginPath(); c.moveTo(x, -140); c.lineTo(x, -46); c.stroke(); }
    c.restore();
    c.fillStyle = cfg.shirt; c.beginPath(); c.moveTo(-8, -131); c.lineTo(8, -131); c.lineTo(0, -92); c.closePath(); c.fill();
    c.fillStyle = '#777a80'; c.beginPath(); c.moveTo(-3, -128); c.lineTo(3, -128); c.lineTo(5, -100); c.lineTo(0, -90); c.lineTo(-5, -100); c.closePath(); c.fill();
    c.fillStyle = '#363a41';
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 7, -131); c.lineTo(sd * 20, -116); c.lineTo(sd * 17, -100); c.lineTo(sd * 12, -84); c.lineTo(sd * 4, -94); c.closePath(); c.fill(); }
    c.fillStyle = '#14110f';
    for (const sd of [-1, 1]) for (const y of [-80, -64]) { c.beginPath(); c.arc(sd * 10, y, 2.3, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-3, -92); c.lineTo(-3, -52); c.stroke();
    c.fillStyle = '#efe2cc'; c.beginPath(); c.moveTo(w - 14, -106); c.lineTo(w - 5, -108); c.lineTo(w - 6, -99); c.lineTo(w - 14, -99); c.closePath(); c.fill();
  } else if (type === 'female') {
    c.save(); torso(); c.clip(); c.strokeStyle = 'rgba(30,32,36,.30)'; c.lineWidth = 1.2;
    for (let x = -w - 70; x <= w + 12; x += 5) { c.beginPath(); c.moveTo(x, -140); c.lineTo(x + 70, -20); c.stroke(); }
    c.restore();
    c.fillStyle = '#17171a'; c.beginPath(); c.moveTo(-9, -131); c.lineTo(9, -131); c.lineTo(8, -26); c.lineTo(-8, -26); c.closePath(); c.fill();
    for (const sd of [-1, 1]) hound(c, sd < 0 ? -20 : 8, -132, 12, 84);
    c.strokeStyle = 'rgba(20,20,24,.55)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-8, -48); c.lineTo(-fl(w) + 6, -22); c.moveTo(8, -48); c.lineTo(fl(w) - 6, -22); c.stroke();
  } else if (type === 'blue') {
    c.fillStyle = '#121214'; c.beginPath(); c.moveTo(-10, -132); c.lineTo(10, -132); c.lineTo(9, -52); c.lineTo(-9, -52); c.closePath(); c.fill();
    c.fillStyle = '#3369c2';
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 9, -131); c.lineTo(sd * 19, -118); c.lineTo(sd * 12, -96); c.lineTo(sd * 9, -80); c.closePath(); c.fill(); }
    c.strokeStyle = 'rgba(10,30,70,.55)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-w + 2, -62); c.lineTo(-w + 12, -62); c.moveTo(w - 12, -62); c.lineTo(w - 2, -62); c.stroke();
  } else if (type === 'beige') {
    c.fillStyle = cfg.shirt; c.beginPath(); c.moveTo(-11, -132); c.lineTo(11, -132); c.lineTo(9, -52); c.lineTo(-9, -52); c.closePath(); c.fill();
    c.fillStyle = '#8fb6d4'; for (let y = -108; y <= -62; y += 14) { c.beginPath(); c.arc(0, y, 1.8, 0, 7); c.fill(); }
    c.fillStyle = '#cbc3b6';
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 11, -131); c.lineTo(sd * 20, -118); c.lineTo(sd * 13, -98); c.lineTo(sd * 10, -86); c.closePath(); c.fill(); }
    c.fillStyle = '#d6b98c';
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, -123); c.lineTo(sd * 13, -130); c.lineTo(sd * 12, -116); c.closePath(); c.fill(); }
    c.fillStyle = '#c4a475'; c.fillRect(-3, -126, 6, 7);
    c.fillStyle = '#f0dcc2'; c.beginPath(); c.moveTo(w - 14, -104); c.lineTo(w - 6, -106); c.lineTo(w - 7, -96); c.lineTo(w - 14, -96); c.closePath(); c.fill();
    c.strokeStyle = '#d2a98a'; c.lineWidth = 1; c.beginPath(); c.moveTo(w - 13, -100); c.lineTo(w - 8, -104); c.stroke();
  }
}
function fl(w) { return w + 9; }

function staffHair(c, type, K, cfg) {
  c.fillStyle = K(cfg.hair);
  if (type === 'principal') { // slicked-back hair with a lifted front
    c.beginPath(); c.ellipse(0, -9, 19.5, 13, 0, Math.PI, 0); c.fill();
    c.fillRect(-19.5, -10, 5, 11); c.fillRect(14.5, -10, 5, 11);
    c.beginPath(); c.moveTo(-18, -8); c.bezierCurveTo(-20, -30, 10, -36, 19, -14); c.lineTo(19, -8); c.closePath(); c.fill();
  } else if (type === 'female') { // short black bob, side swept
    c.beginPath(); c.ellipse(0, -5, 21.5, 19, 0, Math.PI, 0); c.fill();
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 21.5, -5); c.quadraticCurveTo(sd * 24, 10, sd * 14, 18); c.lineTo(sd * 12, 6); c.lineTo(sd * 17, -6); c.closePath(); c.fill(); }
    c.beginPath(); c.moveTo(-20, -10); c.quadraticCurveTo(-4, -1, 14, -14); c.lineTo(20, -9); c.lineTo(20, -16); c.lineTo(-20, -16); c.closePath(); c.fill();
  } else if (type === 'blue') { // neat, youthful, side part
    c.beginPath(); c.ellipse(0, -8, 19.5, 14, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.moveTo(-19, -8); c.quadraticCurveTo(-4, -3, 14, -13); c.lineTo(19, -9); c.lineTo(19, -14); c.lineTo(-19, -14); c.closePath(); c.fill();
  } else { // beige: grey-streaked curly perm
    c.beginPath(); c.ellipse(0, -6, 19, 14, 0, Math.PI, 0); c.fill();
    for (let k = 0; k < 9; k++) { const an = Math.PI + k * Math.PI / 8; c.beginPath(); c.arc(Math.cos(an) * 18, -6 + Math.sin(an) * 17, 6.5, 0, 7); c.fill(); }
    c.beginPath(); c.arc(-19, 0, 5, 0, 7); c.arc(19, 0, 5, 0, 7); c.arc(-9, -9, 5, 0, 7); c.arc(3, -10, 5, 0, 7); c.arc(13, -8, 4.5, 0, 7); c.fill();
    if (!K.sil) { c.strokeStyle = '#a9a8a8'; c.lineWidth = 1.6; c.lineCap = 'round';   // grey streaks that follow the curls
      for (const [x, y, a] of [[-12, -19, .6], [-3, -24, 2.2], [8, -20, .3], [15, -11, 1.9], [-17, -10, 1.2], [3, -14, 2.8], [-8, -12, 3.6]]) { c.beginPath(); c.arc(x, y, 3.6, a, a + 2.1); c.stroke(); } }
  }
}

function staffFace(c, type, o) {
  const look = o.look || 0, ey = 2, al = !!o.alert, smile = !!o.smile, st = type === 'principal';
  c.lineCap = 'round'; c.strokeStyle = '#2a1a14'; c.fillStyle = '#2a1a14'; c.lineWidth = 2;
  if (al) {
    for (const sd of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(sd * 7.5, ey, 4.4, 0, 7); c.fill(); c.lineWidth = 1.2; c.stroke(); c.fillStyle = '#2a1a14'; c.beginPath(); c.arc(sd * 7.5 + look, ey, 1.7, 0, 7); c.fill(); }
  } else if (smile) { c.lineWidth = 2; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5, ey + 1, 3, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
  else { for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5 + look, ey, st ? 1.7 : 1.9, 0, 7); c.fill(); } }
  if (type === 'female') { c.strokeStyle = '#111'; c.lineWidth = 1.2; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 11, ey - 1.5); c.lineTo(sd * 4.5, ey - 2.5); c.stroke(); } }
  c.strokeStyle = '#2a1a14'; c.lineWidth = st ? 3 : 1.8;
  if (st) { c.beginPath(); c.moveTo(-14, al ? -7 : -4); c.lineTo(-3, -1.5); c.moveTo(14, al ? -7 : -4); c.lineTo(3, -1.5); c.stroke(); }
  else if (al) { c.beginPath(); c.moveTo(-13, -6); c.lineTo(-3, -5); c.moveTo(13, -6); c.lineTo(3, -5); c.stroke(); }
  else { c.beginPath(); c.arc(-7.5, ey - 4, 6, Math.PI * 1.2, Math.PI * 1.8); c.moveTo(13.5, ey - 4); c.arc(7.5, ey - 4, 6, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
  if (type === 'blue') { // thin round wire glasses
    c.strokeStyle = '#b58b5d'; c.lineWidth = 1.3;
    for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5 + look, ey + .5, 6.6, 0, 7); c.stroke(); }
    c.beginPath(); c.moveTo(-1 + look, ey); c.lineTo(1 + look, ey); c.moveTo(-14 + look, ey); c.lineTo(-19, ey - 1); c.moveTo(14 + look, ey); c.lineTo(19, ey - 1); c.stroke();
  }
  if (type === 'female') { c.fillStyle = 'rgba(230,120,120,.28)'; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * 11, 9, 4.5, 2.8, 0, 0, 7); c.fill(); } }
  if (type === 'beige') { c.strokeStyle = 'rgba(110,70,45,.5)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-14, 1); c.lineTo(-11, 3); c.moveTo(14, 1); c.lineTo(11, 3); c.moveTo(-9, 8); c.quadraticCurveTo(-11, 13, -8, 17); c.moveTo(9, 8); c.quadraticCurveTo(11, 13, 8, 17); c.stroke(); }
  if (st) { // upturned, pointed moustache, stern mouth
    c.fillStyle = '#14161a';
    c.save(); c.translate(0, 8); c.scale(.72, .72); c.translate(0, -8);
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, 8); c.quadraticCurveTo(sd * 8, 6.5, sd * 15, 8.5); c.quadraticCurveTo(sd * 20, 8, sd * 24, 1.5); c.quadraticCurveTo(sd * 20, 14, sd * 9, 13.5); c.quadraticCurveTo(sd * 4, 14, 0, 12); c.closePath(); c.fill(); }
    c.restore();
    c.strokeStyle = '#6a2a2a'; c.lineWidth = 1.8; c.beginPath();
    if (al) { c.ellipse(0, 19, 4, 2.6, 0, 0, 7); } else { c.moveTo(-4, 17); c.lineTo(4, 17); }
    c.stroke();
  } else {
    c.strokeStyle = type === 'female' ? '#b4545a' : '#7a2a2a'; c.lineWidth = type === 'female' ? 2.6 : 2; c.beginPath();
    if (al) { c.ellipse(0, 14, 3.4, 4.4, 0, 0, 7); }
    else if (smile) { c.moveTo(-7, 11); c.quadraticCurveTo(0, 20, 7, 11); }
    else { c.moveTo(-5, 12); c.quadraticCurveTo(0, 15, 5, 12); }
    c.stroke();
  }
}

function drawStaff(c, type, o) {
  o = o || {};
  const sil = !!o.sil, K = (col) => sil ? '#050505' : col; K.sil = sil;
  const cfg = STAFF_CFG[type], w = cfg.w, skin = cfg.skin;
  const p = Object.assign({ aL: .06, aR: .06, eL: .1, eR: .1, lL: .02, lR: -.02, lean: 0, squat: 0, jump: 0, tilt: 0, sh: 0, dx: 0 }, o.pose || {});
  if (o.lean) p.lean += o.lean;
  c.save(); c.translate(p.dx, -p.jump); c.scale(1, cfg.h);
  if (!sil) { c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, 2 + p.jump / cfg.h, 30 * (1 - Math.min(p.jump, 60) / 150), 7, 0, 0, 7); c.fill(); }   // shadow stays on the floor
  const hipY = -66 + p.squat, legLen = 66 - p.squat * .6;
  for (const sd of [-1, 1]) {
    const [fx, fy] = limb(c, sd * 8, hipY, sd < 0 ? p.lL : p.lR, legLen, 14, K(cfg.pants), sd < 0);
    c.fillStyle = K(type === 'beige' ? '#5b4733' : '#0b0b0b'); c.beginPath(); c.ellipse(fx + sd * 3, Math.min(fy, 0) - 1, 12, 5, 0, 0, 7); c.fill();
  }
  c.save(); c.translate(0, hipY); c.rotate(p.lean); c.translate(0, 66);
  const hem = type === 'female' ? -22 : -52, flr = type === 'female' ? w + 9 : w + 3;
  const torso = () => { c.beginPath(); c.moveTo(-w, -126 + p.sh); c.quadraticCurveTo(0, -136, w, -126 - p.sh); c.lineTo(flr, hem); c.lineTo(-flr, hem); c.closePath(); };
  c.fillStyle = K(cfg.suit); torso(); c.fill();
  if (!sil) outfit(c, type, cfg, w, torso, hem);
  for (const sd of [-1, 1]) {
    const a = sd < 0 ? p.aL : p.aR, e = sd < 0 ? p.eL : p.eR, m = sd < 0;
    const sx = sd * (w - 2), sy = -120 + (sd < 0 ? p.sh : -p.sh);
    const [ex, ey] = limb(c, sx, sy, a, 30, 13, K(cfg.suit), m);
    const [hx, hy] = limb(c, ex, ey, a + e, 28, 12, K(cfg.suit), m);
    c.fillStyle = K(skin); c.beginPath(); c.arc(hx + (m ? -1 : 1) * Math.sin(a + e) * 4, hy + Math.cos(a + e) * 4, 6, 0, 7); c.fill();
  }
  c.save(); c.translate(0, -128); c.rotate(p.tilt); c.translate((o.look || 0) * 3, -22);
  c.fillStyle = K(skin); c.fillRect(-5, 8, 10, 14);
  if (type === 'blue' || type === 'female') { c.fillStyle = K('#121214'); c.fillRect(-7, 13, 14, 9); }
  c.fillStyle = K(skin); c.beginPath(); c.ellipse(0, 0, 18, 21, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(-18, 3, 3, 5, 0, 0, 7); c.ellipse(18, 3, 3, 5, 0, 0, 7); c.fill();
  staffHair(c, type, K, cfg);
  if (!sil) staffFace(c, type, o);
  else if (type === 'blue') { c.strokeStyle = '#dfe6ea'; c.lineWidth = 1.6; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5, 2.5, 6.6, 0, 7); c.stroke(); } }
  c.restore(); c.restore(); c.restore();
}

/* Side-view pianist, faces +x. p: {sway, hr, hl (0..1 key strike), hx, up (0..1 alarm), mood, nod} */
function ik(sx, sy, tx, ty, l1, l2) {
  let dx = tx - sx, dy = ty - sy, d = Math.min(Math.hypot(dx, dy), l1 + l2 - .5), a = Math.atan2(dy, dx);
  const B = Math.acos(clamp01((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
  return [sx + Math.cos(a + B) * l1, sy + Math.sin(a + B) * l1, sx + Math.cos(a) * d, sy + Math.sin(a) * d];
}
function clamp01(v) { return Math.max(-1, Math.min(1, v)); }

function drawPianist(c, x, y, p) {
  c.save(); c.translate(x, y); c.scale(-1, 1); // drawn facing +x, mirrored so the pianist faces left
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(20, 2, 44, 7, 0, 0, 7); c.fill();
  // stool
  c.fillStyle = '#5a3a22'; c.fillRect(-18, -44, 36, 6); c.fillRect(-14, -38, 4, 38); c.fillRect(10, -38, 4, 38);
  const sway = p.sway || 0, hip = [0, -48], sh = [8 + sway, -108 + (p.nod || 0) * .5];
  // legs
  c.lineCap = 'round'; c.strokeStyle = PANTS; c.lineWidth = 15;
  c.beginPath(); c.moveTo(hip[0], hip[1]); c.lineTo(36, -48); c.lineTo(40, -4); c.stroke();
  c.fillStyle = '#0a0b0d'; c.beginPath(); c.ellipse(48, -3, 12, 5, 0, 0, 7); c.fill();
  // far arm first
  const arm = (hand, dark) => {
    const up = p.up || 0;
    const tx = lerp(hand.x, 34, up), ty = lerp(hand.y, -178, up);
    const [ex, ey, hx, hy] = ik(sh[0], sh[1] + 2, tx, ty, 33, 31);
    c.strokeStyle = dark ? '#0d0f12' : BLAZER; c.lineWidth = 13; c.beginPath(); c.moveTo(sh[0], sh[1] + 2); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke();
    c.strokeStyle = PIPE; c.lineWidth = 2; c.beginPath(); c.arc(hx, hy, 6.5, 0, 7); c.stroke();
    c.fillStyle = dark ? '#d8b08e' : SKIN; c.beginPath(); c.arc(hx + 3, hy + 2, 6, 0, 7); c.fill();
  };
  const hx = p.hx || 0;
  arm({ x: 50 + hx * .6, y: -80 - (1 - (p.hl || 0)) * (p.play ? 9 : 0) }, true);
  // torso (thick line hip -> shoulder)
  c.strokeStyle = BLAZER; c.lineWidth = 27; c.beginPath(); c.moveTo(hip[0] - 2, hip[1] - 4); c.lineTo(sh[0] - 1, sh[1] + 4); c.stroke();
  c.strokeStyle = SHIRT; c.lineWidth = 5; c.beginPath(); c.moveTo(hip[0] + 11, hip[1] - 14); c.lineTo(sh[0] + 11, sh[1] + 6); c.stroke();
  c.strokeStyle = VEST; c.lineWidth = 6; c.beginPath(); c.moveTo(hip[0] + 8, hip[1] - 6); c.lineTo(sh[0] + 8, sh[1] + 30); c.stroke();
  c.fillStyle = '#7a1f26'; c.beginPath(); c.moveTo(sh[0] + 9, sh[1] + 6); c.lineTo(sh[0] + 14, sh[1] + 8); c.lineTo(sh[0] + 13, sh[1] + 32); c.lineTo(sh[0] + 10, sh[1] + 34); c.closePath(); c.fill();
  c.strokeStyle = PIPE; c.lineWidth = 2; c.beginPath(); c.moveTo(hip[0] + 12, hip[1] - 2); c.lineTo(sh[0] + 12, sh[1] + 14); c.stroke();
  c.beginPath(); c.moveTo(hip[0] - 13, hip[1] + 2); c.lineTo(hip[0] + 13, hip[1] + 2); c.stroke();
  arm({ x: 58 + hx, y: -80 - (1 - (p.hr || 0)) * (p.play ? 12 : 0) }, false);
  // head (profile, looking right)
  c.save(); c.translate(sh[0] + 7, sh[1] - 26 + (p.nod || 0)); c.rotate((p.nod || 0) * .02);
  c.fillStyle = SKIN; c.fillRect(-6, 8, 11, 12); c.beginPath(); c.ellipse(0, 0, 15, 18, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(14, 1); c.lineTo(20, 6); c.lineTo(14, 8); c.fill();
  c.fillStyle = '#d9a98a'; c.beginPath(); c.ellipse(-3, 3, 3, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#17120f'; c.beginPath(); c.ellipse(-3, -6, 17, 14, 0, Math.PI * .85, Math.PI * 2.05); c.fill();
  c.beginPath(); c.moveTo(-17, -4); c.quadraticCurveTo(-18, 8, -12, 12); c.lineTo(-8, 2); c.fill();
  c.beginPath(); c.moveTo(-6, -12); c.quadraticCurveTo(8, -6, 15, -3); c.lineTo(13, -12); c.lineTo(-6, -16); c.fill();
  c.strokeStyle = '#2a1a14'; c.fillStyle = '#2a1a14'; c.lineWidth = 2;
  if (p.mood === 'caught') { c.fillStyle = '#fff'; c.beginPath(); c.arc(8, 1, 4.4, 0, 7); c.fill(); c.lineWidth = 1.3; c.stroke(); c.fillStyle = '#2a1a14'; c.beginPath(); c.arc(9.5, 1, 1.6, 0, 7); c.fill(); c.fillStyle = '#7a2a2a'; c.beginPath(); c.ellipse(11, 11, 3, 4, 0, 0, 7); c.fill(); }
  else if (p.mood === 'dance') { c.beginPath(); c.arc(8, 2, 3, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.strokeStyle = '#7a2a2a'; c.beginPath(); c.moveTo(6, 10); c.quadraticCurveTo(11, 15, 15, 10); c.stroke(); }
  else { c.beginPath(); c.arc(8, 2, 1.8, 0, 7); c.fill(); c.strokeStyle = '#7a2a2a'; c.beginPath(); c.moveTo(7, 11); c.lineTo(13, 11); c.stroke(); }
  c.restore(); c.restore();
}
