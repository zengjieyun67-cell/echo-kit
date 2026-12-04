'use strict';
/* NaiLong AR camera — camera overlay + gyro world-anchoring (3DoF), export with frames & ratios */
const $ = s => document.querySelector(s);
const video = $('#video'), cv = $('#overlay'), ctx = cv.getContext('2d');
const DEG = Math.PI / 180;
let W = 0, H = 0, DPR = 1;
let META = [], IMGS = [];
let stickers = [], sel = null, lastKind = 0;
let facing = 'environment', stream = null;
let locked = true, shadowOn = true, gyroOK = false;
let Rc = null; // camera rotation matrix (3x3 row-major), device->world
const FOV_LONG = 64 * DEG;

/* ---------- utils ---------- */
function toast(t, ms = 1800) { const e = $('#toast'); e.textContent = t; e.style.opacity = 1; clearTimeout(toast.t); toast.t = setTimeout(() => e.style.opacity = 0, ms); }
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 3);
  W = innerWidth; H = innerHeight;
  cv.width = W * DPR; cv.height = H * DPR;
}
addEventListener('resize', resize); resize();

/* ---------- orientation math ---------- */
function mul(A, B) { const C = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j]; return C; }
const Rz = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0, 0, 0, 1];
const Rx = a => [1, 0, 0, 0, Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a)];
const Ry = a => [Math.cos(a), 0, Math.sin(a), 0, 1, 0, -Math.sin(a), 0, Math.cos(a)];
const mv = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
const mtv = (M, v) => [M[0] * v[0] + M[3] * v[1] + M[6] * v[2], M[1] * v[0] + M[4] * v[1] + M[7] * v[2], M[2] * v[0] + M[5] * v[1] + M[8] * v[2]];
const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
let sm = null; // smoothed angles
function onOri(e) {
  if (e.alpha == null) return;
  gyroOK = true;
  const raw = [e.alpha, e.beta, e.gamma];
  if (!sm) sm = raw.slice();
  for (let i = 0; i < 3; i++) { let d = raw[i] - sm[i]; if (d > 180) d -= 360; if (d < -180) d += 360; sm[i] += d * 0.5; }
  const so = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * DEG;
  Rc = mul(mul(mul(Rz(sm[0] * DEG), Rx(sm[1] * DEG)), Ry(sm[2] * DEG)), Rz(-so));
}
addEventListener('deviceorientation', onOri);

function focal() {
  const vw = video.videoWidth || W, vh = video.videoHeight || H;
  const sc = Math.max(W / vw, H / vh);
  return (Math.max(vw, vh) * sc / 2) / Math.tan(FOV_LONG / 2);
}
const front = () => facing === 'user';
function project(dir) {
  const v = mtv(Rc, dir), f = focal();
  const zf = front() ? v[2] : -v[2];
  if (zf < 0.05) return null;
  return [W / 2 + f * v[0] / zf, H / 2 - f * v[1] / zf];
}
function unproject(x, y) {
  const f = focal();
  const v = norm([(x - W / 2) / f, -(y - H / 2) / f, front() ? 1 : -1]);
  return norm(mv(Rc, v));
}
function upAngle(dir) {
  const p = project(dir), q = project(norm([dir[0], dir[1], dir[2] + 0.03]));
  if (!p || !q) return 0;
  return Math.atan2(q[0] - p[0], -(q[1] - p[1]));
}
const useWorld = () => locked && gyroOK && Rc;

