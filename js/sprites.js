const PAL = {
  '.': null,
  'W': '#f5f5dc', 'w': '#e0e0e0', 'd': '#bcaaa4',
  'R': '#c62828', 'B': '#1565c0', 'G': '#4e342e', 'K': '#5d4037',
  'S': '#90caf9', 'D': '#6d4c41', 'X': '#1b1b1b',
  'T': '#263238', 'L': '#80deea', 'A': '#ffeb3b',
  'C': '#e53935', 'H': '#43a047', 'P': '#8e24aa', 'Y': '#fbc02d',
  'O': '#ef6c00', 'M': '#6d4c41', 'N': '#795548',
  '1': '#b0bec5', '2': '#cfd8dc', '3': '#90a4ae'
};

function drawSprite(sprite, x, y, scale) {
  for (let r = 0; r < sprite.length; r++) {
    const row = sprite[r];
    for (let c = 0; c < row.length; c++) {
      const col = PAL[row[c]];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
    }
  }
}

// Изометрический дом (объёмный)
function drawIsoHouse(gx, gy, level, style = 0) {
  const p = iso(gx, gy);
  const lvl = Math.min(level, 29);
  const era = lvl < 5 ? 'ruin' : lvl < 10 ? 'old' : lvl < 15 ? 'village' : lvl < 20 ? 'cottage' : lvl < 25 ? 'multi' : 'sky';

  const floors = 1 + Math.floor(lvl / 3);
  const baseW = 28, baseH = 14;
  const floorH = era === 'sky' ? 14 : era === 'multi' ? 12 : 10;
  const totalH = floors * floorH + 14;

  const wallL = era === 'ruin' ? '#8d6e63' : era === 'old' ? '#a1887f' : era === 'village' ? '#f5f5dc' : era === 'cottage' ? '#e0e0e0' : era === 'multi' ? '#cfd8dc' : '#263238';
  const wallR = era === 'ruin' ? '#6d4c41' : era === 'old' ? '#8d6e63' : era === 'village' ? '#d7ccc8' : era === 'cottage' ? '#bdbdbd' : era === 'multi' ? '#b0bec5' : '#37474f';
  const roofColors = era === 'ruin' ? ['#4e342e'] : era === 'sky' ? ['#263238'] : ['#c62828','#1565c0','#4e342e','#6a1b9a','#ef6c00'];
  const roof = roofColors[style % roofColors.length];
  const winColor = era === 'ruin' ? '#1b1b1b' : era === 'sky' ? '#80deea' : '#90caf9';

  // Тень
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 4, baseW * 0.9, baseH * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Левая стена
  ctx.fillStyle = wallL;
  ctx.beginPath();
  ctx.moveTo(p.x - baseW, p.y);
  ctx.lineTo(p.x, p.y + baseH);
  ctx.lineTo(p.x, p.y + baseH - totalH);
  ctx.lineTo(p.x - baseW, p.y - totalH);
  ctx.closePath(); ctx.fill();

  // Правая стена
  ctx.fillStyle = wallR;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + baseH);
  ctx.lineTo(p.x + baseW, p.y);
  ctx.lineTo(p.x + baseW, p.y - totalH);
  ctx.lineTo(p.x, p.y + baseH - totalH);
  ctx.closePath(); ctx.fill();

  // Крыша
  if (era !== 'sky') {
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(p.x - baseW - 6, p.y - totalH);
    ctx.lineTo(p.x, p.y + baseH - totalH - 8);
    ctx.lineTo(p.x + baseW + 6, p.y - totalH);
    ctx.lineTo(p.x, p.y - totalH - 16);
    ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = '#263238';
    ctx.beginPath();
    ctx.moveTo(p.x - baseW, p.y - totalH);
    ctx.lineTo(p.x, p.y + baseH - totalH);
    ctx.lineTo(p.x + baseW, p.y - totalH);
    ctx.lineTo(p.x, p.y - totalH - baseH);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(p.x, p.y - totalH); ctx.lineTo(p.x, p.y - totalH - 24); ctx.stroke();
    ctx.fillStyle = '#ff4d4d';
    ctx.beginPath(); ctx.arc(p.x, p.y - totalH - 24, 2, 0, Math.PI * 2); ctx.fill();
  }

  // Окна (левая стена)
  for (let f = 0; f < Math.min(floors, 10); f++) {
    const wy = p.y - totalH + 8 + f * floorH;
    ctx.fillStyle = winColor;
    ctx.fillRect(p.x - baseW + 6, wy, 6, 5);
    ctx.fillRect(p.x - baseW + 16, wy, 6, 5);
    if (era === 'ruin') {
      ctx.fillStyle = '#1b1b1b';
      ctx.fillRect(p.x - baseW + 6, wy, 6, 5);
    }
  }

  // Окна (правая стена)
  for (let f = 0; f < Math.min(floors, 10); f++) {
    const wy = p.y - totalH + 8 + f * floorH;
    ctx.fillStyle = winColor;
    ctx.fillRect(p.x + 4, wy, 6, 5);
    ctx.fillRect(p.x + 14, wy, 6, 5);
  }

  // Дверь
  if (era !== 'sky') {
    ctx.fillStyle = era === 'ruin' ? '#3e2723' : '#6d4c41';
    ctx.fillRect(p.x - 4, p.y - 4, 8, 8);
    ctx.fillStyle = '#ffeb3b';
    ctx.fillRect(p.x + 2, p.y - 1, 1, 1);
  }

  // Балконы
  if (era === 'cottage' || era === 'multi') {
    ctx.fillStyle = '#8d6e63';
    for (let f = 1; f < Math.min(floors, 4); f++) {
      const wy = p.y - totalH + 8 + f * floorH + 6;
      ctx.fillRect(p.x - baseW + 4, wy, 20, 2);
    }
  }

  // Трещины у развалюх
  if (era === 'ruin') {
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p.x - baseW + 8, p.y - totalH + 4);
    ctx.lineTo(p.x - baseW + 12, p.y - totalH + 14);
    ctx.stroke();
  }
}

