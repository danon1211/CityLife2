const STAGES = [
  { name: 'Посёлок', needMoney: 0, incomeMult: 1, pop: 40 },
  { name: 'Село', needMoney: 5000, incomeMult: 2, pop: 150 },
  { name: 'ПГТ', needMoney: 25000, incomeMult: 4, pop: 600 },
  { name: 'Город', needMoney: 120000, incomeMult: 8, pop: 3000 },
  { name: 'Полугосударство', needMoney: 600000, incomeMult: 16, pop: 15000 },
  { name: 'Область', needMoney: 3000000, incomeMult: 32, pop: 80000 },
  { name: 'Страна', needMoney: 15000000, incomeMult: 64, pop: 500000 }
];

const BUILDINGS = {
  houses: {
    name: 'Жильё', icon: '🏠', baseCost: 250, growth: 1.35, incomeAdd: 10, startStage: 0,
    levels: [
      'Развалюха', 'Старый сарай', 'Покосившийся домик', 'Старая халупа', 'Деревянная хижина',
      'Старенький домик', 'Домик с заплатками', 'Крестьянский домик', 'Простой домик', 'Домик с садом',
      'Аккуратный домик', 'Домик с крылечком', 'Двухэтажный домик', 'Дом с мансардой', 'Каменный дом',
      'Кирпичный дом', 'Дом с гаражом', 'Двухэтажный коттедж', 'Коттедж с балконом', 'Современный коттедж',
      'Таунхаус', 'Двухэтажный особняк', 'Трёхэтажный дом', 'Многоквартирный дом', 'Пятиэтажка',
      'Современная многоэтажка', 'Высотка', 'Небоскрёб', 'Супернебоскрёб', 'Мегаполисный ЖК'
    ]
  },
  road: { name: 'Дороги', icon: '🛣', baseCost: 300, growth: 1.5, incomeAdd: 8, startStage: 0, levels: ['Грунтовка','Гравийная дорога','Асфальт','Магистраль','Автобан','Метро + дороги'] },
  shop: { name: 'Торговля', icon: '🏪', baseCost: 350, growth: 1.6, incomeAdd: 12, startStage: 1, levels: ['Ларёк','Маленький магазин','Магазин','Супермаркет','ТЦ','Мегамолл'] },
  school: { name: 'Образование', icon: '🏫', baseCost: 600, growth: 1.6, incomeAdd: 15, startStage: 1, levels: ['Начальная школа','Школа','Средняя школа','Современная школа','Гимназия','Академия'] },
  hospital: { name: 'Медицина', icon: '🏥', baseCost: 900, growth: 1.7, incomeAdd: 20, startStage: 2, levels: ['Фельдшерский пункт','Поликлиника','Больница','Городская больница','Госпиталь','Медцентр'] },
  gov: { name: 'Госучреждения', icon: '🏛', baseCost: 1200, growth: 1.8, incomeAdd: 25, startStage: 3, levels: ['Сельсовет','Администрация','Мэрия','Правительство','Министерства','Дворец'] },
  park: { name: 'Общественные места', icon: '🌳', baseCost: 400, growth: 1.5, incomeAdd: 8, startStage: 1, levels: ['Пустырь','Сквер','Парк','Большой парк','Зона отдыха','Центральный парк'] }
};

const ENTERPRISES = {
  farm: { name: 'Ферма', icon: '🚜', baseCost: 600, incomeAdd: 30, startStage: 0 },
  factory: { name: 'Завод', icon: '🏭', baseCost: 1500, incomeAdd: 80, startStage: 2 },
  oil: { name: 'Нефть', icon: '🛢', baseCost: 2000, incomeAdd: 50, startStage: 3 },
  gas: { name: 'Газ', icon: '🔥', baseCost: 2500, incomeAdd: 60, startStage: 4 }
};

const COUNTRIES = [
  { name: 'Германия', power: 90, flag: '🇩🇪' },
  { name: 'Италия', power: 70, flag: '🇮🇹' },
  { name: 'Испания', power: 65, flag: '🇪🇸' },
  { name: 'Великобритания', power: 95, flag: '🇬🇧' },
  { name: 'Польша', power: 60, flag: '🇵🇱' },
  { name: 'Украина', power: 55, flag: '🇺🇦' },
  { name: 'Швеция', power: 50, flag: '🇸🇪' },
  { name: 'Швейцария', power: 45, flag: '🇨🇭' }
];

let state = JSON.parse(localStorage.getItem('my_state') || JSON.stringify({
  country: 'Новая Держава', stage: 0, money: 1000, population: 40, mood: 76,
  levels: { houses: 1, road: 1, shop: 0, school: 0, hospital: 0, gov: 0, park: 0 },
  enterprises: { farm: 1, factory: 0, oil: 0, gas: 0 },
  relations: {}, sound: 0.5, brightness: 1
}));

function save() { localStorage.setItem('my_state', JSON.stringify(state)); }

function formatMoney(n) {
  if (n >= 1e12) return (n / 1e12).toFixed(1) + ' трлн';
  if (n >= 1e9) return (n / 1e9).toFixed(1) + ' млрд';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + ' млн';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + ' тыс';
  return Math.floor(n).toString();
}

function getIncomePerSec() {
  const stage = STAGES[state.stage];
  let base = 10 * stage.incomeMult;
  Object.entries(state.levels).forEach(([k, lvl]) => { if (BUILDINGS[k] && lvl > 0) base += lvl * BUILDINGS[k].incomeAdd; });
  Object.entries(state.enterprises).forEach(([k, lvl]) => { if (ENTERPRISES[k] && lvl > 0) base += lvl * ENTERPRISES[k].incomeAdd; });
  base *= (state.mood / 100);
  return base;
}
