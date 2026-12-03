/* Scene: classroom background, door, and figure drawing. Logical size 960x600. */
const W = 960, H = 600;
const DOOR = { x: 822, y: 188, w: 98, h: 284 };
const FLOOR_Y = 452;

function seeded(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

function makeBackground() {
  const S = 2, cv = document.createElement('canvas');
  cv.width = W * S; cv.height = H * S;
  const c = cv.getContext('2d'); c.scale(S, S);
  // wall
  let g = c.createLinearGradient(0, 0, 0, FLOOR_Y);
  g.addColorStop(0, '#cfcab9'); g.addColorStop(1, '#b9b4a2');
  c.fillStyle = g; c.fillRect(0, 0, W, FLOOR_Y);
  // three chalkboards
  for (let i = 0; i < 3; i++) {
    const x = 28 + i * 248, y = 14, w = 236, h = 124;
    c.fillStyle = '#4a3a2a'; rr(c, x - 5, y - 5, w + 10, h + 10, 4); c.fill();
    const bg = c.createLinearGradient(x, y, x + w, y + h);
    bg.addColorStop(0, '#3b4a46'); bg.addColorStop(1, '#27332f');
    c.fillStyle = bg; c.fillRect(x, y, w, h);
    const r = seeded(77 + i);
    c.strokeStyle = 'rgba(220,230,220,.09)'; c.lineWidth = 9; c.lineCap = 'round';
    for (let k = 0; k < 9; k++) { const sx = x + 10 + r() * (w - 60), sy = y + 12 + r() * (h - 24); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + 30 + r() * 50, sy + (r() - .5) * 14); c.stroke(); }
    c.fillStyle = '#7a6a52'; c.fillRect(x - 5, y + h + 2, w + 10, 4);
  }
  // teal collage board
  c.fillStyle = '#12565e'; c.fillRect(24, 150, 750, 222);
  g = c.createLinearGradient(24, 150, 774, 150); g.addColorStop(0, '#1d7580'); g.addColorStop(1, '#0f4d55');
  c.fillStyle = g; c.fillRect(28, 154, 742, 214);
  const r = seeded(2024);
  const tones = ['#e9e4d6', '#cfc8b4', '#1d1d1f', '#8e8a80', '#d9d2bd', '#f1efe8', '#3a3733', '#b5a98a', '#a8a8a2'];
  for (let k = 0; k < 150; k++) {
    const w = 18 + r() * 34, h = 20 + r() * 36, x = 30 + r() * (736 - w), y = 156 + r() * (208 - h);
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate((r() - .5) * .16);
    const hot = r() < .07;
    c.fillStyle = hot ? (r() < .5 ? '#c43a2a' : '#d9822b') : tones[(r() * tones.length) | 0];
    c.fillRect(-w / 2, -h / 2, w, h);
    c.fillStyle = 'rgba(0,0,0,.45)';
    const t = r();
    if (t < .4) { c.beginPath(); c.arc(0, -h * .12, Math.min(w, h) * .26, 0, 7); c.fill(); c.fillRect(-w * .3, h * .1, w * .6, h * .3); }
    else if (t < .7) { for (let q = 0; q < 4; q++) c.fillRect(-w * .4, -h * .38 + q * h * .2, w * .8 * (.5 + r() * .5), 2); }
    else { c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(0, 0, w * .28, h * .34, 0, 0, 7); c.fill(); }
    c.restore();
  }
  // a few skulls / big prints
  c.fillStyle = '#ece8dc'; rr(c, 360, 232, 40, 56, 3); c.fill();
  c.fillStyle = '#222'; c.beginPath(); c.ellipse(380, 254, 12, 14, 0, 0, 7); c.fill(); c.fillRect(372, 262, 16, 10);
  c.fillStyle = '#ece8dc'; c.beginPath(); c.arc(377, 252, 3, 0, 7); c.arc(384, 252, 3, 0, 7); c.fill();
  // right wall elements: maps
  c.fillStyle = '#d4c9a5'; c.fillRect(744, 176, 56, 90); c.fillRect(744, 276, 56, 110);
  c.fillStyle = '#9b8b62';
  for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(765 + r() * 18, 195 + r() * 60, 8 + r() * 6, 5 + r() * 5, r() * 3, 0, 7); c.fill(); }
  for (let k = 0; k < 7; k++) { c.beginPath(); c.ellipse(768 + r() * 18, 300 + r() * 70, 9 + r() * 6, 6 + r() * 6, r() * 3, 0, 7); c.fill(); }
  c.strokeStyle = '#4a3a2a'; c.lineWidth = 2; c.strokeRect(744, 176, 56, 90); c.strokeRect(744, 276, 56, 110);
  // Union Jack flag hanging
  const fx = 842, fy = 0, fw = 74, fh = 100;
  c.fillStyle = '#1b2a6b'; c.fillRect(fx, fy, fw, fh);
  c.strokeStyle = '#f3f3f3'; c.lineWidth = 13;
  c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + fw, fy + fh); c.moveTo(fx + fw, fy); c.lineTo(fx, fy + fh); c.stroke();
  c.strokeStyle = '#c8202f'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + fw, fy + fh); c.moveTo(fx + fw, fy); c.lineTo(fx, fy + fh); c.stroke();
  c.fillStyle = '#f3f3f3'; c.fillRect(fx + fw / 2 - 12, fy, 24, fh); c.fillRect(fx, fy + fh / 2 - 12, fw, 24);
  c.fillStyle = '#c8202f'; c.fillRect(fx + fw / 2 - 7, fy, 14, fh); c.fillRect(fx, fy + fh / 2 - 7, fw, 14);
  c.fillStyle = '#c9a24a'; c.fillRect(fx - 3, fy + fh, fw + 6, 5);
  for (let k = 0; k < 10; k++) c.fillRect(fx - 2 + k * 8, fy + fh + 5, 2, 8);
  // doorway (dark hallway) and frame
  c.fillStyle = '#4b2f1c'; c.fillRect(DOOR.x - 9, DOOR.y - 9, DOOR.w + 18, DOOR.h + 9);
  g = c.createLinearGradient(DOOR.x, 0, DOOR.x + DOOR.w, 0); g.addColorStop(0, '#1b1a1a'); g.addColorStop(1, '#2b2724');
  c.fillStyle = g; c.fillRect(DOOR.x, DOOR.y, DOOR.w, DOOR.h);
  // baseboard + floor
  c.fillStyle = '#6b5a45'; c.fillRect(0, FLOOR_Y - 8, W, 8);
  g = c.createLinearGradient(0, FLOOR_Y, 0, H); g.addColorStop(0, '#2c3331'); g.addColorStop(1, '#161c1b');
  c.fillStyle = g; c.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  c.strokeStyle = 'rgba(255,255,255,.05)'; c.lineWidth = 1;
  for (let k = 0; k < 70; k++) { const x = r() * W, y = FLOOR_Y + 6 + r() * 130; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8 + r() * 30, y + (r() - .5) * 6); c.stroke(); }
  // desks along wall
  for (let i = 1; i < 4; i++) {
    const x = 50 + i * 128;
    for (let j = 0; j < 2; j++) { c.fillStyle = '#b87f3c'; c.fillRect(x + 14 + j * 52, 388, 34, 6); c.fillRect(x + 16 + j * 52, 394, 5, 60); c.fillRect(x + 41 + j * 52, 394, 5, 60); c.fillRect(x + 14 + j * 52, 374, 34, 5); }
    c.fillStyle = '#c9a36a'; c.fillRect(x, 398, 116, 9);
    c.fillStyle = '#1b1d1f'; c.fillRect(x + 4, 407, 108, 36);
    c.fillStyle = 'rgba(255,255,255,.07)'; for (let q = 0; q < 8; q++) c.fillRect(x + 8 + q * 13, 412, 7, 24);
  }
  // upright piano against the left wall; keyboard faces right toward the pianist
  { const px = 4, pb = 500, pw = 100;
    c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(px + pw / 2 + 14, pb + 4, 74, 8, 0, 0, 7); c.fill();
    c.fillStyle = '#3e2418'; rr(c, px, pb - 170, pw, 162, 5); c.fill();
    c.fillStyle = '#5a3724'; c.fillRect(px - 2, pb - 178, pw + 6, 10);
    c.fillStyle = '#2f1a10'; c.fillRect(px + pw - 32, pb - 152, 26, 58);
    c.fillStyle = '#efe9d6'; c.fillRect(px + pw - 28, pb - 148, 18, 24);
    c.fillStyle = '#666'; for (let k = 0; k < 4; k++) c.fillRect(px + pw - 26, pb - 144 + k * 4, 14, 1);
    c.fillStyle = '#2d1a10'; c.fillRect(px + pw - 4, pb - 88, 32, 9);
    c.fillStyle = '#f6f2e4'; c.fillRect(px + pw - 4, pb - 91, 30, 4);
    c.fillStyle = '#111'; for (let k = 0; k < 5; k++) c.fillRect(px + pw - 2 + k * 5, pb - 91, 3, 3);
    c.fillStyle = '#4a2c1b'; c.fillRect(px + pw - 6, pb - 80, 8, 72);
    c.fillStyle = '#d9b44a'; c.fillRect(px + pw - 14, pb - 14, 14, 3); c.fillRect(px + 10, pb - 124, 3, 80);
    c.fillStyle = '#2d1a10'; c.fillRect(px + 6, pb - 10, 12, 14); c.fillRect(px + pw - 20, pb - 10, 12, 14);
  }
  // teacher desk
  c.fillStyle = '#d3cf98'; c.fillRect(612, 396, 124, 56);
  c.fillStyle = '#b8b47c'; c.fillRect(612, 396, 124, 6); c.fillRect(620, 410, 50, 36);
  c.fillStyle = '#255760'; rr(c, 650, 350, 38, 40, 8); c.fill(); c.fillRect(662, 388, 14, 8);
  return cv;
}