/* ---------- stickers ---------- */
function screenPose(s) {
  if (useWorld()) {
    const p = project(s.dir); if (!p) return null;
    if (s.sx == null) { s.sx = p[0]; s.sy = p[1]; }
    s.sx += (p[0] - s.sx) * 0.6; s.sy += (p[1] - s.sy) * 0.6;
    return { x: s.sx, y: s.sy, a: upAngle(s.dir) + s.rot };
  }
  return { x: s.x, y: s.y, a: s.rot };
}
function setScreenPos(s, x, y) {
  s.x = x; s.y = y; s.sx = x; s.sy = y;
  if (useWorld()) s.dir = unproject(x, y);
}
function addSticker(kind) {
  const m = META[kind];
  const s = { kind, x: W / 2, y: H * 0.55, h: H * 0.42, rot: 0, flip: false, dir: null };
  if (useWorld()) { s.dir = unproject(s.x, s.y); s.rot = -upAngle(s.dir); }
  stickers.push(s); sel = s; lastKind = kind; syncTray();
  return s;
}
function animIndex(m, t) {
  const a = m.anim; if (!a) return 0;
  let tt = ((t % a.total) + a.total) % a.total;
  for (let i = 0; i < a.n; i++) { tt -= a.durs[i]; if (tt < 0) return i; }
  return a.n - 1;
}
function drawSticker(c, s, pose, k, outline, tAnim) {
  const m = META[s.kind], img = IMGS[s.kind];
  if (tAnim == null) tAnim = performance.now();
  const h = s.h * k, w = h * m.w / m.h;
  c.save(); c.translate(pose.x * k, pose.y * k); c.rotate(pose.a);
  if (shadowOn && m.shadow) {
    const fx = (m.footX - 0.5) * w * (s.flip ? -1 : 1), fy = (m.footY - 0.5) * h;
    const rx = Math.max(m.footW, 0.45) * w * 0.6, ry = rx * 0.2;
    c.save(); c.translate(fx, fy); c.scale(1, ry / rx);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, 'rgba(40,30,10,.45)'); g.addColorStop(0.6, 'rgba(40,30,10,.18)'); g.addColorStop(1, 'rgba(40,30,10,0)');
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, rx, 0, 7); c.fill(); c.restore();
  }
  if (s.flip) c.scale(-1, 1);
  if (img.complete && img.naturalWidth) {
    if (m.anim) { const i = animIndex(m, tAnim), a = m.anim; c.drawImage(img, (i % a.cols) * m.w, Math.floor(i / a.cols) * m.h, m.w, m.h, -w / 2, -h / 2, w, h); }
    else c.drawImage(img, -w / 2, -h / 2, w, h);
  }
  if (outline) {
    c.setLineDash([10, 8]); c.lineWidth = 2.5; c.strokeStyle = '#F6C945';
    c.strokeRect(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12); c.setLineDash([]);
  }
  c.restore();
}
function hit(s, x, y) {
  const p = screenPose(s); if (!p) return false;
  const m = META[s.kind], h = s.h, w = h * m.w / m.h;
  const dx = x - p.x, dy = y - p.y, ca = Math.cos(-p.a), sa = Math.sin(-p.a);
  const lx = dx * ca - dy * sa, ly = dx * sa + dy * ca;
  return Math.abs(lx) < w / 2 + 10 && Math.abs(ly) < h / 2 + 10;
}
function loop() {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
  const now = performance.now(), snap = rec ? [] : null;
  for (const s of stickers) { const p = screenPose(s); if (p) { drawSticker(ctx, s, p, DPR, s === sel && !rec, now); if (snap) snap.push({ kind: s.kind, h: s.h, flip: s.flip, x: p.x, y: p.y, a: p.a }); } }
  if (rec && rec.t0) {
    const t = now - rec.t0; rec.poses.push({ t, tAnim: now, items: snap });
    $('#ring').style.strokeDashoffset = 295 * (1 - Math.min(1, t / CLIP_MS));
  }
  requestAnimationFrame(loop);
}

