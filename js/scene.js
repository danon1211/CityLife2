const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;
let W, H;
function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();

let cam = { x: 0, y: 0, angle: 0, zoom: 1 };

let pointers = new Map(), lastPan = null, lastPinch = null;
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) lastPan = { x: e.clientX, y: e.clientY };
  else if (pointers.size === 2) {
    lastPan = null;
    const pts = [...pointers.values()];
    lastPinch = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), angle: Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x) };
  }
});
canvas.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1 && lastPan) {
    cam.x += (e.clientX - lastPan.x) * 2.2 / cam.zoom;
    cam.y += (e.clientY - lastPan.y) * 2.2 / cam.zoom;
    lastPan = { x: e.clientX, y: e.clientY };
  } else if (pointers.size === 2 && lastPinch) {
    const pts = [...pointers.values()];
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    const angle = Math.atan2(pts[1].y - pts[0].y, pts[1].x - pts[0].x);
    cam.zoom = Math.min(3, Math.max(0.4, cam.zoom * (dist / lastPinch.dist)));
    cam.angle += angle - lastPinch.angle;
    lastPinch = { dist, angle };
  }
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size === 0) { lastPan = null; lastPinch = null; }
  if (pointers.size === 1) { const p = [...pointers.values()][0]; lastPan = { x: p.x, y: p.y }; lastPinch = null; }
}
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', e => { e.preventDefault(); cam.zoom = Math.min(3, Math.max(0.4, cam.zoom - e.deltaY * 0.0015)); }, { passive: false });

const TILE_W = 64, TILE_H = 32;
function iso(x, y) { return { x: (x - y) * TILE_W / 2, y: (x + y) * TILE_H / 2 }; }
