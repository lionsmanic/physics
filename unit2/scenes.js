/* Unit 2 animated lesson: drawing helpers, scenes and subtitles. Used by animation.html and by the video/audio build scripts. */
(function (root) {
const C = { bg: '#fff6d6', ink: '#1b1b3a', soft: '#6b6a8a', hot: '#ff5a36', teal: '#137a7a', sun: '#ffd23f', road: '#e9d9a8', card: '#ffffff', grid: '#eadfb8' };
const W = 1280, H = 720, SUB = 150, STAGE = H - SUB;
const FONT = 'ZH, "Noto Sans TC", "Fredoka", system-ui, sans-serif';
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const ss = u => { u = cl(u, 0, 1); return u * u * (3 - 2 * u); };
const seg = (t, a, b) => cl((t - a) / (b - a), 0, 1);

function txt(g, s, x, y, size, col, align, bold) {
  g.font = (bold ? 'bold ' : '') + size + 'px ' + FONT;
  g.fillStyle = col || C.ink; g.textAlign = align || 'left'; g.textBaseline = 'alphabetic';
  g.fillText(s, x, y);
}
function fade(g, a, fn) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); fn(); g.restore(); }
function box(g, x, y, w, h, fill, stroke) {
  g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, 16); else g.rect(x, y, w, h);
  g.fillStyle = fill || C.card; g.fill(); g.strokeStyle = stroke || C.ink; g.lineWidth = 3; g.stroke();
}
function car(g, x, y, s, col) {
  g.save(); g.translate(x, y); g.scale(s || 1, s || 1);
  g.fillStyle = 'rgba(0,0,0,.15)'; g.beginPath(); g.ellipse(0, 2, 56, 7, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = col || C.hot; g.strokeStyle = C.ink; g.lineWidth = 3;
  g.beginPath(); g.moveTo(-50, -12); g.quadraticCurveTo(-50, -44, -20, -46); g.lineTo(18, -46); g.quadraticCurveTo(36, -46, 46, -26); g.lineTo(52, -12); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#bfe9ff'; g.beginPath(); g.moveTo(-14, -41); g.lineTo(14, -41); g.quadraticCurveTo(27, -41, 33, -26); g.lineTo(-14, -26); g.closePath(); g.fill(); g.lineWidth = 2; g.stroke();
  for (const cx of [-30, 32]) { g.fillStyle = C.ink; g.beginPath(); g.arc(cx, -10, 12, 0, Math.PI * 2); g.fill(); g.fillStyle = '#ddd'; g.beginPath(); g.arc(cx, -10, 4.5, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
function track(g, max, y, step, x0, x1) {
  x0 = x0 || 140; x1 = x1 || 1140; const px = v => x0 + (x1 - x0) * v / max;
  g.fillStyle = C.road; g.fillRect(x0 - 30, y, x1 - x0 + 60, 18); g.strokeStyle = C.ink; g.lineWidth = 2; g.strokeRect(x0 - 30, y, x1 - x0 + 60, 18);
  for (let v = 0; v <= max; v += step) { g.beginPath(); g.moveTo(px(v), y + 18); g.lineTo(px(v), y + 30); g.stroke(); txt(g, v + ' m', px(v), y + 54, 22, C.ink, 'center'); }
  return px;
}
function arrow(g, x1, y1, x2, y2, col, w) {
  if (Math.hypot(x2 - x1, y2 - y1) < 4) return;
  w = w || 6; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1), L = 20;
  g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)); g.lineTo(x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)); g.closePath(); g.fill();
}
function axes(g, ox, oy, w, h, xmax, ymax, sx, sy, xl, yl) {
  const X = v => ox + w * v / xmax, Y = v => oy - h * v / ymax;
  g.fillStyle = C.card; g.fillRect(ox, oy - h, w, h); g.strokeStyle = C.grid; g.lineWidth = 1;
  for (let v = 0; v <= xmax; v += sx) { g.beginPath(); g.moveTo(X(v), oy); g.lineTo(X(v), oy - h); g.stroke(); txt(g, String(v), X(v), oy + 26, 20, C.ink, 'center'); }
  for (let v = 0; v <= ymax; v += sy) { g.beginPath(); g.moveTo(ox, Y(v)); g.lineTo(ox + w, Y(v)); g.stroke(); txt(g, String(v), ox - 10, Y(v) + 7, 20, C.ink, 'right'); }
  g.strokeStyle = C.ink; g.lineWidth = 2.5; g.strokeRect(ox, oy - h, w, h);
  txt(g, xl, ox + w + 12, oy + 7, 22, C.ink, 'left'); txt(g, yl, ox, oy - h - 14, 22, C.ink, 'left');
  return { X, Y };
}
function plot(g, f, t0, t1, A, col, w) {
  if (t1 - t0 < 1e-6) return;
  g.strokeStyle = col; g.lineWidth = w || 6; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
  const n = 60; for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, x = A.X(t), y = A.Y(f(t)); i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
}
function dots(g, px, xs, y, col) {
  g.fillStyle = '#fdf0c4'; g.fillRect(px(0) - 30, y - 16, px(30) - px(0) + 60, 32);
  for (const x of xs) { g.fillStyle = col || C.hot; g.beginPath(); g.arc(px(x), y, 8, 0, Math.PI * 2); g.fill(); }
}
function clock(g, x, y, s) {
  g.fillStyle = C.card; g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 46, 0, Math.PI * 2); g.fill(); g.stroke();
  const a = -Math.PI / 2 + (s % 60) / 60 * Math.PI * 2 * 6;
  g.strokeStyle = C.hot; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34 * Math.cos(a), y + 34 * Math.sin(a)); g.stroke();
  txt(g, 't = ' + s.toFixed(1) + ' s', x, y + 82, 28, C.ink, 'center', true);
}
function house(g, x, y) { g.fillStyle = C.teal; g.fillRect(x - 28, y - 50, 56, 50); g.fillStyle = C.ink; g.beginPath(); g.moveTo(x - 38, y - 48); g.lineTo(x, y - 82); g.lineTo(x + 38, y - 48); g.closePath(); g.fill(); g.fillStyle = C.sun; g.fillRect(x - 9, y - 28, 18, 28); }
function school(g, x, y) { g.fillStyle = '#c94f3d'; g.fillRect(x - 40, y - 64, 80, 64); g.fillStyle = C.card; for (const dx of [-24, 0, 24]) g.fillRect(x + dx - 7, y - 50, 14, 16); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 64); g.lineTo(x, y - 100); g.stroke(); g.fillStyle = C.sun; g.fillRect(x, y - 100, 28, 16); }

