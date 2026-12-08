(() => {
'use strict';

/* =====================================================================
   밸런스 설정 — 플레이 테스트 후 여기 값만 조정하면 됩니다.
   거리 값은 "오브젝트 크기 대비 비율"이거나 "그림 좌표 단위(그림 영역 너비 = 300)"입니다.
   고정 픽셀 값은 사용하지 않습니다.
   ===================================================================== */
const CONFIG = {
  total: 10,
  firstLetterId: 1,            // 첫 번째 편지는 항상 '첫인사'(문지르기)

  // 첫 편지(문지르기) 작업량: 본문 work + 서명 signatureWeight
  firstLetter: { work: 1.4 },
  write: {
    distPerUnit: 0.45,         // 작업량 1단위를 채우는 데 필요한 유효 이동 거리 (편지 너비 배수)
    turnThreshold: 0.05,       // 방향 전환으로 인정하는 반대 방향 이동 (편지 너비 비율) — 떨림 무시
    maxSweep: 1.0,             // 한 번의 스윕에서 인정되는 최대 거리 (편지 너비 배수)
    startThreshold: 0.012,     // 첫 방향을 확정하는 최소 이동
    hitMargin: 0.15,           // 편지 바깥 허용 여백
    signatureWeight: 0.3       // 서명의 작업량
  },

  // 그림 그리기 (편지 2~10)
  draw: {
    hitMargin: 0.15,           // 편지 바깥 허용 여백 (편지 크기 비율)
    segStep: 3,                // 영역 채우기에서 선분을 나눠 검사하는 간격 (그림 좌표 단위)
    sampleStep: 6,             // 경로 판정 지점 간격 (그림 좌표 단위)
    tickDist: 14,              // 이만큼 움직일 때마다 사각사각 소리 1회 (그림 좌표 단위)
    finishMs: 100,             // 그림 완성 시 세부 묘사가 나타나는 시간
    inkMaxPts: 260,            // 사용자 잉크 선이 유지하는 최대 좌표 수 (오래된 부분부터 사라져 편지가 지저분해지지 않음)
    inkMinStep: 2.2,           // 이보다 가까운 좌표는 기록하지 않음 (그림 좌표 단위)
    inkFadeMs: 80,             // 완성 순간 사용자 잉크 선이 사라지는 시간
    detailMaxMs: 60,           // 세부 요소 등장 지연의 최댓값
    bleedMs: 120,              // 완성 순간 잉크가 번졌다 안정되는 시간
    popMs: 115,                // 별·위성이 찍히는 순간의 연출 시간
    // 그림별 완료 기준과 판정 크기. 기본값(defaults)에 그림별 값이 덮어씌워집니다.
    defaults: {
      ratio: 0.68,             // 경로 따라 그리기 완료 비율 (전체 경로의 65~75%)
      radius: 20,              // 경로 판정 허용 반경
      inkRadius: 11,           // 잉크가 드러나는 반경
      tapRadius: 28,           // 점 찍기 판정 반경
      starNeed: 5,              // 별자리: 이만큼의 서로 다른 별을 지나가면 완성
      need: 1.9,               // 영역 채우기: 영역 지름 대비 필요한 이동 거리 배수
      area: 1.1,               // 영역 채우기: 판정 영역 확대 배율
      done: 0.85,              // 영역 채우기: 이 비율 이상 채우면 나머지 자동 완성
      travel: 'scratch',       // 움직이는 동안의 소리: scratch | rub | none
      hit: 'tap'               // 점·별을 맞췄을 때의 소리: tap | scratch | none
    },
    arts: {
      moon:          { ratio: 0.60, radius: 26 },
      jupiter:       { travel: 'none', tapRadius: 30 },
      orbit:         { ratio: 0.60, radius: 26 },
      constellation: { travel: 'none', tapRadius: 26, starNeed: 5 },
      sun:           { ratio: 0.55, radius: 24, inkRadius: 10 },
      saturn:        { travel: 'rub', need: 0.8, area: 1.45 },
      phases:        { travel: 'rub', need: 0.9, area: 1.3 },
      telescope:     { ratio: 0.68, radius: 24, tapRadius: 34, inkRadius: 26 },
      cosmos:        { travel: 'none', tapRadius: 30 }
    }
  },

  // 접기·봉인·발송: 편지/봉투 "주변의 넉넉한 범위"에서만 조작됩니다 (편지·봉투 크기 비율)
  fold: {
    distRatio: 0.25,           // 접기 완료까지 드래그 거리 (편지 높이 비율)
    flickMinProgress: 0.12,    // 손을 뗄 때 플릭으로 인정하는 최소 진행
    flickSpeed: 1.2,           // 플릭 속도 (편지 높이/초)
    hitMargin: 0.25,
    returnMs: 130,
    completeMs: 70,            // 접힌 면이 맞닿기까지
    bounceMs: 150              // 맞닿은 뒤 짧은 반동
  },
  seal: {
    specialChance: 0.05,       // 특별한 인장이 나올 확률 (편지 한 통당)
    hitMargin: 0.3,
    impactMs: 55,              // 인장이 내려와 닿기까지
    liftMs: 120                // 인장이 올라가며 사라지기까지 (이 시간 동안에도 발송 가능)
  },
  send: {
    hitMargin: 0.3,
    distRatio: 0.28,           // 이 거리 이상 끌면 즉시 발송 (편지 너비 비율)
    minDistRatio: 0.10,        // 이 거리 이상 + 속도 조건이면 발송
    minSpeed: 1.6,             // 최소 스와이프 속도 (편지 너비/초)
    flyMinMs: 150,
    flyMaxMs: 260,
    returnMs: 140
  },
  props: { chance: 0.45, minGapMs: 450 },   // 책상 소품 반응 확률(속도에 따라 증가)과 같은 반응 사이의 최소 간격
  anim: { spawnMs: 150, envFadeMs: 90, landMs: 130 },
  hint: { idleMs: 1200 },
  audio: {
    master: 0.9,
    scratch: 0.55, tap: 0.8, rub: 0.5, done: 0.6,
    fold: 0.6, stamp: 0.85, slide: 0.5, land: 0.45, bell: 0.5,
    tickDist: 0.06,            // (첫 편지) 이 거리(편지 너비 비율)마다 사각 소리 1회
    minTickGapMs: 45
  }
};

/* =====================================================================
   편지 데이터 — kind: 'write'(문지르기, 첫 편지) | 'draw'(그림 그리기)
   draw 편지의 art 이름은 ART 빌더와 CONFIG.draw.arts에 대응합니다.
   (게임용 창작 편지입니다. 화면에는 제목을 표시하지 않습니다.)
   ===================================================================== */
const RECIPIENT = '친애하는 갈릴레오 갈릴레이 선생님께';
const SIGN_NAME = 'Johannes Kepler';

// period/historyNote/sourceNote/fictional은 개발·검토용 메타데이터이며 화면에는 표시하지 않는다.
// 모든 편지 문장은 역사적 소재를 바탕으로 새로 쓴 창작 서신이다 (실제 서신의 원문이나 번역이 아님).
const LETTERS = [
  { id: 1, title: '첫 번째 편지', kind: 'write', period: '1597년', fictional: true,
    historyNote: '케플러는 1596년 『우주의 신비』를 출간했고 1597년 갈릴레오에게 책을 보냈다. 갈릴레오는 감사의 답장을 보냈다. 케플러는 당시 그라츠의 개신교계 학교에서 수학을 가르쳤다.',
    sourceNote: '케플러, Mysterium Cosmographicum (1596); 1597년 갈릴레오와 케플러의 서신 교류. 원문 URL 미확인',
    paras: [
    '저는 그라츠에서 수학을 가르치는 요하네스 케플러입니다.',
    '제가 연구한 우주의 모습에 관해 선생님의 의견을 듣고 싶어 『우주의 신비』를 보내드립니다.',
    '답장을 기다리겠습니다.' ] },
  { id: 6, title: '같은 생각을 가진 사람', kind: 'draw', art: 'sun', glyph: 'burst', hint: '빛줄기를 쭉쭉!', period: '1597년', fictional: true,
    historyNote: '1597년 갈릴레오는 케플러에게 보낸 편지에서 자신도 코페르니쿠스의 이론을 받아들이고 있음을 밝혔다. 지속적인 공동 연구를 뜻하지 않는다.',
    sourceNote: '1597년 갈릴레오와 케플러의 서신 교류; 코페르니쿠스의 태양 중심 이론. 원문 URL 미확인',
    paras: [
    '선생님께서도 코페르니쿠스의 이론을 지지하신다니 반갑습니다!' ] },
  { id: 8, title: '빛에 관한 연구', kind: 'draw', art: 'phases', glyph: 'fill', hint: '음영을 쓱쓱!', period: '1604년', fictional: true,
    historyNote: '케플러는 1604년 광학 저술을 출간했다. 그림은 빛과 음영에 관한 창작 연구 스케치이며 실제 광학 삽화의 재현이 아니다.',
    sourceNote: '『Ad Vitellionem paralipomena』(1604)',
    paras: [
    '빛이 어떻게 우리의 눈에 도달하는지 연구하고 있습니다.',
    '하늘을 이해하려면 빛부터 알아야겠지요.' ] },
  { id: 5, title: '밤하늘에 나타난 새로운 별', kind: 'draw', art: 'constellation', glyph: 'connect', hint: '별을 이어주세요!', period: '1604~1606년', fictional: true,
    historyNote: '1604년 뱀주인자리 방향에 새로운 별(SN 1604, 케플러 초신성)이 나타났다. 케플러는 이를 관측해 1606년 저서를 출간했다. 최초 발견자라는 뜻이 아니며 정확한 별자리 지도도 아니다.',
    sourceNote: '『De Stella Nova』(1606)',
    paras: [
    '밤하늘에 이전에는 보이지 않던 별이 나타났습니다!',
    '그 위치와 밝기를 기록하고 있습니다.' ] },
  { id: 4, title: '완벽한 원은 아니었습니다', kind: 'draw', art: 'orbit', glyph: 'trace', hint: '궤도를 빙글!', period: '1609년', fictional: true,
    historyNote: '케플러는 티코 브라헤의 관측 자료로 화성의 움직임을 연구했고, 1609년 『신천문학』에서 타원 궤도와 면적 속도의 법칙을 제시했다(제1·제2법칙).',
    sourceNote: '『Astronomia Nova』(1609)',
    paras: [
    '마침내 알아냈습니다!',
    '화성의 궤도는 원이 아니라 타원이었습니다.' ] },
  { id: 9, title: '더 멀리 볼 수 있다면', kind: 'draw', art: 'telescope', glyph: 'trace', hint: '망원경을 슥!', period: '1609년', fictional: true,
    historyNote: '갈릴레오는 1609년 망원경 소식을 접한 뒤 직접 제작·개량해 천체 관측에 사용했다. 망원경의 최초 발명자라는 뜻이 아니며 두 사람의 공동 제작도 아니다. 본문은 상상한 편지다.',
    sourceNote: '갈릴레오의 망원경 개량 관련 기록(1609). 원문 URL 미확인',
    paras: [
    '선생님께서 개량하신 망원경으로는 얼마나 먼 곳까지 볼 수 있나요?' ] },
  { id: 2, title: '낯선 달의 모습', kind: 'draw', art: 'moon', glyph: 'trace', hint: '동그라미를 그리세요!', period: '1609년 말~1610년', fictional: true,
    historyNote: '갈릴레오는 망원경으로 달 표면을 관측해 달이 매끄러운 구체가 아니라 울퉁불퉁한 지형을 지녔다고 해석했고, 1610년 『시데레우스 눈치우스』에 담았다.',
    sourceNote: '『Sidereus Nuncius』(1610)',
    paras: [
    '달에도 지구처럼 산과 골짜기가 있다니 놀랍습니다!' ] },
  { id: 3, title: '목성의 네 동반자', kind: 'draw', art: 'jupiter', glyph: 'tap', hint: '위성을 톡톡!', period: '1610년', fictional: true,
    historyNote: '갈릴레오는 1610년 1월 목성 주변의 네 위성을 관측했다. 모든 천체가 지구를 도는 것은 아니라는 중요한 증거였지만 이것만으로 지동설 전체가 입증된 것은 아니다. 케플러는 이 발견을 지지했다.',
    sourceNote: '『Sidereus Nuncius』(1610)',
    paras: [
    '목성의 주위를 도는 천체가 네 개나 있다니요!',
    '모든 천체가 지구를 도는 것은 아니었군요.' ] },
  { id: 10, title: '별들의 소식에 답하며', kind: 'draw', art: 'cosmos', glyph: 'tap', hint: '별을 톡톡!', period: '1610년 4~5월', fictional: true,
    historyNote: '갈릴레오는 1610년 3월 『시데레우스 눈치우스』를 출간했고, 케플러는 이에 호응해 1610년 『Dissertatio cum Nuncio Sidereo』를 발표했다. 토성의 고리는 이 책의 내용이 아니다.',
    sourceNote: '『Dissertatio cum Nuncio Sidereo』(1610)',
    paras: [
    '『시데레우스 눈치우스』를 읽었습니다.',
    '선생님의 발견을 지지하는 글을 보냅니다.' ] },
  { id: 7, title: '아직 끝나지 않은 이야기', kind: 'draw', art: 'saturn', glyph: 'fill', hint: '양옆을 쓱쓱!', period: '1610년 하반기', fictional: true,
    historyNote: '갈릴레오는 1610년 7월 토성을 관측했고, 당시 망원경으로는 고리를 파악하지 못해 세 부분으로 이루어진 것처럼 보인다고 해석했다. 그림은 이를 모티브로 한 창작 삽화다.',
    sourceNote: '갈릴레오의 1610년 토성 관측 기록. 원문 URL 미확인',
    paras: [
    '토성이 세 개의 천체처럼 보인다니요!',
    '우주에는 아직 모르는 것이 많군요.',
    '다음 소식을 기다리겠습니다.' ] }
];
// 편지는 실제 역사적 사건의 시간순으로 항상 이 순서대로 등장한다 (ID는 위 LETTERS의 id).
// 그림의 형태와 세부는 매번 무작위로 달라진다.
const LETTER_ORDER = [
  1,  // 1597년: 첫 번째 편지 (write)
  6,  // 1597년: 지동설에 대한 공감 (sun)
  8,  // 1604년: 광학 연구 (phases)
  5,  // 1604~1606년: 새로운 별의 관측 (constellation)
  4,  // 1609년: 화성의 타원 궤도 (orbit)
  9,  // 1609년: 망원경 개량 (telescope)
  2,  // 1609~1610년: 달 표면 관측 (moon)
  3,  // 1610년: 목성의 네 위성 (jupiter)
  10, // 1610년: 별들의 소식에 대한 응답 (cosmos)
  7   // 1610년: 토성의 관측 (saturn) — 마지막 편지
];

/* ============================ 유틸 ============================ */
const $ = (s) => document.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// 점 (px,py)에서 선분 a→b까지의 거리 제곱. 빠른 스와이프로 pointermove 사이가 벌어져도 중간 지점을 놓치지 않는다.
function d2Seg(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const cx = ax + dx * t - px, cy = ay + dy * t - py;
  return cx * cx + cy * cy;
}
function projT(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  return l2 ? clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1) : 0;
}

const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const game = $('#game'), work = $('#work'), zone = $('#zone'), probe = $('#probe');
const pileL = $('#pileL'), pileR = $('#pileR'), fx = $('#fx'), hint = $('#hint');
const timerEl = $('#timer'), intro = $('#intro'), outro = $('#outro'), finalTime = $('#finalTime');
const muteBtn = $('#mute');

/* ====================== 타이머 표시 (폭 고정) ====================== */
let timerChars = [];
function setTimerText(str) {
  if (timerChars.length !== str.length) {
    timerEl.textContent = '';
    timerChars = [];
    for (const c of str) {
      const sp = document.createElement('span');
      sp.className = c === '.' ? 'ch dot' : 'ch';
      timerEl.appendChild(sp);
      timerChars.push(sp);
    }
  }
  for (let i = 0; i < str.length; i++) {
    if (timerChars[i].textContent !== str[i]) timerChars[i].textContent = str[i];
  }
}
const fmt = (ms) => (ms / 1000).toFixed(2).padStart(5, '0');

/* ============================== 사운드 ============================== */
const Sound = (() => {
  let ctx = null, master = null, noiseBuf = null, muted = false, lastTick = 0, lastRub = 0;
  try { muted = localStorage.getItem('kepler-muted') === '1'; } catch (e) {}

  function init() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : CONFIG.audio.master;
      // 빠른 플레이로 소리가 겹쳐도 시끄러워지지 않도록 컴프레서를 거친다
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 6;
      comp.attack.value = 0.003; comp.release.value = 0.14;
      master.connect(comp); comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
    } catch (e) { ctx = null; }
  }
  function setMuted(m) {
    muted = m;
    try { localStorage.setItem('kepler-muted', m ? '1' : '0'); } catch (e) {}
    if (master) master.gain.setTargetAtTime(m ? 0 : CONFIG.audio.master, ctx.currentTime, 0.015);
  }
  const ready = () => ctx && !muted;

  function noise({ type = 'bandpass', f0 = 2000, f1 = 0, q = 1, dur = 0.1, vol = 0.2, attack = 0.004, delay = 0 }) {
    if (!ready()) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.03);
  }
  function tone({ f0 = 440, f1 = 0, dur = 0.2, vol = 0.2, type = 'sine', attack = 0.005, delay = 0 }) {
    if (!ready()) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.03);
  }
  const A = CONFIG.audio;
  const STEPS = [0, 2, 4, 7, 9, 12, 14, 16];     // 펜타토닉 계단: 연속으로 찍을수록 음이 올라가 리듬감이 생긴다
  return {
    init, setMuted, isMuted: () => muted,
    // 사각사각: 손이 움직인 거리에 따라서만 재생. 부드러운 중역대 위주로 귀가 피로하지 않게.
    scratch() {
      const now = performance.now();
      if (now - lastTick < A.minTickGapMs) return;
      lastTick = now;
      noise({ f0: rnd(1900, 3400), q: 0.6, dur: rnd(0.045, 0.075), vol: 0.1 * A.scratch, attack: 0.007 });
      if (Math.random() < 0.35) noise({ type: 'lowpass', f0: 1100, q: 0.5, dur: 0.05, vol: 0.05 * A.scratch, attack: 0.006 });
    },
    // 톡: 가볍고 경쾌한 점 찍기
    tap(step = 0) {
      const f = 520 * Math.pow(2, STEPS[step % STEPS.length] / 12) * rnd(0.985, 1.015);
      tone({ f0: f, dur: 0.1, vol: 0.15 * A.tap, type: 'triangle', attack: 0.002 });
      noise({ f0: 2800, q: 1.2, dur: 0.022, vol: 0.09 * A.tap, attack: 0.001 });
    },
    // 쓱쓱: 부드러운 종이 마찰음 (음영 채우기)
    rub() {
      const now = performance.now();
      if (now - lastRub < 55) return;
      lastRub = now;
      noise({ type: 'lowpass', f0: rnd(1100, 1700), q: 0.5, dur: 0.09, vol: 0.1 * A.rub, attack: 0.012 });
    },
    // 그림 완성: 짧고 산뜻한 두 음
    // 그림별로 음색·음높이만 조금씩 다른 짧은 완성음 (모두 같은 음계·같은 길이대)
    done(kind) {
      const v = A.done;
      switch (kind) {
        case 'sun': tone({ f0: 1047, dur: 0.14, vol: 0.18 * v, attack: 0.003 }); tone({ f0: 1568, dur: 0.2, vol: 0.13 * v, attack: 0.003, delay: 0.05 }); break;
        case 'phases': noise({ type: 'lowpass', f0: 1400, q: 0.5, dur: 0.14, vol: 0.12 * v, attack: 0.02 }); tone({ f0: 784, dur: 0.22, vol: 0.14 * v, type: 'triangle', attack: 0.01, delay: 0.08 }); break;
        case 'constellation': tone({ f0: 1760, dur: 0.1, vol: 0.12 * v, attack: 0.002 }); tone({ f0: 2349, dur: 0.22, vol: 0.12 * v, attack: 0.002, delay: 0.06 }); tone({ f0: 2794, dur: 0.18, vol: 0.07 * v, attack: 0.002, delay: 0.12 }); break;
        case 'orbit': tone({ f0: 659, dur: 0.18, vol: 0.17 * v, type: 'triangle', attack: 0.01 }); tone({ f0: 988, dur: 0.26, vol: 0.15 * v, type: 'triangle', attack: 0.01, delay: 0.1 }); break;
        case 'telescope': noise({ f0: 2600, q: 2, dur: 0.02, vol: 0.14 * v, attack: 0.001 }); noise({ f0: 3400, q: 2, dur: 0.02, vol: 0.12 * v, attack: 0.001, delay: 0.06 }); tone({ f0: 1175, dur: 0.14, vol: 0.12 * v, attack: 0.002, delay: 0.07 }); break;
        case 'moon': tone({ f0: 698, dur: 0.3, vol: 0.17 * v, attack: 0.012 }); tone({ f0: 1047, dur: 0.3, vol: 0.09 * v, attack: 0.012, delay: 0.03 }); break;
        case 'jupiter': tone({ f0: 1175, dur: 0.12, vol: 0.14 * v, type: 'triangle', attack: 0.002 }); tone({ f0: 1568, dur: 0.16, vol: 0.12 * v, type: 'triangle', attack: 0.002, delay: 0.06 }); break;
        case 'cosmos': [1319, 1568, 1976, 2349].forEach((f, i) => tone({ f0: f, dur: 0.2, vol: 0.1 * v, attack: 0.002, delay: i * 0.045 })); break;
        case 'saturn': tone({ f0: 330, dur: 0.6, vol: 0.2 * v, attack: 0.006 }); tone({ f0: 660, dur: 0.5, vol: 0.1 * v, attack: 0.006 }); tone({ f0: 990, dur: 0.35, vol: 0.05 * v, attack: 0.006, delay: 0.02 }); break;
        default:
          tone({ f0: 880, dur: 0.2, vol: 0.2 * v, attack: 0.004 });
          tone({ f0: 1319, dur: 0.28, vol: 0.16 * v, attack: 0.004, delay: 0.07 });
      }
      noise({ type: 'highpass', f0: 6000, q: 0.5, dur: 0.1, vol: 0.04 * v, attack: 0.004, delay: 0.05 });
    },
    // 찰싹: 쓸어내리는 바스락 + 접힌 면이 맞닿는 순간(completeMs)의 짧은 타격
    fold() {
      noise({ f0: 3400, f1: 1100, q: 0.7, dur: 0.12, vol: 0.26 * A.fold, attack: 0.006 });
      noise({ type: 'highpass', f0: 5000, q: 0.5, dur: 0.035, vol: 0.12 * A.fold, attack: 0.001, delay: 0.065 });
      tone({ f0: 220, f1: 110, dur: 0.06, vol: 0.12 * A.fold, type: 'triangle', delay: 0.065 });
    },
    // 쾅: 가장 묵직한 소리
    stamp() {
      tone({ f0: 130, f1: 42, dur: 0.22, vol: 0.62 * A.stamp, attack: 0.002 });
      tone({ f0: 260, f1: 90, dur: 0.09, vol: 0.3 * A.stamp, type: 'triangle', attack: 0.002 });
      noise({ type: 'lowpass', f0: 1100, f1: 220, q: 0.7, dur: 0.11, vol: 0.3 * A.stamp, attack: 0.002 });
      noise({ f0: 1800, q: 1.2, dur: 0.025, vol: 0.18 * A.stamp, attack: 0.001 });
    },
    // 휙: 빠를수록 높고 길게 스치는 마찰음
    slide(speed) {
      const s = clamp(speed, 0, 1);
      noise({ f0: 2400 + s * 700, f1: 600, q: 0.7, dur: 0.18, vol: (0.1 + s * 0.08) * A.slide, attack: 0.01 });
    },
    // 톡: 더미에 닿는 작은 종이 소리 (휙과 음색이 다름)
    land() {
      noise({ f0: 850, q: 1.4, dur: 0.06, vol: 0.18 * A.land });
      tone({ f0: 160, f1: 90, dur: 0.07, vol: 0.09 * A.land, type: 'triangle' });
    },
    // 슥: 새 편지가 책상 위에 놓이는 아주 작은 종이 소리
    paper() {
      noise({ type: 'lowpass', f0: 1500, f1: 600, q: 0.5, dur: 0.07, vol: 0.09 * A.land, attack: 0.008 });
    },
    bell() {
      [[659, 0.2], [988, 0.12], [1319, 0.08], [1976, 0.04]].forEach(([f, v], i) => {
        tone({ f0: f, dur: 1.3 - i * 0.2, vol: v * A.bell, attack: 0.01 });
        tone({ f0: f * 1.003, dur: 1.0 - i * 0.15, vol: v * 0.5 * A.bell, attack: 0.01, delay: 0.02 });
      });
      tone({ f0: 1319, dur: 0.8, vol: 0.05 * A.bell, attack: 0.01, delay: 0.22 });
    }
  };
})();
const SFX = {
  scratch: () => Sound.scratch(),
  rub: () => Sound.rub(),
  tap: (i) => Sound.tap(i),
  none: () => {}
};