/* ---------- gestures ---------- */
const ptrs = new Map(); let g = null;
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size === 1) {
    let found = null;
    for (let i = stickers.length - 1; i >= 0; i--) if (hit(stickers[i], e.clientX, e.clientY)) { found = stickers[i]; break; }
    if (found) { sel = found; stickers.splice(stickers.indexOf(found), 1); stickers.push(found); lastKind = found.kind; syncTray(); }
    const p = sel && screenPose(sel);
    g = found && p ? { mode: 'drag', ox: e.clientX - p.x, oy: e.clientY - p.y, moved: false } : { mode: 'tap', x: e.clientX, y: e.clientY };
  } else if (ptrs.size === 2 && sel) {
    const [a, b] = [...ptrs.values()];
    g = { mode: 'pinch', d0: Math.hypot(b[0] - a[0], b[1] - a[1]), a0: Math.atan2(b[1] - a[1], b[0] - a[0]), h0: sel.h, r0: sel.rot };
  }
});
cv.addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId)) return;
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (!g) return;
  if (g.mode === 'drag' && ptrs.size === 1 && sel) {
    setScreenPos(sel, e.clientX - g.ox, e.clientY - g.oy);
  } else if (g.mode === 'pinch' && ptrs.size === 2 && sel) {
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]);
    sel.h = Math.max(40, Math.min(H * 4, g.h0 * d / g.d0));
    sel.rot = g.r0 + (an - g.a0);
  }
});
function up(e) {
  ptrs.delete(e.pointerId);
  if (g && g.mode === 'tap' && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 8) { sel = null; syncTray(); }
  if (ptrs.size === 0) g = null;
  else if (ptrs.size === 1 && sel) { const [p0] = [...ptrs.values()]; const p = screenPose(sel); if (p) g = { mode: 'drag', ox: p0[0] - p.x, oy: p0[1] - p.y }; }
}
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

/* ---------- toolbar ---------- */
$('#bLock').onclick = () => {
  if (!gyroOK) { toast('这台手机没有读到陀螺仪，只能手动摆放'); return; }
  // convert poses so nothing jumps
  for (const s of stickers) {
    const p = screenPose(s); if (!p) continue;
    if (locked) { s.x = p.x; s.y = p.y; s.rot = p.a; }
  }
  locked = !locked;
  for (const s of stickers) if (locked) { s.dir = unproject(s.x, s.y); s.sx = s.x; s.sy = s.y; s.rot -= upAngle(s.dir); }
  $('#bLock').classList.toggle('on', locked);
  toast(locked ? '已固定在空间：转动手机奶龙会留在原地' : '已跟随屏幕');
};
$('#bShadow').onclick = () => { shadowOn = !shadowOn; $('#bShadow').classList.toggle('on', shadowOn); };
$('#bFlipS').onclick = () => { if (sel) sel.flip = !sel.flip; else toast('先点一下要镜像的奶龙'); };
$('#bDel').onclick = () => { if (!sel) { toast('先点一下要删除的奶龙'); return; } stickers.splice(stickers.indexOf(sel), 1); sel = null; syncTray(); };
$('#bCam').onclick = async () => { facing = front() ? 'environment' : 'user'; await startCam(); for (const s of stickers) if (useWorld()) { s.dir = unproject(s.x, s.y); } };

/* ---------- tray ---------- */
function buildTray() {
  const t = $('#tray'); t.innerHTML = '';
  const order = META.map((m, i) => i).sort((x, y) => (META[y].anim ? 1 : 0) - (META[x].anim ? 1 : 0));
  order.forEach(i => { const m = META[i];
    const b = document.createElement('button'); b.className = 'chip'; b.dataset.k = i;
    b.innerHTML = `<img src="stickers/t${i}.webp" alt="${m.name}">` + (m.anim ? '<i>GIF</i>' : '');
    b.onclick = () => {
      if (sel) { sel.kind = i; lastKind = i; syncTray(); }
      else addSticker(i);
    };
    t.appendChild(b);
  });
  const add = document.createElement('button'); add.className = 'chip add'; add.textContent = '+';
  add.onclick = () => addSticker(lastKind); t.appendChild(add);
}
function syncTray() { document.querySelectorAll('.chip[data-k]').forEach(c => c.classList.toggle('sel', sel && +c.dataset.k === sel.kind)); }