function tri(g, pts, fill) { g.fillStyle = fill; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) g.lineTo(q[0], q[1]); g.closePath(); g.fill(); }
function dash(g, x1, y1, x2, y2, col) { g.strokeStyle = col; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
function ball(g, x, y, r, col) { g.fillStyle = col || C.hot; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r || 18, 0, Math.PI * 2); g.fill(); g.stroke(); }
/* ---- unit 2 helpers ---- */
const BLUE = '#2a6fdb', PURPLE = '#6b5bd6', WOOD = '#e2b36b';
function ground(g, y, x0, x1, kind) {
  x0 = x0 == null ? 0 : x0; x1 = x1 == null ? W : x1;
  const col = { ice: '#cfeefc', wood: '#d9a066', carpet: '#c98ab0', road: '#b9b7c9', plain: C.road }[kind || 'plain'];
  g.fillStyle = col; g.fillRect(x0, y, x1 - x0, 20); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
  g.lineWidth = 2; g.strokeStyle = 'rgba(27,27,58,.35)';
  if (kind === 'carpet') for (let x = x0 + 6; x < x1; x += 12) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3, y - 7); g.stroke(); }
  if (kind === 'wood') for (let x = x0 + 60; x < x1; x += 120) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 20); g.stroke(); }
}
function crate(g, cx, y, w, h, label, col) {
  g.fillStyle = col || WOOD; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.rect(cx - w / 2, y - h, w, h); g.fill(); g.stroke();
  if (label) txt(g, label, cx, y - h / 2 + 10, Math.min(28, w / 3.6), C.ink, 'center', true);
}
function cart(g, cx, y, w, label, col) {
  const h = 46; g.fillStyle = col || C.hot; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.rect(cx - w / 2, y - 18 - h, w, h); g.fill(); g.stroke();
  for (const dx of [-w / 2 + 20, w / 2 - 20]) { g.fillStyle = C.ink; g.beginPath(); g.arc(cx + dx, y - 12, 12, 0, 7); g.fill(); g.fillStyle = '#ddd'; g.beginPath(); g.arc(cx + dx, y - 12, 4, 0, 7); g.fill(); }
  if (label) txt(g, label, cx, y - 18 - h / 2 + 9, 25, '#ffffff', 'center', true);
}
/* simple person, feet at (x,y). dir 1 faces right. pose: 'stand' | 'push' | 'pull' */
function kid(g, x, y, dir, pose, col, s) {
  s = s || 1; g.save(); g.translate(x, y); g.scale(dir * s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  const lean = pose === 'push' ? 26 : pose === 'pull' ? -26 : 0;
  g.strokeStyle = C.ink; g.lineWidth = 9; g.beginPath(); g.moveTo(-14 - lean * 0.5, 0); g.lineTo(0, -44); g.lineTo(14 - lean * 0.2, 0); g.stroke();
  g.strokeStyle = col || C.teal; g.lineWidth = 24; g.beginPath(); g.moveTo(0, -50); g.lineTo(lean * 0.8, -88); g.stroke();
  g.strokeStyle = '#f2b38a'; g.lineWidth = 9; g.beginPath(); g.moveTo(lean * 0.7, -84);
  if (pose === 'stand') g.lineTo(18, -54); else g.lineTo(lean * 0.7 + 44, -74); g.stroke();
  g.fillStyle = '#f2b38a'; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(lean * 1.05, -118, 19, 0, 7); g.fill(); g.stroke();
  g.fillStyle = C.ink; g.beginPath(); g.arc(lean * 1.05, -124, 18, Math.PI * 1.02, Math.PI * 1.98); g.fill();
  g.beginPath(); g.arc(lean * 1.05 + 9, -117, 2.6, 0, 7); g.fill();
  g.restore();
}
/* force arrow with a label: starts at (x,y), length px */
function F(g, x, y, dx, dy, label, col, side) {
  arrow(g, x, y, x + dx, y + dy, col, 8); if (!label) return;
  if (dy === 0) txt(g, label, x + dx / 2, y - 16, 25, col, 'center', true);
  else txt(g, label, x + dx + (side === 'l' ? -14 : 14), y + dy * 0.75, 25, col, side === 'l' ? 'right' : 'left', true);
}
function rope(g, x1, y1, x2, y2) { g.strokeStyle = '#8a5a2b'; g.lineWidth = 5; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
const card = (g, x, y, w, h, rows, a) => fade(g, a, () => { box(g, x, y, w, h, C.card); const n = rows.length; rows.forEach((r, i) => txt(g, r[0], x + w / 2, y + h * (i + 0.5) / n + r[1] * 0.36, r[1], r[2] || C.ink, 'center', true)); });

const scenes = [
{ en: 'What a force does', zh: '力能做什麼', dur: 25, cues: [
  [0, 'A force is a push or a pull. It has a size and a direction, so we draw it as an arrow.', '力就是推或拉。力有大小也有方向，所以畫成箭頭。'],
  [8, 'A force can start something moving, stop it, speed it up, slow it down, turn it, or change its shape.', '力可以讓東西開始動、停下來、變快、變慢、轉彎，或改變形狀。'],
  [17, 'We measure force in newtons, written N. Holding up a small apple takes about 1 newton.', '力的單位是牛頓，寫成 N。拿著一顆小蘋果，大約要 1 牛頓的力。']],
  draw(g, t) {
    if (t < 8.5) fade(g, 1 - seg(t, 8, 8.5), () => {
      ground(g, 440); const s = cl(t - 2, 0, 5), x = 420 + 14 * s * s; cart(g, x, 440, 170, '', C.hot); kid(g, x - 160, 440, 1, 'push', C.teal, 1.15);
      F(g, x + 92, 398, 170, 0, 'push 推力 20 N', BLUE); txt(g, 'arrow length = size 箭頭長度＝大小', 640, 180, 27, C.soft, 'center', true); txt(g, 'arrow points = direction 箭頭指向＝方向', 640, 222, 27, C.soft, 'center', true);
    });
    if (t >= 8.5 && t < 17.4) fade(g, Math.min(seg(t, 8.5, 9), 1 - seg(t, 17, 17.4)), () => {
      const it = [['start 開始動', 0], ['stop 停下來', 1], ['speed up 變快', 2], ['slow down 變慢', 3], ['turn 轉彎', 4], ['change shape 變形', 5]], u = (t * 0.7) % 1;
      it.forEach((o, i) => { const x = 60 + (i % 3) * 395, y = 90 + Math.floor(i / 3) * 235; fade(g, seg(t, 9 + i * 0.8, 9.6 + i * 0.8), () => {
        box(g, x, y, 370, 215, C.card); txt(g, o[0], x + 185, y + 196, 25, C.ink, 'center', true); const by = y + 130; g.save(); g.beginPath(); g.rect(x + 6, y + 6, 358, 160); g.clip();
        g.strokeStyle = C.ink; g.lineWidth = 3; if (i < 4) { g.beginPath(); g.moveTo(x + 20, by + 18); g.lineTo(x + 350, by + 18); g.stroke(); }
        if (i === 0) { ball(g, x + 90 + 150 * u * u, by, 17); arrow(g, x + 20, by, x + 62 + 150 * u * u * 0.2, by, BLUE, 6); }
        if (i === 1) { const p = 1 - (1 - u) * (1 - u); ball(g, x + 60 + 150 * p, by, 17); arrow(g, x + 330, by, x + 250, by, BLUE, 6); }
        if (i === 2) { ball(g, x + 40 + 90 * u + 180 * u * u, by, 17); arrow(g, x + 60 + 90 * u + 180 * u * u, by - 38, x + 130 + 90 * u + 180 * u * u, by - 38, BLUE, 6); }
        if (i === 3) { const p = 1.7 * u - 0.7 * u * u; ball(g, x + 50 + 230 * p, by, 17); arrow(g, x + 50 + 230 * p, by - 38, x - 20 + 230 * p, by - 38, BLUE, 6); }
        if (i === 4) { const a = -Math.PI * 0.85 + u * Math.PI * 0.7, cx = x + 185, cy = y + 160, R = 110; g.strokeStyle = C.grid; g.beginPath(); g.arc(cx, cy, R, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); const bx = cx + R * Math.cos(a), b2 = cy + R * Math.sin(a); ball(g, bx, b2, 17); arrow(g, bx + (cx - bx) * 0.2, b2 + (cy - b2) * 0.2, bx + (cx - bx) * 0.8, b2 + (cy - b2) * 0.8, BLUE, 6); }
        if (i === 5) { const q = 0.5 - 0.5 * Math.cos(u * 6.28); g.fillStyle = C.hot; g.strokeStyle = C.ink; g.beginPath(); g.ellipse(x + 185, y + 95, 60 - 26 * q, 46 + 12 * q, 0, 0, 7); g.fill(); g.stroke(); arrow(g, x + 40, y + 95, x + 118 + 24 * q, y + 95, BLUE, 6); arrow(g, x + 330, y + 95, x + 252 - 24 * q, y + 95, BLUE, 6); }
        g.restore(); }); });
    });
    fade(g, seg(t, 17.4, 18), () => {
      g.fillStyle = '#f2b38a'; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); if (g.roundRect) g.roundRect(300, 372, 240, 34, 16); else g.rect(300, 372, 240, 34); g.fill(); g.stroke();
      ball(g, 420, 322, 50, '#d8362a'); g.strokeStyle = '#5b3a1b'; g.lineWidth = 6; g.beginPath(); g.moveTo(420, 274); g.lineTo(428, 252); g.stroke();
      F(g, 420, 322, 0, 150, 'gravity 重力 1 N', C.teal); F(g, 380, 366, 0, -170, 'hand 手 1 N', BLUE, 'l');
      card(g, 740, 170, 460, 210, [['unit 單位: newton 牛頓', 30], ['symbol 符號: N', 30, C.hot], ['100 g apple 蘋果 ≈ 1 N', 28, C.teal]], seg(t, 18, 19));
    });
  } },
{ en: 'Net force', zh: '合力', dur: 27, cues: [
  [0, 'Two children pull a cart. One pulls right with 30 newtons. The other pulls left with 20 newtons.', '兩個小朋友拉同一台車，一個向右用 30 牛頓，一個向左用 20 牛頓。'],
  [9, 'Same direction, add. Opposite directions, subtract. The net force is 10 newtons to the right, so the cart speeds up to the right.', '同方向相加，反方向相減。合力是向右 10 牛頓，所以車子向右越走越快。'],
  [19, 'If both pull with 20 newtons, the net force is zero. The forces are balanced, and the resting cart stays at rest.', '如果兩邊都用 20 牛頓，合力是零，這叫力平衡，靜止的車會繼續靜止。']],
  draw(g, t) {
    const y = 430; ground(g, y); const bal = t >= 19, s = bal ? 0 : cl(t - 10.5, 0, 7.5), x = 600 + 2.6 * s * s;
    const R = bal ? 20 : 30; rope(g, x - 256, y - 84, x - 95, y - 40); rope(g, x + 95, y - 40, x + 256, y - 84);
    kid(g, x - 285, y, 1, 'pull', PURPLE, 1.1); kid(g, x + 285, y, -1, 'pull', C.teal, 1.1); cart(g, x, y, 190, 'cart 車');
    F(g, x + 60, y - 120, R * 6, 0, R + ' N →', C.teal); F(g, x - 60, y - 120, -120, 0, '← 20 N', PURPLE);
    if (t < 10.5) txt(g, 'brake on 煞車固定中', x, y + 54, 22, C.soft, 'center', true);
    else if (!bal) txt(g, 'brake off: speeding up 放開煞車：越走越快', x, y + 54, 22, C.hot, 'center', true);
    card(g, 330, 90, 620, 110, bal ? [['20 - 20 = 0 N  balanced 力平衡', 34, C.teal]] : [['net force 合力 = 30 - 20 = 10 N →', 34, C.hot]], bal ? seg(t, 20, 21) : seg(t, 9.5, 10.5));
    if (bal) txt(g, 'stays at rest 保持靜止', x, y + 54, 22, C.teal, 'center', true);
  } },
{ en: 'Inertia', zh: '慣性', dur: 30, cues: [
  [0, 'Slide a puck at 6 meters per second. On carpet it soon stops. On wood it goes farther. On ice, much farther.', '讓圓盤以每秒 6 公尺滑出去：地毯上很快停，木板上遠一點，冰上更遠。'],
  [11, 'What if there were no friction at all? With zero net force, it would keep going straight at the same speed, forever.', '如果完全沒有摩擦呢？合力是零，它就會一直用同樣的速度直直前進。'],
  [20, "Moving things don't need a force to keep moving. They need a force to change. That is Newton's first law, and the habit is called inertia.", '動著的東西不需要力來維持運動，要改變運動才需要力。這是牛頓第一定律，這種特性叫做慣性。']],
  draw(g, t) {
    const x0 = 250, px = v => x0 + 40 * v, sim = cl((t - 1) * 0.9, 0, 6);
    const lanes = [['carpet 地毯', 'carpet', 6], ['wood 木板', 'wood', 3], ['ice 冰', 'ice', 1]];
    lanes.forEach((L0, i) => { const y = 150 + i * 105, s = Math.min(sim, 6 / L0[2]), d = 6 * s - 0.5 * L0[2] * s * s; ground(g, y, x0 - 30, W - 20, L0[1]); txt(g, L0[0], 30, y + 6, 25, C.ink, 'left', true);
      for (let k = 0; k <= Math.floor(s + 1e-6); k++) { g.fillStyle = 'rgba(255,90,54,.35)'; g.beginPath(); g.arc(px(6 * k - 0.5 * L0[2] * k * k), y - 12, 8, 0, 7); g.fill(); }
      g.fillStyle = C.hot; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.ellipse(px(d), y - 12, 24, 11, 0, 0, 7); g.fill(); g.stroke();
      if (s >= 6 / L0[2] - 1e-6) txt(g, d.toFixed(0) + ' m, stops 停', px(d) + 36, y - 8, 23, C.teal, 'left', true); });
    fade(g, seg(t, 11, 12), () => { const y = 465, s = cl((t - 12) * 0.9, 0, 60), d = 6 * s, m = d % 27; ground(g, y, x0 - 30, W - 20, 'plain'); txt(g, 'no friction', 30, y - 8, 25, C.ink, 'left', true); txt(g, '無摩擦', 30, y + 22, 25, C.ink, 'left', true);
      for (let k = 0; k <= Math.min(4, Math.floor(s)); k++) { g.fillStyle = 'rgba(42,111,219,.4)'; g.beginPath(); g.arc(px(6 * k), y - 12, 8, 0, 7); g.fill(); }
      g.save(); g.beginPath(); g.rect(x0 - 30, 400, W, 80); g.clip(); g.fillStyle = BLUE; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.ellipse(px(m), y - 12, 24, 11, 0, 0, 7); g.fill(); g.stroke(); g.restore();
      txt(g, 'v = 6 m/s, always 一直都是  (equal gaps 間隔一樣)', 740, y + 52, 23, BLUE, 'center', true); });
    fade(g, seg(t, 20.5, 21.5), () => { box(g, 640, 74, 610, 108, C.card); txt(g, 'net force 0 → motion does not change', 945, 118, 28, C.hot, 'center', true); txt(g, '合力為零 → 運動狀態不改變', 945, 160, 28, C.ink, 'center', true); });
  } },
{ en: 'Friction', zh: '摩擦力', dur: 30, cues: [
  [0, 'Push a box with 10 newtons. It does not move, because friction pushes back with exactly 10 newtons.', '用 10 牛頓推箱子，箱子不動，因為摩擦力剛好用 10 牛頓推回來。'],
  [9, 'Push with 20 newtons and friction grows to 20. The box is just about to slide. This is the maximum static friction.', '推力加到 20 牛頓，摩擦力也變成 20，箱子快要滑動了，這是最大靜摩擦力。'],
  [20, 'Push a little harder and it slides. Friction drops to about 12 newtons and stays there. This is kinetic friction.', '再用力一點就滑動了，摩擦力降到大約 12 牛頓，而且差不多固定，這叫動摩擦力。']],
  draw(g, t) {
    const P = t < 9 ? 10 * seg(t, 1, 3) : t < 20 ? 10 + 10 * seg(t, 9.5, 15) : 20 + 4 * seg(t, 20.5, 22), slide = t >= 21, f = slide ? 12 : P;
    const y = 420, s = cl(t - 21, 0, 9), x = 300 + 1.6 * s * s; ground(g, y, 0, 640, 'wood'); g.save(); g.beginPath(); g.rect(0, 60, 640, 520); g.clip();
    crate(g, x, y, 130, 110, '4 kg'); kid(g, x - 125, y, 1, 'push', C.teal, 1.05); g.restore();
    F(g, x, y - 140, P * 7, 0, P > 1 ? 'push 推力 ' + P.toFixed(0) + ' N' : '', BLUE); if (f > 1) { arrow(g, x - 10, y + 44, x - 10 - f * 7, y + 44, C.hot, 8); txt(g, 'friction 摩擦力 ' + f.toFixed(0) + ' N', x + 8, y + 53, 25, C.hot, 'left', true); }
    const A = axes(g, 760, 480, 400, 320, 30, 25, 5, 5, '', ''); txt(g, 'push 推力 (N)', 960, 536, 22, C.ink, 'center', true); txt(g, 'friction 摩擦力 (N)', 760, 144, 22, C.ink, 'left', true);
    plot(g, u => u, 0, Math.min(P, 20), A, C.hot); if (slide) { g.setLineDash([6, 6]); g.strokeStyle = C.hot; g.lineWidth = 3; g.beginPath(); g.moveTo(A.X(20), A.Y(20)); g.lineTo(A.X(20), A.Y(12)); g.stroke(); g.setLineDash([]); plot(g, () => 12, 20, 20 + 10 * seg(t, 21, 24), A, C.teal); }
    g.fillStyle = C.ink; g.beginPath(); g.arc(A.X(P), A.Y(f), 9, 0, 7); g.fill();
    fade(g, seg(t, 14, 15), () => txt(g, 'max static 最大靜摩擦 20 N', A.X(1), A.Y(21.6), 22, C.hot, 'left', true));
    fade(g, seg(t, 23, 24), () => txt(g, 'kinetic 動摩擦 12 N', A.X(29.5), A.Y(9.6), 22, C.teal, 'right', true));
  } },
{ en: 'Force, mass and acceleration', zh: '力、質量與加速度', dur: 30, cues: [
  [0, 'Same net force, two carts. The 2 kilogram cart and the 4 kilogram cart each feel 8 newtons.', '合力一樣，車子不一樣：2 公斤和 4 公斤的車，都受到 8 牛頓的合力。'],
  [9, 'The light cart gains 4 meters per second every second. The heavy cart gains only 2. More mass means more inertia.', '輕的車每秒快 4 m/s，重的車每秒只快 2 m/s。質量越大，慣性越大。'],
  [19, "Newton's second law says it in one line: net force equals mass times acceleration. 8 equals 2 times 4, and 8 equals 4 times 2.", '牛頓第二定律一句話說完：合力＝質量×加速度。8＝2×4，8 也＝4×2。']],
  draw(g, t) {
    const s = cl((t - 9) * 0.6, 0, 4), rows = [[2, 4, 220, C.hot], [4, 2, 388, C.teal]];
    rows.forEach(r => { const px = track(g, 35, r[2], 5, 170, 1100), x = 0.5 * r[1] * s * s; const w = r[0] === 2 ? 100 : 150; cart(g, px(x), r[2], w, r[0] + ' kg', r[3]); F(g, px(x) + w / 2 + 6, r[2] - 42, 110, 0, '8 N', BLUE);
      txt(g, 'v = ' + (r[1] * s).toFixed(1) + ' m/s', 30, r[2] - (r[0] === 2 ? 90 : 78), 26, r[3], 'left', true); });
    txt(g, 't = ' + s.toFixed(1) + ' s', 1240, 100, 28, C.ink, 'right', true);
    fade(g, seg(t, 14, 15) * (1 - seg(t, 19, 19.8)), () => txt(g, 'a = 4 m/s²   vs   a = 2 m/s²', 640, 516, 32, C.ink, 'center', true));
    card(g, 240, 460, 800, 100, [['F = m a      8 = 2 × 4      8 = 4 × 2', 36, C.hot], ['1 N = 1 kg·m/s²', 24, C.soft]], seg(t, 19.8, 20.8));
  } },
{ en: 'Action and reaction', zh: '作用力與反作用力', dur: 32, cues: [
  [0, 'Two skaters push each other on ice with no friction. Each one feels the same size push, in opposite directions.', '兩個人在光滑的冰上互推，兩人感受到的力一樣大，方向相反。'],
  [9, "That is Newton's third law. Forces come in pairs: equal in size, opposite in direction, and acting on two different objects.", '這是牛頓第三定律：力都是成對的，大小相等、方向相反，而且作用在兩個不同的物體上。'],
  [20, 'The lighter skater speeds up more. A rocket works the same way: it pushes gas down, and the gas pushes the rocket up.', '比較輕的人速度變化比較大。火箭也一樣：它把氣體往下推，氣體就把火箭往上推。']],
  draw(g, t) {
    if (t < 24.6) fade(g, 1 - seg(t, 24, 24.6), () => {
      const y = 430; ground(g, y, 0, W, 'ice'); const hold = t >= 9 && t < 20, t0 = t < 9 ? 2 : 20.2, s = hold ? 0 : cl(t - t0, 0, 1.2), u = hold ? 0 : Math.max(0, t - t0 - 1.2), k = 44, touching = hold || t < t0 + 1.2;
      const xa = 556 - Math.min(400, k * (s * s + 2.4 * u)), xb = 728 + Math.min(400, k * (0.5 * s * s + 1.2 * u));
      kid(g, xa, y, 1, touching ? 'push' : 'stand', C.hot, 0.95); kid(g, xb, y, -1, touching ? 'push' : 'stand', C.teal, 1.25); txt(g, '30 kg', xa, y + 52, 26, C.hot, 'center', true); txt(g, '60 kg', xb, y + 52, 26, C.teal, 'center', true);
      if (t >= 1 && touching) { const f = seg(t, 1, 2); F(g, xa - 40, y - 190, -140 * f, 0, '60 N', BLUE); F(g, xb + 40, y - 190, 140 * f, 0, '60 N', BLUE); }
      if (!touching) txt(g, 'after the push: no more push, they just glide 推完就沒有推力了，只是滑行', 640, 540, 24, C.soft, 'center', true);
      fade(g, hold ? seg(t, 9.5, 10.5) : 0, () => { txt(g, 'freeze: during the push 暫停：互推的瞬間', 640, 530, 24, C.soft, 'center', true); box(g, 330, 74, 620, 108, C.card); txt(g, 'equal 相等 · opposite 相反', 640, 116, 29, C.hot, 'center', true); txt(g, 'on two different objects 作用在不同物體', 640, 160, 27, C.ink, 'center', true); });
      fade(g, t >= 20 ? seg(t, 20.2, 20.8) : 0, () => { box(g, 330, 74, 620, 108, C.card); txt(g, '30 kg: a = 60 ÷ 30 = 2 m/s²', 640, 116, 27, C.hot, 'center', true); txt(g, '60 kg: a = 60 ÷ 60 = 1 m/s²', 640, 160, 27, C.teal, 'center', true); });
    });
    fade(g, seg(t, 24.6, 25.2), () => { const r = Math.max(0, t - 25.6), ry = 400 - 5.5 * r * r, rx = 480; g.save(); g.translate(rx, ry);
      g.fillStyle = '#ffb02e'; g.beginPath(); g.moveTo(-26, 30); g.lineTo(0, 100 + 14 * Math.sin(t * 30)); g.lineTo(26, 30); g.closePath(); g.fill();
      g.fillStyle = C.hot; g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(-36, 30); g.lineTo(-62, 50); g.lineTo(-36, -20); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(36, 30); g.lineTo(62, 50); g.lineTo(36, -20); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = C.card; g.beginPath(); g.moveTo(-36, 30); g.lineTo(-36, -70); g.quadraticCurveTo(0, -150, 36, -70); g.lineTo(36, 30); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#bfe9ff'; g.beginPath(); g.arc(0, -56, 16, 0, 7); g.fill(); g.stroke(); g.restore();
      arrow(g, rx - 130, ry + 20, rx - 130, ry - 110, BLUE, 9); txt(g, 'gas pushes rocket', rx - 150, ry - 60, 24, BLUE, 'right', true); txt(g, '氣體推火箭 ↑', rx - 150, ry - 28, 24, BLUE, 'right', true);
      arrow(g, rx + 110, ry + 20, rx + 110, ry + 130, C.hot, 9); txt(g, 'rocket pushes gas', rx + 130, ry + 70, 24, C.hot, 'left', true); txt(g, '火箭推氣體 ↓', rx + 130, ry + 102, 24, C.hot, 'left', true);
      txt(g, 'same size 一樣大', 1050, 180, 30, C.ink, 'center', true); txt(g, 'two different objects 兩個不同的物體', 1050, 224, 22, C.soft, 'center', true); });
  } }];

const scenes2 = [
{ en: 'The free-body diagram', zh: '受力圖（自由體圖）', dur: 33, cues: [
  [0, 'To solve a force problem, draw the object alone, with every force on it. This is a free-body diagram.', '解力的問題，先只畫這個物體，再把它受到的每個力都畫上去，叫做受力圖。'],
  [9, 'A 5 kilogram box: gravity pulls down with m times g, about 5 times 10, or 50 newtons. The floor pushes up with 50. Those two cancel.', '5 公斤的箱子：重力向下，m×g 大約是 5×10＝50 牛頓；地板向上撐 50 牛頓，兩個抵消。'],
  [21, 'A rope pulls right with 30 and friction pulls left with 10. The net force is 20 newtons, so a is 20 divided by 5: 4 meters per second squared.', '繩子向右拉 30，摩擦力向左 10，合力 20 牛頓，所以 a＝20÷5＝4 m/s²。']],
  draw(g, t) {
    const y = 370, cx = 400; if (t < 8) { ground(g, y + 60, 60, 760, 'wood'); crate(g, cx, y + 60, 150, 120, '5 kg'); rope(g, cx + 75, y, cx + 230, y); kid(g, cx + 275, y + 60, -1, 'pull', C.teal, 1.05); txt(g, 'the scene 實際情況', cx, 130, 26, C.soft, 'center', true); }
    fade(g, seg(t, 8, 8.8), () => { crate(g, cx, y, 150, 120, '5 kg'); txt(g, 'the object alone 只畫物體', cx, 100, 24, C.soft, 'center', true); });
    fade(g, seg(t, 10, 11), () => F(g, cx, y + 2, 0, 150, 'gravity 重力 50 N', C.teal)); fade(g, seg(t, 15, 16), () => F(g, cx, y - 122, 0, -118, 'floor 地板的支撐力 50 N', PURPLE));
    fade(g, seg(t, 21, 22), () => F(g, cx + 78, y - 60, 210, 0, 'rope 拉力 30 N', BLUE)); fade(g, seg(t, 23, 24), () => { F(g, cx - 78, y - 60, -100, 0, '', C.hot); txt(g, 'friction 摩擦力 10 N', cx - 84, y - 78, 25, C.hot, 'right', true); });
    card(g, 830, 120, 410, 120, [['up–down 上下', 24, C.soft], ['50 - 50 = 0', 34, C.teal]], seg(t, 17.5, 18.5)); card(g, 830, 265, 410, 120, [['left–right 左右', 24, C.soft], ['30 - 10 = 20 N →', 34, BLUE]], seg(t, 24.5, 25.5));
    card(g, 830, 410, 410, 100, [['a = 20 ÷ 5 = 4 m/s²', 34, C.hot]], seg(t, 27.5, 28.5));
  } },
{ en: 'Two graphs behind F = ma', zh: 'F＝ma 背後的兩張圖', dur: 34, cues: [
  [0, 'Test a 2 kilogram cart. Net forces of 2, 4 and 6 newtons give accelerations of 1, 2 and 3. Double the force, double the acceleration.', '用 2 公斤的車做實驗：合力 2、4、6 牛頓，加速度是 1、2、3。力變兩倍，加速度也變兩倍。'],
  [13, 'Now keep the force at 12 newtons and change the mass: 1, 2, 3, 4 kilograms. The acceleration drops: 12, 6, 4, 3.', '再把合力固定在 12 牛頓，改變質量 1、2、3、4 公斤，加速度變成 12、6、4、3。'],
  [24, 'Double the mass, half the acceleration. And on the first graph, the slope is 1 divided by the mass: a steeper line means a lighter cart.', '質量變兩倍，加速度只剩一半。第一張圖的斜率是 1÷質量，線越陡，車越輕。']],
  draw(g, t) {
    const A = axes(g, 110, 480, 430, 320, 8, 4, 2, 1, '', ''); txt(g, 'net force 合力 F (N)', 325, 536, 22, C.ink, 'center', true); txt(g, 'a (m/s²)   mass 質量 2 kg', 110, 144, 23, C.ink, 'left', true);
    [2, 4, 6].forEach((f, i) => fade(g, seg(t, 3 + i * 1.8, 3.6 + i * 1.8), () => { dash(g, A.X(f), A.Y(0), A.X(f), A.Y(f / 2), C.grid); ball(g, A.X(f), A.Y(f / 2), 10); })); fade(g, seg(t, 8.5, 9.5), () => plot(g, u => u / 2, 0, 8 * seg(t, 8.5, 10.5), A, C.hot, 4));
    fade(g, seg(t, 13, 14), () => { const B = axes(g, 740, 480, 430, 320, 5, 14, 1, 2, '', ''); txt(g, 'mass 質量 m (kg)', 955, 536, 22, C.ink, 'center', true); txt(g, 'a (m/s²)   force 合力 12 N', 740, 144, 23, C.ink, 'left', true);
      fade(g, seg(t, 20.5, 21.5), () => plot(g, u => 12 / u, 0.86, 0.86 + 4.14 * seg(t, 20.5, 23), B, C.teal, 4)); [1, 2, 3, 4].forEach((m, i) => fade(g, seg(t, 16 + i * 1.2, 16.6 + i * 1.2), () => { ball(g, B.X(m), B.Y(12 / m), 10, C.teal); txt(g, String(12 / m), B.X(m) + 16, B.Y(12 / m) - 10, 23, C.teal, 'left', true); })); });
    fade(g, seg(t, 27, 28), () => { plot(g, u => u, 0, 4, A, BLUE, 4); txt(g, '1 kg', A.X(3.1), A.Y(3.55), 23, BLUE, 'right', true); txt(g, '2 kg', A.X(7.9), A.Y(3.2), 23, C.hot, 'right', true); txt(g, 'slope 斜率 = 1 ÷ m', A.X(7.85), A.Y(0.3), 23, C.ink, 'right', true); });
  } },
{ en: 'Friction by numbers', zh: '用數字看摩擦力', dur: 33, cues: [
  [0, 'A 4 kilogram box on wood: the maximum static friction is 20 newtons, and the kinetic friction is 12 newtons.', '木地板上 4 公斤的箱子：最大靜摩擦力 20 牛頓，動摩擦力 12 牛頓。'],
  [9, 'Pull with 10. Friction is 10, not 20, so the net force is zero and nothing moves.', '用 10 牛頓拉：摩擦力是 10，不是 20，合力為零，箱子不動。'],
  [16, 'Pull with 24. It slides, so friction is 12. The net force is 12, and a is 12 divided by 4: 3 meters per second squared.', '用 24 牛頓拉：滑動了，摩擦力 12，合力 12，a＝12÷4＝3 m/s²。'],
  [25, 'If it is already sliding, pull with just 12. The net force is zero, so it keeps sliding at a steady speed.', '如果已經在滑，只要用 12 牛頓拉，合力為零，就會等速滑動。']],
  draw(g, t) {
    fade(g, seg(t, 1, 2), () => { box(g, 60, 72, 1160, 58, C.card); txt(g, '4 kg on wood 木地板    max static 最大靜摩擦力 20 N    kinetic 動摩擦力 12 N', 640, 110, 26, C.ink, 'center', true); });
    if (t < 9) fade(g, 1 - seg(t, 8.4, 9), () => { const A = axes(g, 700, 490, 420, 290, 30, 25, 5, 5, '', ''); txt(g, 'pull 拉力 (N)', 910, 545, 22, C.ink, 'center', true); txt(g, 'friction 摩擦力 (N)', 700, 184, 22, C.ink, 'left', true); plot(g, u => u, 0, 20 * seg(t, 1, 3.5), A, C.hot); if (t > 3.5) { dash(g, A.X(20), A.Y(20), A.X(20), A.Y(12), C.hot); plot(g, () => 12, 20, 20 + 10 * seg(t, 4.5, 7), A, C.teal); }
      ground(g, 440, 80, 560, 'wood'); crate(g, 310, 440, 150, 120, '4 kg'); });
    const rows = [[9, 10, 10, 250, 'at rest 靜止', 'net 0', C.teal, 0], [16, 24, 12, 395, 'speeds up 加速', 'net 12 N   a = 3 m/s²', C.hot, 1], [25, 12, 12, 540, 'steady speed 等速', 'net 0', BLUE, 2]];
    rows.forEach(r => fade(g, seg(t, r[0], r[0] + 0.8), () => { const s = Math.max(0, t - r[0] - 1.2), x = 220 + (r[7] === 0 ? 0 : r[7] === 1 ? Math.min(250, 6 * s * s) : Math.min(250, 34 * s)), y = r[3] - 4; ground(g, y, 40, 780, 'wood'); crate(g, x, y, 92, 74, '4 kg');
      arrow(g, x + 50, y - 38, x + 50 + r[1] * 7, y - 38, BLUE, 7); txt(g, r[1] + ' N', x + 58 + r[1] * 7, y - 30, 24, BLUE, 'left', true); arrow(g, x - 50, y - 38, x - 50 - r[2] * 6, y - 38, C.hot, 7); txt(g, r[2] + ' N', x - 50 - r[2] * 3, y - 54, 24, C.hot, 'center', true);
      txt(g, r[4], 820, y - 52, 28, r[6], 'left', true); txt(g, r[5], 820, y - 12, 26, C.ink, 'left', true); }));
  } },
{ en: 'From a v–t graph to force', zh: '從 v–t 圖找合力', dur: 33, cues: [
  [0, 'This v–t graph shows a 3 kilogram cart. Remember from Unit 1: the slope is the acceleration.', '這是 3 公斤小車的 v–t 圖。記得第一單元嗎？斜率就是加速度。'],
  [8, 'First 4 seconds: the slope is 8 over 4, so a is 2, and the net force is 3 times 2, or 6 newtons forward.', '前 4 秒：斜率 8÷4，加速度 2，合力＝3×2＝6 牛頓，向前。'],
  [17, 'The flat part: a is zero, so the net force is zero, even though the cart is moving fast.', '水平的部分：加速度是零，合力就是零，雖然車子跑得很快。'],
  [24, 'Last 2 seconds: the slope is minus 4, so the net force is minus 12 newtons. That is braking.', '最後 2 秒：斜率 -4，合力是 -12 牛頓，這是煞車。']],
  draw(g, t) {
    const A = axes(g, 110, 490, 640, 330, 12, 10, 1, 2, 't (s)', 'v (m/s)'), v = u => u <= 4 ? 2 * u : u <= 10 ? 8 : 8 - 4 * (u - 10);
    const reg = (a, b, k, col) => fade(g, k, () => { g.fillStyle = col; g.fillRect(A.X(a), A.Y(10), A.X(b) - A.X(a), A.Y(0) - A.Y(10)); });
    reg(0, 4, seg(t, 8, 9) * (1 - seg(t, 17, 17.8)), 'rgba(42,111,219,.16)'); reg(4, 10, seg(t, 17, 18) * (1 - seg(t, 24, 24.8)), 'rgba(19,122,122,.16)'); reg(10, 12, seg(t, 24, 25), 'rgba(255,90,54,.18)');
    const e = 12 * seg(t, 1, 6); plot(g, v, 0, Math.min(e, 4), A, C.ink); if (e > 4) plot(g, v, 4, Math.min(e, 10), A, C.ink); if (e > 10) plot(g, v, 10, e, A, C.ink);
    card(g, 850, 140, 390, 100, [['0–4 s:  a = +2 m/s²', 25], ['F = 3 × 2 = +6 N', 30, BLUE]], seg(t, 10, 11)); card(g, 850, 265, 390, 100, [['4–10 s:  a = 0', 25], ['F = 0', 30, C.teal]], seg(t, 18.5, 19.5)); card(g, 850, 390, 390, 100, [['10–12 s:  a = -4 m/s²', 25], ['F = 3 × (-4) = -12 N', 30, C.hot]], seg(t, 25.5, 26.5));
  } },
{ en: 'Balanced pair or action–reaction?', zh: '平衡力，還是作用力與反作用力？', dur: 35, cues: [
  [0, 'A book rests on a table. Gravity pulls it down, and the table pushes it up. Equal and opposite, but this is not an action–reaction pair.', '書放在桌上，重力把它往下拉，桌子把它往上撐。大小相等、方向相反，但這不是作用力與反作用力。'],
  [11, 'Both forces act on the same object, the book. They are balanced forces, so they cancel.', '這兩個力都作用在同一個物體「書」上，是平衡的兩個力，可以抵消。'],
  [18, 'An action–reaction pair acts on two different objects: the table pushes the book up, and the book pushes the table down.', '作用力與反作用力作用在兩個不同的物體上：桌子把書往上撐，書把桌子往下壓。'],
  [27, 'Quick test: swap the names. The Earth pulls the book; the book pulls the Earth. If the swap works, it is a pair.', '快速檢查：把名字對調。地球拉書，書也拉地球。對調說得通，就是一對。']],
  draw(g, t) {
    const by = 330; const tbl = (cx, w) => { g.fillStyle = WOOD; g.strokeStyle = C.ink; g.lineWidth = 3; g.fillRect(cx - w / 2, by, w, 22); g.strokeRect(cx - w / 2, by, w, 22); for (const d of [-w / 2 + 24, w / 2 - 24]) { g.fillRect(cx + d - 8, by + 22, 16, 130); g.strokeRect(cx + d - 8, by + 22, 16, 130); } }, book = (cx, y) => { g.fillStyle = C.hot; g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.rect(cx - 75, y - 40, 150, 40); g.fill(); g.stroke(); txt(g, 'book 書', cx - 22, y - 12, 23, '#fff', 'center', true); };
    const L0 = 320, R0 = 930; tbl(L0, 380); book(L0, by); F(g, L0 + 44, by - 20, 0, 160, 'gravity 重力', C.teal, 'l'); F(g, L0 + 44, by - 42, 0, -140, 'table 桌子撐著', PURPLE);
    fade(g, seg(t, 11, 12), () => { txt(g, 'both on the book 都作用在書上', L0, 526, 27, C.teal, 'center', true); txt(g, 'balanced: they cancel 平衡、可抵消', L0, 560, 23, C.soft, 'center', true); });
    fade(g, seg(t, 18, 19), () => { g.strokeStyle = C.grid; g.lineWidth = 4; g.beginPath(); g.moveTo(640, 90); g.lineTo(640, 560); g.stroke(); const up = 60; book(R0, by - up); tbl(R0, 380); F(g, R0 + 30, by - up - 42, 0, -110, 'table on book 桌子對書', PURPLE); F(g, R0 - 60, by + 4, 0, 140, '', BLUE); txt(g, 'book on table', R0 - 44, by + 74, 24, BLUE, 'left', true); txt(g, '書對桌子', R0 - 44, by + 106, 24, BLUE, 'left', true); });
    fade(g, seg(t, 18, 19) * (1 - seg(t, 27, 27.8)), () => { txt(g, 'two different objects 兩個不同物體', R0, 526, 27, BLUE, 'center', true); txt(g, 'action–reaction pair 作用力與反作用力', R0, 560, 23, C.soft, 'center', true); });
    fade(g, seg(t, 27.8, 28.6), () => { txt(g, 'Earth pulls book ⇄ book pulls Earth', R0, 526, 27, C.hot, 'center', true); txt(g, '地球拉書 ⇄ 書拉地球', R0, 560, 25, C.hot, 'center', true); });
  } }];

const scenes3 = [
{ en: 'The elevator scale', zh: '電梯裡的體重計', dur: 34, cues: [
  [0, 'Stand on a scale in an elevator. It shows how hard the scale pushes you up, which is not always your weight.', '在電梯裡站上體重計，它顯示的是「秤把你往上推的力」，不一定等於你的重量。'],
  [10, 'A 50 kilogram person weighs 500 newtons. Speeding up at 2, going up, the scale must push 500 plus 50 times 2: 600 newtons. You feel heavy.', '50 公斤的人重 500 牛頓。電梯以 2 m/s² 向上加速，秤要推 500＋50×2＝600 牛頓，你覺得變重。'],
  [23, 'At steady speed it reads 500 again. Slowing down near the top, it reads only 400. You feel light, but your mass never changed.', '等速上升時又是 500；快到頂樓減速時只有 400。你覺得變輕，但質量從來沒變。']],
  draw(g, t) {
    const ph = t < 11 ? 0 : t < 23 ? 1 : t < 27 ? 2 : 3, N = [500, 600, 500, 400][ph], a = [0, 2, 0, -2][ph];
    let h = 0; if (t > 11) { const s = Math.min(t - 11, 12) * 0.35; h = 6 * s * s; } if (t >= 23) h += 50.4 * 0.35 * Math.min(t - 23, 4) * 1; if (t >= 27) { const q = Math.min((t - 27) / 7, 1); h += 60 * (2 * q - q * q) / 1; }
    const y = 470 - Math.min(140, h * 0.58); g.fillStyle = '#e8e6f2'; g.fillRect(160, 80, 300, 490); g.strokeStyle = C.soft; g.lineWidth = 2; for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(160, 100 + k * 115); g.lineTo(178, 100 + k * 115); g.stroke(); }
    g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(310, 80); g.lineTo(310, y - 250); g.stroke(); g.fillStyle = C.card; g.fillRect(190, y - 250, 240, 262); g.lineWidth = 5; g.strokeRect(190, y - 250, 240, 262);
    g.fillStyle = C.soft; g.fillRect(260, y - 14, 100, 14); kid(g, 310, y - 14, 1, 'stand', C.teal, 1.25);
    if (a) { arrow(g, 520, y - 100 - a * 20, 520, y - 100 - a * 65, C.hot, 9); txt(g, 'a = ' + (a > 0 ? '2 ↑' : '2 ↓') + ' m/s²', 545, y - 110, 26, C.hot, 'left', true); } else if (ph === 2) txt(g, 'a = 0', 520, y - 100, 26, C.teal, 'left', true);
    F(g, 860, 340, 0, 150, 'weight 重量 500 N', C.teal); F(g, 860, 340, 0, -(N * 0.3), 'scale 秤 ' + N + ' N', PURPLE); ball(g, 860, 340, 16, C.sun);
    card(g, 700, 76, 540, 56, [['free-body diagram of the person 人的受力圖', 23, C.soft]], 1);
    const msg = [null, ['600 - 500 = 50 × 2   feel heavy 覺得變重', C.hot], ['500 - 500 = 0   normal 正常', C.teal], ['400 - 500 = 50 × (-2)   feel light 覺得變輕', BLUE]][ph]; if (msg) card(g, 620, 506, 640, 58, [[msg[0], 26, msg[1]]], ph === 1 ? seg(t, 16, 17) : 1);
  } },
{ en: 'Two connected carts', zh: '連在一起的兩台車', dur: 30, cues: [
  [0, 'Two carts are tied together: 4 kilograms in front, 2 kilograms behind. A pull of 12 newtons moves both. No friction.', '兩台車綁在一起：前面 4 公斤，後面 2 公斤，用 12 牛頓一起拉，沒有摩擦。'],
  [10, 'Step one: treat them as one object. 12 divided by 6 kilograms gives 2 meters per second squared.', '第一步：把兩台看成一個整體，12÷6 公斤＝2 m/s²。'],
  [18, 'Step two: look at the back cart alone. Only the rope pulls it, so the rope force is 2 times 2: 4 newtons, not 12.', '第二步：只看後面那台，只有繩子拉它，所以繩子的力是 2×2＝4 牛頓，不是 12。']],
  draw(g, t) {
    const y = 300, s = cl(t - 2, 0, 9), x = 330 + 2.2 * s * s; ground(g, y); rope(g, x + 60, y - 40, x + 190, y - 40); cart(g, x, y, 120, '2 kg', C.teal); cart(g, x + 275, y, 170, '4 kg'); F(g, x + 366, y - 42, 150, 0, '12 N', BLUE);
    fade(g, seg(t, 10, 11) * (1 - seg(t, 18, 18.8)), () => { g.setLineDash([12, 8]); g.strokeStyle = C.hot; g.lineWidth = 4; g.strokeRect(x - 80, y - 92, 460, 100); g.setLineDash([]); });
    fade(g, seg(t, 18, 19), () => { g.setLineDash([12, 8]); g.strokeStyle = C.teal; g.lineWidth = 4; g.strokeRect(x - 80, y - 92, 156, 100); g.setLineDash([]); F(g, x + 62, y - 96, 60, 0, '4 N', PURPLE); });
    card(g, 90, 370, 530, 150, [['1. whole system 整體', 26, C.soft], ['a = 12 ÷ (4 + 2) = 2 m/s²', 32, C.hot]], seg(t, 11, 12)); card(g, 660, 370, 530, 150, [['2. back cart alone 只看後車', 26, C.soft], ['T = 2 × 2 = 4 N', 32, C.teal]], seg(t, 20, 21));
  } },
{ en: 'A hanging weight pulls a cart', zh: '吊著的重物拉小車', dur: 32, cues: [
  [0, 'A 2 kilogram weight hangs on a string and pulls a 3 kilogram cart. The table and pulley have no friction.', '2 公斤的重物用細線吊著，拉動 3 公斤的車，桌面和滑輪都沒有摩擦。'],
  [10, 'Gravity pulls the hanging weight with 20 newtons, and that moves 5 kilograms in total. So a is 20 divided by 5: 4 meters per second squared.', '重力用 20 牛頓拉重物，要帶動全部 5 公斤，所以 a＝20÷5＝4 m/s²。'],
  [21, 'The string pulls the cart with 3 times 4: 12 newtons. That is less than 20, because the weight itself is speeding up too.', '細線拉車的力是 3×4＝12 牛頓，比 20 小，因為重物自己也在加速。']],
  draw(g, t) {
    const y = 270, s = cl(t - 3, 0, 7), d = Math.min(3.4 * s * s, 150), px = 560; g.fillStyle = WOOD; g.strokeStyle = C.ink; g.lineWidth = 3; g.fillRect(60, y, px - 60, 22); g.strokeRect(60, y, px - 60, 22); g.fillRect(100, y + 22, 20, 270); g.strokeRect(100, y + 22, 20, 270); g.fillRect(470, y + 22, 20, 270); g.strokeRect(470, y + 22, 20, 270);
    const cx = 190 + d, hy = 370 + d * 0.8; rope(g, cx + 70, y - 40, px + 24, y - 40); rope(g, px + 46, y - 18, px + 46, hy - 60); ball(g, px + 24, y - 18, 22, '#ddd'); ball(g, px + 24, y - 18, 5, C.ink);
    cart(g, cx, y, 140, '3 kg', C.teal); crate(g, px + 46, hy, 84, 62, '2 kg', C.hot); arrow(g, px + 46, hy + 2, px + 46, hy + 62, BLUE, 8); txt(g, '20 N', px + 62, hy + 54, 25, BLUE, 'left', true);
    fade(g, seg(t, 21, 22), () => F(g, cx + 74, y - 88, 90, 0, 'T = 12 N', PURPLE));
    card(g, 780, 110, 460, 150, [['whole system 整體: 2 + 3 = 5 kg', 25, C.soft], ['a = 20 ÷ 5 = 4 m/s²', 34, C.hot]], seg(t, 13, 14)); card(g, 780, 285, 460, 150, [['cart alone 只看車', 25, C.soft], ['T = 3 × 4 = 12 N', 34, PURPLE]], seg(t, 23, 24)); card(g, 780, 460, 460, 90, [['check 驗算: 20 - 12 = 8 = 2 × 4', 26, C.teal]], seg(t, 27, 28));
  } },
{ en: 'How strong is friction?', zh: '摩擦力有多大？', dur: 35, cues: [
  [0, 'Friction depends on the two surfaces and how hard they press together. In our model, the size of the contact area does not matter.', '摩擦力看兩個表面的材質，和它們壓得多緊。在我們的模型裡，接觸面積大小沒有影響。'],
  [12, 'We write: friction equals mu times N, where N is the push from the ground. On a dry road, take mu as 0.8.', '寫成 f＝μN，N 是地面的支撐力（正向力）。乾的馬路，μ 取 0.8。'],
  [22, 'On flat ground N is m g, so the braking a is 0.8 times 10: 8. The mass cancels! From 20 meters per second, full or empty, the car needs 25 meters.', '平地上 N＝mg，煞車的加速度大小是 0.8×10＝8，質量消掉了！從 20 m/s 煞車，滿載或空車都要 25 公尺。']],
  draw(g, t) {
    if (t < 12) fade(g, 1 - seg(t, 11.4, 12), () => { ground(g, 340, 80, 600, 'wood'); ground(g, 340, 680, 1200, 'wood'); crate(g, 340, 340, 200, 80, ''); crate(g, 940, 340, 80, 200, ''); txt(g, 'lying flat 平放', 340, 394, 25, C.ink, 'center', true); txt(g, 'standing up 立放', 940, 394, 25, C.ink, 'center', true); for (const x of [340, 940]) { arrow(g, x - (x < 600 ? 104 : 44), 318, x - (x < 600 ? 204 : 144), 318, C.hot, 8); txt(g, 'same weight, same friction 一樣重，摩擦力一樣', x, 440, 23, C.teal, 'center', true); } });
    fade(g, seg(t, 12, 12.8), () => { const px = track(g, 30, 270, 5, 120, 1160), s = cl((t - 23) * 0.6, 0, 2.5), x = 20 * s - 4 * s * s; car(g, px(x), 270, 0.95); txt(g, 'v = ' + (20 - 8 * s).toFixed(0) + ' m/s', 120, 130, 30, C.hot, 'left', true);
      if (s > 0 && s < 2.5) F(g, px(x) - 60, 250, -110, 0, '', BLUE); if (s >= 2.5) txt(g, 'stops 停: 25 m', px(25), 200, 28, C.teal, 'center', true);
      card(g, 100, 360, 340, 150, [['f = μ N', 42, C.hot], ['dry road 乾馬路 μ ≈ 0.8', 23, C.soft]], seg(t, 13, 14)); card(g, 470, 360, 340, 150, [['a = μ m g ÷ m = μ g', 28], ['= 0.8 × 10 = 8 m/s²', 28, C.hot]], seg(t, 24, 25)); card(g, 840, 360, 340, 150, [['d = v² ÷ 2a', 30], ['= 400 ÷ 16 = 25 m', 30, C.teal]], seg(t, 29, 30)); });
  } },
{ en: 'Down a ramp', zh: '斜面上的力', dur: 33, cues: [
  [0, 'A box slides down a ramp with no friction, 5 meters long and 3 meters high. Only part of its weight pulls it along the ramp.', '箱子從光滑斜面滑下，斜面長 5 公尺、高 3 公尺，只有一部分重量沿著斜面拉它。'],
  [11, 'The force triangle has the same shape as the ramp. So the part along the ramp is three fifths of the weight, and a is 10 times three fifths: 6.', '力的三角形和斜面形狀一樣（相似），沿斜面的分力是重量的 3/5，所以 a＝10×3/5＝6 m/s²。'],
  [23, 'Check the extremes: a flat ramp gives 0, and a straight drop gives 10, just like free fall. The rule makes sense.', '用極端情況檢查：完全水平是 0，完全垂直是 10，就是自由落體。這個規則合理！']],
  draw(g, t) {
    const ax = 100, ay = 520, k = 118, B = [ax + 4 * k, ay], T = [ax, ay - 3 * k]; tri(g, [[ax, ay], B, T], '#e2b36b'); g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.moveTo(ax, ay); g.lineTo(B[0], B[1]); g.lineTo(T[0], T[1]); g.closePath(); g.stroke();
    txt(g, '3 m', ax - 12, ay - 1.5 * k, 26, C.ink, 'right', true); txt(g, '4 m', ax + 2 * k, ay + 34, 26, C.ink, 'center', true); txt(g, '5 m', ax + 3.1 * k, ay - 1.15 * k, 26, C.ink, 'left', true);
    const s = t < 11 ? cl(t - 2, 0, 1.6) : 0, d = t < 11 ? 50 + 95 * s * s : 200, an = Math.atan2(3, 4), bx = T[0] + d * Math.cos(an), by = T[1] + d * Math.sin(an); g.save(); g.translate(bx, by); g.rotate(an); crate(g, 0, 0, 80, 60, ''); g.restore();
    const cx = bx + 30 * Math.sin(an), cy = by - 30 * Math.cos(an), w = 170;
    fade(g, seg(t, 4, 5), () => { arrow(g, cx, cy, cx, cy + w, C.teal, 7); txt(g, 'weight 重量 mg', cx + 4, cy + w + 26, 23, C.ink, 'center', true); arrow(g, cx, cy, cx + 0.8 * w * Math.sin(an), cy - 0.8 * w * Math.cos(an), PURPLE, 6); txt(g, 'ramp pushes 斜面的支撐力', cx + 0.8 * w * Math.sin(an) + 14, cy - 0.8 * w * Math.cos(an) + 8, 23, PURPLE, 'left', true); });
    fade(g, seg(t, 11, 12), () => { const l = w * 0.6; arrow(g, cx, cy, cx + l * Math.cos(an), cy + l * Math.sin(an), C.hot, 8); dash(g, cx + l * Math.cos(an), cy + l * Math.sin(an), cx, cy + w, C.soft); txt(g, 'along 沿斜面 3/5 mg', cx + l * Math.cos(an) + 14, cy + l * Math.sin(an) - 8, 24, C.hot, 'left', true); });
    card(g, 760, 110, 470, 170, [['same shape 相似三角形', 25, C.soft], ['along ÷ weight = 3 ÷ 5', 29], ['a = 10 × 3/5 = 6 m/s²', 33, C.hot]], seg(t, 14, 15)); card(g, 760, 320, 470, 170, [['flat 水平: 0 ÷ 5 → a = 0', 27, C.teal], ['vertical 垂直: 5 ÷ 5 → a = 10', 27, BLUE], ['OK, it makes sense 合理', 24, C.soft]], seg(t, 24, 25));
  } },
{ en: 'Tips for force questions', zh: '力的題目答題技巧', dur: 28, cues: [
  [0, 'Three habits that make force questions easier.', '三個好習慣，讓力的題目變簡單。'],
  [4.5, "One: draw the free-body diagram first, even when you think you don't need it.", '一、先畫受力圖，就算你覺得不需要。'],
  [11, 'Two: choose your object. The whole system gives the acceleration. One part gives the rope force.', '二、選好要看的物體：看整體求加速度，看其中一個求繩子的力。'],
  [19, 'Three: check an extreme case. What if the mass were huge, or the ramp flat? Now try the practice set!', '三、用極端情況檢查：質量超大、斜面變平會怎樣？現在去試試練習題！']],
  draw(g, t) {
    if (t < 4.5) fade(g, 1 - seg(t, 3.9, 4.5), () => { crate(g, 640, 380, 190, 150, '?', C.sun); txt(g, 'F = m a', 640, 170, 64, C.hot, 'center', true); });
    const tips = [['1. draw the forces', '先畫受力圖', 4.5], ['2. choose the object', '選好物體', 11], ['3. check an extreme', '極端情況檢查', 19]]; tips.forEach((p, i) => fade(g, seg(t, p[2], p[2] + 0.8), () => { txt(g, p[0], 50, 160 + i * 130, 32, C.hot, 'left', true); txt(g, p[1], 50, 202 + i * 130, 27, C.ink, 'left', true); }));
    fade(g, seg(t, 5.5, 6.5), () => { box(g, 500, 90, 730, 130, C.card); crate(g, 865, 180, 80, 54, 'm'); arrow(g, 907, 153, 1010, 153, BLUE, 6); arrow(g, 823, 153, 760, 153, C.hot, 6); arrow(g, 865, 182, 865, 214, C.teal, 6); arrow(g, 865, 124, 865, 96, PURPLE, 6); });
    fade(g, seg(t, 12, 13), () => { box(g, 500, 235, 730, 130, C.card); rope(g, 700, 318, 780, 318); cart(g, 645, 355, 110, '2', C.teal); cart(g, 840, 355, 120, '4'); g.setLineDash([10, 7]); g.lineWidth = 3; g.strokeStyle = C.hot; g.strokeRect(575, 252, 340, 106); g.setLineDash([]); txt(g, 'whole → a', 940, 292, 25, C.hot, 'left', true); txt(g, 'part → rope force', 940, 334, 25, C.teal, 'left', true); });
    fade(g, seg(t, 20, 21), () => { box(g, 500, 380, 730, 130, C.card); txt(g, 'a = F ÷ m', 865, 428, 32, C.ink, 'center', true); txt(g, 'm huge 超大 → a ≈ 0   OK', 865, 480, 29, C.teal, 'center', true); });
  } }];