/* ============================ 글자 배치 ============================ */
// 한글 1em, 공백/문장부호/라틴은 더 좁게 — 줄바꿈과 줄 폭 추정에 사용
function charEm(ch) {
  if (ch === ' ') return 0.32;
  if (/[.,!?·]/.test(ch)) return 0.42;
  if (/[0-9A-Za-z]/.test(ch)) return 0.56;
  return 1;
}
function textEm(t) { let w = 0; for (const ch of t) w += charEm(ch); return w; }

function wrapText(text, maxEm) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const trial = cur ? cur + ' ' + w : w;
    if (cur && textEm(trial) > maxEm) { lines.push(cur); cur = w; } else cur = trial;
  }
  if (cur) lines.push(cur);
  // 마지막 줄에 짧은 단어 하나만 남으면 앞 줄의 단어를 하나 내려 균형을 맞춘다
  if (lines.length > 1) {
    const last = lines[lines.length - 1];
    if (textEm(last) < 3.2) {
      const prev = lines[lines.length - 2].split(' ');
      if (prev.length > 1) {
        const mv = prev.pop();
        lines[lines.length - 2] = prev.join(' ');
        lines[lines.length - 1] = mv + ' ' + last;
      }
    }
  }
  return lines;
}

// 편지지 세로 방향 배치 (편지 높이 대비 %)
const LAY = { startY: 18.5, textH: 4.95, pitch: 5.1, paraGap: 1.4, sigGap: 1.2, sigH: 6.8, maxBottom: 94 };
// 그림 편지: 위쪽에 짧은 본문, 가운데에 큰 그림 영역, 아래에 서명
const ART_W = 0.96;                       // 그림 영역 너비 (편지 너비 대비)
const ART_PAD = 0.06;                     // 그림 영역 좌측 여백 (편지 너비 대비)
const ART_TOP = 27;                       // 그림 영역 위쪽 (편지 높이 대비 %)
// 그림 좌표계: 가로 280, 세로 232 단위. 그림 영역이 편지 높이의 약 52%를 차지한다.
const ART_VB = { x: 10, y: -9, w: 280, h: 232 };
const SIG_TOP_DRAW = 86.6;

function layoutLetter(d) {                // 첫 편지(문지르기)
  let res = null;
  for (const fs of [16, 15, 14, 13]) {
    const maxEm = 268 / fs;
    const items = [];
    let y = LAY.startY;
    d.paras.forEach((p) => {
      wrapText(p, maxEm).forEach((line) => { items.push({ kind: 'text', text: line, top: y, h: LAY.textH }); y += LAY.pitch; });
      y += LAY.paraGap;
    });
    y += LAY.sigGap;
    items.push({ kind: 'sig', top: y, h: LAY.sigH });
    y += LAY.sigH;
    res = { fs, items, bottom: y };
    if (y <= LAY.maxBottom) break;
  }
  return res;
}
function layoutDraw(d) {                  // 그림 편지: 본문을 촘촘하게 배치해 그림 영역을 최대한 넓힌다 (글이 길면 글씨를 조금 줄인다)
  let res = null;
  for (const fs of [14.5, 13.5, 12.5, 11.5]) {
    const maxEm = 268 / fs, pitch = 4.55 * fs / 14.5;
    const items = [];
    let y = 13.2;
    d.paras.forEach((p) => {
      wrapText(p, maxEm).forEach((line) => { items.push({ kind: 'text', text: line, top: y, h: LAY.textH }); y += pitch; });
      y += 0.5;
    });
    res = { fs, items, bottom: y };
    if (y <= ART_TOP + 2.4) break;
  }
  res.items.push({ kind: 'sig', top: SIG_TOP_DRAW, h: LAY.sigH });
  return res;
}
// 본문이 길어 아래로 내려오면 그림 영역을 같은 비율로 조금 줄여 본문·그림·서명이 겹치지 않게 한다
function artBoxFor(lay) {
  const T = Math.max(ART_TOP, lay.bottom + 0.6);
  const hW = (86.2 - T) / 100 * 1.4;               // 편지 높이 = 너비 x 1.4
  const w = Math.min(ART_W, hW * ART_VB.w / ART_VB.h);
  return { top: T, w, pad: (1 - w) / 2 };
}

function lineSVG(text, fs, tl, indent) {
  const rot = rnd(-0.7, 0.7).toFixed(2), dy = rnd(-1.1, 1.1), op = rnd(0.82, 0.96).toFixed(2);
  return `<svg viewBox="0 0 300 24" preserveAspectRatio="xMinYMid meet"><text x="${(6 + indent).toFixed(1)}" y="${(17 + dy).toFixed(1)}" font-size="${fs}" textLength="${tl.toFixed(1)}" lengthAdjust="spacingAndGlyphs" fill-opacity="${op}" transform="rotate(${rot} 150 12)">${text}</text></svg>`;
}
function sigSVG() {
  return `<svg viewBox="0 0 150 26" preserveAspectRatio="xMaxYMid meet"><text class="sig" x="142" y="16" font-size="18" text-anchor="end">${SIGN_NAME}</text><path d="M34 22 Q82 27 144 19" fill="none" stroke="#4a2c17" stroke-width="1.1" stroke-linecap="round"/></svg>`;
}

/* =====================================================================
   천문학 그림 (SVG, 300 x 214 좌표계)
   각 빌더는 { guide, base, under, ink, over, defs, spec }을 돌려줍니다.
   - guide: 희미한 안내선(완성되면 사라짐)      - base: 처음부터 그려져 있는 잉크
   - under/over: 완성 순간 나타나는 세부 묘사(.fin)  - ink: 플레이어가 그려서 드러나는 잉크
   - spec: 판정 방식(trace | tap | connect | fill)과 판정 데이터
   ===================================================================== */
let artSeq = 0;
const f1 = (n) => n.toFixed(1);
const P2 = (p) => f1(p[0]) + ' ' + f1(p[1]);
// 꼭짓점을 이어 부드러운 곡선 경로로 만든다 (손그림처럼 미세하게 흔들린 선)
function smooth(pts, closed) {
  const n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (closed) {
    let d = 'M' + P2(mid(pts[n - 1], pts[0]));
    for (let i = 0; i < n; i++) d += 'Q' + P2(pts[i]) + ' ' + P2(mid(pts[i], pts[(i + 1) % n]));
    return d + 'Z';
  }
  let d = 'M' + P2(pts[0]);
  for (let i = 1; i < n - 1; i++) d += 'Q' + P2(pts[i]) + ' ' + P2(mid(pts[i], pts[i + 1]));
  return d + 'L' + P2(pts[n - 1]);
}
function ellPts(cx, cy, rx, ry, rot, n, j) {
  const c = Math.cos(rot), s = Math.sin(rot), out = [];
  for (let i = 0; i < n; i++) {
    const t = i / n * Math.PI * 2, x = rx * Math.cos(t) + rnd(-j, j), y = ry * Math.sin(t) + rnd(-j, j);
    out.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return out;
}
const circ = (cx, cy, r, n = 32, j = 0.9) => ellPts(cx, cy, r, r, 0, n, j);
const maskDef = (uid, i) => `<mask id="mk${uid}_${i}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="380" height="294"><g data-mg="${i}"></g></mask>`;
const star4 = (s, q = 0.27) => `M0 ${-s}L${f1(s * q)} ${f1(-s * q)}L${s} 0L${f1(s * q)} ${f1(s * q)}L0 ${s}L${f1(-s * q)} ${f1(s * q)}L${-s} 0L${f1(-s * q)} ${f1(-s * q)}Z`;
function hatchLines(x0, y0, x1, y1, gap, cls) {
  let out = '';
  const h = y1 - y0;
  for (let k = -h; k <= x1 - x0; k += gap) out += `<line class="${cls}" x1="${f1(x0 + k)}" y1="${f1(y1)}" x2="${f1(x0 + k + h)}" y2="${f1(y0)}"/>`;
  return out;
}
const fin = (html, d) => html.replace(/class="([^"]*)"/, `class="$1 fin" style="--d:${d}ms"`);

const ART = {};

// 놓을 수 있는 위치를 거절 샘플링으로 고른다: 서로 minD 이상 떨어지고 avoid 목록과도 겹치지 않는다
function scatter(n, x0, x1, y0, y1, minD, avoid) {
  const out = [];
  let tries = 0, md = minD;
  while (out.length < n) {
    const x = rnd(x0, x1), y = rnd(y0, y1);
    if (out.every((p) => Math.hypot(p[0] - x, p[1] - y) >= md) && (!avoid || avoid.every((p) => Math.hypot(p[0] - x, p[1] - y) >= (p[2] || md)))) out.push([x, y]);
    if (++tries % 150 === 0) md *= 0.9;
  }
  return out;
}

// 달: 점선 원을 한 바퀴 그리면 크레이터와 음영이 나타난다. 표면은 판마다 조금씩 다르다.
ART.moon = (uid) => {
  const cx = 150 + rnd(-4, 4), cy = 107 + rnd(-3, 3), R = 72 + rnd(-3, 3);
  const d = smooth(circ(cx, cy, R, 34, 1.2), true);
  const cr = [];
  let tries = 0;
  const want = Math.floor(rnd(5, 8));
  while (cr.length < want && tries++ < 300) {
    const rx = rnd(5, 16), ry = rx * rnd(0.72, 0.95), a = rnd(0, Math.PI * 2), dist = Math.sqrt(Math.random()) * (R - rx - 9);
    const x = cx + Math.cos(a) * dist, y = cy + Math.sin(a) * dist;
    if (cr.every((c) => Math.hypot(c[0] - x, c[1] - y) > c[2] + rx + 4)) cr.push([x, y, rx, ry]);
  }
  let over = '';
  cr.forEach(([x, y, rx, ry], i) => {
    over += `<ellipse class="is thin fin" style="--d:${60 + i * 40}ms" cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}"/>`;
    over += `<path class="is thin fin" style="--d:${90 + i * 40}ms" d="M${f1(x - rx * 0.7)} ${f1(y + ry * 0.3)}Q${f1(x)} ${f1(y + ry * 1.05)} ${f1(x + rx * 0.8)} ${f1(y + ry * 0.2)}"/>`;
  });
  const nh = Math.floor(rnd(5, 9)), hy0 = cy - R * 0.68, hs = R * 1.36 / nh, left = Math.random() < 0.5;
  for (let k = 0; k < nh; k++) {
    const y = hy0 + k * hs + rnd(-2, 2), hw = Math.sqrt(Math.max(1, R * R - (y - cy) ** 2)), len = rnd(10, 22);
    const x = left ? cx - hw + 6 : cx + hw - 6 - len;
    over += `<path class="is thin fin" style="--d:${120 + k * 25}ms" d="M${f1(x)} ${f1(y)}l${f1(len)} ${f1(left ? -6 : 6)}"/>`;
  }
  const mk = [[38, 26], [256, 190], [34, 186], [258, 30]].sort(() => Math.random() - 0.5).slice(0, 2);
  mk.forEach(([x, y]) => { over += `<path class="is thin fin" style="--d:300ms" d="M${x - 4} ${y}h8M${x} ${y - 4}v8"/>`; });
  const w = rnd(0.5, 0.72), flip = Math.random() < 0.5;
  const cres = `M${f1(cx)} ${f1(cy - R)}A${f1(R)} ${f1(R)} 0 0 0 ${f1(cx)} ${f1(cy + R)}A${f1(R * w)} ${f1(R)} 0 0 1 ${f1(cx)} ${f1(cy - R)}Z`;
  const under = `<circle class="fin" style="--d:0ms" cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(R - 1)}" fill="rgba(255,247,214,.6)"/><path class="fin" style="--d:40ms" d="${cres}" fill="rgba(74,44,23,.2)"${flip ? ` transform="translate(${f1(cx * 2)} 0) scale(-1 1)"` : ''}/>`;
  return { guide: `<path class="gd" data-i="0" d="${d}"/>`, base: '', under, ink: `<path class="ip" data-i="0" d="${d}" mask="url(#mk${uid}_0)"/>`, over, defs: maskDef(uid, 0), spec: { kind: 'trace', n: 1 } };
};

