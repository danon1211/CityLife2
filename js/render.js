let slots = null;
function buildSlots() {
  const houseCount = 40;
  const result = [];
  let seed = 42;
  function rand() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (let i = 0; i < houseCount; i++) {
    let gx, gy, ok = false, tries = 0;
    while (tries < 40 && !ok) {
      gx = rand() * 16 - 8;
      gy = rand() * 16 - 8;
      const onRoad = Math.abs(gx) < 1.1 || Math.abs(gy) < 1.1;
      const inRiver = (gx > 1 && gx < 6 && gy > 0.5 && gy < 3.5);
      const tooClose = result.some(s => Math.hypot(s.gx - gx, s.gy - gy) < 2.2);
      if (!onRoad && !inRiver && !tooClose) ok = true;
      tries++;
    }
    if (!ok) continue;
    result.push({ gx, gy });
  }
  slots = result;
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2 + cam.x;
  const cy = H / 2 + cam.y;

  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#4aa3df');
  sky.addColorStop(0.6, '#8fd3ff');
  sky.addColorStop(1, '#c9ecff');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(cam.angle);
  ctx.scale(cam.zoom, cam.zoom);

  const groundW = 2000, groundH = 1000;
  ctx.fillStyle = '#4caf50';
  ctx.beginPath();
  ctx.moveTo(0, -groundH / 2);
  ctx.lineTo(groundW / 2, 0);
  ctx.lineTo(0, groundH / 2);
  ctx.lineTo(-groundW / 2, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#2196f3';
  ctx.beginPath();
  ctx.ellipse(180, 80, 220, 50, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9e9e9e';
  ctx.fillRect(140, 40, 120, 12);
  ctx.fillStyle = '#757575';
  ctx.fillRect(140, 40, 120, 3);

  const roadLvl = state.levels.road || 0;
  const roadColor = roadLvl >= 3 ? '#424242' : roadLvl >= 1 ? '#8d6e63' : '#a1887f';
  const roadWidth = roadLvl >= 3 ? 1.2 : 0.9;
  ctx.strokeStyle = roadColor;
  ctx.lineWidth = roadWidth * TILE_W / 2;
  ctx.beginPath();
  ctx.moveTo(-12 * TILE_W / 2, 0); ctx.lineTo(12 * TILE_W / 2, 0);
  ctx.moveTo(0, -12 * TILE_H / 2); ctx.lineTo(0, 12 * TILE_H / 2);
  ctx.stroke();

  if (roadLvl >= 2) {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(-12 * TILE_W / 2, 0); ctx.lineTo(12 * TILE_W / 2, 0);
    ctx.moveTo(0, -12 * TILE_H / 2); ctx.lineTo(0, 12 * TILE_H / 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  for (let i = -6; i <= 6; i += 2) {
    drawLamp(i * TILE_W / 2, -TILE_H);
    drawLamp(i * TILE_W / 2, TILE_H);
    drawLamp(-TILE_W / 2, i * TILE_H / 2);
    drawLamp(TILE_W / 2, i * TILE_H / 2);
  }
  if (roadLvl >= 2) {
    drawBench(2 * TILE_W / 2, -1.2 * TILE_H);
    drawBench(-3 * TILE_W / 2, 1.2 * TILE_H);
    drawBench(1.2 * TILE_W / 2, 3 * TILE_H / 2);
  }

  const trees = [[-6, -4], [-5, 5], [5, -5], [6, 4], [-4, -6], [4, 6]];
  trees.forEach(([tx, ty]) => {
    const p = iso(tx, ty);
    drawTree(p.x, p.y, 10);
  });

  if (!slots) buildSlots();
  const houseLvl = state.levels.houses || 0;
  const houseCount = Math.min(6 + state.stage * 4 + Math.floor(houseLvl / 3), slots.length);
  for (let i = 0; i < houseCount; i++) {
    const s = slots[i];
    drawHouse(s.gx, s.gy, houseLvl, i % 5);
  }

  ctx.restore();
  requestAnimationFrame(draw);
}