/* ---------- camera ---------- */
async function startCam() {
  if (stream) stream.getTracks().forEach(t => t.stop());
  stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
  video.srcObject = stream; video.classList.toggle('mirror', front());
  await video.play().catch(() => {});
}
$('#start').onclick = async () => {
  try {
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) { try { await DeviceOrientationEvent.requestPermission(); } catch (e) {} }
    await startCam();
    $('#splash').style.display = 'none';
    await new Promise(r => setTimeout(r, 400));
    addSticker(META.findIndex(m => m.anim) >= 0 ? META.findIndex(m => m.anim) : 0);
    setTimeout(() => { $('#hint').style.opacity = 0; if (!gyroOK) { locked = false; $('#bLock').classList.remove('on'); } }, 4000);
  } catch (e) {
    $('#err').textContent = '打不开相机：请用 Chrome 打开，并允许相机权限。（' + e.name + '）';
  }
};

/* ---------- capture ---------- */
let photo = null, mode = 'photo', rec = null, clip = null;
const CLIP_MS = 3000;
const clipVideo = document.createElement('video'); clipVideo.muted = true; clipVideo.playsInline = true;
document.querySelectorAll('#modes span').forEach(b => b.onclick = () => {
  if (rec) return; mode = b.dataset.m;
  document.querySelectorAll('#modes span').forEach(x => x.classList.toggle('sel', x === b));
  $('#shutter').classList.toggle('vid', mode === 'clip');
});
function pickMime(list) { for (const m of list) if (window.MediaRecorder && MediaRecorder.isTypeSupported(m)) return m; return ''; }
const MP4 = ['video/mp4;codecs=avc1.42E01E', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
function startClip() {
  if (rec || !window.MediaRecorder) { if (!window.MediaRecorder) toast('这个浏览器不支持录制，请用 Chrome'); return; }
  const mime = pickMime(MP4), chunks = [];
  const mr = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 8e6 } : {});
  rec = { mr, poses: [], t0: 0, W, H, front: front(), vw: video.videoWidth, vh: video.videoHeight };
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  mr.onstart = () => { rec.t0 = performance.now(); };
  mr.onstop = () => {
    const r = rec; rec = null; $('#shutter').classList.remove('rec'); $('#ring').style.strokeDashoffset = 295;
    const blob = new Blob(chunks, { type: mr.mimeType || mime || 'video/webm' });
    clip = { ...r, blob, dur: Math.min(CLIP_MS, r.poses.length ? r.poses[r.poses.length - 1].t : CLIP_MS) / 1000 };
    clipVideo.src = URL.createObjectURL(blob);
    clipVideo.onloadeddata = () => { clipVideo.onloadeddata = null; makeClipCanvas(); composeClip(0); openEditor(); };
    clipVideo.load();
  };
  mr.start(100); $('#shutter').classList.add('rec');
  setTimeout(() => mr.state !== 'inactive' && mr.stop(), CLIP_MS + 120);
}
function makeClipCanvas() {
  const vw = clipVideo.videoWidth || clip.vw, vh = clipVideo.videoHeight || clip.vh;
  const sc = Math.max(clip.W / vw, clip.H / vh);
  let k = 1 / sc; const L = Math.max(clip.W, clip.H) * k; if (L > 1280) k *= 1280 / L;
  const c = document.createElement('canvas'); c.width = Math.round(clip.W * k); c.height = Math.round(clip.H * k);
  clip.k = k; clip.sc = sc; clip.vw2 = vw; clip.vh2 = vh; photo = c;
}
function composeClip(t) {
  const c = photo, x = c.getContext('2d'), sc = clip.sc;
  const sw = clip.W / sc, sh = clip.H / sc, sx = (clip.vw2 - sw) / 2, sy = (clip.vh2 - sh) / 2;
  x.save(); if (clip.front) { x.translate(c.width, 0); x.scale(-1, 1); }
  x.drawImage(clipVideo, sx, sy, sw, sh, 0, 0, c.width, c.height); x.restore();
  const P = clip.poses; if (!P.length) return;
  let i = 0; const tm = t * 1000; while (i < P.length - 1 && P[i + 1].t <= tm) i++;
  for (const it of P[i].items) drawSticker(x, it, it, clip.k, false, P[i].tAnim);
}
$('#shutter').onclick = () => {
  if (mode === 'clip') { startClip(); return; }
  clip = null;
  const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return;
  const sc = Math.max(W / vw, H / vh);
  const k = Math.max(1 / sc, DPR);
  const c = document.createElement('canvas'); c.width = Math.round(W * k); c.height = Math.round(H * k);
  const x = c.getContext('2d');
  const sw = W / sc, sh = H / sc, sx = (vw - sw) / 2, sy = (vh - sh) / 2;
  x.save(); if (front()) { x.translate(c.width, 0); x.scale(-1, 1); }
  x.drawImage(video, sx, sy, sw, sh, 0, 0, c.width, c.height); x.restore();
  for (const s of stickers) { const p = screenPose(s); if (p) drawSticker(x, s, p, k, false); }
  photo = c;
  const f = $('#flash'); f.style.opacity = .85; setTimeout(() => f.style.opacity = 0, 120);
  openEditor();
};