// Общественное здание (изометрия)
function drawIsoPublic(gx, gy, type, level) {
  const p = iso(gx, gy);
  const lvl = Math.min(level, 5);
  const baseW = 32 + lvl * 4, baseH = 16 + lvl * 2;
  const totalH = 30 + lvl * 8;

  let wallL = '#f5f5dc', wallR = '#d7ccc8', roof = '#c62828';
  if (type === 'hospital') { wallL = '#fff'; wallR = '#e0e0e0'; roof = '#e53935'; }
  if (type === 'school') { wallL = '#f5f5dc'; wallR = '#d7ccc8'; roof = '#1565c0'; }
  if (type === 'shop') { wallL = '#fff'; wallR = '#e0e0e0'; roof = '#c62828'; }
  if (type === 'gov') { wallL = '#f5f5dc'; wallR = '#d7ccc8'; roof = '#8e24aa'; }
  if (type === 'park') { wallL = '#4caf50'; wallR = '#388e3c'; roof = '#2e7d32'; }

  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 4, baseW, baseH * 0.7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Левая стена
  ctx.fillStyle = wallL;
  ctx.beginPath();
  ctx.moveTo(p.x - baseW, p.y);
  ctx.lineTo(p.x, p.y + baseH);
  ctx.lineTo(p.x, p.y + baseH - totalH);
  ctx.lineTo(p.x - baseW, p.y - totalH);
  ctx.closePath(); ctx.fill();

  // Правая стена
  ctx.fillStyle = wallR;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + baseH);
  ctx.lineTo(p.x + baseW, p.y);
  ctx.lineTo(p.x + baseW, p.y - totalH);
  ctx.lineTo(p.x, p.y + baseH - totalH);
  ctx.closePath(); ctx.fill();

  // Крыша
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(p.x - baseW - 6, p.y - totalH);
  ctx.lineTo(p.x, p.y + baseH - totalH - 8);
  ctx.lineTo(p.x + baseW + 6, p.y - totalH);
  ctx.lineTo(p.x, p.y - totalH - 14);
  ctx.closePath(); ctx.fill();

  // Окна
  const floors = 1 + lvl;
  for (let f = 0; f < floors; f++) {
    const wy = p.y - totalH + 8 + f * 10;
    ctx.fillStyle = '#90caf9';
    ctx.fillRect(p.x - baseW + 8, wy, 8, 6);
    ctx.fillRect(p.x - baseW + 22, wy, 8, 6);
    ctx.fillRect(p.x + 8, wy, 8, 6);
    ctx.fillRect(p.x + 22, wy, 8, 6);
  }

  // Дверь
  ctx.fillStyle = '#6d4c41';
  ctx.fillRect(p.x - 6, p.y - 6, 12, 10);

  // Особые детали
  if (type === 'hospital') {
    ctx.fillStyle = '#e53935';
    ctx.fillRect(p.x - 12, p.y - totalH - 8, 4, 12);
    ctx.fillRect(p.x - 16, p.y - totalH - 4, 12, 4);
  }
  if (type === 'shop') {
    ctx.fillStyle = '#ffeb3b';
    ctx.fillRect(p.x - 10, p.y - totalH - 4, 20, 6);
  }
  if (type === 'gov') {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(p.x - 16 + i * 10, p.y - 16, 3, 16);
    }
  }
  if (type === 'park') {
    ctx.fillStyle = '#1b5e20';
    ctx.beginPath(); ctx.arc(p.x - 10, p.y - 20, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(p.x + 10, p.y - 24, 8, 0, Math.PI * 2); ctx.fill();
  }
}
