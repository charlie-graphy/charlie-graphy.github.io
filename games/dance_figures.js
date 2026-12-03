/* Figures: students and staff drawn with canvas primitives. Origin = feet, y up is negative. */
function limb(c, x1, y1, ang, len, w, col, mirror) {
  const dx = Math.sin(ang) * len * (mirror ? -1 : 1), dy = Math.cos(ang) * len;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + dx, y1 + dy); c.stroke();
  return [x1 + dx, y1 + dy];
}

const BLAZER = '#17191d', PIPE = '#ff6a2a', SHIRT = '#f6f6f2', VEST = '#3b3f47', PANTS = '#101216', SKIN = '#f0c9a6';

function drawStudent(c, s, p) {
  // s: {x,y,scale,tie,vest,blazer,hair,skin,main,glasses,exp,perm,age,suit,pipe,pants,tieCol}; p: pose
  const BLAZER = s.suit || '#17191d', PIPE = s.pipe || '#ff6a2a', PANTS = s.pants || '#101216';
  c.save();
  c.translate(s.x + (p.dx || 0), s.y - (p.jump || 0)); c.scale(s.scale, s.scale);
  // ground shadow
  { const jp = p.jump || 0, gy = 2 + jp / s.scale;   // the shadow stays on the floor while the body is in the air
    c.fillStyle = 'rgba(0,0,0,' + (.35 * (1 - Math.min(jp, 90) / 160)) + ')'; c.beginPath(); c.ellipse(0, gy, 30 * (1 - Math.min(jp, 90) / 150), 7 * (1 - Math.min(jp, 90) / 220), 0, 0, 7); c.fill(); }
  const sq = p.squat || 0, hipY = -62 + sq;
  // legs
  const legLen = 62 - sq * .6;
  for (const sd of [-1, 1]) {
    const a = sd < 0 ? p.lL : p.lR, lift = Math.max(0, Math.min(1, (sd < 0 ? p.kL : p.kR) || 0)), hx = sd * 9, mir = sd < 0;
    // straight leg end point, then a knee lift raises the foot and pushes the knee outwards (lift = 0 is the old straight leg)
    let fx = hx + Math.sin(a) * legLen * (mir ? -1 : 1), fy = hipY + Math.cos(a) * legLen;
    fy -= lift * legLen * .48; fx += sd * lift * 3;
    const kx = (hx + fx) / 2 + sd * lift * 13, ky = hipY + (fy - hipY) * .5;
    c.strokeStyle = PANTS; c.lineWidth = 15; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(hx, hipY); c.lineTo(kx, ky); c.lineTo(fx, fy); c.stroke();
    c.fillStyle = '#0a0b0d'; c.beginPath(); c.ellipse(fx + sd * 3, Math.min(fy, 0) + 1, 12, 5, 0, 0, 7); c.fill();
  }
  // upper body
  c.save(); c.translate(0, hipY); c.rotate(p.lean || 0);
  const sh = p.sh || 0, yL = -62 + sh, yR = -62 - sh;
  const body = s.blazer ? BLAZER : SHIRT;
  // arms behind torso edges
  const arm = (side) => {
    const a = side < 0 ? p.aL : p.aR, e = side < 0 ? p.eL : p.eR;
    const sx = side * 19, sy = side < 0 ? yL : yR;
    const sleeve = s.blazer ? BLAZER : SHIRT;
    const m = side < 0;
    const [ex, ey] = limb(c, sx, sy, a, 33, 14, sleeve, m);
    const [hx, hy] = limb(c, ex, ey, a + e * (m ? 1 : 1), 31, 12, sleeve, m);
    if (s.blazer) { c.strokeStyle = PIPE; c.lineWidth = 2; c.beginPath(); c.arc(hx, hy, 6, 0, 7); c.stroke(); }
    c.fillStyle = s.skin || SKIN; c.beginPath(); c.arc(hx + (m ? -1 : 1) * Math.sin(a + e) * 5, hy + Math.cos(a + e) * 5, 6, 0, 7); c.fill();
  };
  // torso
  c.fillStyle = body;
  c.beginPath(); c.moveTo(-20, yL + 2); c.quadraticCurveTo(0, -70, 20, yR + 2); c.lineTo(22, 4); c.lineTo(-22, 4); c.closePath(); c.fill();
  if (s.blazer) {
    // open front: shirt and vest strip
    c.fillStyle = SHIRT; c.beginPath(); c.moveTo(-8, -66); c.lineTo(8, -66); c.lineTo(5, -36); c.lineTo(-5, -36); c.closePath(); c.fill();
    if (s.vest) { c.fillStyle = VEST; c.beginPath(); c.moveTo(-8, -50); c.lineTo(0, -34); c.lineTo(8, -50); c.lineTo(8, 2); c.lineTo(-8, 2); c.closePath(); c.fill(); }
    else { c.fillStyle = SHIRT; c.fillRect(-7, -50, 14, 52); }
    c.strokeStyle = PIPE; c.lineWidth = 2.2; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-9, -68); c.lineTo(-14, -52); c.lineTo(-7, -40); c.lineTo(-9, 3); c.stroke();
    c.beginPath(); c.moveTo(9, -68); c.lineTo(14, -52); c.lineTo(7, -40); c.lineTo(9, 3); c.stroke();
    c.beginPath(); c.moveTo(-22, 4); c.lineTo(22, 4); c.stroke();
    if (s.blazer) { // school crest on the wearer's left chest, shared by every student
      c.save(); c.translate(14, -34); c.fillStyle = '#0d0f12'; rr(c, -7, -8, 14, 17, 3); c.fill();
      c.fillStyle = '#ff8a2a'; rr(c, -5, -6, 10, 13, 2); c.fill();
      c.fillStyle = '#fff'; c.fillRect(-3, -2, 6, 5); c.restore();
    }
  } else {
    if (s.vest) { c.fillStyle = VEST; c.beginPath(); c.moveTo(-14, -62); c.lineTo(0, -34); c.lineTo(14, -62); c.lineTo(14, 2); c.lineTo(-14, 2); c.closePath(); c.fill(); }
  }
  if (s.jacketClosed) {   // buttoned-up blazer (lead student only): the open front is covered, vest + tie stay underneath and only show in a small V
    c.fillStyle = BLAZER; c.beginPath(); c.moveTo(-14.5, yL - 2); c.lineTo(14.5, yR - 2); c.lineTo(14.5, 3); c.lineTo(-14.5, 3); c.closePath(); c.fill();
    c.fillStyle = SHIRT; c.beginPath(); c.moveTo(-7.5, -68); c.lineTo(7.5, -68); c.lineTo(0, -49); c.closePath(); c.fill();
    if (s.vest) { c.fillStyle = VEST; c.beginPath(); c.moveTo(-5, -57); c.lineTo(5, -57); c.lineTo(0, -47); c.closePath(); c.fill(); }
    if (s.tie) { c.fillStyle = s.tieCol || '#7a1f26'; c.beginPath(); c.moveTo(-2.6, -67); c.lineTo(2.6, -67); c.lineTo(3.2, -55); c.lineTo(0, -50); c.lineTo(-3.2, -55); c.closePath(); c.fill(); }
    c.fillStyle = '#0f1114';
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 8, -69); c.lineTo(sd * 0.5, -48.5); c.lineTo(sd * 9, -45); c.lineTo(sd * 15, -57); c.closePath(); c.fill(); }
    c.strokeStyle = PIPE; c.lineWidth = 2; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-8, -69); c.lineTo(-0.5, -48.5); c.moveTo(8, -69); c.lineTo(0.5, -48.5); c.moveTo(0, -48); c.lineTo(0, 3); c.stroke();
    c.fillStyle = '#d9b44a'; for (const by of [-40, -26, -12]) { c.beginPath(); c.arc(0, by, 2.6, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.55)'; for (const by of [-40, -26, -12]) { c.beginPath(); c.arc(-.8, by - .8, .9, 0, 7); c.fill(); }
    c.save(); c.translate(14, -34); c.fillStyle = '#0d0f12'; rr(c, -7, -8, 14, 17, 3); c.fill();
    c.fillStyle = '#ff8a2a'; rr(c, -5, -6, 10, 13, 2); c.fill(); c.fillStyle = '#fff'; c.fillRect(-3, -2, 6, 5); c.restore();   // crest kept
  }
  if (s.tie && !s.jacketClosed) {
    c.fillStyle = s.tieCol || '#7a1f26'; c.beginPath(); c.moveTo(-3.5, -64); c.lineTo(3.5, -64); c.lineTo(5, -36); c.lineTo(0, -30); c.lineTo(-5, -36); c.closePath(); c.fill();
    c.strokeStyle = '#1a1a1a'; c.lineWidth = 2;
    for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-5, -60 + k * 8); c.lineTo(5, -52 + k * 8); c.stroke(); }
  }
  arm(-1); arm(1);
  // neck + head
  c.save(); c.translate(0, -68); c.rotate(p.tilt || 0);
  c.fillStyle = s.skin || SKIN; c.fillRect(-5, -4, 10, 10);
  c.translate(0, -22 - (p.headUp || 0));
  c.fillStyle = s.skin || SKIN; c.beginPath(); c.ellipse(0, 0, 18.5, 20, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(-18, 2, 3.5, 5, 0, 0, 7); c.ellipse(18, 2, 3.5, 5, 0, 0, 7); c.fill();
  const hc = s.hair || '#15110e';
  c.fillStyle = hc; c.beginPath(); c.ellipse(0, -7, 20.5, 17, 0, Math.PI, 0); c.fill();
  c.beginPath(); c.moveTo(-20, -6); c.quadraticCurveTo(-18, 4, -16, 2); c.lineTo(-15, -8); c.fill();
  c.beginPath(); c.moveTo(20, -6); c.quadraticCurveTo(18, 4, 16, 2); c.lineTo(15, -8); c.fill();
  c.beginPath(); c.moveTo(-19, -9); c.quadraticCurveTo(-9, 3, 0, -6); c.quadraticCurveTo(9, 3, 19, -9); c.lineTo(19, -14); c.lineTo(-19, -14); c.closePath(); c.fill();
  if (s.perm) { // curly gray perm
    c.fillStyle = hc;
    for (let k = -3; k <= 3; k++) { c.beginPath(); c.arc(k * 6.2, -17 + Math.abs(k) * 1.8, 7.5, 0, 7); c.fill(); }
    c.beginPath(); c.arc(-19, -4, 6, 0, 7); c.arc(19, -4, 6, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let k = -2; k <= 2; k++) { c.beginPath(); c.arc(k * 6.5, -19 + Math.abs(k) * 2, 2.6, 0, 7); c.fill(); }
  }
  // face
  const mood = p.mood || 'idle';
  c.strokeStyle = '#2a1a14'; c.fillStyle = '#2a1a14'; c.lineWidth = 2; c.lineCap = 'round';
  if (mood === 'dance') {
    const ex = s.exp || 0;
    if (ex === 1) { for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5, 3, 2.3, 0, 7); c.fill(); } c.fillStyle = '#8c2e2e'; c.beginPath(); c.ellipse(0, 11, 8, 5 + (p.mouth || 0) * 3, 0, 0, Math.PI); c.fill(); }
    else if (ex === 2) { for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5, 3, 2, 0, 7); c.fill(); } c.lineWidth = 2; c.beginPath(); c.moveTo(-5, 11); c.quadraticCurveTo(1, 14, 6, 9); c.stroke(); }
    else { for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5, 3, 3.2, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      c.fillStyle = '#8c2e2e'; const mo = p.mouth || 0;
    if (s.exp === 2) { c.lineWidth = 2; c.strokeStyle = '#8c2e2e'; c.beginPath(); c.moveTo(-5, 11); c.quadraticCurveTo(1, 14 + mo * 2, 7, 9); c.stroke(); }
    else if (s.exp === 1) { c.beginPath(); c.ellipse(0, 11.5, 4.5, 3 + mo * 4.5, 0, 0, 7); c.fill(); }
    else { c.beginPath(); c.ellipse(0, 10.5, 7.5, 3.5 + mo * 3.5, 0, 0, Math.PI); c.fill(); } }
  } else if (mood === 'caught') {
    for (const sd of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(sd * 7.5, 3, 4.4, 0, 7); c.fill(); c.strokeStyle = '#2a1a14'; c.lineWidth = 1.4; c.stroke(); c.fillStyle = '#2a1a14'; c.beginPath(); c.arc(sd * 7.5 + (p.look || 0), 3, 1.6, 0, 7); c.fill(); }
    c.fillStyle = '#7a2a2a'; c.beginPath(); c.ellipse(0, 12, 3.5, 4.5, 0, 0, 7); c.fill();
  } else {
    for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * 7.5, 3, 1.9, 0, 7); c.fill(); }
    c.lineWidth = 1.8; c.beginPath(); c.moveTo(-4, 11); c.quadraticCurveTo(0, 12.5, 4, 11); c.stroke();
  }
  if (s.glasses) { // thick black horn-rim glasses
    c.save(); c.translate(0, p.gl || 0); c.rotate((p.gl || 0) * .012);   // p.gl: glasses slipping down the nose
    c.strokeStyle = '#0a0a0a'; c.lineWidth = 3; c.lineJoin = 'round';
    for (const sd of [-1, 1]) { rr(c, sd * 8.5 - 6.8, -3, 13.6, 11, 3.5); c.stroke(); }
    c.lineWidth = 2.4; c.beginPath(); c.moveTo(-1.8, 1); c.lineTo(1.8, 1); c.moveTo(-15.5, 1); c.lineTo(-19, 0); c.moveTo(15.5, 1); c.lineTo(19, 0); c.stroke(); c.restore();
  }
  c.restore();
  c.restore(); c.restore();
}

function drawBubble(c, x, y, txt, col) {
  c.save(); c.font = '700 22px "Black Han Sans",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const w = Math.max(34, c.measureText(txt).width + 18);
  c.fillStyle = '#fff'; rr(c, x - w / 2, y - 18, w, 34, 12); c.fill();
  c.beginPath(); c.moveTo(x - 6, y + 15); c.lineTo(x, y + 25); c.lineTo(x + 6, y + 15); c.fill();
  c.fillStyle = col || '#d12c1f'; c.fillText(txt, x, y); c.restore();
}