// 목성: 네 개의 빈 점을 찍으면 위성이 그려진다. 위성의 배치(왼쪽/오른쪽 개수)는 판마다 다르다.
ART.jupiter = (uid) => {
  const layouts = [[2, 2], [2, 2], [1, 3], [3, 1]];      // 목성의 양옆에 길게 분포 (실제 관측 기록처럼 거의 한 줄)
  const [nl, nr] = layouts[Math.floor(Math.random() * layouts.length)];
  const r = 30 + rnd(-2, 3), cx = 150 + (nl - nr) * 18, cy = 107 + rnd(-8, 8);
  const body = smooth(circ(cx, cy, r, 28, 0.8), true);
  let base = `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="rgba(74,44,23,.08)"/><path class="is" d="${body}"/>`;
  const nb = 4, bo = rnd(-3, 3);
  for (let i = 0; i < nb; i++) {
    const y = cy - 16 + i * 10 + bo + rnd(-1.5, 1.5), hw = Math.sqrt(Math.max(4, r * r - (y - cy) ** 2)) - 2;
    base += `<path class="is thin fin" style="--d:${40 + i * 40}ms" d="M${f1(cx - hw)} ${f1(y)}Q${f1(cx)} ${f1(y + rnd(-4, 4))} ${f1(cx + hw)} ${f1(y)}" opacity=".7"/>`;
  }
  for (let k = 0; k < 4; k++) base += `<path class="is thin fin" style="--d:${120 + k * 20}ms" d="M${f1(cx + 18 + k * 1.3)} ${f1(cy - 12 + k * 6)}q5 3 3 8" opacity=".5"/>`;
  const T = [];
  if (nl) T.push(...scatter(nl, 30, cx - r - 24, cy - 24, cy + 24, 34));
  if (nr) T.push(...scatter(nr, cx + r + 24, 270, cy - 24, cy + 24, 34));
  let guide = '', ink = '', over = '';
  T.forEach(([x, y], i) => {
    guide += `<circle class="gd" cx="${f1(x)}" cy="${f1(y)}" r="8"/><path class="gd solid" d="M${f1(x - 3)} ${f1(y)}h6M${f1(x)} ${f1(y - 3)}v6"/>`;
    ink += `<g transform="translate(${f1(x)} ${f1(y)})" data-x="${f1(x)}" data-y="${f1(y)}"><g class="pp tk" data-t="${i}" style="opacity:0"><circle class="fl" r="${f1(rnd(4.2, 5.4))}"/><path class="is thin" d="M-9 0h4M5 0h4M0 -9v4M0 5v4"/></g></g>`;
    over += `<path class="is thin fin" style="--d:${80 + i * 50}ms" d="M${f1(x - 8)} ${f1(y + 14)}h16M${f1(x - 5)} ${f1(y + 18)}h10"/>`;
  });
  over += `<path class="is thin fin" style="--d:60ms" stroke-dasharray="1.5 4.5" d="M14 ${f1(cy + rnd(-6, 0))}Q150 ${f1(cy + rnd(0, 8))} 286 ${f1(cy + rnd(-2, 8))}"/>`;
  over += `<path class="is thin fin" style="--d:240ms" d="M30 40h8M34 36v8M262 ${f1(rnd(40, 60))}h8M266 ${f1(rnd(36, 56))}v8M150 176h8M154 172v8"/>`;
  return { guide, base, under: '', ink, over, defs: '', spec: { kind: 'tap', targets: T.map(([x, y]) => ({ x, y })) } };
};

// 타원 궤도: 기울기·비율·행성 위치가 판마다 다르고, 태양은 항상 계산된 한 초점에 놓인다.
ART.orbit = (uid) => {
  const cx = 150 + rnd(-6, 6), cy = 107 + rnd(-6, 6), rx = rnd(114, 128), ry = rnd(54, 66), th = rnd(-25, 25) * Math.PI / 180;
  const sgn = Math.random() < 0.5 ? -1 : 1;
  const d = smooth(ellPts(cx, cy, rx, ry, th, 44, 1.0), true);
  const c = Math.sqrt(rx * rx - ry * ry);
  const F = [cx + sgn * c * Math.cos(th), cy + sgn * c * Math.sin(th)];
  const orb = (t) => [cx + rx * Math.cos(t) * Math.cos(th) - ry * Math.sin(t) * Math.sin(th), cy + rx * Math.cos(t) * Math.sin(th) + ry * Math.sin(t) * Math.cos(th)];
  let tp = 0, pl = orb(0), tries = 0;
  do { tp = rnd(0, Math.PI * 2); pl = orb(tp); } while (Math.hypot(pl[0] - F[0], pl[1] - F[1]) < 60 && ++tries < 100);
  let base = `<circle class="fl" cx="${f1(F[0])}" cy="${f1(F[1])}" r="5" opacity=".85"/><circle class="is" cx="${f1(F[0])}" cy="${f1(F[1])}" r="10"/>`;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; base += `<path class="is thin" d="M${f1(F[0] + Math.cos(a) * 13)} ${f1(F[1] + Math.sin(a) * 13)}L${f1(F[0] + Math.cos(a) * 19)} ${f1(F[1] + Math.sin(a) * 19)}"/>`; }
  base += `<circle class="fl" cx="${f1(pl[0])}" cy="${f1(pl[1])}" r="4.2"/><circle class="is thin" cx="${f1(pl[0])}" cy="${f1(pl[1])}" r="7"/>`;
  const dir = Math.random() < 0.5 ? 1 : -1, t0 = tp - dir * 1.05;
  let wedge = 'M' + P2(F);
  for (let i = 0; i <= 5; i++) wedge += 'L' + P2(orb(t0 + dir * i * 0.21));
  wedge += 'Z';
  let over = `<path class="fin" style="--d:40ms" d="${wedge}" fill="rgba(74,44,23,.13)"/>`;
  for (let i = 0; i <= 4; i++) over += `<path class="is thin fin" style="--d:${80 + i * 40}ms" d="M${P2(F)}L${P2(orb(t0 + dir * i * 0.26))}"/>`;
  over += `<path class="is thin fin" style="--d:200ms" stroke-dasharray="3 4" d="M${P2(F)}L${P2(pl)}"/>`;
  over += `<path class="is thin fin" style="--d:260ms" stroke-dasharray="1.5 4.5" d="${smooth(ellPts(cx, cy, rx * 0.62, ry * 0.58, th, 30, 0.6), true)}"/>`;
  over += `<path class="is thin fin" style="--d:300ms" d="M${f1(rnd(120, 180))} 192h8M${f1(rnd(124, 184))} 188v8M${f1(rnd(240, 270))} 24h8M${f1(rnd(244, 274))} 20v8"/>`;
  return { guide: `<path class="gd" data-i="0" d="${d}"/>`, base, under: '', ink: `<path class="ip" data-i="0" d="${d}" mask="url(#mk${uid}_0)"/>`, over, defs: maskDef(uid, 0), spec: { kind: 'trace', n: 1 } };
};

// 별자리: 미리 설계한 여러 형태 중 하나를 고르고 좌우/상하 반전과 작은 흔들림을 준다 (한 번의 드래그로 이을 수 있는 형태)
const CONSTELLATIONS = [
  [[30, 150], [78, 66], [134, 120], [188, 50], [240, 106], [272, 166]],     // 지그재그
  [[34, 56], [82, 160], [134, 84], [188, 166], [238, 70], [272, 150]],      // W자
  [[34, 150], [78, 102], [126, 70], [178, 64], [226, 90], [268, 142]],      // 완만한 곡선
  [[32, 62], [84, 76], [132, 90], [178, 104], [200, 152], [250, 130]],      // 길쭉한 손잡이
  [[34, 160], [86, 136], [128, 136], [170, 102], [214, 102], [264, 64]],    // 계단
  [[34, 112], [78, 52], [122, 158], [172, 58], [218, 150], [268, 92]]       // 위아래
];
ART.constellation = (uid) => {
  const mx = Math.random() < 0.5, my = Math.random() < 0.5;
  const S = CONSTELLATIONS[Math.floor(Math.random() * CONSTELLATIONS.length)].map(([x, y]) => [
    clamp((mx ? 300 - x : x) + rnd(-8, 8), 30, 270), clamp((my ? 214 - y : y) + rnd(-8, 8), 22, 192)
  ]);
  const sz = [9, 11, 8, 12, 9, 10].sort(() => Math.random() - 0.5), q = [0.27, 0.2, 0.33, 0.24, 0.3, 0.22];
  const nova = Math.floor(Math.random() * S.length);       // 1604년의 새로운 별을 상징하는 별 (완료 조건과는 무관)
  let guide = '', ink = '', over = '';
  for (let i = 0; i < S.length - 1; i++) {
    guide += `<line class="gd" x1="${f1(S[i][0])}" y1="${f1(S[i][1])}" x2="${f1(S[i + 1][0])}" y2="${f1(S[i + 1][1])}"/>`;
    ink += `<line class="ed" data-e="${i}" x1="${f1(S[i][0])}" y1="${f1(S[i][1])}" x2="${f1(S[i + 1][0])}" y2="${f1(S[i + 1][1])}"/>`;
  }
  S.forEach(([x, y], i) => {
    guide += `<circle class="gd" cx="${f1(x)}" cy="${f1(y)}" r="${sz[i] + 3}"/><circle class="fl" cx="${f1(x)}" cy="${f1(y)}" r="2" opacity=".55"/>`;
    ink += `<g transform="translate(${f1(x)} ${f1(y)})" data-x="${f1(x)}" data-y="${f1(y)}"><g class="pp sk" data-s="${i}" style="opacity:0"><path class="fl" d="${star4(sz[i], q[i])}"/><circle class="is thin" r="${sz[i] + 3.5}"/></g></g>`;
  });
  scatter(8, 26, 274, 14, 200, 30, S.map(([x, y]) => [x, y, 34])).forEach(([x, y], i) => {
    over += `<circle class="fl fin" style="--d:${80 + i * 35}ms" cx="${f1(x)}" cy="${f1(y)}" r="${i % 3 ? 1.3 : 2}"/>`;
  });
  const [nx, ny] = S[nova], gold = 'stroke:#b0801e';
  over += `<circle class="fin" style="--d:10ms" cx="${f1(nx)}" cy="${f1(ny)}" r="16" fill="rgba(214,160,50,.3)"/><circle class="is thin fin" style="--d:30ms;${gold};stroke-dasharray:2 3" cx="${f1(nx)}" cy="${f1(ny)}" r="23"/>` +
    `<path class="is thin fin" style="--d:40ms;${gold}" d="M${f1(nx - 33)} ${f1(ny)}h14M${f1(nx + 19)} ${f1(ny)}h14M${f1(nx)} ${f1(ny - 33)}v14M${f1(nx)} ${f1(ny + 19)}v14"/>` +
    `<path class="fin" style="--d:20ms;fill:#c8921e" d="${star4(sz[nova] + 6, 0.2)}" transform="translate(${f1(nx)} ${f1(ny)})"/>`;
  const gy = my ? rnd(20, 40) : rnd(176, 198);
  over += `<path class="is thin fin" style="--d:200ms" stroke-dasharray="1.5 4.5" d="M20 ${f1(gy)}Q150 ${f1(gy + rnd(-30, 30))} 282 ${f1(gy + rnd(-6, 6))}"/><path class="is thin fin" style="--d:260ms" d="M${f1(rnd(30, 250))} ${f1(my ? 196 : 28)}h8"/>`;
  return { guide, base: '', under: '', ink, over, defs: '', spec: { kind: 'connect', nova: { x: S[nova][0], y: S[nova][1] }, stars: S.map(([x, y]) => ({ x, y })) } };
};

// 태양: 중앙에서 바깥으로 주요 빛줄기 6개를 그린다. 각도·길이·곡선이 판마다 조금씩 다르다.
ART.sun = (uid) => {
  const cx = 150, cy = 107, r0 = 34, N = 6, a0 = rnd(0, Math.PI / 3);
  let guide = '', ink = '', defs = '', over = '';
  const base = `<circle cx="${cx}" cy="${cy}" r="24" fill="rgba(74,44,23,.1)"/><path class="is" d="${smooth(circ(cx, cy, 24, 24, 0.7), true)}"/><path class="is thin" d="${smooth(circ(cx, cy, 16, 18, 0.6), true)}"/>` +
    [-8, 0, 8].map((y) => `<path class="is thin" d="M${cx - 12} ${cy + y}Q${cx} ${cy + y - 3} ${cx + 12} ${cy + y}" opacity=".6"/>`).join('');
  const wavy0 = Math.random() < 0.5 ? 0 : 1;
  for (let k = 0; k < N; k++) {
    const a = a0 + k * Math.PI * 2 / N + rnd(-0.1, 0.1), ca = Math.cos(a), sa = Math.sin(a), r1 = rnd(88, 102);
    let d;
    if ((k + wavy0) % 2 === 0) {
      d = `M${f1(cx + ca * r0)} ${f1(cy + sa * r0)}L${f1(cx + ca * r1 + rnd(-1, 1))} ${f1(cy + sa * r1 + rnd(-1, 1))}`;
    } else {
      const pts = [], amp = rnd(3, 4.6), wv = rnd(3, 5) * Math.PI;
      for (let t = 0; t <= 1.0001; t += 0.1) { const rr = r0 + (r1 - r0) * t, w = Math.sin(t * wv) * amp; pts.push([cx + ca * rr - sa * w, cy + sa * rr + ca * w]); }
      d = smooth(pts, false);
    }
    guide += `<path class="gd" data-i="${k}" d="${d}"/>`;
    ink += `<path class="ip" data-i="${k}" d="${d}" mask="url(#mk${uid}_${k})"/>`;
    defs += maskDef(uid, k);
    const b = a + Math.PI / N + rnd(-0.08, 0.08), cb = Math.cos(b), sb = Math.sin(b), l0 = rnd(42, 48), l1 = rnd(70, 86);
    over += `<path class="is thin fin" style="--d:${40 + k * 30}ms" d="M${f1(cx + cb * l0)} ${f1(cy + sb * l0)}L${f1(cx + cb * l1)} ${f1(cy + sb * l1)}"/>`;
  }
  over += `<circle class="is thin fin" style="--d:40ms" cx="${cx}" cy="${cy}" r="30" stroke-dasharray="2 3"/><circle class="is thin fin" style="--d:140ms" cx="${cx}" cy="${cy}" r="${f1(rnd(56, 64))}" stroke-dasharray="1 5"/>`;
  for (let i = 0; i < 4; i++) {
    const a = rnd(0, Math.PI * 2), rr = rnd(52, 66);
    over += `<circle class="fl fin" style="--d:${160 + i * 50}ms" cx="${f1(cx + Math.cos(a) * rr)}" cy="${f1(cy + Math.sin(a) * rr)}" r="${f1(rnd(2.4, 4))}"/>`;
  }
  over += `<path class="is thin fin" style="--d:300ms" d="M24 28h8M28 24v8M268 186h8M272 182v8"/>`;
  return { guide, base, under: '', ink, over, defs, spec: { kind: 'trace', n: N } };
};

// 토성: 갈릴레오가 본 기묘한 삼중 형태(창작 스케치). 양옆 형상의 크기·위치·음영에 작은 변화를 준다.
ART.saturn = (uid) => {
  const cx = 150, cy = 107, r = 34 + rnd(-2, 2);
  const E = [[58 + rnd(-8, 8), 107 + rnd(-8, 8), 22 + rnd(-2, 2)], [242 + rnd(-8, 8), 107 + rnd(-8, 8), 22 + rnd(-2, 2)]];
  let base = `<circle cx="${cx}" cy="${cy}" r="${f1(r)}" fill="rgba(74,44,23,.08)"/><path class="is" d="${smooth(circ(cx, cy, r, 28, 0.8), true)}"/>`;
  for (let k = 0; k < 6; k++) base += `<path class="is thin" d="M${f1(cx - 24 + k * 3)} ${f1(cy - 22 + k * 8 + rnd(-1, 1))}q${14 - k} -3 ${28 - k * 3} 0" opacity=".45"/>`;
  let defs = '', guide = '', ink = '', over = '';
  const regions = [];
  E.forEach(([x, y, er], i) => {
    defs += `<clipPath id="cp${uid}_${i}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(er)}"/></clipPath>`;
    guide += `<g class="gr" data-gr="${i}"><circle class="gd" cx="${f1(x)}" cy="${f1(y)}" r="${f1(er)}"/><g clip-path="url(#cp${uid}_${i})">${hatchLines(x - er, y - er, x + er, y + er, 6, 'ghl')}</g></g>`;
    ink += `<g class="rg" data-r="${i}" data-cx="${f1(x)}" data-cy="${f1(y)}"><circle class="is rgo" cx="${f1(x)}" cy="${f1(y)}" r="${f1(er)}" style="opacity:0"/><g clip-path="url(#cp${uid}_${i})"><circle class="rgs" cx="${f1(x)}" cy="${f1(y)}" r="${f1(er)}" fill="rgba(74,44,23,${f1(rnd(0.16, 0.26))})" style="opacity:0"/>${hatchLines(x - er, y - er, x + er, y + er, 5, 'ht')}</g></g>`;
    regions.push({ size: er * 2, tests: [{ t: 'c', cx: x, cy: y, r: er }] });
    const sg = i === 0 ? -1 : 1, bx = cx + sg * (r - 1), ex = x - sg * (er - 2);
    over += `<path class="is thin fin" style="--d:${60 + i * 80}ms" d="M${f1(bx)} ${f1(cy - 6)}Q${f1((bx + ex) / 2)} ${f1(cy - 20 + rnd(-3, 3))} ${f1(ex)} ${f1(y - 8)}"/><path class="is thin fin" style="--d:${100 + i * 80}ms" d="M${f1(bx)} ${f1(cy + 6)}Q${f1((bx + ex) / 2)} ${f1(cy + 20 + rnd(-3, 3))} ${f1(ex)} ${f1(y + 8)}"/>`;
  });
  over += `<path class="is thin fin" style="--d:240ms" d="M30 40h8M34 36v8M262 180h8M266 176v8M146 176h8M150 172v8"/>`;
  return { guide, base, under: '', ink, over, defs, spec: { kind: 'fill', regions } };
};