function drawDoorPanel(c, open, shadowType, knob, ap) {
  // panel swings toward the viewer: narrows and shifts left as open grows. The glass shows a silhouette that grows as the teacher nears.
  const R = DOOR.x + DOOR.w, w = DOOR.w * (1 - open * 0.82), gy = 16, gh = 138;
  c.save();
  c.translate(R + (knob ? Math.sin(knob * 62) * 1.8 : 0), DOOR.y); c.scale(-1, 1);   // the whole panel shudders while the handle rattles
  c.fillStyle = '#7b4e2a'; c.fillRect(0, 0, w, DOOR.h);
  c.fillStyle = '#6a4222'; c.fillRect(6 * (1 - open * .8), 172, w - 12 * (1 - open * .8), 100);
  c.strokeStyle = '#3d2412'; c.lineWidth = 2; c.strokeRect(0, 0, w, DOOR.h);
  const glass = open < .3, gx = w * .12, gw = w * .76;
  if (glass) {
    const g = c.createLinearGradient(0, gy, 0, gy + gh); g.addColorStop(0, '#f1f4ea'); g.addColorStop(1, '#bfc9bf');
    c.fillStyle = g; c.fillRect(gx, gy, gw, gh);
  }
  c.restore();
  if (!glass) return;
  const ax = R - gx - gw, ay = DOOR.y + gy;
  if (shadowType) {
    const aa = ap == null ? .5 : ap, k = .6 + .32 * aa, h = STAFF_CFG[shadowType].h, tn = performance.now();
    // each person moves differently behind the glass: principal heavy and slow, female quick, blue even and brisk, beige lazy sway
    const cad = { principal: [370, 3.4, 0], female: [170, 1.7, 0], blue: [215, 2.2, 0], beige: [330, .8, 3] }[shadowType] || [250, 2, 0];
    const bob = Math.abs(Math.sin(tn / cad[0])) * cad[1], swx = Math.sin(tn / (cad[0] * 2)) * cad[2];
    c.save(); c.beginPath(); c.rect(ax, ay, gw, gh); c.clip();
    c.globalAlpha = Math.max(0, Math.min(1, .25 + aa * 1.1));   // fades in as it nears
    c.translate(ax + gw / 2 + swx + (1 - aa) * gw * .3, ay + 44 + 150 * k * h); c.scale(k, k);
    drawStaff(c, shadowType, { sil: true, pose: { sh: Math.sin(tn / cad[0] * 2) * 1.2, jump: bob } });
    c.restore();
  }
  c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(ax, ay, gw, gh);
  c.strokeStyle = '#3d2412'; c.lineWidth = 2; c.strokeRect(ax, ay, gw, gh);
  const rat = knob ? 1 : 0, kx = R - w + 12 + (rat ? Math.sin(knob * 62) * 1.8 : 0);
  c.save(); c.translate(kx, DOOR.y + 168 + (rat ? Math.sin(knob * 48) * 4 : 0)); c.rotate(rat ? Math.sin(knob * 48) * .6 : 0); if (rat) c.scale(1.35, 1.35);
  c.fillStyle = '#d9b44a'; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill(); c.fillRect(0, -2, 10, 4);
  if (rat) { c.fillStyle = '#fff6c9'; c.beginPath(); c.arc(-2, -2, 2.2, 0, 7); c.fill(); }
  c.restore();
  if (rat) { c.strokeStyle = 'rgba(255,246,201,' + (.55 + .35 * Math.sin(knob * 48)) + ')'; c.lineWidth = 2.5; for (let q = -1; q <= 1; q += 2) { c.beginPath(); c.arc(kx - 4, DOOR.y + 168, 16 + 3 * q, Math.PI * (q < 0 ? .75 : -.25), Math.PI * (q < 0 ? 1.25 : .25)); c.stroke(); } }   // little motion arcs around the handle, readable without sound
}

function drawBackdropLight(c) {
  const g = c.createLinearGradient(0, 0, W * .7, 0);
  g.addColorStop(0, 'rgba(255,196,110,.34)'); g.addColorStop(.45, 'rgba(255,196,110,.08)'); g.addColorStop(1, 'rgba(0,0,30,.18)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const v = c.createRadialGradient(W / 2, H / 2, 260, W / 2, H / 2, 640);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}