/* ---------- editor ---------- */
const FRAMES = [['none', '无边框'], ['ig', 'NaiLong'], ['white', '白边'], ['yellow', '奶龙黄']];
const RATIOS = [['orig', '原图'], ['3:4', '3:4'], ['1:1', '1:1'], ['4:3', '4:3'], ['9:16', '9:16'], ['16:9', '16:9']];
let frame = 'ig', ratio = '3:4', pan = [0, 0];
const avatar = new Image(); avatar.src = 'avatar.png';
function mkRow(el, list, get, set) {
  el.innerHTML = '';
  list.forEach(([id, label]) => {
    const b = document.createElement('button'); b.className = 'opt' + (get() === id ? ' sel' : ''); b.textContent = label;
    b.onclick = () => { set(id); [...el.children].forEach(c => c.classList.toggle('sel', c === b)); renderPreview(); };
    el.appendChild(b);
  });
}
function openEditor() {
  pan = [0, 0];
  mkRow($('#frames'), FRAMES, () => frame, v => frame = v);
  mkRow($('#ratios'), RATIOS, () => ratio, v => { ratio = v; pan = [0, 0]; });
  $('#editor').classList.add('show'); requestAnimationFrame(renderPreview);
  $('#save').textContent = clip ? '保存视频' : '保存照片';
  if (clip) { clipVideo.currentTime = 0; clipVideo.play().catch(() => {}); clipLoop(); }
}
function clipLoop() {
  if (!clip || !$('#editor').classList.contains('show') || exporting) return;
  if (clipVideo.currentTime >= clip.dur - 0.03 || clipVideo.ended) { clipVideo.currentTime = 0; clipVideo.play().catch(() => {}); }
  composeClip(clipVideo.currentTime); render($('#preview'), 900);
  requestAnimationFrame(clipLoop);
}
let exporting = false;
async function exportClip() {
  if (exporting) return; exporting = true; $('#save').textContent = '生成中…'; $('#save').disabled = true;
  const c = document.createElement('canvas'); render(c, 1280);
  const mime = pickMime(MP4);
  const mr = new MediaRecorder(c.captureStream(30), mime ? { mimeType: mime, videoBitsPerSecond: 10e6 } : {});
  const chunks = []; mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(r => mr.onstop = r);
  clipVideo.pause(); clipVideo.currentTime = 0; await new Promise(r => { clipVideo.onseeked = () => { clipVideo.onseeked = null; r(); }; });
  composeClip(0); render(c, 1280);
  mr.start(); await clipVideo.play().catch(() => {});
  await new Promise(r => {
    const step = () => {
      if (clipVideo.currentTime >= clip.dur - 0.02 || clipVideo.ended) return r();
      composeClip(clipVideo.currentTime); render(c, 1280); requestAnimationFrame(step);
    }; step();
  });
  mr.stop(); await done;
  const type = mr.mimeType || mime || 'video/webm', ext = type.includes('mp4') ? 'mp4' : 'webm';
  const b = new Blob(chunks, { type }), name = `NaiLong_${ratio.replace(':', 'x')}_${Date.now()}.${ext}`;
  exporting = false; $('#save').disabled = false; $('#save').textContent = '保存视频';
  await deliver(b, name, 'video', ext);
  clipLoop();
}
$('#back').onclick = () => { $('#editor').classList.remove('show'); clipVideo.pause(); };
function outerSize(longSide) {
  let r;
  if (ratio === 'orig') r = photo.width / photo.height;
  else { const [a, b] = ratio.split(':').map(Number); r = a / b; }
  return r >= 1 ? [longSide, Math.round(longSide / r)] : [Math.round(longSide * r), longSide];
}
function layout(Wo, Ho) {
  if (frame === 'none') return { win: [0, 0, Wo, Ho] };
  if (frame === 'white' || frame === 'yellow') { const b = Math.round(0.045 * Math.min(Wo, Ho)); return { win: [b, b, Wo - 2 * b, Ho - 2 * b] }; }
  const u = Math.min(Wo, Ho * 0.9), m = 0.0445 * u, top = 0.177 * u, bot = 0.30 * u;
  return { u, m, win: [m, top, Wo - 2 * m, Ho - top - bot] };
}
function heart(c, x, y, s, fill) {
  c.save(); c.translate(x, y); c.scale(s / 32, s / 32); c.beginPath();
  c.moveTo(0, 12); c.bezierCurveTo(-22, -2, -16, -24, 0, -12); c.bezierCurveTo(16, -24, 22, -2, 0, 12); c.closePath();
  c.fillStyle = fill; c.fill(); c.restore();
}
function render(c, longSide) {
  const [Wo, Ho] = outerSize(longSide); if (c.width !== Wo) c.width = Wo; if (c.height !== Ho) c.height = Ho;
  const x = c.getContext('2d'), L = layout(Wo, Ho);
  const bg = frame === 'yellow' ? '#F6C945' : '#ffffff';
  x.fillStyle = bg; x.fillRect(0, 0, Wo, Ho);
  // photo cover into window with pan
  const [wx, wy, ww, wh] = L.win.map(Math.round);
  const s = Math.max(ww / photo.width, wh / photo.height);
  const dw = photo.width * s, dh = photo.height * s;
  const ox = (ww - dw) / 2 * (1 + pan[0]), oy = (wh - dh) / 2 * (1 + pan[1]);
  x.save(); x.beginPath(); x.rect(wx, wy, ww, wh); x.clip();
  x.drawImage(photo, wx + ox, wy + oy, dw, dh); x.restore();
  if (frame === 'ig') {
    const u = L.u, m = L.m;
    // inner top shadow like template
    const sg = x.createLinearGradient(0, wy, 0, wy + 0.02 * u); sg.addColorStop(0, 'rgba(0,0,0,.18)'); sg.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = sg; x.fillRect(wx, wy, ww, 0.02 * u);
    // header
    const ar = 0.046 * u, ax = 0.098 * u, ay = 0.089 * u;
    x.save(); x.beginPath(); x.arc(ax, ay, ar, 0, 7); x.clip(); x.drawImage(avatar, ax - ar, ay - ar, ar * 2, ar * 2); x.restore();
    x.fillStyle = '#111'; x.font = `400 ${0.052 * u}px "Helvetica Neue",Arial,sans-serif`; x.textBaseline = 'middle';
    x.fillText('NaiLong', 0.159 * u, ay + 0.002 * u);
    x.fillStyle = '#9a9a9a'; for (const dy of [-0.03, 0, 0.03]) { x.beginPath(); x.arc(Wo - 0.058 * u, ay + dy * u, 0.009 * u, 0, 7); x.fill(); }
    // footer
    const yb = wy + wh, iy = yb + 0.063 * u;
    heart(x, 0.098 * u, iy + 0.002 * u, 0.062 * u, '#E8453C');
    x.strokeStyle = '#8a8a8a'; x.lineWidth = 0.003 * u; x.lineJoin = 'round'; x.lineCap = 'round';
    const bx = 0.186 * u, br = 0.025 * u;
    x.beginPath(); x.arc(bx, iy, br, -0.5 * Math.PI, 0.8 * Math.PI, false); x.lineTo(bx - br, iy + br); x.lineTo(bx - br * 0.95, iy); x.arc(bx, iy, br, Math.PI, 1.5 * Math.PI); x.stroke();
    const sx = 0.279 * u, q = 0.026 * u;
    x.beginPath(); x.moveTo(sx - q, iy + q * 0.9); x.quadraticCurveTo(sx - q * 0.6, iy - q * 0.4, sx + q * 0.3, iy - q * 0.3);
    x.lineTo(sx + q * 0.3, iy - q * 0.85); x.lineTo(sx + q * 1.1, iy - q * 0.15); x.lineTo(sx + q * 0.3, iy + q * 0.5); x.lineTo(sx + q * 0.3, iy + q * 0.1);
    x.quadraticCurveTo(sx - q * 0.5, iy + q * 0.05, sx - q, iy + q * 0.9); x.stroke();
    x.strokeStyle = '#9a9a9a'; x.lineWidth = 0.0015 * u; x.beginPath(); x.moveTo(m, yb + 0.119 * u); x.lineTo(Wo - m, yb + 0.119 * u); x.stroke();
    const ly = yb + 0.175 * u;
    heart(x, 0.098 * u, ly, 0.04 * u, '#111');
    x.fillStyle = '#111'; x.font = `400 ${0.033 * u}px "Helvetica Neue",Arial,sans-serif`; x.fillText('Number of likes', 0.129 * u, ly + 0.002 * u);
    const dyy = yb + 0.244 * u, cols = ['#e6e6e6', '#cfcfcf', '#9a9a9a', '#cfcfcf', '#e6e6e6'];
    cols.forEach((col, i) => { x.fillStyle = col; x.beginPath(); x.arc(Wo / 2 + (i - 2) * 0.039 * u, dyy, 0.0075 * u, 0, 7); x.fill(); });
  }
}
function renderPreview() {
  const pc = $('#preview');
  if (clip) composeClip(clipVideo.currentTime || 0);
  render(pc, clip ? 900 : 1200);
  fitPreview();
}
function fitPreview() {
  const pc = $('#preview'), wr = $('#previewWrap');
  const aw = wr.clientWidth - 32, ah = wr.clientHeight - 20;
  if (aw <= 0 || ah <= 0) return;
  const k = Math.min(aw / pc.width, ah / pc.height);
  pc.style.width = Math.floor(pc.width * k) + 'px'; pc.style.height = Math.floor(pc.height * k) + 'px';
}
addEventListener('resize', () => { if ($('#editor').classList.contains('show')) fitPreview(); });
// pan by dragging preview
(() => {
  const pc = $('#preview'); let st = null;
  pc.addEventListener('pointerdown', e => { pc.setPointerCapture(e.pointerId); st = [e.clientX, e.clientY, pan[0], pan[1]]; });
  pc.addEventListener('pointermove', e => {
    if (!st) return;
    const r = pc.getBoundingClientRect(), [Wo, Ho] = [pc.width, pc.height], L = layout(Wo, Ho);
    const ww = L.win[2], wh = L.win[3], s = Math.max(ww / photo.width, wh / photo.height);
    const ovx = (photo.width * s - ww) / 2 * (r.width / Wo), ovy = (photo.height * s - wh) / 2 * (r.height / Ho);
    pan[0] = ovx > 1 ? Math.max(-1, Math.min(1, st[2] - (e.clientX - st[0]) / ovx)) : 0;
    pan[1] = ovy > 1 ? Math.max(-1, Math.min(1, st[3] - (e.clientY - st[1]) / ovy)) : 0;
    renderPreview();
  });
  const end = () => st = null; pc.addEventListener('pointerup', end); pc.addEventListener('pointercancel', end);
})();
$('#save').onclick = () => {
  if (clip) { exportClip(); return; }
  const c = document.createElement('canvas'); render(c, 2400);
  c.toBlob(b => {
    const name = `NaiLong_${ratio.replace(':', 'x')}_${Date.now()}.jpg`;
    deliver(b, name, 'image', 'jpg', () => c.toDataURL('image/jpeg', 0.92));
  }, 'image/jpeg', 0.95);
};

