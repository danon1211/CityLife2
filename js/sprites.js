// Палитра
const PAL = {
  '.': null,
  'W': '#f5f5dc', 'w': '#d7ccc8', 'd': '#bcaaa4',
  'R': '#c62828', 'B': '#1565c0', 'G': '#4e342e', 'K': '#5d4037',
  'S': '#90caf9', 'D': '#6d4c41', 'X': '#1b1b1b',
  'T': '#263238', 'L': '#80deea', 'A': '#ffeb3b',
  'C': '#e53935', 'H': '#43a047', 'P': '#8e24aa', 'Y': '#fbc02d',
  'O': '#ef6c00', 'M': '#6d4c41', 'N': '#795548'
};

// Рисуем матрицу спрайта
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

// Генератор дома по уровню (0..29)
function makeHouseSprite(level) {
  const lvl = Math.min(level, 29);
  // эпохи
  const era = lvl < 5 ? 'ruin' : lvl < 10 ? 'old' : lvl < 15 ? 'village' : lvl < 20 ? 'cottage' : lvl < 25 ? 'multi' : 'sky';
  const floors = 1 + Math.floor(lvl / 3);
  const width = era === 'sky' ? 12 : era === 'multi' ? 10 : 8;
  const height = era === 'sky' ? 22 : era === 'multi' ? 16 : era === 'cottage' ? 12 : 10;
  const rows = [];

  const wall = era === 'ruin' ? 'w' : era === 'old' ? 'd' : era === 'village' ? 'W' : era === 'cottage' ? 'W' : era === 'multi' ? 'W' : 'T';
  const roof = era === 'ruin' ? 'K' : era === 'old' ? 'K' : era === 'village' ? 'R' : era === 'cottage' ? 'B' : era === 'multi' ? 'T' : 'T';
  const win = era === 'ruin' ? 'X' : era === 'sky' ? 'L' : 'S';

  // Верх (крыша)
  for (let r = 0; r < 2; r++) {
    let row = '';
    for (let c = 0; c < width; c++) {
      const edge = c < r || c >= width - r;
      row += edge ? '.' : roof;
    }
    rows.push(row);
  }
  // Этажи
  const bodyH = height - 2;
  for (let f = 0; f < bodyH; f++) {
    let row = '';
    for (let c = 0; c < width; c++) {
      if (c === 0 || c === width - 1) row += wall;
      else if (f % 2 === 0 && (c % 2 === 1)) row += win;
      else if (f === bodyH - 1 && c >= Math.floor(width/2)-1 && c <= Math.floor(width/2)) row += 'D';
      else row += wall;
    }
    rows.push(row);
  }
  // У небоскрёба — антенна
  if (era === 'sky') {
    rows[0] = rows[0].substring(0, Math.floor(width/2)) + 'A' + rows[0].substring(Math.floor(width/2)+1);
  }
  return rows;
}

// Генератор общественного здания (школа, больница и т.д.)
function makePublicSprite(type, level) {
  const lvl = Math.min(level, 5);
  const width = 10 + lvl * 2;
  const height = 8 + lvl * 2;
  const rows = [];
  const wall = 'W';
  const roof = type === 'hospital' ? 'C' : type === 'school' ? 'B' : type === 'shop' ? 'R' : type === 'gov' ? 'P' : type === 'park' ? 'H' : 'G';
  // крыша
  rows.push('.'.repeat(1) + roof.repeat(width - 2) + '.'.repeat(1));
  rows.push(roof.repeat(width));
  // стены с окнами
  for (let f = 0; f < height - 2; f++) {
    let row = '';
    for (let c = 0; c < width; c++) {
      if (c === 0 || c === width - 1) row += wall;
      else if (f % 2 === 0) row += 'S';
      else if (f === height - 3 && c >= Math.floor(width/2)-1 && c <= Math.floor(width/2)) row += 'D';
      else row += wall;
    }
    rows.push(row);
  }
  // знак (крест для больницы и т.п.)
  if (type === 'hospital') {
    const mid = Math.floor(width / 2);
    rows[3] = rows[3].substring(0, mid-1) + 'CC' + rows[3].substring(mid+1);
    rows[4] = rows[4].substring(0, mid) + 'C' + rows[4].substring(mid+1);
  }
  if (type === 'school') {
    rows[3] = rows[3].substring(0, 2) + 'BB' + rows[3].substring(4);
  }
  if (type === 'shop') {
    rows[3] = rows[3].substring(0, 2) + 'YY' + rows[3].substring(4);
  }
  return rows;
}

function getSpriteForLevel(level) { return makeHouseSprite(level); }
