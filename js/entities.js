function drawIsoBox(gx, gy, w, d, h, colorTop, colorLeft, colorRight) {
  const p = iso(gx, gy);
  ctx.fillStyle = colorRight;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x + w * TILE_W / 2, p.y + w * TILE_H / 2);
  ctx.lineTo(p.x + w * TILE_W / 2, p.y + w * TILE_H / 2 - h);
  ctx.lineTo(p.x, p.y - h);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = colorLeft;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(p.x - d * TILE_W / 2, p.y + d * TILE_H / 2);
  ctx.lineTo(p.x - d * TILE_W / 2, p.y + d * TILE_H / 2 - h);
  ctx.lineTo(p.x, p.y - h);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = colorTop;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y - h);
  ctx.lineTo(p.x + w * TILE_W / 2, p.y + w * TILE_H / 2 - h);
  ctx.lineTo(p.x + (w - d) * TILE_W / 2, p.y + (w + d) * TILE_H / 2 - h);
  ctx.lineTo(p.x - d * TILE_W / 2, p.y + d * TILE_H / 2 - h);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fillRect(p.x - 4, p.y + 2, 8, 3);
}

function drawHouse(gx, gy, level, style = 0) {
  const p = iso(gx, gy);
  const sprite = makeHouseSprite(level);
  const scale = 2;
  const w = sprite[0].length * scale;
  const h = sprite.length * scale;
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 2, w * 0.45, h * 0.15, 0, 0, Math.PI * 2);
  ctx.fill();
  drawSprite(sprite, p.x - w / 2, p.y - h, scale);
}

function drawPublicBuilding(gx, gy, type, level) {
  const p = iso(gx, gy);
  const sprite = makePublicSprite(type, level);
  const scale = 2;
  const w = sprite[0].length * scale;
  const h = sprite.length * scale;
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 2, w * 0.45, h * 0.15, 0, 0, Math.PI * 2);
  ctx.fill();
  drawSprite(sprite, p.x - w / 2, p.y - h, scale);
}

function drawLamp(x, y) {
  ctx.fillStyle = '#333';
  ctx.fillRect(x - 1, y - 18, 2, 18);
  ctx.fillStyle = '#ffeb3b';
  ctx.beginPath(); ctx.arc(x, y - 20, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,235,59,0.2)';
  ctx.beginPath(); ctx.arc(x, y - 20, 8, 0, Math.PI * 2); ctx.fill();
}
function drawBench(x, y) {
  ctx.fillStyle = '#8d6e63';
  ctx.fillRect(x - 6, y - 2, 12, 3);
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(x - 5, y - 5, 2, 3);
  ctx.fillRect(x + 3, y - 5, 2, 3);
}
function drawTree(x, y, r) {
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, r, r * 0.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(x - 2, y - 2, 4, 10);
  ctx.fillStyle = '#2e7d32';
  ctx.beginPath(); ctx.arc(x, y - 8, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#388e3c';
  ctx.beginPath(); ctx.arc(x - r*0.3, y - 10, r*0.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1b5e20';
  ctx.beginPath(); ctx.arc(x + r*0.3, y - 6, r*0.5, 0, Math.PI * 2); ctx.fill();
}

let residents = [];
function initResidents() {
  residents = [];
  for (let i = 0; i < 20; i++) {
    const axis = Math.random() > 0.5 ? 'x' : 'y';
    const pos = Math.random() * 16 - 8;
    residents.push({
      axis,
      pos,
      target: Math.random() * 16 - 8,
      speed: 0.02 + Math.random() * 0.03,
      color: ['#ffeb3b', '#ff7043', '#42a5f5', '#ab47bc', '#66bb6a'][Math.floor(Math.random() * 5)],
      wait: Math.random() * 200
    });
  }
}
function drawResidents() {
  if (!residents.length) initResidents();
  residents.forEach(r => {
    if (r.wait > 0) { r.wait--; return; }
    if (r.axis === 'x') {
      if (Math.abs(r.pos - r.target) < 0.1) {
        r.target = Math.random() * 16 - 8;
        r.wait = Math.random() * 300;
      } else {
        r.pos += Math.sign(r.target - r.pos) * r.speed;
      }
      const p = iso(r.pos, 0);
      ctx.fillStyle = r.color;
      ctx.fillRect(p.x - 1, p.y - 4, 2, 4);
      ctx.fillStyle = '#fff';
      ctx.fillRect(p.x - 1, p.y - 6, 2, 2);
    } else {
      if (Math.abs(r.pos - r.target) < 0.1) {
        r.target = Math.random() * 16 - 8;
        r.wait = Math.random() * 300;
      } else {
        r.pos += Math.sign(r.target - r.pos) * r.speed;
      }
      const p = iso(0, r.pos);
      ctx.fillStyle = r.color;
      ctx.fillRect(p.x - 1, p.y - 4, 2, 4);
      ctx.fillStyle = '#fff';
      ctx.fillRect(p.x - 1, p.y - 6, 2, 2);
    }
  });
}