/* ---------- save: browser download, or long-press sheet inside in-app WebViews (小红书/微信等) ---------- */
const INAPP = /xhs|xiaohongshu|discover\/|MicroMessenger|QQ\/|Weibo|AliApp|DingTalk|Lark|Feishu|aweme|Toutiao|wv\)/i.test(navigator.userAgent) || /[?&]inapp=1/.test(location.search);
const blobToDataURL = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
async function xhsSave(blob, kind, dataUrl) {
  const mt = window.xhs && window.xhs.miniTool; if (!mt) return false;
  const data = kind === 'image' && dataUrl ? dataUrl() : await blobToDataURL(blob);
  if (kind === 'image' && mt.saveImageToPhotosAlbum) {
    try { await mt.saveImageToPhotosAlbum({ filePath: data }); return true; } catch (e) { console.warn('xhs direct', e); }
  }
  if (!mt.writeTempFile) return false;
  const { filePath } = await mt.writeTempFile({ data });
  if (kind === 'video' && mt.saveVideoToPhotosAlbum) { await mt.saveVideoToPhotosAlbum({ filePath }); return true; }
  if (mt.saveImageToPhotosAlbum) { await mt.saveImageToPhotosAlbum({ filePath }); return true; }
  return false;
}
async function deliver(blob, name, kind, ext, dataUrl) {
  if (window.xhs && window.xhs.miniTool) {
    try { if (await xhsSave(blob, kind, dataUrl)) { toast(kind === 'image' ? '已保存到相册 ✓' : '视频已保存到相册 ✓', 2200); return; } }
    catch (e) { console.warn('xhs save failed', e); if (kind === 'video' && ext !== 'mp4') toast('这台手机只能录 webm，小红书存不了，改用长按保存', 2600); }
  }
  if (INAPP) {
    const file = new File([blob], name, { type: blob.type });
    // 1) 系统分享面板（部分WebView支持，可直接「存储到相册」）
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    // 2) 长按保存
    showSheet(kind === 'image' ? (dataUrl ? dataUrl() : URL.createObjectURL(blob)) : URL.createObjectURL(blob), kind);
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000);
  toast(kind === 'image' ? '已保存到手机「下载」，相册里也能找到' : (ext === 'mp4' ? '视频已保存到「下载」' : '已保存为 webm 视频（这台手机不支持 mp4 录制）'), 2600);
}
function showSheet(src, kind) {
  const sh = $('#sheet'), box = $('#sheetMedia');
  box.innerHTML = kind === 'image' ? `<img src="${src}" alt="奶龙合照">` : `<video src="${src}" controls playsinline loop autoplay muted></video>`;
  $('#sheetTip').textContent = kind === 'image' ? '长按图片 →「保存图片」到相册' : '长按视频保存；保存不了就点右上角「···」→ 在浏览器打开再保存';
  sh.classList.add('show');
}
$('#sheetClose').onclick = () => { $('#sheet').classList.remove('show'); $('#sheetMedia').innerHTML = ''; };

/* ---------- boot ---------- */
fetch('stickers/stickers.json').then(r => r.json()).then(m => {
  META = m; IMGS = m.map(x => { const i = new Image(); i.src = x.src; return i; });
  buildTray(); $('#bShadow').classList.toggle('on', shadowOn); loop();
});