// 달의 변화: 세 개의 달에서 지정된 음영 영역을 쓱쓱 문질러 채운다. 음영의 두께와 표면 무늬만 조금 달라진다.
ART.phases = (uid) => {
  const cy = 107 + rnd(-6, 6), r = 38 + rnd(-2, 2), X = [62, 150, 238];
  const off = rnd(12, 19), mr = rnd(0.56, 0.68);
  let defs = '', base = '', guide = '', ink = '', over = '';
  const regions = [];
  const defsR = [
    { clips: [`<circle cx="${X[0]}" cy="${f1(cy)}" r="${f1(r)}"/>`, `<circle cx="${f1(X[0] - off)}" cy="${f1(cy)}" r="${f1(r)}"/>`], tests: [{ t: 'c', cx: X[0], cy, r }, { t: 'c', cx: X[0] - off, cy, r }], size: r * 1.7 },
    { clips: [`<circle cx="${X[1]}" cy="${f1(cy)}" r="${f1(r)}"/>`, `<rect x="${f1(X[1] - r - 2)}" y="${f1(cy - r - 2)}" width="${f1(r + 2)}" height="${f1(2 * r + 4)}"/>`], tests: [{ t: 'c', cx: X[1], cy, r }, { t: 'xle', v: X[1] }], size: r * 1.5 },
    { clips: [`<circle cx="${f1(X[2] - 9)}" cy="${f1(cy - 8)}" r="${f1(r * mr * 0.8)}"/>`], tests: [{ t: 'c', cx: X[2] - 9, cy: cy - 8, r: r * mr * 0.8 }], size: r * mr * 1.6 }
  ];
  X.forEach((x, i) => {
    base += `<path class="is" d="${smooth(circ(x, cy, r, 30, 0.7), true)}"/>`;
    const D = defsR[i];
    D.clips.forEach((c, k) => { defs += `<clipPath id="cp${uid}_${i}_${k}">${c}</clipPath>`; });
    const open = D.clips.map((_, k) => `<g clip-path="url(#cp${uid}_${i}_${k})">`).join(''), close = '</g>'.repeat(D.clips.length);
    guide += `<g class="gr" data-gr="${i}">` + open + hatchLines(x - r, cy - r, x + r, cy + r, 6, 'ghl') + close + '</g>';
    ink += `<g class="rg" data-r="${i}" data-cx="${x}" data-cy="${f1(cy)}">${open}<rect class="rgs" x="${f1(x - r)}" y="${f1(cy - r)}" width="${f1(2 * r)}" height="${f1(2 * r)}" fill="rgba(74,44,23,${i === 2 ? 0.07 : f1(rnd(0.18, 0.26))})" style="opacity:0"/>${hatchLines(x - r, cy - r, x + r, cy + r, 5, 'ht')}${close}</g>`;
    regions.push({ size: D.size, tests: D.tests });
    const rr = rnd(4, 8);
    over += `<ellipse class="is thin fin" style="--d:${60 + i * 60}ms" cx="${f1(x + rnd(-12, 12))}" cy="${f1(cy + rnd(2, 14))}" rx="${f1(rr)}" ry="${f1(rr * 0.8)}"/><ellipse class="is thin fin" style="--d:${120 + i * 60}ms" cx="${f1(x + rnd(6, 16))}" cy="${f1(cy - rnd(8, 18))}" rx="${f1(rr * 0.6)}" ry="${f1(rr * 0.5)}"/>`;
  });
  over += `<path class="is thin fin" style="--d:200ms" d="M40 ${f1(cy + r + 14)}q22 8 44 0M128 ${f1(cy + r + 14)}q22 8 44 0M216 ${f1(cy + r + 14)}q22 8 44 0"/>`;
  over += `<path class="is thin fin" style="--d:260ms" d="M20 30h8M24 26v8M272 180h8M276 176v8"/>`;
  return { guide, base, under: '', ink, over, defs, spec: { kind: 'fill', regions } };
};

// 망원경: 방향이 판마다 다르다 (길이와 작업량은 비슷). 몸체를 따라 크게 한 번 긋고 렌즈를 지나가면 완성.
const SCOPES = [
  [[44, 172], [236, 64]], [[256, 172], [64, 64]],     // 비스듬한 오른쪽 위 / 왼쪽 위
  [[34, 140], [250, 92]], [[266, 140], [50, 92]],     // 수평에 가까운 방향
  [[70, 196], [212, 40]], [[230, 196], [88, 40]]      // 가파른 대각선
];
ART.telescope = (uid) => {
  const [A0, B0] = SCOPES[Math.floor(Math.random() * SCOPES.length)];
  const A = [A0[0] + rnd(-6, 6), A0[1] + rnd(-6, 6)], B = [B0[0] + rnd(-6, 6), B0[1] + rnd(-6, 6)];
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const N = [uy, -ux], hwA = 8, hwB = 15;
  const at = (t, s) => [A[0] + dx * t + N[0] * s * (hwA + (hwB - hwA) * t), A[1] + dy * t + N[1] * s * (hwA + (hwB - hwA) * t)];
  const poly = `M${P2(at(0, 1))}L${P2(at(1, 1))}L${P2(at(1, -1))}L${P2(at(0, -1))}Z`;
  const bands = [0.28, 0.62].map((t) => `<path class="ip" data-i="0" d="M${P2(at(t, 1))}L${P2(at(t, -1))}" mask="url(#mk${uid}_0)"/>`).join('');
  const ink = `<path class="tf" d="${poly}" mask="url(#mk${uid}_0)"/><path class="ip" data-i="0" d="${poly}" mask="url(#mk${uid}_0)"/>${bands}`;
  const ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
  const lens = `<g transform="translate(${f1(B[0])} ${f1(B[1])}) rotate(${f1(ang)})" data-x="${f1(B[0])}" data-y="${f1(B[1])}"><g class="pp tk" data-t="0" style="opacity:0"><ellipse class="is" rx="5.5" ry="${hwB}"/><ellipse rx="2.6" ry="${f1(hwB * 0.7)}" fill="rgba(74,44,23,.3)"/><path class="is thin" d="M-1 -8q2 3 0 6"/></g></g>`;
  const guide = `<path class="gd" data-i="0" d="M${P2(A)}L${P2(B)}"/><circle class="gd" cx="${f1(B[0])}" cy="${f1(B[1])}" r="19"/>`;
  const M = at(0.5, 0);
  let over = '';
  [-34, 6, 34].forEach((x, i) => { over += `<path class="is fin" style="--d:${60 + i * 50}ms" d="M${P2(M)}L${f1(M[0] + x)} ${f1(Math.min(M[1] + 64, 208))}"/>`; });
  over += `<path class="is thin fin" style="--d:200ms" d="M${P2(at(0, 1))}L${f1(A[0] - 9 * ux)} ${f1(A[1] - 9 * uy)}L${P2(at(0, -1))}"/>`;
  for (let k = 0; k < 5; k++) { const a = Math.atan2(dy, dx) - 0.9 + k * 0.45; over += `<path class="is thin fin" style="--d:${220 + k * 30}ms" d="M${f1(B[0] + Math.cos(a) * 26)} ${f1(B[1] + Math.sin(a) * 26)}l${f1(Math.cos(a) * 12)} ${f1(Math.sin(a) * 12)}"/>`; }
  over += `<path class="is thin fin" style="--d:300ms" d="M${A[0] < 150 ? 250 : 24} 30h8M${A[0] < 150 ? 254 : 28} 26v8"/>`;
  return { guide, base: '', under: '', ink: ink + lens, over, defs: maskDef(uid, 0), spec: { kind: 'trace', n: 1, taps: [{ x: B[0], y: B[1] }] } };
};

// 우주: 흐린 별 6개의 위치가 판마다 다르다 (3x2 칸에 하나씩, 가장자리와 서로의 간격을 지킨다).
ART.cosmos = (uid) => {
  const T = [];
  for (let row = 0; row < 2; row++) for (let col = 0; col < 3; col++) {
    const x0 = 36 + col * 76, y0 = 28 + row * 82;
    let p, tries = 0;
    do { p = [x0 + rnd(8, 68), y0 + rnd(8, 66)]; } while (T.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 52) && ++tries < 60);
    T.push(p);
  }
  const sz = [9, 11, 8, 12, 10, 13].sort(() => Math.random() - 0.5), q = [0.27, 0.2, 0.34, 0.24, 0.3, 0.18].sort(() => Math.random() - 0.5);
  let guide = '', ink = '', over = '';
  T.forEach(([x, y], i) => {
    guide += `<circle class="gd" cx="${f1(x)}" cy="${f1(y)}" r="9"/><circle class="fl" cx="${f1(x)}" cy="${f1(y)}" r="1.8" opacity=".5"/>`;
    ink += `<g transform="translate(${f1(x)} ${f1(y)})" data-x="${f1(x)}" data-y="${f1(y)}"><g class="pp tk" data-t="${i}" style="opacity:0"><path class="fl" d="${star4(sz[i], q[i])}"/><circle class="is thin" r="${sz[i] + 3}"/></g></g>`;
  });
  const S = T.slice().sort((a, b) => a[0] - b[0]);
  for (let i = 0; i < 5; i++) over += `<path class="is thin fin" style="--d:${60 + i * 40}ms" stroke-dasharray="3 4" d="M${P2(S[i])}L${P2(S[i + 1])}"/>`;
  const avoid = T.map(([x, y]) => [x, y, 40]);
  const [pl] = scatter(1, 40, 260, 30, 190, 40, avoid);
  over += `<circle class="is fin" style="--d:200ms" cx="${f1(pl[0])}" cy="${f1(pl[1])}" r="8"/><path class="is thin fin" style="--d:240ms" d="M${f1(pl[0] - 5)} ${f1(pl[1] - 2)}q5 3 10 0M${f1(pl[0] - 4)} ${f1(pl[1] + 3)}q4 2 8 0"/>`;
  const cx2 = Math.random() < 0.5 ? 270 : 30, cs = cx2 > 150 ? -1 : 1, cyy = rnd(18, 34);
  over += `<path class="is fin" style="--d:280ms" d="M${cx2} ${f1(cyy)}L${cx2 + cs * 32} ${f1(cyy + 18)}"/><circle class="fl fin" style="--d:280ms" cx="${cx2 + cs * -2}" cy="${f1(cyy - 1)}" r="3"/><path class="is thin fin" style="--d:300ms" d="M${cx2 - cs * 8} ${f1(cyy + 12)}L${cx2 + cs * 26} ${f1(cyy + 30)}"/>`;
  over += `<path class="is thin fin" style="--d:240ms" stroke-dasharray="1 6" d="M14 ${f1(rnd(150, 190))}Q150 ${f1(rnd(60, 120))} 286 ${f1(rnd(20, 60))}"/>`;   // 은하수를 연상시키는 점선 띠
  scatter(16, 18, 282, 8, 206, 20, avoid.concat([[pl[0], pl[1], 24]])).forEach(([x, y], i) => { over += `<circle class="fl fin" style="--d:${200 + i * 30}ms" cx="${f1(x)}" cy="${f1(y)}" r="${i % 3 ? 1.4 : 2.1}"/>`; });
  return { guide, base: '', under: '', ink, over, defs: '', spec: { kind: 'tap', targets: T.map(([x, y]) => ({ x, y })) } };
};