const LEVELS = [
  { key: 'intro', en: 'Level 1 · Intro', zh: '第 1 層 入門', scenes: scenes },
  { key: 'core', en: 'Level 2 · Core', zh: '第 2 層 核心', scenes: scenes2 },
  { key: 'challenge', en: 'Level 3 · Challenge', zh: '第 3 層 挑戰', scenes: scenes3 }];

function wrap(g, s, max) {
  const words = /[\u3000-\u9fff\uff00-\uffef]/.test(s) ? s.split('') : s.split(/(?<= )/);
  const lines = []; let cur = '';
  for (const w of words) { if (g.measureText(cur + w).width > max && cur) { lines.push(cur.trim()); cur = w; } else cur += w; }
  if (cur.trim()) lines.push(cur.trim()); return lines;
}
function cueAt(sc, t) { let i = 0; for (let k = 0; k < sc.cues.length; k++) if (t >= sc.cues[k][0]) i = k; return i; }
function subtitles(g, sc, t, mode) {
  if (mode === 'off') return;
  const c = sc.cues[cueAt(sc, t)];
  g.fillStyle = C.ink; g.fillRect(0, STAGE, W, SUB);
  const parts = mode === 'both' ? [[c[1], 25, '#ffffff'], [c[2], 25, C.sun]] : mode === 'zh' ? [[c[2], 32, '#ffffff']] : [[c[1], 32, '#ffffff']];
  let lines = []; for (const [s, size, col] of parts) { g.font = size + 'px ' + FONT; for (const l of wrap(g, s, W - 120)) lines.push([l, size, col]); }
  const over = lines.reduce((a, l) => a + l[1] * 1.3, 0) / (SUB - 8); if (over > 1) lines = lines.map(l => [l[0], l[1] / over, l[2]]);
  const lh = l => l[1] * 1.3, total = lines.reduce((a, l) => a + lh(l), 0); let y = STAGE + (SUB - total) / 2 + lines[0][1];
  for (const l of lines) { txt(g, l[0], W / 2, y, l[1], l[2], 'center'); y += lh(l); }
}
function drawFrame(g, i, t, mode, lv) {
  const LV = LEVELS[lv || 0], S = LV.scenes, sc = S[i];
  g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
  g.save(); g.beginPath(); g.rect(0, 0, W, STAGE); g.clip();
  txt(g, (lv ? LV.en.replace(' · ', ' ') + '  ' : '') + (i + 1) + '/' + S.length + '  ' + sc.en + '  ' + sc.zh, 36, 52, lv ? 27 : 30, C.ink, 'left', true);
  sc.draw(g, t);
  g.restore();
  subtitles(g, sc, t, mode);
}
const total = scenes.reduce((a, s) => a + s.dur, 0);
const L = { W, H, SUB, STAGE, C, scenes, LEVELS, drawFrame, cueAt, total };
if (typeof module !== 'undefined' && module.exports) module.exports = L; else root.LESSON = L;
})(this);

