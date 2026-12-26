const tg = window.Telegram.WebApp;
if (tg && tg.expand) tg.expand();

setInterval(() => {
  const inc = getIncomePerSec();
  state.money += inc / 10;
  state.population += (state.population * 0.0001) + 0.01;
  const next = STAGES[state.stage + 1];
  if (next && state.money >= next.needMoney) { state.stage++; state.mood = Math.min(100, state.mood + 5); }
  save(); updateUI();
}, 100);

draw();
applyBrightness();
updateUI();
