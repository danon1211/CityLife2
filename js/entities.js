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
  const lvl = Math.min(level, 29);
  const era = lvl < 5 ? 'ruin' : lvl < 10 ? 'old' : lvl < 15 ? 'village' : lvl < 20 ? 'cottage' : lvl < 25 ? 'multi' : 'skyscraper';
  const floors = 1 + Math.floor(lvl / 3);
  const w = era === 'ruin' ? 1.2 : era === 'skyscraper' ? 1.8 : 1.6;
  const d = w;
  const hBase = era === 'ruin' ? 10 : era === 'skyscraper' ? 45 : 16;
  const h = hBase + floors * 6;

  const wallColorL = era === 'ruin' ? '#8d6e63' : era === 'old' ? '#a1887f' : era === 'village' ? '#d7ccc8' : '#e0e0e0';
  const wallColorR = era === 'ruin' ? '#6d4c41' : era === 'old' ? '#8d6e63' : era === 'village' ? '#bcaaa4' : '#bdbdbd';
  const roofColors = era === 'ruin' ? ['#5d4037','#4e342e'] : era === 'skyscraper' ? ['#37474f','#263238'] : ['#c62828','#1565c0','#4e342e','#6a1b9a','#ef6c00'];
  const roof = roofColors[style % roofColors.length];

  drawIsoBox(gx, gy, w, d, h, '#f5f5dc', wallColorL, wallColorR);
  const p = iso(gx, gy);

  if (era !== 'skyscraper') {
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - h - (era === 'ruin' ? 6 : 14));
    ctx.lineTo(p.x + w * TILE_W / 2, p.y + w * TILE_H / 2 - h);
    ctx.lineTo(p.x + (w - d) * TILE_W / 2, p.y + (w + d) * TILE_H / 2 - h);
    ctx.lineTo(p.x - d * TILE_W / 2, p.y + d * TILE_H / 2 - h);
    ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = '#263238';
    ctx.fillRect(p.x - 6, p.y - h - 4, 12, 4);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(p.x, p.y - h - 4); ctx.lineTo(p.x, p.y - h - 18); ctx.stroke();
  }

  const windowRows = Math.min(floors, 12);
  for (let f = 0; f < windowRows; f++) {
    const wy = p.y - h + 4 + f * 8;
    if (era === 'ruin') {
      ctx.fillStyle = '#1b1b1b';
      ctx.fillRect(p.x + 3, wy, 4, 4);
      ctx.fillRect(p.x + 9, wy, 4, 4);
    } else if (era === 'skyscraper') {
      ctx.fillStyle = '#80deea';
      ctx.fillRect(p.x + 2, wy, w * TILE_W / 2 - 4, 2);
    } else {
      ctx.fillStyle = '#90caf9';
      ctx.fillRect(p.x + 4, wy, 5, 5);
      ctx.fillRect(p.x + 10, wy, 5, 5);
    }
  }

  if (era !== 'skyscraper') {
    ctx.fillStyle = era === 'ruin' ? '#3e2723' : '#6d4c41';
    ctx.fillRect(p.x + 8, p.y - 10, 6, 10);
  }

  if (era === 'ruin' || era === 'old') {
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(p.x - 4, p.y - h * 0.5, 8, 2);
    ctx.fillRect(p.x + 2, p.y - h * 0.7, 6, 2);
  }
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
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(x - 2, y - 2, 4, 10);
  ctx.fillStyle = '#2e7d32';
  ctx.beginPath(); ctx.arc(x, y - 8, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1b5e20';
  ctx.beginPath(); ctx.arc(x - r*0.3, y - 10, r*0.5, 0, Math.PI * 2); ctx.fill();
}