/* ====================== 종이·봉투·인장 그리기 ====================== */
function roughRect(w, h, j, step) {
  const pts = [];
  const add = (x0, y0, x1, y1, nx, ny) => {
    const k = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / step));
    for (let i = 0; i < k; i++) {
      const t = i / k;
      pts.push([x0 + (x1 - x0) * t + nx * rnd(-j, j), y0 + (y1 - y0) * t + ny * rnd(-j, j)]);
    }
  };
  add(0, 0, w, 0, 0, 1); add(w, 0, w, h, 1, 0); add(w, h, 0, h, 0, 1); add(0, h, 0, 0, 1, 0);
  return 'M' + pts.map((p) => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z';
}
function waxBlob(r) {
  const n = 28, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, rr = r + rnd(-1.1, 1.1) + (i % 9 === 0 ? 1.4 : 0);
    pts.push((Math.cos(a) * rr).toFixed(2) + ' ' + (Math.sin(a) * rr).toFixed(2));
  }
  return 'M' + pts.join('L') + 'Z';
}
const SIGILS = [
  '<circle r="16"/><path d="M0 -11 L3.2 -3.5 L11 -3.2 L5 1.8 L7 9.5 L0 5.2 L-7 9.5 L-5 1.8 L-11 -3.2 L-3.2 -3.5Z"/>',
  '<circle r="16"/><path d="M-3 -10 A10.5 10.5 0 1 0 9 4 A8.5 8.5 0 1 1 -3 -10Z"/><path d="M7 -8 V-3 M4.5 -5.5 H9.5"/>',
  '<circle r="16"/><circle r="4.5"/><path d="M0 -8 V-12.5 M0 8 V12.5 M-8 0 H-12.5 M8 0 H12.5 M5.7 5.7 L8.8 8.8 M-5.7 -5.7 L-8.8 -8.8 M5.7 -5.7 L8.8 -8.8 M-5.7 5.7 L-8.8 8.8"/>',
  '<circle r="16"/><ellipse rx="12" ry="5.5" transform="rotate(-28)"/><ellipse rx="12" ry="5.5" transform="rotate(32)"/><circle r="2"/><circle cx="9.5" cy="-6" r="1.4"/>'
];
SIGILS.push(
  '<circle r="16"/><path d="M0 -14 L3.8 -4.4 L13.4 -4 L5.9 2.2 L8.3 11.3 L0 6.2 L-8.3 11.3 L-5.9 2.2 L-13.4 -4 L-3.8 -4.4Z"/><circle r="2.2"/>',
  '<circle r="16"/><path d="M-4 -11 A11 11 0 1 0 8 5 A8.8 8.8 0 1 1 -4 -11Z"/><path d="M8 -7 L9.2 -4.4 L12 -4.1 L9.9 -2.2 L10.5 .6 L8 -.8 L5.5 .6 L6.1 -2.2 L4 -4.1 L6.8 -4.4Z"/>',
  '<circle r="16"/><path d="M-10 -8 V8 M-10 0 L-3 -8 M-10 0 L-3 8"/><path d="M10 -5 A6 6 0 1 0 10 4 V0.5 H5"/>',
  '<circle r="16"/><path d="M-11 6 L5 -5 L8 -1 L-8 10Z"/><path d="M5 -5 L10 -9 L12 -6 L8 -1"/><path d="M-3 9 L-6 13 M-1 7 L1 12"/>',
  '<circle r="16"/><circle r="11" stroke-dasharray="1.5 2.5"/><circle cx="0" cy="-6" r="1.6"/><circle cx="6" cy="-1" r="1.2"/><circle cx="3" cy="6" r="1.6"/><circle cx="-5" cy="5" r="1.2"/><circle cx="-6" cy="-2" r="1.6"/><circle r=".8"/>'
);
function sigil(v) {
  const body = SIGILS[v % SIGILS.length];
  return `<g fill="none" stroke="rgba(255,170,160,.3)" stroke-width="1.3" transform="translate(.9 .9)">${body}</g><g fill="none" stroke="rgba(52,6,14,.78)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
}
function envSVG(variant, sealed) {
  const body = roughRect(220, 154, 1.1, 14);
  return `<svg class="envsvg${sealed ? ' stamped' : ''}" viewBox="0 0 220 154" aria-hidden="true">
<path d="${body}" transform="translate(2.5 4)" fill="rgba(0,0,0,.26)"/>
<path d="${body}" transform="translate(1 2)" fill="rgba(0,0,0,.3)"/>
<path d="${body}" fill="url(#gEnv)"/>
<path d="M2 3 L110 84 L218 3Z" fill="rgba(110,70,30,.10)" stroke="rgba(90,55,22,.55)" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M2 152 L88 80 M218 152 L132 80" stroke="rgba(90,55,22,.35)" stroke-width="1" fill="none"/>
<path d="M4 77 H216" stroke="rgba(90,55,22,.16)" stroke-width="1" stroke-dasharray="5 4" fill="none"/>
<g transform="translate(110 86)"><g class="wax"><path d="${waxBlob(22)}" fill="url(#gWax)"/><ellipse cx="-7" cy="-10" rx="7" ry="3.4" fill="rgba(255,200,190,.28)" transform="rotate(-30 -7 -10)"/><g class="imprint">${sigil(variant)}</g></g></g>
</svg>`;
}
const STAMP_SVG = `<svg viewBox="-40 -40 80 80"><circle cx="5" cy="7" r="29" fill="rgba(0,0,0,.35)"/><circle r="29" fill="url(#gBrass)"/><circle r="24.5" fill="none" stroke="rgba(70,45,10,.6)" stroke-width="1"/><circle r="18" fill="url(#gWood)"/><path d="M-12 -6 C-4 -9 4 -3 12 -7 M-13 2 C-5 -1 5 5 13 1 M-11 9 C-4 6 4 11 11 8" stroke="rgba(0,0,0,.28)" stroke-width="1" fill="none"/><ellipse cx="-6" cy="-7" rx="8" ry="5" fill="rgba(255,235,200,.22)" transform="rotate(-35 -6 -7)"/></svg>`;
const PEN_SVG = `<svg viewBox="0 0 30 80"><path d="M24 3 C35 20 30 46 12 66 C14 48 12 28 24 3Z" fill="#ece0c2" stroke="#a89572" stroke-width="1"/><path d="M3 77 L24 5" stroke="#cdb98a" stroke-width="1.6" stroke-linecap="round"/><path d="M2 79 L6 70 L8 73Z" fill="#2b1a0e"/></svg>`;

/* ============================ 게임 상태 ============================ */
let state = 'READY';
const G = {
  plan: [], planIdx: 0, remaining: 0, hasCurrent: false, sent: 0, landed: 0, outroShown: false,
  started: false, running: false, startT: 0, elapsed: 0,
  tutorial: true, played: false, cur: null, env: null, lastActivity: 0
};
let active = null;           // 현재 조작 중인 포인터 세션

const timers = new Set();
const anims = new Set();
function later(fn, ms) { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; }
function animate(el, kf, opt) {
  if (!el || !el.animate) return null;
  const a = el.animate(kf, opt);
  anims.add(a);
  const done = () => anims.delete(a);
  a.onfinish = done; a.oncancel = done;
  return a;
}

function checkInvariant() {
  const sum = G.remaining + (G.hasCurrent ? 1 : 0) + G.sent;
  game.dataset.left = G.remaining; game.dataset.sent = G.sent;
  if (sum !== CONFIG.total) console.error('편지 수 불일치', G.remaining, G.hasCurrent, G.sent);
  if (pileL.children.length !== G.remaining) console.error('미처리 더미 불일치', pileL.children.length, G.remaining);
  const flying = fx.querySelectorAll('.fly').length;
  if (pileR.children.length + flying !== G.sent) console.error('완료 더미 불일치', pileR.children.length, flying, G.sent);
}

/* ============================== 안내 ============================== */
const HINT = {
  WRITING: { k: 'write', t: '쓱쓱 편지를 쓰세요', g: '<svg viewBox="0 0 40 18"><path d="M4 9H36M9 4L4 9L9 14M31 4L36 9L31 14"/></svg>' },
  FOLDING: { k: 'fold', t: '아래로 접으세요', g: '<svg viewBox="0 0 18 24"><path d="M9 3V21M3 15L9 21L15 15"/></svg>' },
  SEALING: { k: 'seal', t: '인장을 찍으세요', g: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/></svg>' },
  SENDING: { k: 'send', t: '오른쪽으로 보내세요', g: '<svg viewBox="0 0 40 18"><path d="M4 9H36M29 3L36 9L29 15"/></svg>' }
};
const DRAW_GLYPH = {
  trace: '<svg viewBox="0 0 24 24"><path d="M12 4A8 8 0 1 1 5 8"/><path d="M4 3.5L5 8.2L9.6 7"/></svg>',
  tap: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="12" r="8"/></svg>',
  connect: '<svg viewBox="0 0 24 24"><circle cx="5" cy="17" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="19" cy="15" r="2"/><path d="M6.4 15.2L10.8 8.8M13.6 8.6L17.9 13.4"/></svg>',
  burst: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2.5V6M12 18V21.5M2.5 12H6M18 12H21.5M5.3 5.3L7.8 7.8M16.2 16.2L18.7 18.7M18.7 5.3L16.2 7.8M7.8 16.2L5.3 18.7"/></svg>',
  fill: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M7 15L12 8M10 17L15 10M13 18L17 12"/></svg>'
};
let hintMode = '';
function currentHint() {
  if (state === 'DRAWING') {
    const d = G.cur && G.cur.data;
    return d ? { k: 'draw', t: d.hint, g: DRAW_GLYPH[d.glyph] || DRAW_GLYPH.trace } : null;
  }
  return HINT[state] || null;
}
function showHint(mode) {
  const h = currentHint();
  if (!h) return;
  hintMode = mode;
  hint.className = h.k + ' ' + mode;
  hint.innerHTML = '<span class="hg">' + h.g + '</span><span class="ht">' + h.t + '</span>';
  decorateEnv(true);
}
function hideHint() { hintMode = ''; hint.className = ''; decorateEnv(false); }
function decorateEnv(on) {
  if (!G.env) return;
  const c = G.env.el.classList;
  c.toggle('hintseal', on && state === 'SEALING');
  c.toggle('hintsend', on && state === 'SENDING');
}
function touchActivity() {
  G.lastActivity = performance.now();
  if (hintMode === 'faint') hideHint();
}
function setState(s) {
  state = s;
  game.dataset.state = s;
  G.lastActivity = performance.now();
  hideHint();
  // 그림 편지는 매번 어떤 동작을 해야 하는지 짧게 보여준다. 접기·봉인·발송 안내는 첫 편지에서만.
  if (s === 'DRAWING' || s === 'WRITING' || (G.tutorial && HINT[s])) showHint('full');
}

/* ============================ 치수/판정 ============================ */
// 편지 크기·중심 좌표는 레이아웃이 바뀔 때만 다시 측정해 캐시한다 (프레임마다 강제 레이아웃 방지)
const DIM = { cx: 0, cy: 0, W: 0, H: 0 };
function measure() {
  const wr = work.getBoundingClientRect();
  DIM.cx = wr.left; DIM.cy = wr.top;
  DIM.W = probe.offsetWidth; DIM.H = probe.offsetHeight;
}
function letterRect() {
  return { left: DIM.cx - DIM.W / 2, top: DIM.cy - DIM.H / 2, width: DIM.W, height: DIM.H, right: DIM.cx + DIM.W / 2, bottom: DIM.cy + DIM.H / 2 };
}
function envRect() {
  const h = DIM.W * 154 / 220;
  return { left: DIM.cx - DIM.W / 2, top: DIM.cy - h / 2, width: DIM.W, height: h, right: DIM.cx + DIM.W / 2, bottom: DIM.cy + h / 2 };
}
function inside(r, x, y, m) {
  const mx = r.width * m, my = r.height * m;
  return x >= r.left - mx && x <= r.right + mx && y >= r.top - my && y <= r.bottom + my;
}
// 화면 좌표 → 그림 좌표. 편지의 회전·등장 애니메이션이 적용된 실제 화면 위치를 SVG의 getScreenCTM 역행렬로 변환한다.
// 행렬은 입력 시작 시, 등장 애니메이션 중, 화면 크기가 바뀐 뒤에만 다시 계산해 강제 레이아웃을 최소화한다.
// 등장 애니메이션 중에 입력이 시작되면 애니메이션을 즉시 마무리해, 편지의 이동이 그림 입력 거리로 계산되지 않게 한다
function settle(L) {
  if (L.spawnAnim) { try { L.spawnAnim.finish(); } catch (e) {} L.spawnAnim = null; }
}
function artInv(L, force) {
  const A = L.art;
  if (force || A.dirty || !A.inv) {
    let inv = null;
    try {
      const m = A.svg.isConnected ? A.svg.getScreenCTM() : null;
      if (m && isFinite(m.a * m.d - m.b * m.c) && Math.abs(m.a * m.d - m.b * m.c) > 1e-9) inv = m.inverse();
    } catch (e) { inv = null; }
    if (inv && [inv.a, inv.b, inv.c, inv.d, inv.e, inv.f].every(isFinite)) { A.inv = inv; A.dirty = false; }
    else { A.inv = null; A.dirty = true; }       // 유효하지 않으면 이전 좌표계를 쓰지 않고 다음 입력에서 다시 계산한다
  }
  return A.inv;
}
function toArt(L, x, y) {
  const m = artInv(L, false);
  if (!m) return null;
  return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f };
}
// 이벤트의 timeStamp를 일관된 시간 기준으로 쓴다. 손을 뗀 최종 좌표도 기록하되, 같은 위치가 중복되면 무시한다.
function pushSample(s, x, y, ts, skipSame) {
  const t = ts > 0 ? ts : performance.now();
  const a = s.samples, l = a[a.length - 1];
  if (skipSame && l && Math.hypot(l.x - x, l.y - y) < 0.5) return;
  a.push({ x, y, t });
  while (a.length > 2 && t - a[0].t > 100) a.shift();
}
function velocity(s) {
  const a = s.samples;
  if (a.length < 2) return { vx: 0, vy: 0 };
  const f = a[0], l = a[a.length - 1];
  if (performance.now() - l.t > 90) return { vx: 0, vy: 0 };
  const dt = (l.t - f.t) / 1000;
  if (dt <= 0) return { vx: 0, vy: 0 };
  return { vx: (l.x - f.x) / dt, vy: (l.y - f.y) / dt };
}

/* ============================ 편지 더미 ============================ */
// 미처리 더미: 장마다 각도·위치·폭이 조금씩 다르고, 두께(간격)는 3.2~4.8px
function buildLeftPile(n) {
  pileL.textContent = '';
  let y = 0;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'sheet';
    if (i > 0) y -= rnd(3.2, 4.8);
    s.style.setProperty('--x', rnd(-5, 5).toFixed(1) + 'px');
    s.style.setProperty('--y', y.toFixed(1) + 'px');
    s.style.setProperty('--r', rnd(-6, 6).toFixed(1) + 'deg');
    s.style.setProperty('--k', rnd(-2, 2).toFixed(1) + 'deg');
    s.style.setProperty('--sw', rnd(68, 80).toFixed(1) + '%');
    s.style.filter = 'brightness(' + rnd(0.9, 1.04).toFixed(2) + ')';
    pileL.appendChild(s);
  }
}
// 편지는 LETTER_ORDER의 역사 순서대로 고정이다. 같은 그림은 한 판에 한 번만 나오며, 그림의 형태만 매번 달라진다.
function buildPlan() {
  return LETTER_ORDER.map((id) => LETTERS.find((l) => l.id === id));
}
function verifyLetterData() {
  if (LETTERS.length !== CONFIG.total) console.warn('편지 데이터 수가 total과 다릅니다');
  const arts = new Set();
  LETTERS.forEach((l) => {
    if (l.kind === 'draw') {
      if (!ART[l.art]) console.warn('그림 빌더가 없습니다:', l.art);
      if (arts.has(l.art)) console.warn('같은 그림이 중복됩니다:', l.art);
      arts.add(l.art);
    }
  });
}

/* ============================ 편지 생성 ============================ */
function buildLetter(d) {
  const isDraw = d.kind === 'draw';
  const padL = isDraw ? ART_PAD : 0.07 + rnd(-0.012, 0.012);   // 첫 편지는 여백이 미세하게 다름
  const shiftY = isDraw ? 0 : rnd(-0.6, 0.8);
  const lay = isDraw ? layoutDraw(d) : layoutLetter(d);
  const texts = lay.items.filter((i) => i.kind === 'text');
  texts.forEach((it) => { it.tl = Math.min(276, textEm(it.text) * lay.fs * rnd(0.975, 1.0)); it.indent = rnd(0, 3.5); });
  const sumTl = texts.reduce((a, b) => a + b.tl, 0);

  let cum = 0, html = '';
  const meta = [];
  lay.items.forEach((it) => {
    const top = it.top + shiftY;
    let w, inner, boxL = padL, boxW = 0.86, g0, g1, gy;
    if (it.kind === 'text') {
      w = isDraw ? 0 : CONFIG.firstLetter.work * it.tl / sumTl;   // 줄 수가 아니라 편지별 작업량 기준
      inner = lineSVG(it.text, lay.fs, it.tl, it.indent);
      g0 = padL + (6 + it.indent) / 300 * 0.86;
      g1 = g0 + it.tl / 300 * 0.86;
      gy = (top + it.h * 0.72) / 100;
    } else {
      w = isDraw ? 0 : CONFIG.write.signatureWeight;
      inner = sigSVG();
      boxL = padL + 0.43; boxW = 0.43;
      g0 = boxL + 0.43 * 32 / 150; g1 = boxL + 0.43 * 144 / 150;
      gy = (top + it.h * 0.62) / 100;
    }
    html += `<div class="ln${isDraw ? ' shown' : ''}" style="left:${(boxL * 100).toFixed(2)}%;width:${(boxW * 100).toFixed(2)}%;top:${top.toFixed(2)}%;height:${it.h}%">${inner}</div>`;
    if (!isDraw) { meta.push({ cum, w, f: 0, g0, g1, gy }); cum += w; }
  });

  let artHtml = '', art = null;
  if (isDraw) {
    const uid = ++artSeq;
    const box = artBoxFor(lay);
    const a = ART[d.art](uid);
    art = { name: d.art, uid, box, spec: a.spec, cfg: Object.assign({}, CONFIG.draw.defaults, CONFIG.draw.arts[d.art]) };
    // 세부 요소가 나타나는 지연은 detailMaxMs 이하로 압축한다 (완성 연출을 기다리지 않고 바로 접을 수 있게)
    const dl = (h) => h.replace(/--d:(\d+)ms/g, (m, n) => `--d:${Math.min(CONFIG.draw.detailMaxMs, Math.round(n * CONFIG.draw.detailMaxMs / 300))}ms`);
    artHtml = `<div class="art" style="left:${(box.pad * 100).toFixed(2)}%;top:${box.top.toFixed(2)}%;width:${(box.w * 100).toFixed(2)}%;aspect-ratio:${ART_VB.w} / ${ART_VB.h}"><svg class="artsvg" viewBox="${ART_VB.x} ${ART_VB.y} ${ART_VB.w} ${ART_VB.h}" aria-hidden="true"><defs>${a.defs}<clipPath id="ik${uid}"><rect x="${ART_VB.x}" y="${ART_VB.y}" width="${ART_VB.w}" height="${ART_VB.h}"/></clipPath></defs>${dl(a.under)}${dl(a.base)}<g class="guide">${a.guide}</g><g class="inkg">${a.ink}</g>${dl(a.over)}</svg></div>`;
  }

  const path = roughRect(100, 140, 0.6, 7);
  const pv = Math.floor(rnd(0, 4));
  const stains = `<ellipse cx="${rnd(15, 85).toFixed(1)}" cy="${rnd(20, 120).toFixed(1)}" rx="${rnd(6, 14).toFixed(1)}" ry="${rnd(4, 9).toFixed(1)}" fill="rgba(140,90,40,.07)"/><ellipse cx="${rnd(15, 85).toFixed(1)}" cy="${rnd(20, 120).toFixed(1)}" rx="${rnd(5, 11).toFixed(1)}" ry="${rnd(3, 8).toFixed(1)}" fill="rgba(140,90,40,.06)"/>`;

  // 수신인: 처음부터 적혀 있는 상태. 글씨 크기를 줄 폭에 맞춰 편지 밖으로 나가지 않게 한다.
  const gFs = 14.5, gTl = Math.min(272, textEm(RECIPIENT) * gFs * 0.99);

  const el = document.createElement('div');
  el.className = 'item letter';
  el.style.rotate = rnd(-1.2, 1.2).toFixed(2) + 'deg';
  el.innerHTML =
    `<div class="content"><svg class="paper" viewBox="-3 -3 106 146" preserveAspectRatio="none" aria-hidden="true">` +
    `<path d="${path}" transform="translate(1.6 2.4)" fill="rgba(0,0,0,.26)"/>` +
    `<path d="${path}" transform="translate(.7 1.1)" fill="rgba(0,0,0,.26)"/>` +
    `<path d="${path}" fill="url(#paper${pv})"/><path d="${path}" fill="url(#paperEdge)"/>${stains}` +
    `<path d="M3 70 H97" stroke="rgba(90,60,30,.13)" stroke-width=".5" stroke-dasharray="2 1.6" fill="none"/></svg>` +
    `<svg class="greet" style="left:${(padL * 100).toFixed(2)}%" viewBox="0 0 300 24"><text x="6" y="17" font-size="${gFs}" textLength="${gTl.toFixed(1)}" lengthAdjust="spacingAndGlyphs">${RECIPIENT}</text></svg>${html}${artHtml}</div>` +
    `<div class="pen">${PEN_SVG}</div>`;

  const lns = el.querySelectorAll('.ln');
  if (!isDraw) meta.forEach((m, i) => { m.el = lns[i]; });
  return {
    el, content: el.querySelector('.content'), pen: el.querySelector('.pen'), items: meta, total: cum, data: d, art,
    mode: isDraw ? 'draw' : 'write',
    p: 0, rp: -1, revIdx: 0, px: 0, py: 0, nx: 0.5, ny: 0.5, spawnT: 0, lastInk: 0, tiltS: -14, kick: 0, flap: null, sigil: Math.random() < CONFIG.seal.specialChance ? 4 + Math.floor(rnd(0, 5)) : Math.floor(rnd(0, 4))
  };
}

function spawnLetter() {
  measure();
  const spec = G.plan[G.planIdx++];
  G.remaining--; G.hasCurrent = true;
  const sheet = pileL.lastElementChild;
  let from = null;
  if (sheet) { from = sheet.getBoundingClientRect(); sheet.remove(); }
  if (!REDUCED) [...pileL.children].slice(-4).forEach((sh, i) => animate(sh, [{ translate: '0 0' }, { translate: `${rnd(-2, 2).toFixed(1)}px ${(-2 - i * 0.5).toFixed(1)}px`, offset: 0.4 }, { translate: '0 0' }], { duration: 220, easing: 'ease-out' }));

  const L = buildLetter(spec);
  L.spawnT = performance.now();
  work.appendChild(L.el);
  G.cur = L;
  if (L.mode === 'draw') {
    initArt(L);
    const bx = L.art.box;
    L.nx = 0.5;
    L.ny = bx.top / 100 + DIM.W * bx.w * ART_VB.h / ART_VB.w / DIM.H / 2;
    L.px = L.nx * DIM.W; L.py = L.ny * DIM.H;
  } else {
    L.px = L.items[0].g0 * DIM.W;
    L.py = L.items[0].gy * DIM.H;
  }

  if (from) {
    const dx = from.left + from.width / 2 - DIM.cx, dy = from.top + from.height / 2 - DIM.cy;
    const sc = Math.max(0.15, from.width / DIM.W);
    L.spawnAnim = animate(L.el, [
      { transform: `translate(${dx}px,${dy}px) scale(${sc}) rotate(${rnd(-9, 3).toFixed(1)}deg)`, opacity: 0.9 },
      { transform: 'translate(0,0) scale(1.012) rotate(0deg)', opacity: 1, offset: 0.78 },    // 책상에 탁 놓이는 짧은 반동
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 }
    ], { duration: CONFIG.anim.spawnMs, easing: 'cubic-bezier(.2,.8,.3,1)' });
    if (G.planIdx > 1) Sound.paper();
  }
  setState(L.mode === 'draw' ? 'DRAWING' : 'WRITING');
  if (G.planIdx === CONFIG.total) lastLetterFx();
  checkInvariant();
}

/* ============================== STEP 1a: 쓰기 (첫 편지) ============================== */
function writeDown(e) {
  const L = G.cur;
  if (!L || L.flap || L.mode !== 'write') return null;
  settle(L);
  const r = letterRect();
  if (!inside(r, e.clientX, e.clientY, CONFIG.write.hitMargin)) return null;
  return { kind: 'write', rect: r, dir: 0, ext: e.clientX, sweep: 0, tickAcc: 0, samples: [] };
}
// 방향 전환 + 이동 거리 기반 판정: 제자리 누르기, 클릭 연타, 1~2px 떨림은 작성량으로 인정되지 않는다.
function processWrite(s, x, y) {
  const r = s.rect, C = CONFIG.write;
  if (!inside(r, x, y, C.hitMargin)) { s.dir = 0; s.ext = x; s.sweep = 0; return 0; }
  const turn = C.turnThreshold * r.width, cap = C.maxSweep * r.width;
  let credit = 0;
  if (s.dir === 0) {
    const d = x - s.ext;
    if (Math.abs(d) >= C.startThreshold * r.width) {
      s.dir = Math.sign(d); credit = Math.min(Math.abs(d), cap); s.sweep = credit; s.ext = x;
    }
  } else {
    const d = (x - s.ext) * s.dir;
    if (d > 0) {
      credit = Math.min(d, Math.max(0, cap - s.sweep));
      s.sweep += credit; s.ext = x;
    } else if (-d >= turn) {
      s.dir = -s.dir; s.ext = x;
      credit = Math.min(-d, cap); s.sweep = credit;
    }
  }
  return credit;
}
function writeMove(s, e) {
  const L = G.cur;
  if (!L) return;
  const evs = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
  const list = evs && evs.length ? evs : [e];
  for (const ev of list) {
    if (state !== 'WRITING') break;
    const credit = processWrite(s, ev.clientX, ev.clientY);
    if (credit > 0) {
      if (!G.started) { G.started = true; G.running = true; G.startT = performance.now(); }
      L.p = Math.min(L.total, L.p + credit / (s.rect.width * CONFIG.write.distPerUnit));
      L.kick = Math.min(1, L.kick + credit / s.rect.width * 5);
      s.tickAcc += credit / s.rect.width;
      while (s.tickAcc >= CONFIG.audio.tickDist) { s.tickAcc -= CONFIG.audio.tickDist; Sound.scratch(); }
      if (L.p >= L.total) { finishWriting(); break; }
    }
  }
}
// 글씨는 항상 왼쪽→오른쪽으로만 나타난다 (진행도는 단조 증가, 손이 반대로 움직여도 지워지지 않음)
function renderReveal(L) {
  for (let i = L.revIdx; i < L.items.length; i++) {
    const it = L.items[i];
    const f = clamp((L.p - it.cum) / it.w, 0, 1);
    if (f !== it.f) { it.f = f; it.el.style.clipPath = `inset(0 ${((1 - f) * 100).toFixed(2)}% 0 0)`; }
    if (f < 1) break;
    L.revIdx = i + 1;
  }
}
function finishWriting() {
  const L = G.cur;
  L.p = L.total; L.rp = L.p;
  renderReveal(L);
  flickPen(L);
  setState('FOLDING');
  liftLetter(L);
}

/* 깃펜: 쓰기에서는 잉크가 나타나는 지점(글씨의 끝)을, 그리기에서는 손가락을 따라간다.
   손이 빠를수록 바쁘게 흔들린다. */
function inkDrop(L, x, y) {
  const d = document.createElement('i');
  d.className = 'inkd';
  const sz = rnd(3, 6);
  d.style.cssText = `left:${(x + rnd(-8, 8)).toFixed(1)}px;top:${(y + rnd(-4, 10)).toFixed(1)}px;width:${sz.toFixed(1)}px;height:${sz.toFixed(1)}px`;
  L.el.appendChild(d);
  animate(d, [{ opacity: 0.8, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.9)' }], { duration: 420, easing: 'ease-out' });
  later(() => d.remove(), 450);
}
// 마지막에 깃펜이 휙 올라갔다가 사라진다
// 완성되면 편지 윗부분이 살짝 들렸다 내려와 '아래로 접는다'는 것을 움직임으로 알려 준다 (입력을 막지 않는다)
function liftLetter(L) {
  if (REDUCED || !L.content) return;
  animate(L.content, [{ transform: 'perspective(700px) rotateX(0deg)' }, { transform: 'perspective(700px) rotateX(7deg)', offset: 0.4 }, { transform: 'perspective(700px) rotateX(0deg)' }], { duration: 260, easing: 'ease-out' });
}
function flickPen(L) {
  const sv = L.pen.querySelector('svg');
  if (sv && !REDUCED) animate(sv, [{ transform: 'translate(0,0) rotate(0deg)', opacity: 1 }, { transform: 'translate(7px,-24px) rotate(14deg)', opacity: 0 }], { duration: 150, easing: 'ease-out' });
  later(() => L.pen.classList.add('off'), REDUCED ? 0 : 150);
}
function updatePen(L, now) {
  const W = DIM.W, H = DIM.H;
  let tx, ty;
  if (L.mode === 'draw') {
    tx = L.nx * W; ty = L.ny * H;
  } else {
    const it = L.items[Math.min(L.revIdx, L.items.length - 1)];
    tx = (it.g0 + (it.g1 - it.g0) * it.f) * W;
    ty = it.gy * H;
  }
  const amp = L.kick * 2.4;
  const nx = L.px + (tx + Math.cos(now * 0.05) * amp * 0.5 - L.px) * 0.72;
  const ny = L.py + (ty + Math.sin(now * 0.07) * amp - L.py) * 0.6;
  const vel = nx - L.px;
  const sp = Math.hypot(nx - L.px, ny - L.py);
  L.px = nx; L.py = ny;
  if (!REDUCED && sp > W * 0.045 && now - L.lastInk > 110) { L.lastInk = now; inkDrop(L, nx, ny); }   // 아주 빠를 때만 잉크 방울
  L.tiltS += ((-14 + clamp(vel * 0.5, -12, 16) + Math.sin(now * 0.045) * L.kick * 5) - L.tiltS) * 0.35;
  L.pen.style.transform = `translate(${nx.toFixed(1)}px,${ny.toFixed(1)}px) rotate(${L.tiltS.toFixed(1)}deg)`;
  L.kick *= 0.88;
}

/* =====================================================================
   STEP 1b: 그림 그리기 (DRAWING)
   그림 종류(trace / tap / connect / fill)마다 판정 방식만 다르고,
   입력 수집·선분 보간·완료 처리는 공통입니다.
   ===================================================================== */
const SVGNS = 'http://www.w3.org/2000/svg';

function initArt(L) {
  const A = L.art, svg = L.el.querySelector('.artsvg'), spec = A.spec, C = A.cfg;
  A.svg = svg; A.done = false;
  svg.style.setProperty('--finms', CONFIG.draw.finishMs + 'ms');
  svg.style.setProperty('--bleedms', CONFIG.draw.bleedMs + 'ms');
  if (spec.kind === 'trace') {
    // SVG 경로를 일정 간격으로 샘플링해 보이지 않는 판정 지점을 만든다
    A.paths = []; A.total = 0; A.hits = 0;
    svg.querySelectorAll('.gd[data-i]').forEach((gp) => {
      const i = +gp.dataset.i, len = gp.getTotalLength();
      const n = Math.max(6, Math.round(len / CONFIG.draw.sampleStep)), samples = [];
      for (let k = 0; k <= n; k++) { const p = gp.getPointAtLength(len * k / n); samples.push({ x: p.x, y: p.y, hit: false }); }
      A.paths[i] = { samples, mg: svg.querySelector(`[data-mg="${i}"]`), r: spec.maskR ? spec.maskR[i] : C.inkRadius };
      A.total += samples.length;
    });
  }
  const tg = spec.kind === 'tap' ? spec.targets : spec.taps;
  if (tg) {
    A.targets = tg.map((t, i) => ({ idx: i, x: t.x, y: t.y, done: false, el: svg.querySelector(`.tk[data-t="${i}"]`) }));
    A.tapDone = 0;
  }
  if (spec.kind === 'connect') {
    A.stars = spec.stars.map((s, i) => ({ x: s.x, y: s.y, i, lit: false, el: svg.querySelector(`.sk[data-s="${i}"]`) }));
    A.edges = [...svg.querySelectorAll('.ed')].map((el) => { const len = el.getTotalLength(); el.style.strokeDasharray = len; el.style.strokeDashoffset = len; return { el, len, done: false }; });
    A.edgesDone = 0; A.litCount = 0; A.last = -1;
  }
  A.gcirc = [...svg.querySelectorAll('.guide circle.gd')];
  const ie = document.createElementNS(SVGNS, 'path');
  ie.setAttribute('class', 'uink');
  ie.setAttribute('clip-path', `url(#ik${A.uid})`);   // 사용자 잉크는 그림 영역 안에서만 보인다
  svg.appendChild(ie);
  A.ink = { el: ie, strokes: [], n: 0, dirty: false, sp: 0 };
  if (spec.kind === 'fill') {
    A.regions = spec.regions.map((rg, i) => {
      const el = svg.querySelector(`.rg[data-r="${i}"]`);
      return { tests: rg.tests, el, lines: [...el.querySelectorAll('.ht')], shade: el.querySelector('.rgs'), outline: el.querySelector('.rgo'), guide: svg.querySelector(`.gr[data-gr="${i}"]`), len: 0, p: 0, done: false, need: C.need * rg.size };
    });
  }
}

function inRegion(rg, x, y, k) {
  for (const t of rg.tests) {
    if (t.t === 'c') { const dx = x - t.cx, dy = y - t.cy, r = t.r * k; if (dx * dx + dy * dy > r * r) return false; }
    else if (t.t === 'xle') { if (x > t.v + 4) return false; }
  }
  return true;
}

/* 사용자가 실제로 움직인 경로를 하나의 SVG path로 보여준다. 완성되면 짧게 사라지고 정교한 그림으로 교체된다. */
function inkAdd(A, p, fresh) {
  const I = A.ink;
  if (!I || A.done) return;
  if (fresh || !I.strokes.length) { I.strokes.push([[p.x, p.y]]); I.n++; }
  else {
    const st = I.strokes[I.strokes.length - 1], l = st[st.length - 1];
    if (Math.hypot(p.x - l[0], p.y - l[1]) < CONFIG.draw.inkMinStep) return;
    st.push([p.x, p.y]); I.n++;
  }
  while (I.n > CONFIG.draw.inkMaxPts && I.strokes.length) {
    const f = I.strokes[0];
    f.shift(); I.n--;
    if (!f.length) I.strokes.shift();
  }
  I.dirty = true;
}
function inkClear(A, x, y, r) {          // 목표 지점에 찍은 잉크 점은 정리된 별/위성으로 바뀌며 사라진다
  const I = A.ink;
  if (!I) return;
  const before = I.strokes.length;
  I.strokes = I.strokes.filter((st) => !(st.length === 1 && Math.hypot(st[0][0] - x, st[0][1] - y) < r));
  if (I.strokes.length !== before) { I.n = I.strokes.reduce((a, b) => a + b.length, 0); I.dirty = true; }
}
function inkRender(A) {
  const I = A && A.ink;
  if (!I || !I.dirty) return;
  I.dirty = false;
  let d = '';
  for (const st of I.strokes) {
    if (st.length === 1) d += `M${f1(st[0][0])} ${f1(st[0][1])}h.1`;
    else d += smooth(st, false);
  }
  I.el.setAttribute('d', d);
  I.el.setAttribute('stroke-width', clamp(2.9 - I.sp * 0.05, 1.2, 2.9).toFixed(2));    // 느리면 진하고 굵게, 빠르면 가볍게
  I.el.setAttribute('opacity', clamp(0.92 - I.sp * 0.01, 0.5, 0.92).toFixed(2));
}
function okGuide(A, i) { const g = A.gcirc && A.gcirc[i]; if (g) g.classList.add('ok'); }

function popEl(el) {
  if (!el) return;
  el.style.opacity = '1';       // 복제(접기)에도 남도록 인라인 상태로 확정하고, 연출은 애니메이션으로만 보여준다
  animate(el, [
    { opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1.4)', offset: 0.6 }, { opacity: 1, transform: 'scale(1)' }
  ], { duration: CONFIG.draw.popMs, easing: 'ease-out' });
}

function segTap(L, A, a, b) {
  const r = A.cfg.tapRadius, r2 = r * r;
  for (const t of A.targets) {
    if (t.done || d2Seg(t.x, t.y, a.x, a.y, b.x, b.y) > r2) continue;
    t.done = true; A.tapDone++;
    popEl(t.el); okGuide(A, t.idx); inkClear(A, t.x, t.y, r);
    SFX[A.cfg.hit](A.tapDone - 1);          // 연속으로 찍으면 음이 올라가며 리듬이 생긴다
  }
}
function segTrace(L, A, a, b, s) {
  const r2 = A.cfg.radius * A.cfg.radius;
  for (const P of A.paths) {
    if (!P) continue;
    for (const sm of P.samples) {
      if (sm.hit || d2Seg(sm.x, sm.y, a.x, a.y, b.x, b.y) > r2) continue;
      sm.hit = true; A.hits++;
      const c = document.createElementNS(SVGNS, 'circle');
      c.setAttribute('cx', f1(sm.x)); c.setAttribute('cy', f1(sm.y)); c.setAttribute('r', P.r); c.setAttribute('fill', '#fff');
      P.mg.appendChild(c);
    }
  }
  if (A.targets) segTap(L, A, a, b);
  if (A.cfg.travel !== 'none') {
    s.tickAcc += Math.hypot(b.x - a.x, b.y - a.y);
    while (s.tickAcc >= CONFIG.draw.tickDist) { s.tickAcc -= CONFIG.draw.tickDist; SFX[A.cfg.travel](); }
  }
}
function lightStar(A, st, silent) {
  if (st.lit) return;
  st.lit = true; A.litCount++;
  popEl(st.el); okGuide(A, st.i);
  if (!silent) SFX[A.cfg.hit](A.litCount - 1);
}
function drawEdge(A, i, silent) {
  const e = A.edges[i];
  if (!e || e.done) return;
  e.done = true; A.edgesDone++;
  e.el.style.transition = `stroke-dashoffset ${silent ? 160 : 110}ms linear`;
  e.el.style.strokeDashoffset = '0';
  if (!silent) SFX.scratch();
}
// 별 주변의 넓은 판정 영역을 지나가면 점등한다. 이웃한 별이 이미 켜져 있으면 연결선을 잇는다.
// 처음과 끝 별만 훑어서는 완성되지 않고, 서로 다른 별 starNeed개를 지나가야 한다.
function segConnect(L, A, a, b) {
  const r2 = A.cfg.tapRadius * A.cfg.tapRadius, hits = [];
  for (const st of A.stars) if (!st.lit && d2Seg(st.x, st.y, a.x, a.y, b.x, b.y) <= r2) hits.push({ st, t: projT(st.x, st.y, a.x, a.y, b.x, b.y) });
  hits.sort((p, q) => p.t - q.t);
  for (const h of hits) {
    const j = h.st.i;
    lightStar(A, h.st);
    if (j > 0 && A.stars[j - 1].lit) drawEdge(A, j - 1);
    if (j < A.stars.length - 1 && A.stars[j + 1].lit) drawEdge(A, j);
  }
}
function setFillP(A, rg, silent) {
  const was = rg.done;
  const p = Math.min(1, rg.len / rg.need);
  if (p >= A.cfg.done) { rg.p = 1; rg.done = true; } else rg.p = p;
  if (rg.done && rg.guide) rg.guide.classList.add('gok');      // 완료된 영역의 안내선·강조만 제거
  const n = rg.lines.length;
  rg.lines.forEach((l, i) => { l.style.opacity = (clamp(rg.p * n - i, 0, 1) * 0.85).toFixed(2); });
  if (rg.shade) rg.shade.style.opacity = rg.p.toFixed(2);
  if (rg.outline) rg.outline.style.opacity = Math.min(1, rg.p * 2).toFixed(2);
  if (!was && rg.done && !silent && !A.regions.every((r) => r.done)) {   // 영역 하나가 채워질 때마다 짧은 반응
    A.doneCount = (A.doneCount || 0) + 1;
    SFX[A.cfg.hit](A.doneCount - 1);
    if (!REDUCED) animate(rg.el, [{ transform: 'scale(1)' }, { transform: 'scale(1.07)', offset: 0.4 }, { transform: 'scale(1)' }], { duration: CONFIG.draw.popMs + 40, easing: 'ease-out' });
  }
}
function segFill(L, A, a, b, s) {
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  const n = Math.max(1, Math.ceil(len / CONFIG.draw.segStep)), step = len / n;   // 선분 보간
  let moved = 0;
  for (let k = 1; k <= n; k++) {
    const x = a.x + (b.x - a.x) * k / n, y = a.y + (b.y - a.y) * k / n;
    for (const rg of A.regions) {
      if (rg.done || !inRegion(rg, x, y, A.cfg.area)) continue;
      rg.len += step; moved += step;
    }
  }
  if (moved > 0) {
    A.regions.forEach((rg) => { if (!rg.done) setFillP(A, rg); });
    if (A.cfg.travel !== 'none') {
      s.tickAcc += moved;
      while (s.tickAcc >= CONFIG.draw.tickDist) { s.tickAcc -= CONFIG.draw.tickDist; SFX[A.cfg.travel](); }
    }
  }
}

function artSegment(L, a, b, s) {
  const A = L.art;
  switch (A.spec.kind) {
    case 'trace': segTrace(L, A, a, b, s); break;
    case 'tap': segTap(L, A, a, b); break;
    case 'connect': segConnect(L, A, a, b); break;
    case 'fill': segFill(L, A, a, b, s); break;
  }
  checkArtDone(L);
}
function checkArtDone(L) {
  const A = L.art, k = A.spec.kind, C = A.cfg;
  let ok = false;
  if (A.done) return;
  if (k === 'trace') ok = A.hits / A.total >= C.ratio && (!A.targets || A.tapDone === A.targets.length);
  else if (k === 'tap') ok = A.tapDone === A.targets.length;
  else if (k === 'connect') ok = A.litCount >= C.starNeed;
  else if (k === 'fill') ok = A.regions.every((r) => r.done);
  if (ok) finishDrawing(L);
}
// 완성: 남은 안내선이 진한 잉크로 바뀌고 세부 묘사가 나타난다. 연출은 입력과 분리되어 있어 곧바로 접을 수 있다.
const FINISH_FX = { moon: 'drops', jupiter: 'stars', orbit: 'drops', constellation: 'stars', sun: 'ring', saturn: 'gold', phases: 'drops', telescope: 'drops', cosmos: 'stars' };
// 그림 종류에 맞는 짧은 완성 연출: 별빛 / 금빛 파동 / 잉크 방울. 요소는 투명 상태로 만들어 애니메이션 때만 보이게 한다.
function finishFx(L) {
  const A = L.art, svg = A.svg, kind = FINISH_FX[A.name] || 'drops';
  if (REDUCED) return;
  animate(svg.parentNode, [{ transform: 'scale(1)' }, { transform: 'scale(1.035)', offset: 0.4 }, { transform: 'scale(1)' }], { duration: CONFIG.draw.finishMs + 80, easing: 'ease-out' });
  const mk = (tag, attrs) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.setAttribute('opacity', '0'); e.setAttribute('class', 'fxtmp'); svg.appendChild(e); later(() => e.remove(), 700); return e; };
  if (A.spec.nova) {      // 새로운 별: 금빛 파동
    const n = A.spec.nova, c = mk('circle', { cx: n.x.toFixed(1), cy: n.y.toFixed(1), r: 12, fill: 'none', stroke: 'rgba(214,160,50,.9)', 'stroke-width': 2.5 });
    c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center';
    animate(c, [{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 360, easing: 'ease-out' });
  }
  if (kind === 'gold') {     // 마지막 편지: 중심의 금빛 파동 + 은은한 별빛 (연출일 뿐 실제 구조를 나타내지 않는다)
    for (let k = 0; k < 2; k++) {
      const c = mk('circle', { cx: 150, cy: 107, r: 30, fill: 'none', stroke: 'rgba(196,142,40,.75)', 'stroke-width': 2.6 - k });
      c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center';
      animate(c, [{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.6)' }], { duration: 380, delay: k * 70, easing: 'ease-out', fill: 'backwards' });
    }
    for (let i = 0; i < 6; i++) {
      const e = mk('path', { d: star4(rnd(4, 7)), fill: '#b0801e', transform: `translate(${rnd(24, 276).toFixed(1)} ${rnd(6, 212).toFixed(1)})` });
      e.style.transformBox = 'fill-box'; e.style.transformOrigin = 'center';
      animate(e, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 0.8, transform: 'scale(1.2)', offset: 0.4 }, { opacity: 0, transform: 'scale(.6)' }], { duration: 360, delay: i * 30, easing: 'ease-out', fill: 'backwards' });
    }
    return;
  }
  if (kind === 'ring') {
    const c = mk('circle', { cx: 150, cy: 107, r: 30, fill: 'none', stroke: 'rgba(196,142,40,.8)', 'stroke-width': 3 });
    c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center';
    animate(c, [{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.4)' }], { duration: 340, easing: 'ease-out' });
    return;
  }
  for (let i = 0; i < 6; i++) {
    const x = rnd(24, 276), y = rnd(6, 212);
    const e = kind === 'stars'
      ? mk('path', { d: star4(rnd(4, 8)), fill: '#4a2c17', transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` })
      : mk('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: rnd(1.5, 3.6).toFixed(1), fill: '#3a2210' });
    e.style.transformBox = 'fill-box'; e.style.transformOrigin = 'center';
    animate(e, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 0.85, transform: 'scale(1.3)', offset: 0.4 }, { opacity: 0, transform: 'scale(.6)' }], { duration: 320, delay: i * 25, easing: 'ease-out', fill: 'backwards' });
  }
}
// 완성: 남은 안내선이 진한 잉크로 바뀌고 세부 묘사가 나타난다. 연출은 입력과 분리되어 있어 곧바로 접을 수 있다.
function finishDrawing(L) {
  const A = L.art;
  if (A.done) return;
  A.done = true;
  A.svg.querySelectorAll('[mask]').forEach((el) => el.removeAttribute('mask'));   // 접을 때 복제되는 id 참조를 남기지 않는다
  if (A.stars) { A.stars.forEach((s) => lightStar(A, s, true)); A.edges.forEach((e, i) => drawEdge(A, i, true)); }
  if (A.targets) A.targets.forEach((t) => { if (!t.done) { t.done = true; popEl(t.el); } });
  if (A.regions) A.regions.forEach((rg) => { rg.len = rg.need; rg.done = false; setFillP(A, rg, true); });
  A.svg.classList.add('done');
  const ie = A.ink && A.ink.el;
  if (ie) { inkRender(A); animate(ie, [{ opacity: 1 }, { opacity: 0 }], { duration: CONFIG.draw.inkFadeMs, fill: 'forwards' }); later(() => ie.remove(), CONFIG.draw.inkFadeMs + 20); }
  finishFx(L);
  flickPen(L);
  Sound.done(A.name);
  setState('FOLDING');
  liftLetter(L);
}

function drawDown(e) {
  const L = G.cur;
  if (!L || L.mode !== 'draw' || !L.art || L.art.done) return null;
  settle(L);
  const r = letterRect();
  if (!inside(r, e.clientX, e.clientY, CONFIG.draw.hitMargin)) return null;
  if (!G.started) { G.started = true; G.running = true; G.startT = performance.now(); }
  artInv(L, true);                      // 입력 시작 시점의 실제 화면 위치 기준으로 행렬 갱신
  const p = toArt(L, e.clientX, e.clientY);
  if (!p) return null;                   // 좌표 변환을 할 수 없으면 이 입력은 무시
  setPenArt(L, p);
  const s = { kind: 'draw', rect: r, last: p, tickAcc: 0, samples: [], lt: e.timeStamp };
  inkAdd(L.art, p, true);
  artSegment(L, p, p, s);              // 한 번 톡 터치만 해도 인정 (안내 문구는 그림을 완성할 때까지 유지)
  return s;
}
// 깃펜 끝은 SVG 그림 좌표(회전·이동이 반영된 실제 위치)를 기준으로 편지 안의 위치 비율로 바꾼다
function setPenArt(L, p) {
  const b = L.art.box, kl = b.w / ART_VB.w;
  L.nx = b.pad + (p.x - ART_VB.x) * kl;
  L.ny = (b.top / 100 * DIM.H + (p.y - ART_VB.y) * kl * DIM.W) / DIM.H;
}
function setPenTarget(L, x, y) {
  L.nx = clamp((x - (DIM.cx - DIM.W / 2)) / DIM.W, 0, 1);
  L.ny = clamp((y - (DIM.cy - DIM.H / 2)) / DIM.H, 0, 1);
}
function drawMove(s, e) {
  const L = G.cur;
  if (!L || L.mode !== 'draw') return;
  // pointermove 사이에 손이 크게 움직여도 이전 좌표와 현재 좌표 사이의 선분을 검사해 중간 지점을 놓치지 않는다
  const evs = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : null;
  const list = evs && evs.length ? evs : [e];
  for (const ev of list) {
    if (state !== 'DRAWING') break;
    const p = toArt(L, ev.clientX, ev.clientY);
    if (!p) continue;
    L.kick = Math.min(1, L.kick + Math.hypot(p.x - s.last.x, p.y - s.last.y) / 300 * 3);
    const len = Math.hypot(p.x - s.last.x, p.y - s.last.y), dt = Math.max(1, (ev.timeStamp || 0) - (s.lt || 0) || 16);
    s.lt = ev.timeStamp;
    if (L.art.ink) L.art.ink.sp = L.art.ink.sp * 0.7 + Math.min(80, len / dt * 16) * 0.3;
    inkAdd(L.art, p, false);
    artSegment(L, s.last, p, s);
    s.last = p;
    setPenArt(L, p);
  }
}

/* ============================== STEP 2: 접기 ============================== */
// 접을 때 content를 복제하면 mask/clipPath id가 중복되므로, 복제본의 id와 url(#id) 참조를 함께 고유하게 바꾼다
function uniq(root, suf) {
  const els = root.querySelectorAll('[id]');
  if (!els.length) return;
  const ids = new Set();
  els.forEach((e) => { ids.add(e.id); e.id += suf; });
  const re = /url\(#([^)]+)\)/g;
  root.querySelectorAll('*').forEach((e) => {
    for (const at of ['clip-path', 'mask', 'fill', 'stroke', 'filter']) {
      const v = e.getAttribute(at);
      if (v && v.indexOf('url(#') >= 0) e.setAttribute(at, v.replace(re, (m, id) => (ids.has(id) ? `url(#${id}${suf})` : m)));
    }
  });
}
function foldAmp(s) { return clamp(0.05 + Math.max(0, velocity(s).vy / s.rect.height) * 0.025, 0.05, 0.11); }
function buildFold(L) {
  L.content.querySelectorAll('.uink,.fxtmp').forEach((e) => e.remove());   // 임시 잉크·파티클이 복제본에 남지 않게 한다
  const mk = (cls) => { const d = document.createElement('div'); d.className = cls; return d; };
  const bot = mk('half bot');
  const botC = L.content.cloneNode(true);
  uniq(botC, 'b');
  botC.classList.add('clone'); botC.style.top = '-100%';
  const crease = mk('crease');
  bot.append(botC, mk('shade'), crease);

  const flap = mk('flap');
  const front = mk('face front');
  const frC = L.content.cloneNode(true);
  uniq(frC, 'f');
  frC.classList.add('clone');
  front.append(frC, mk('shade'));
  const back = mk('face back');
  flap.append(front, back);

  L.el.append(bot, flap);
  L.content.remove();
  L.flap = flap; L.crease = crease;
  L.shadeF = front.querySelector(':scope > .shade');
  L.shadeB = bot.querySelector(':scope > .shade');
}
// prog 0→1: 위쪽 반이 손가락을 따라 회전하고, 종이 전체가 위로 올라와 접힌 뒤 봉투 자리에 놓인다
function applyFold(L, prog) {
  L.flap.style.transform = `rotateX(${(-180 * prog).toFixed(2)}deg)`;
  L.shadeF.style.opacity = (prog * 0.45).toFixed(3);
  L.shadeB.style.opacity = (Math.sin(prog * Math.PI) * 0.32).toFixed(3);
  L.crease.style.opacity = Math.min(1, prog * 3).toFixed(3);
  L.el.style.transform = `translateY(${(-0.35 * DIM.W * prog).toFixed(1)}px)`;
}
function foldDown(e) {
  const L = G.cur;
  if (!L) return null;
  const r = letterRect();
  if (!inside(r, e.clientX, e.clientY, CONFIG.fold.hitMargin)) return null;
  // 접기용 구조는 처음 만질 때 만든다: 그림 완성 연출이 끝까지 보이고, 기다릴 필요도 없다
  if (!L.flap) buildFold(L);
  L.flap.style.transition = 'none';
  L.el.style.transition = 'none';
  const s = { kind: 'fold', rect: r, startY: e.clientY, prog: 0, samples: [] };
  pushSample(s, e.clientX, e.clientY, e.timeStamp);
  return s;
}
function foldMove(s, e) {
  const L = G.cur;
  if (!L || !L.flap || state !== 'FOLDING') return;
  pushSample(s, e.clientX, e.clientY, e.timeStamp, e.type === 'pointerup');
  const prog = clamp((e.clientY - s.startY) / (s.rect.height * CONFIG.fold.distRatio), 0, 1);
  if (prog !== s.prog) { s.prog = prog; applyFold(L, prog); }
  if (prog >= 1) completeFold(foldAmp(s));
}
function foldUp(s) {
  const L = G.cur;
  if (!L || !L.flap || state !== 'FOLDING') return;
  const v = velocity(s);
  if (s.prog >= CONFIG.fold.flickMinProgress && v.vy / s.rect.height >= CONFIG.fold.flickSpeed) { completeFold(foldAmp(s)); return; }
  revertFold(L);
}
function revertFold(L) {
  if (!L || !L.flap) return;
  const t = `transform ${CONFIG.fold.returnMs}ms ease-out`;
  L.flap.style.transition = t;
  L.el.style.transition = t;
  applyFold(L, 0);
}
// 접기가 완료되는 순간 곧바로 다음 단계(봉인)가 열린다. 접히는 연출은 입력과 분리되어 뒤에서 마무리된다.
function completeFold(amp = 0.05) {
  const L = G.cur;
  if (!L || !L.flap || state !== 'FOLDING') return;
  G.cur = null;
  const C = CONFIG.fold;
  L.flap.style.transition = `transform ${C.completeMs}ms ease-in`;
  L.el.style.transition = `transform ${C.completeMs}ms ease-in`;
  applyFold(L, 1);
  Sound.fold();
  const ty = -0.35 * DIM.W;
  later(() => {            // 맞닿는 순간의 짧은 반동 후 사라짐
    L.el.style.transition = 'none';
    animate(L.el, [
      { transform: `translateY(${ty}px) scale(1,1)`, opacity: 1, offset: 0 },
      { transform: `translateY(${ty}px) scale(${(1 + amp).toFixed(3)},${(1 - amp * 1.2).toFixed(3)})`, opacity: 1, offset: 0.35 },
      { transform: `translateY(${ty}px) scale(.99,1.01)`, opacity: 1, offset: 0.7 },
      { transform: `translateY(${ty}px) scale(1,1)`, opacity: 0, offset: 1 }
    ], { duration: C.bounceMs, easing: 'ease-out', fill: 'forwards' });
  }, C.completeMs);
  later(() => L.el.remove(), C.completeMs + C.bounceMs + 30);
  spawnEnvelope(L);
}
function spawnEnvelope(L) {
  const el = document.createElement('div');
  el.className = 'item env';
  el.innerHTML = envSVG(L.sigil, false) + '<i class="ring"></i>';
  work.appendChild(el);
  G.env = { el, variant: L.sigil, sealed: false };
  const wx = el.querySelector('.wax');     // 봉투가 나타나면 밀랍이 짧게 맥동해 인장을 찍을 곳을 알려 준다
  if (wx && !REDUCED) G.env.pulse = animate(wx, [{ transform: 'scale(.88)' }, { transform: 'scale(1)' }, { transform: 'scale(.88)' }], { duration: 300, iterations: 2 });
  animate(el, [
    { opacity: 0.4, transform: 'scale(.96)' },
    { opacity: 1, transform: 'scale(1)' }
  ], { duration: CONFIG.anim.envFadeMs, easing: 'ease-out' });
  setState('SEALING');
}

/* ============================== STEP 3: 봉인 ============================== */
// 터치하는 즉시 봉인 완료로 처리하고 곧바로 발송 단계가 열린다. 인장 연출은 입력과 분리되어 진행된다.
function sealDown(e) {
  const env = G.env;
  if (!env || env.sealed) return null;
  if (!inside(envRect(), e.clientX, e.clientY, CONFIG.seal.hitMargin)) return null;
  env.sealed = true;
  if (env.pulse) { try { env.pulse.cancel(); } catch (e) {} }
  doStamp(env);
  return { kind: 'seal' };
}
function doStamp(env) {
  env.el.classList.remove('hintseal');
  setState('SENDING');

  const wrap = document.createElement('div');
  wrap.className = 'stampwrap';
  wrap.innerHTML = STAMP_SVG;
  env.el.appendChild(wrap);
  const st = wrap.firstElementChild;
  const down = CONFIG.seal.impactMs, lift = CONFIG.seal.liftMs;
  animate(st, [
    { transform: 'translateY(-30px) scale(1.7)', opacity: 0.2 },
    { transform: 'translateY(0) scale(1)', opacity: 1 }
  ], { duration: down, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' });

  later(() => {
    const el = env.el;
    const svg = el.querySelector('.envsvg');
    if (svg) svg.classList.add('stamped');
    if (svg && !REDUCED) animate(svg, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.03,.93)', offset: 0.35 }, { transform: 'scale(1,1)' }], { duration: 130, easing: 'ease-out' });
    const wax = el.querySelector('.wax');
    if (wax) animate(wax, [{ transform: 'scale(.8,.8)' }, { transform: 'scale(1.32,1.2)' }, { transform: 'scale(1.05)' }], { duration: 170, easing: 'ease-out' });
    if (G.env === env && !REDUCED) {      // 책상이 아주 짧게 눌렸다 돌아오는 반동
      animate(work, [
        { transform: 'translate(0,0)' }, { transform: 'translate(2px,4px)' },
        { transform: 'translate(-2px,-1px)' }, { transform: 'translate(0,0)' }
      ], { duration: 100 });
    }
    // 밀랍이 튀는 작은 방울
    for (let i = 0; i < 6; i++) {
      const dr = document.createElement('i');
      dr.className = 'drop';
      el.appendChild(dr);
      const a = rnd(0, Math.PI * 2), d = rnd(18, 34) * (DIM.W / 300);
      animate(dr, [
        { transform: 'translate(0,0) scale(1)', opacity: 0.95 },
        { transform: `translate(${(Math.cos(a) * d).toFixed(1)}px,${(Math.sin(a) * d * 0.8).toFixed(1)}px) scale(.3)`, opacity: 0 }
      ], { duration: 190, easing: 'ease-out' });
      later(() => dr.remove(), 220);
    }
    Sound.stamp();
    if (G.env === env && !REDUCED) {       // 인장을 찍으면 봉투가 오른쪽으로 살짝 기울었다 돌아온다 (발송 방향 안내). 스와이프가 시작되면 즉시 취소된다.
      env.nudge = animate(env.el, [{ transform: 'translateX(0) rotate(0deg)' }, { transform: `translateX(${(DIM.W * 0.045).toFixed(1)}px) rotate(2.5deg)`, offset: 0.4 }, { transform: 'translateX(0) rotate(0deg)' }], { duration: 260, easing: 'ease-out' });
    }
    react('ink', 1); react('paper', 0.6);
    if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
    animate(st, [
      { transform: 'translateY(0) scale(1)', opacity: 1 },
      { transform: 'translateY(-26px) scale(1.5)', opacity: 0 }
    ], { duration: lift, easing: 'ease-out', fill: 'forwards' });
    later(() => wrap.remove(), lift + 20);
  }, down);
}

/* ============================== STEP 4: 발송 ============================== */
function sendDown(e) {
  const env = G.env;
  if (!env || !env.sealed) return null;
  const r = envRect();
  if (!inside(r, e.clientX, e.clientY, CONFIG.send.hitMargin)) return null;
  if (env.nudge) { try { env.nudge.cancel(); } catch (e) {} env.nudge = null; }
  env.el.style.transition = 'none';
  env.el.classList.remove('hintsend');
  const s = { kind: 'send', rect: r, sx: e.clientX, sy: e.clientY, dx: 0, dy: 0, rot: 0, rawDy: 0, peak: 0, peakT: 0, samples: [] };
  pushSample(s, e.clientX, e.clientY, e.timeStamp);
  return s;
}
function sendMove(s, e) {
  const env = G.env;
  if (!env) return;
  pushSample(s, e.clientX, e.clientY, e.timeStamp, e.type === 'pointerup');
  const W = s.rect.width;
  const dx = e.clientX - s.sx;
  const dxE = Math.max(dx, -0.1 * W);
  s.dx = dxE;
  s.rawDy = e.clientY - s.sy;
  s.dy = clamp(s.rawDy, -W * 0.5, W * 0.5) * 0.3;
  s.rot = clamp(dxE / W * 12, -3, 14);
  const v = velocity(s).vx;
  if (v > s.peak || performance.now() - s.peakT > 120) { s.peak = v; s.peakT = performance.now(); }
  env.el.style.transform = `translate(${dxE.toFixed(1)}px,${s.dy.toFixed(1)}px) rotate(${s.rot.toFixed(2)}deg)`;
  if (dx >= CONFIG.send.distRatio * W && dx > Math.abs(s.rawDy) * 0.5) doSend(s, Math.max(v, s.peak));
}
function sendUp(s) {
  const env = G.env;
  if (!env) return;
  const W = s.rect.width, C = CONFIG.send;
  const v = Math.max(velocity(s).vx, performance.now() - s.peakT < 120 ? s.peak : 0);
  if (s.dx >= C.minDistRatio * W && v / W >= C.minSpeed && s.dx > Math.abs(s.rawDy) * 0.5) { doSend(s, v); return; }
  sendCancel();
}
function sendCancel() {
  const env = G.env;
  if (!env) return;
  env.el.style.transition = `transform ${CONFIG.send.returnMs}ms ease-out`;
  env.el.style.transform = 'none';
  later(() => { if (G.env === env) env.el.style.transition = ''; }, CONFIG.send.returnMs + 20);
}

/* ===== 책상 소품의 장식적인 반응 (난이도와 무관, transform/opacity만 사용) ===== */
const R = { last: {}, lastSend: 0 };
function react(kind, strength) {
  if (REDUCED) return;
  const now = performance.now();
  if (now - (R.last[kind] || 0) < CONFIG.props.minGapMs) return;                 // 같은 반응이 연달아 나오지 않게 제한
  if (Math.random() > clamp(CONFIG.props.chance + strength * 0.4, 0, 1)) return;
  R.last[kind] = now;
  if (kind === 'ink') {
    const el = $('.ink');
    if (!el) return;
    animate(el, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-3.5deg)', offset: 0.3 }, { transform: 'rotate(2.5deg)', offset: 0.65 }, { transform: 'rotate(0deg)' }], { duration: 280, easing: 'ease-out' });
    if (Math.random() < 0.3) {               // 가끔 아주 작은 잉크 방울
      const b = el.getBoundingClientRect();
      for (let i = 0; i < 3; i++) {
        const d = document.createElement('i');
        d.className = 'inkd';
        const sz = rnd(2, 4.5);
        d.style.cssText = `left:${(b.left + b.width * rnd(0.3, 0.7)).toFixed(0)}px;top:${(b.top + b.height * 0.3).toFixed(0)}px;width:${sz.toFixed(1)}px;height:${sz.toFixed(1)}px`;
        fx.appendChild(d);
        animate(d, [{ opacity: 0.85, transform: 'translate(0,0)' }, { opacity: 0, transform: `translate(${rnd(-14, 14).toFixed(0)}px,${rnd(-18, -6).toFixed(0)}px)` }], { duration: 360, easing: 'ease-out' });
        later(() => d.remove(), 400);
      }
    }
  } else if (kind === 'candle') {
    const el = $('.flame');
    if (!el) return;
    animate(el, [{ transform: 'rotate(0deg) scale(1)' }, { transform: `rotate(${(12 + 18 * strength).toFixed(0)}deg) scale(${(1 + 0.2 * strength).toFixed(2)})`, offset: 0.3 }, { transform: 'rotate(0deg) scale(1)' }], { duration: 300 + 200 * strength, easing: 'ease-out' });
  } else if (kind === 'paper') {
    const el = $(Math.random() < 0.5 ? '.orbitpaper' : '.moonpaper');
    if (!el) return;
    animate(el, [{ translate: '0 0' }, { translate: `${rnd(-2, 2).toFixed(1)}px ${rnd(-3, -1).toFixed(1)}px`, offset: 0.35 }, { translate: '0 0' }], { duration: 260, easing: 'ease-out' });
  }
}
function doSend(s, vx) {
  const env = G.env;
  if (!env || state !== 'SENDING') return;
  G.env = null; G.hasCurrent = false; G.sent++;
  const k = G.sent, last = G.sent >= CONFIG.total;
  const W = s.rect.width, envH = W * 154 / 220;
  const cx = s.rect.left + W / 2, cy = s.rect.top + envH / 2;

  // 봉투를 비행 레이어로 옮겨 다음 편지와 독립적으로 날아가게 한다
  const fly = env.el;
  fly.className = 'fly';
  fly.style.cssText = `left:${(cx - W / 2).toFixed(1)}px;top:${(cy - envH / 2).toFixed(1)}px;width:${W.toFixed(1)}px;height:${envH.toFixed(1)}px;transform:translate(${s.dx.toFixed(1)}px,${s.dy.toFixed(1)}px) rotate(${s.rot.toFixed(2)}deg) scale(1)`;
  const ring = fly.querySelector('.ring'); if (ring) ring.remove();
  const sv = fly.querySelector('.envsvg'); if (sv) sv.classList.add('stamped');
  fx.appendChild(fly);

  const pr = pileR.getBoundingClientRect();
  const jx = ((k % 3) - 1) * 5 + rnd(-3, 3), jy = -(k - 1) * 3.4 + rnd(-3, 3), r2 = rnd(-13, 13);
  const tx = pr.left + pr.width / 2 + jx - cx, ty = pr.top + pr.height * 0.62 + jy - cy;
  const S = (pr.width * 0.92) / W;
  const speedW = Math.max(0, vx) / W;
  const dur = Math.round(clamp(CONFIG.send.flyMaxMs - speedW * 18, CONFIG.send.flyMinMs, CONFIG.send.flyMaxMs));
  Sound.slide(speedW / 8);
  const nowT = performance.now(), gap = nowT - R.lastSend;
  R.lastSend = nowT;
  const rapid = gap < 900, strength = rapid ? clamp(1 - gap / 900, 0.2, 1) : clamp(speedW / 10, 0, 0.5);
  react('candle', strength);
  if (rapid) react('paper', strength);

  const start = `translate(${s.dx.toFixed(1)}px,${s.dy.toFixed(1)}px) rotate(${s.rot.toFixed(2)}deg) scale(1)`;
  const mx = (s.dx + tx) / 2, my = (s.dy + ty) / 2 - 16 * Math.min(1, 0.5 + speedW / 6);
  animate(fly, [
    { transform: start, offset: 0, easing: 'cubic-bezier(.2,.7,.3,1)' },
    { transform: `translate(${mx.toFixed(1)}px,${my.toFixed(1)}px) rotate(${(s.rot + 10 + clamp(speedW * 2, 0, 14)).toFixed(1)}deg) scale(${(1 + S) / 2 + 0.03})`, offset: 0.45, easing: 'ease-in' },
    { transform: `translate(${tx}px,${ty}px) rotate(${r2}deg) scale(${S * 1.1})`, offset: 0.85, easing: 'ease-in-out' },
    { transform: `translate(${tx}px,${ty}px) rotate(${r2}deg) scale(${S})`, offset: 1 }
  ], { duration: dur, fill: 'forwards' });

  const variant = env.variant;
  later(() => land(fly, variant, jx, jy, r2), dur + 10);

  if (G.tutorial) G.tutorial = false;
  hideHint();

  if (last) {
    calmDesk();
    G.running = false;
    G.elapsed = performance.now() - G.startT;
    setTimerText(fmt(G.elapsed));
    setState('FINISHED');
    checkInvariant();
  } else {
    spawnLetter();           // 이전 편지의 비행/착지를 기다리지 않고 즉시 다음 편지 등장
  }
}
function land(fly, variant, jx, jy, r2) {
  fly.remove();
  const d = document.createElement('div');
  d.className = 'pe';
  d.style.setProperty('--x', jx.toFixed(1) + 'px');
  d.style.setProperty('--y', jy.toFixed(1) + 'px');
  d.style.setProperty('--r', r2.toFixed(1) + 'deg');
  d.innerHTML = envSVG(variant, true);
  if (!REDUCED) [...pileR.children].slice(-5).forEach((o, i) => animate(o, [{ translate: '0 0' }, { translate: `${rnd(-1.5, 1.5).toFixed(1)}px ${(1 + i * 0.2).toFixed(1)}px`, offset: 0.4 }, { translate: '0 0' }], { duration: 160, easing: 'ease-out' }));
  pileR.appendChild(d);
  animate(d.firstElementChild, [
    { transform: 'scale(1.1) rotate(2.5deg)' }, { transform: 'scale(.97) rotate(-1deg)' }, { transform: 'scale(1)' }
  ], { duration: CONFIG.anim.landMs, easing: 'ease-out' });
  Sound.land();
  G.landed++;
  checkInvariant();
  // 모든 봉투가 착지했을 때 결과 화면을 한 번만 띄운다
  if (G.landed >= CONFIG.total && state === 'FINISHED' && !G.outroShown) later(showOutro, 60);
}

/* ============================= 마지막 편지 연출 ============================= */
// 마지막 발송 뒤: 촛불이 다시 잔잔해지고 따뜻한 빛이 서재에 번진다
function calmDesk() {
  if (REDUCED) return;
  const f = $('.flame');
  if (f) animate(f, [{ transform: 'rotate(0deg) scale(1,.86)' }, { transform: 'rotate(0deg) scale(1,1)' }], { duration: 900, easing: 'ease-out' });
  const g = document.createElement('i');
  g.className = 'lastglow';
  g.style.cssText = `left:${DIM.cx}px;top:${DIM.cy}px;width:${DIM.W * 2.2}px;height:${DIM.W * 2.2}px;opacity:0`;
  fx.appendChild(g);
  animate(g, [{ opacity: 0 }, { opacity: 0.8, offset: 0.35 }, { opacity: 0.35 }], { duration: 1800, easing: 'ease-out', fill: 'forwards' });
  later(() => g.remove(), 6000);
}
function lastLetterFx() {
  const g = document.createElement('i');
  g.className = 'lastglow';
  g.style.cssText = `left:${DIM.cx}px;top:${DIM.cy}px;width:${DIM.W * 1.9}px;height:${DIM.W * 1.9}px;opacity:0`;
  fx.appendChild(g);
  animate(g, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }], { duration: 1300, easing: 'ease-out' });
  later(() => g.remove(), 1350);
  const n = document.createElement('div');
  n.className = 'lastnote';
  n.textContent = '마지막 편지!';
  n.style.cssText = `left:${DIM.cx}px;top:${Math.max(8, DIM.cy - DIM.H / 2 - 26)}px;opacity:0`;
  fx.appendChild(n);
  animate(n, [{ opacity: 0 }, { opacity: 0.9, offset: 0.2 }, { opacity: 0.9, offset: 0.7 }, { opacity: 0 }], { duration: 1400 });
  later(() => n.remove(), 1450);
  if (REDUCED) return;
  for (let i = 0; i < 6; i++) {
    const sp = document.createElement('i');
    sp.className = 'spark';
    sp.style.left = (DIM.cx + rnd(-DIM.W * 0.7, DIM.W * 0.7)).toFixed(0) + 'px';
    sp.style.top = (DIM.cy + rnd(-DIM.H * 0.6, DIM.H * 0.5)).toFixed(0) + 'px';
    sp.style.setProperty('--s', rnd(7, 13).toFixed(0) + 'px');
    sp.style.setProperty('--d', rnd(0, 0.5).toFixed(2) + 's');
    fx.appendChild(sp);
    later(() => sp.remove(), 2000);
  }
}

const QUIPS = [
  '답장 기다리겠습니다.', 
  '오늘도 별에게 조금 더 가까워졌습니다.', '오늘 밤의 연구는 여기까지.', '멀리 있어도 같은 하늘을 바라볼 수 있으니 다행입니다.',
  '내일도 새로운 별의 소식이 기다리고 있겠지요.'
];
let lastQuip = -1;
function pickQuip() {
  let i;
  do { i = Math.floor(Math.random() * QUIPS.length); } while (i === lastQuip && QUIPS.length > 1);
  lastQuip = i;
  return QUIPS[i];
}

/* ============================= 종료 / 재시작 ============================= */
function showOutro() {
  if (G.outroShown) return;
  G.outroShown = true;
  finalTime.textContent = (G.elapsed / 1000).toFixed(2) + '초';
  $('#quip').textContent = pickQuip();   // 등급 없이 무작위로만 보여주는 창작 문구
  G.played = true;
  outro.classList.remove('hidden');
  game.classList.add('done');
  Sound.bell();
  for (let i = 0; i < (REDUCED ? 0 : 10); i++) {          // 과하지 않은 은은한 별빛 (모션 감소 설정에서는 생략)
    const sp = document.createElement('i');
    sp.className = 'spark';
    sp.style.left = (DIM.cx + rnd(-140, 140)).toFixed(0) + 'px';
    sp.style.top = (DIM.cy + rnd(-120, 100)).toFixed(0) + 'px';
    sp.style.setProperty('--s', rnd(8, 16).toFixed(0) + 'px');
    sp.style.setProperty('--d', rnd(0, 0.6).toFixed(2) + 's');
    fx.appendChild(sp);
    later(() => sp.remove(), 2200);
  }
}

function resetGame() {
  timers.forEach(clearTimeout); timers.clear();
  anims.forEach((a) => { try { a.cancel(); } catch (e) {} }); anims.clear();
  work.textContent = ''; fx.textContent = ''; pileR.textContent = '';
  active = null;
  G.plan = buildPlan(); G.planIdx = 0;
  G.remaining = CONFIG.total; G.hasCurrent = false; G.sent = 0; G.landed = 0; G.outroShown = false;
  G.started = false; G.running = false; G.startT = 0; G.elapsed = 0;
  G.cur = null; G.env = null;
  G.tutorial = !G.played;      // 첫 판에서만 접기·봉인·발송 안내를 기본 표시, 다시하기에서는 멈춰 있을 때만 표시
  measure();
  buildLeftPile(CONFIG.total);
  setTimerText('00.00');
  hideHint();
  outro.classList.add('hidden');
  game.classList.remove('done');
  setState('READY');
  checkInvariant();
}
function startGame() {
  if (state !== 'READY') return;
  Sound.init();
  intro.classList.add('hidden');
  spawnLetter();
}

/* ============================== 입력 처리 ============================== */
const handlers = {
  WRITING: { down: writeDown, move: writeMove },
  DRAWING: { down: drawDown, move: drawMove },
  FOLDING: { down: foldDown, move: foldMove, up: foldUp, cancel: () => revertFold(G.cur) },
  SEALING: { down: sealDown },
  SENDING: { down: sendDown, move: sendMove, up: sendUp, cancel: sendCancel }
};

zone.addEventListener('pointerdown', (e) => {
  Sound.init();
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  // 같은 단계에서 이미 조작 중이면 다른 손가락은 무시(멀티터치 보호).
  // 이전 단계에서 시작된 세션이 남아 있으면 새 터치가 대체한다.
  if (active && active.state === state && active.id !== e.pointerId) return;
  const h = handlers[state];
  if (!h || !h.down) return;
  const st = state;                        // down()이 단계를 바꾸더라도 세션은 시작 단계에 묶는다
  const s = h.down(e);
  if (!s) return;
  if (active && active.id !== e.pointerId) { try { zone.releasePointerCapture(active.id); } catch (err) {} }
  s.id = e.pointerId; s.state = st;
  active = s;
  try { zone.setPointerCapture(e.pointerId); } catch (err) {}
  touchActivity();
  e.preventDefault();
});
zone.addEventListener('pointermove', (e) => {
  if (!active || e.pointerId !== active.id) return;
  touchActivity();
  if (active.state !== state) return;       // 이전 단계의 터치는 다음 단계를 진행시키지 않음 (손을 떼고 다시 터치)
  const h = handlers[state];
  if (h && h.move) h.move(active, e);
});
function endPointer(e, cancelled) {
  if (!active || e.pointerId !== active.id) return;
  const s = active, same = s.state === state;
  active = null;
  try { zone.releasePointerCapture(e.pointerId); } catch (err) {}
  const h = handlers[state];
  if (!same || !h) return;
  if (cancelled) { if (h.cancel) h.cancel(s); return; }
  if (h.move) h.move(s, e);          // 손을 뗀 최종 좌표까지 판정에 반영
  if (state !== s.state) return;     // 최종 좌표로 단계가 바뀌었다면 같은 입력이 다음 단계에 중복 적용되지 않게 한다
  if (h.up) h.up(s, e);
}
zone.addEventListener('pointerup', (e) => endPointer(e, false));
zone.addEventListener('pointercancel', (e) => endPointer(e, true));
zone.addEventListener('lostpointercapture', (e) => { if (active && e.pointerId === active.id) endPointer(e, true); });

function abortInput() {
  if (!active) return;
  const s = active;
  active = null;
  try { zone.releasePointerCapture(s.id); } catch (err) {}
  if (s.state !== state) return;
  const h = handlers[state];
  if (h && h.cancel) h.cancel(s);
}
window.addEventListener('blur', abortInput);

['contextmenu', 'selectstart', 'dragstart'].forEach((t) => game.addEventListener(t, (e) => e.preventDefault()));
window.addEventListener('pointerup', () => Sound.init(), { passive: true });

$('#start').addEventListener('click', startGame);
$('#replay').addEventListener('click', () => {
  Sound.init();
  resetGame();
  intro.classList.add('hidden');
  spawnLetter();
});

function syncMuteUI() { muteBtn.classList.toggle('muted', Sound.isMuted()); muteBtn.setAttribute('aria-pressed', Sound.isMuted() ? 'true' : 'false'); }
muteBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
muteBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  Sound.init();
  Sound.setMuted(!Sound.isMuted());
  syncMuteUI();
});

/* ============================ 레이아웃/루프 ============================ */
function setVh() {
  const h = (window.visualViewport ? window.visualViewport.height : window.innerHeight) || window.innerHeight;
  document.documentElement.style.setProperty('--vh', (h * 0.01) + 'px');
}
// 화면 크기가 바뀌면 편지 크기, 깃펜·그림·글씨 위치, 접기/봉인/발송 판정 영역을 함께 다시 계산한다.
// 판정·좌표는 모두 DIM(편지 크기)에서 파생되므로 DIM만 갱신하면 되고, 작업량(작성·그림 진행)과 타이머는 그대로 유지된다.
function onResize() {
  setVh();
  const pw = DIM.W, ph = DIM.H, px = DIM.cx, py = DIM.cy;
  measure();
  if (G.cur && G.cur.art) G.cur.art.dirty = true;
  if (Math.abs(pw - DIM.W) > 0.5 || Math.abs(ph - DIM.H) > 0.5 || Math.abs(px - DIM.cx) > 0.5 || Math.abs(py - DIM.cy) > 0.5) {
    abortInput();                       // 진행 중이던 포인터 입력만 안전하게 정리
    const L = G.cur;
    if (L && L.flap) applyFold(L, 0);   // 접는 도중이었다면 새 크기 기준으로 펴 둔다
    if (G.env) { G.env.el.style.transform = ''; G.env.el.style.transition = ''; }
    if (L && pw > 0 && ph > 0) { L.px *= DIM.W / pw; L.py *= DIM.H / ph; }   // 깃펜의 현재 위치도 새 크기에 맞춘다
  }
}
window.addEventListener('resize', onResize);
if (window.visualViewport) window.visualViewport.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));

const STEP_STATES = { WRITING: 1, DRAWING: 1, FOLDING: 1, SEALING: 1, SENDING: 1 };
function frame() {
  requestAnimationFrame(frame);
  const now = performance.now();
  if (G.running) setTimerText(fmt(now - G.startT));
  const L = G.cur;
  if (L && state === 'WRITING') {
    if (L.p !== L.rp) { L.rp = L.p; renderReveal(L); }
    updatePen(L, now);
  } else if (L && state === 'DRAWING') {
    updatePen(L, now);
    inkRender(L.art);
  }
  if (!hintMode && !G.tutorial && STEP_STATES[state] && now - G.lastActivity > CONFIG.hint.idleMs) {
    showHint('faint');
  }
}

/* ================================= 시작 ================================= */
verifyLetterData();
setVh();
syncMuteUI();
resetGame();
requestAnimationFrame(frame);

})();
