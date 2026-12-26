function updateUI() {
  document.getElementById('countryName').textContent = state.country;
  document.getElementById('stageName').textContent = STAGES[state.stage].name;
  document.getElementById('money').textContent = formatMoney(state.money) + ' ₽';
  document.getElementById('income').textContent = '+' + formatMoney(getIncomePerSec()) + ' / сек';
  document.getElementById('population').textContent = formatMoney(state.population);
  document.getElementById('popGrowth').textContent = '+' + Math.floor(state.population * 0.002);
  document.getElementById('moodPointer').style.left = state.mood + '%';
  document.getElementById('moodPercent').textContent = state.mood + '%';
  document.getElementById('moodText').textContent = state.mood > 70 ? '😊 Довольны жизнью!' : state.mood > 40 ? '😐 Недовольны' : '😡 Злые';
  document.getElementById('devStage').textContent = `Этап ${state.stage + 1} / 7`;
  document.getElementById('devProgress').style.width = ((state.stage + 1) / 7 * 100) + '%';
}

function openModal(title, bodyHTML) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHTML;
  document.getElementById('modal').classList.add('open');
}
function closeModal() { document.getElementById('modal').classList.remove('open'); }

function openDevelopment() {
  let html = '<div class="cat-grid">';
  for (const [key, b] of Object.entries(BUILDINGS)) {
    const lvl = state.levels[key] || 0;
    const unlocked = state.stage >= b.startStage;
    const cost = Math.floor(b.baseCost * Math.pow(b.growth, lvl));
    const lvlName = b.levels[Math.min(lvl, b.levels.length - 1)];
    html += `<div class="cat-card ${unlocked ? '' : 'locked'}" onclick="${unlocked ? `upgrade('${key}')` : `alert('Откроется на этапе: ${STAGES[b.startStage].name}')`}">
      ${unlocked ? '' : '<div class="lock">🔒</div>'}
      <div class="icon">${b.icon}</div>
      <div class="name">${b.name}</div>
      <div class="lvl">${lvlName} (Ур. ${lvl})</div>
      ${unlocked ? `<div class="price">${formatMoney(cost)} ₽</div>` : `<div class="price" style="color:#888">${STAGES[b.startStage].name}</div>`}
    </div>`;
  }
  html += '</div>';
  openModal('Развитие государства', html);
}
function upgrade(key) {
  const b = BUILDINGS[key];
  const lvl = state.levels[key] || 0;
  const cost = Math.floor(b.baseCost * Math.pow(b.growth, lvl));
  if (state.money < cost) return alert('Недостаточно денег!');
  state.money -= cost; state.levels[key] = lvl + 1;
  state.mood = Math.min(100, state.mood + 2);
  save(); updateUI(); closeModal();
}
function openEnterprises() {
  let html = '';
  for (const [key, e] of Object.entries(ENTERPRISES)) {
    const lvl = state.enterprises[key] || 0;
    const unlocked = state.stage >= e.startStage;
    const cost = Math.floor(e.baseCost * Math.pow(1.6, lvl));
    html += `<div class="country-row" style="${unlocked ? '' : 'opacity:0.45'}">
      <span>${unlocked ? e.icon : '🔒'} ${e.name} (Ур. ${lvl})</span>
      ${unlocked ? `<button style="background:#ffd54f;color:#333" onclick="upEnterprise('${key}')">${formatMoney(cost)} ₽</button>` : `<span style="color:#888">${STAGES[e.startStage].name}</span>`}
    </div>`;
  }
  openModal('Предприятия', html);
}
function upEnterprise(key) {
  const e = ENTERPRISES[key]; const lvl = state.enterprises[key] || 0;
  const cost = Math.floor(e.baseCost * Math.pow(1.6, lvl));
  if (state.money < cost) return alert('Недостаточно денег!');
  state.money -= cost; state.enterprises[key] = lvl + 1;
  save(); updateUI(); closeModal();
}
function openWorld() {
  if (state.stage < 6) return alert('Мир откроется на 7-м этапе (Страна)!');
  let html = '';
  COUNTRIES.forEach(c => {
    const rel = state.relations[c.name];
    html += `<div class="country-row"><span>${c.flag} ${c.name} (сила ${c.power})</span><span>${rel === 'peace' ? '🤝 Мир' : rel === 'war' ? '⚔️ Война' : '—'} <button class="btn-peace" onclick="makePeace('${c.name}')">Мир</button> <button class="btn-war" onclick="makeWar('${c.name}', ${c.power})">Напасть</button></span></div>`;
  });
  openModal('Мировая политика', html);
}
function makePeace(name) { state.relations[name] = 'peace'; state.mood = Math.min(100, state.mood + 5); save(); updateUI(); closeModal(); }
function makeWar(name, power) {
  const myPower = 10 + state.stage * 15 + Object.values(state.levels).reduce((a, b) => a + b, 0) * 2;
  if (myPower > power) { state.relations[name] = 'war'; state.money += power * 100; alert(`Победа! Захвачено ${name}, +${power * 100} ₽`); }
  else { state.money = Math.floor(state.money * 0.7); alert(`Поражение! Сила ${myPower} < ${power}. Потеряно 30% денег.`); }
  save(); updateUI(); closeModal();
}
function openStats() {
  openModal('Статистика', `
    <div class="country-row"><span>Население</span><span>${formatMoney(state.population)}</span></div>
    <div class="country-row"><span>Настроение</span><span>${state.mood}%</span></div>
    <div class="country-row"><span>Доход/сек</span><span>${formatMoney(getIncomePerSec())} ₽</span></div>
    <div class="country-row"><span>Этап</span><span>${STAGES[state.stage].name}</span></div>
    <div class="country-row"><span>Следующий этап</span><span>${STAGES[state.stage + 1] ? STAGES[state.stage + 1].name + ' (' + formatMoney(STAGES[state.stage + 1].needMoney) + ' ₽)' : 'Максимум'}</span></div>
  `);
}
function renameCountry() { const name = prompt('Название страны:', state.country); if (name) { state.country = name.slice(0, 20); save(); updateUI(); } }
function openSettings() {
  openModal('Настройки', `
    <div class="settings-row"><span>Громкость</span><input type="range" min="0" max="1" step="0.1" value="${state.sound}" onchange="state.sound=this.value;save()"></div>
    <div class="settings-row"><span>Яркость</span><input type="range" min="0.5" max="1.5" step="0.1" value="${state.brightness}" onchange="state.brightness=this.value;save();applyBrightness()"></div>
    <div class="settings-row"><span>Язык</span><select onchange="alert('Язык сохранён (демо)')"><option>Русский</option><option>English</option></select></div>
  `);
}
function applyBrightness() { document.getElementById('scene').style.filter = `brightness(${state.brightness})`; }
