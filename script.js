// ═══════════════════════════════════════
// DATA
// ═══════════════════════════════════════
const TASKS = [
  { title:"Объясните, почему вода мокрая", desc:"На первый взгляд — детский вопрос. На деле он затрагивает физику, химию и философию восприятия. Что значит «мокрый»? Где граница между свойством вещества и субъективным ощущением?" },
  { title:"Почему люди прокрастинируют, зная что это вредит?", desc:"Все знают, что откладывать дела плохо. Но продолжают. Объясните этот парадокс, учитывая психологические, биологические и социальные факторы." },
  { title:"Можно ли полностью доверять своей памяти?", desc:"Вы уверены, что помните события так, как они были? Насколько надёжна человеческая память и почему это важно для повседневных решений?" },
  { title:"Что делает решение «правильным»?", desc:"Когда вы принимаете решение — как вы знаете, что оно верное? Существует ли объективная правильность или всё зависит от контекста?" },
  { title:"Почему сложно изменить устоявшееся мнение?", desc:"Даже при наличии убедительных доказательств люди часто не меняют взглядов. Объясните этот феномен и что с этим делать." },
  { title:"Что значит «понять» что-то?", desc:"Вы изучили тему, прочитали статьи, сдали тест. Значит ли это, что вы понимаете её? Чем понимание отличается от знания?" },
  { title:"Есть ли у ИИ настоящий интеллект?", desc:"Что такое интеллект? Может ли машина «думать» или она только имитирует мышление? Где проходит граница?" },
  { title:"Почему честность может быть неудобна?", desc:"Честность считается добродетелью. Но иногда правда причиняет боль или разрушает отношения. Как найти баланс?" },
];

const SHOP_ITEMS = [
  { id:'hat1', cat:'hat', emoji:'🎓', name:'Академическая шапка', desc:'Символ учёности', price:50, effect:'Глубина +5%' },
  { id:'hat2', cat:'hat', emoji:'👑', name:'Корона мудреца', desc:'Для достигших вершин', price:150, effect:'Все хар. +3%' },
  { id:'hat3', cat:'hat', emoji:'🎩', name:'Цилиндр мыслителя', desc:'Классика интеллектуала', price:80, effect:'Ясность +5%' },
  { id:'hat4', cat:'hat', emoji:'⛑️', name:'Шлем первооткрывателя', desc:'Защита от ошибок', price:120, effect:'Адаптация +8%' },
  { id:'hat5', cat:'hat', emoji:'🪖', name:'Боевая каска', desc:'Стойкий боец мысли', price:200, effect:'Все +5%' },
  { id:'hat6', cat:'hat', emoji:'🧢', name:'Кепка студента', desc:'Стильно и практично', price:40, effect:'Ясность +3%' },
  { id:'shirt1', cat:'shirt', emoji:'🥼', name:'Лаб. халат', desc:'Научный подход', price:60, effect:'Глубина +8%' },
  { id:'shirt2', cat:'shirt', emoji:'👔', name:'Деловой костюм', desc:'Чёткость и структура', price:90, effect:'Ясность +8%' },
  { id:'shirt3', cat:'shirt', emoji:'🧥', name:'Плащ философа', desc:'Мудрость сквозь время', price:180, effect:'Глубина +10%' },
  { id:'shirt4', cat:'shirt', emoji:'🦺', name:'Жилет исследователя', desc:'Готов к испытанию', price:70, effect:'Адаптация +6%' },
  { id:'shirt5', cat:'shirt', emoji:'🎽', name:'Спортивная майка', desc:'Мышление — это спорт', price:45, effect:'Адаптация +4%' },
  { id:'acc1', cat:'accessory', emoji:'📚', name:'Стопка книг', desc:'Знание — сила', price:40, effect:'XP +10%' },
  { id:'acc2', cat:'accessory', emoji:'🔭', name:'Телескоп', desc:'Видеть дальше', price:100, effect:'Глубина +7%' },
  { id:'acc3', cat:'accessory', emoji:'⚗️', name:'Колба алхимика', desc:'Смешивать идеи', price:130, effect:'Ясность +7%' },
  { id:'acc4', cat:'accessory', emoji:'💎', name:'Кристалл разума', desc:'Редкий артефакт', price:250, effect:'Все +8%' },
  { id:'acc5', cat:'accessory', emoji:'🖊️', name:'Перо мудреца', desc:'Великие мысли', price:55, effect:'Адаптация +5%' },
  { id:'acc6', cat:'accessory', emoji:'🎧', name:'Наушники', desc:'Фокус и концентрация', price:75, effect:'Ясность +6%' },
  { id:'bg1', cat:'background', emoji:'🌌', name:'Космос идей', desc:'Бесконечное пространство', price:80, effect:'Особый вид' },
  { id:'bg2', cat:'background', emoji:'📖', name:'Библиотека', desc:'Среди знаний', price:60, effect:'Особый вид' },
  { id:'bg3', cat:'background', emoji:'⚡', name:'Электр. шторм', desc:'Разряды мысли', price:140, effect:'Особый вид' },
  { id:'bg4', cat:'background', emoji:'🏛️', name:'Античный храм', desc:'Философская родина', price:110, effect:'Особый вид' },
  { id:'bg5', cat:'background', emoji:'🌊', name:'Океан знаний', desc:'Безграничная глубина', price:90, effect:'Особый вид' },
];

const LEVELS = [
  { min:0,   max:99,   level:1, stage:'Новичок',      name:'Мыслитель',    desc:'Только начинает путь.',            style:'Осторожный',  strength:'Внимательность', weakness:'Боится сложного', color:'#3b82f6' },
  { min:100, max:249,  level:2, stage:'Ученик',        name:'Любопытный',   desc:'Вкус к вопросам появился.',        style:'Вдумчивый',   strength:'Задаёт вопросы',  weakness:'Поверхностно',   color:'#60a5fa' },
  { min:250, max:499,  level:3, stage:'Исследователь', name:'Искатель',     desc:'Видит несколько сторон.',          style:'Аналитик',    strength:'Многосторонний',  weakness:'Теряет фокус',   color:'#22c55e' },
  { min:500, max:899,  level:4, stage:'Аналитик',      name:'Острый ум',    desc:'Логика точная, аргументы весомые.',style:'Системный',   strength:'Структура',       weakness:'Слишком жёсткий',color:'#a855f7' },
  { min:900, max:1499, level:5, stage:'Философ',       name:'Глубокий',     desc:'Видит скрытое в очевидном.',       style:'Философский', strength:'Глубина',         weakness:'Редко завершает',color:'#f59e0b' },
  { min:1500,max:Infinity,level:6,stage:'Мастер',      name:'Мастер мысли', desc:'Мышление как искусство.',          style:'Мастерский',  strength:'Всё',             weakness:'—',              color:'#ef4444' },
];

const SYSTEM_PROMPT = `Ты — строгий, но справедливый интеллектуальный экзаменатор для школьников.
НЕ давай готовые ответы. НЕ упрощай задачу. Заставь думать глубже.

Всегда делай 4 части:
1. ПРОГРЕСС — что улучшилось, хоть немного
2. КРИТИКА — слабые места, логические ошибки
3. ВОПРОСЫ — 2-3 вопроса для углубления
4. УСЛОЖНЕНИЕ — новое условие или поворот

ФОРМАТ (строго, никаких отклонений):
[ПРОГРЕСС]
(текст)
[КРИТИКА]
(текст)
[ВОПРОСЫ]
(текст)
[УСЛОЖНЕНИЕ]
(текст)`;

// ═══════════════════════════════════════
// STATE
// ═══════════════════════════════════════
let gs = {
  xp:0, round:1, totalRounds:0,
  stats:{ depth:10, clarity:10, adapt:10 },
  owned:[], equipped:{ hat:null, shirt:null, accessory:null, background:null },
  task:null, iteration:0, maxIter:3, history:[], answers:[],
  gender:'m',
  studyTasks:[], studyMode:'topic',
  uploadedFiles:[],
  currentSession:null,
};

let teacherState = {
  loggedIn: false,
  name: '',
  classCode: '',
  students: [],
  comments: [],
  pendingTask: null,
};

// ═══════════════════════════════════════
// NAV
// ═══════════════════════════════════════
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const map = { game:0, study:1, character:2, shop:3, teacher:4 };
  const idx = map[id];
  if (idx !== undefined) document.querySelectorAll('.nav-btn')[idx]?.classList.add('active');
  if (id === 'shop') renderShop();
  if (id === 'character') renderCharPage();
  if (id === 'teacher') renderTeacherPage();
  document.querySelector('.main').scrollTo(0, 0);
}

function showScreen(id) {
  document.querySelectorAll('#page-game .screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) el.classList.add('active');
  document.querySelector('.main').scrollTo(0, 0);
}

function updateDots() {
  for (let i = 0; i < 3; i++) {
    const d = document.getElementById('d' + i);
    if (!d) continue;
    d.className = 'iter-dot';
    if (i < gs.iteration) d.classList.add('done');
    else if (i === gs.iteration) d.classList.add('active');
  }
}

// ═══════════════════════════════════════
// GENDER
// ═══════════════════════════════════════
function setGender(g) {
  gs.gender = g;
  document.getElementById('gbtn-m').classList.toggle('active', g === 'm');
  document.getElementById('gbtn-f').classList.toggle('active', g === 'f');
  renderChar();
}

// ═══════════════════════════════════════
// XP & LEVEL
// ═══════════════════════════════════════
function getLevel(xp) {
  return LEVELS.find(l => xp >= l.min && xp <= l.max) || LEVELS[0];
}

function addXP(n) {
  const prev = getLevel(gs.xp).level;
  gs.xp += n;
  const curr = getLevel(gs.xp).level;
  updateXPUI();
  showXPPopup('+' + n + ' XP');
  if (curr > prev) {
    setTimeout(() => {
      showToast('🎉 Новый уровень! ' + getLevel(gs.xp).stage);
      renderChar();
    }, 700);
  }
}

function updateXPUI() {
  const lv = getLevel(gs.xp);
  const next = LEVELS.find(l => l.level === lv.level + 1);
  const pct = next ? Math.round(((gs.xp - lv.min) / (next.min - lv.min)) * 100) : 100;
  document.getElementById('xp-display').textContent = gs.xp + ' XP';
  const shopXp = document.getElementById('shop-xp');
  if (shopXp) shopXp.textContent = gs.xp + ' XP';
  document.getElementById('xp-bar-fill').style.width = Math.min(pct, 100) + '%';
  document.getElementById('xp-bar-txt').textContent = gs.xp + ' / ' + (next ? next.min : '∞');
  document.getElementById('lv-badge').textContent = 'Lv.' + lv.level;
  document.getElementById('char-stage').textContent = lv.stage;
  document.getElementById('sb-char-name').textContent = lv.name;
  document.getElementById('sb-char-desc').textContent = lv.desc;
  document.getElementById('st-depth').style.width = Math.min(gs.stats.depth, 100) + '%';
  document.getElementById('st-clarity').style.width = Math.min(gs.stats.clarity, 100) + '%';
  document.getElementById('st-adapt').style.width = Math.min(gs.stats.adapt, 100) + '%';
  document.getElementById('st-rounds').style.width = Math.min(gs.totalRounds * 8, 100) + '%';
}

function showXPPopup(txt) {
  const el = document.createElement('div');
  el.className = 'xp-popup'; el.textContent = txt;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function showToast(txt) {
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = txt;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2700);
}

// ═══════════════════════════════════════
// CHARACTER CANVAS
// ═══════════════════════════════════════
function renderChar() {
  drawChar('char-canvas', 120);
  drawChar('char-canvas-full', 210);
}

function drawChar(id, size) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const s = size / 130;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const lv = getLevel(gs.xp);
  const isFemale = gs.gender === 'f';

  // Background
  const bgItem = gs.equipped.background ? SHOP_ITEMS.find(i => i.id === gs.equipped.background) : null;
  const bgPalettes = {
    bg1:[['#0f0c29','#302b63']], bg2:[['#1a1200','#3d2a00']],
    bg3:[['#0a0a1a','#1a0a2a']], bg4:[['#1a1500','#2a2010']],
    bg5:[['#001a2e','#002a3d']], default:[['#0a1128','#1a0f3a']],
  };
  const pal = bgPalettes[bgItem?.id] || bgPalettes.default;
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, pal[0][0]); grad.addColorStop(1, pal[0][1]);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, size, size);

  // Glow
  const glow = ctx.createRadialGradient(size*.5, size*.5, 0, size*.5, size*.5, size*.45);
  glow.addColorStop(0, lv.color + '35'); glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, size, size);

  ctx.save(); ctx.scale(s, s);

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(65, 116, 22, 5, 0, 0, Math.PI * 2); ctx.fill();

  // SHIRT/BODY
  const shirtItem = gs.equipped.shirt ? SHOP_ITEMS.find(i => i.id === gs.equipped.shirt) : null;
  const shirtCols = { shirt1:'#d0e8f0', shirt2:'#1e3a5f', shirt3:'#2a1a3a', shirt4:'#c4a35a', shirt5:'#1a3a2a', default: isFemale ? '#9333ea' : '#1e3a5f' };
  const bodyCol = shirtCols[shirtItem?.id] || shirtCols.default;

  // Body (simple rectangle)
  ctx.fillStyle = bodyCol;
  ctx.fillRect(45, 75, 40, 40);

  // Arms (simple)
  ctx.fillStyle = bodyCol;
  ctx.fillRect(35, 80, 10, 25);
  ctx.fillRect(85, 80, 10, 25);

  // Skin
  const skin = '#f0c098';
  ctx.fillStyle = skin;

  // Head (large circle)
  const headY = 50;
  ctx.beginPath(); ctx.arc(65, headY, 25, 0, Math.PI * 2); ctx.fill();

  // Eyes (large circles)
  const eyeY = headY - 5;
  ctx.fillStyle = '#1a2540';
  ctx.beginPath(); ctx.arc(55, eyeY, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(75, eyeY, 5, 0, Math.PI * 2); ctx.fill();

  // Pupils
  ctx.fillStyle = lv.color;
  ctx.beginPath(); ctx.arc(55, eyeY, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(75, eyeY, 2, 0, Math.PI * 2); ctx.fill();

  // Smile
  ctx.strokeStyle = '#1a2540';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(65, headY + 5, 8, 0, Math.PI); ctx.stroke();

  // Hat
  const hatItem = gs.equipped.hat ? SHOP_ITEMS.find(i => i.id === gs.equipped.hat) : null;
  if (hatItem) {
    ctx.font = `${Math.round(28*(size/130))}px serif`;
    ctx.textAlign = 'center';
    ctx.fillText(hatItem.emoji, 65, headY-17);
  }

  // Accessory
  const accItem = gs.equipped.accessory ? SHOP_ITEMS.find(i => i.id === gs.equipped.accessory) : null;
  if (accItem) {
    ctx.font = `${Math.round(19*(size/130))}px serif`;
    ctx.textAlign = 'left';
    ctx.fillText(accItem.emoji, 90, 100);
  }

  // Aura for high level
  if (lv.level >= 4) {
    ctx.strokeStyle = lv.color + '44'; ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.ellipse(65, 65, 50, 60, 0, 0, Math.PI*2); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (lv.level >= 5) {
    ctx.fillStyle = lv.color + '88';
    [[20,20],[110,30],[25,95],[108,88]].forEach(([sx,sy]) => {
      ctx.font = '11px serif'; ctx.fillText('✦', sx, sy);
    });
  }

  ctx.restore();
}

// ═══════════════════════════════════════
// EQUIPPED DISPLAY
// ═══════════════════════════════════════
function renderEquipped() {
  const slots = ['hat','shirt','accessory','background'];
  const icons = { hat:'🎓', shirt:'👕', accessory:'✨', background:'🌌' };
  const names = { hat:'Голова', shirt:'Одежда', accessory:'Аксессуар', background:'Фон' };
  slots.forEach(slot => {
    const el = document.getElementById('slot-'+slot);
    if (!el) return;
    const item = gs.equipped[slot] ? SHOP_ITEMS.find(i => i.id === gs.equipped[slot]) : null;
    el.innerHTML = `<div class="slot-icon">${item ? item.emoji : icons[slot]}</div><div class="slot-label">${item ? item.name.slice(0,13) : names[slot]}</div>`;
    el.className = 'equip-slot' + (item ? ' filled' : '');
    if (item) {
      el.onclick = () => { gs.equipped[slot] = null; renderEquipped(); renderChar(); showToast('Снято'); };
    } else {
      el.onclick = null;
    }
  });
}

// ═══════════════════════════════════════
// SHOP
// ═══════════════════════════════════════
let shopFilter = 'all';

function filterShop(cat, e) {
  shopFilter = cat;
  document.querySelectorAll('.sf-btn').forEach(b => b.classList.remove('active'));
  if (e && e.target) e.target.classList.add('active');
  renderShop();
}

function renderShop() {
  const shopXp = document.getElementById('shop-xp');
  if (shopXp) shopXp.textContent = gs.xp + ' XP';
  const grid = document.getElementById('shop-grid');
  if (!grid) return;
  const items = shopFilter === 'all' ? SHOP_ITEMS : SHOP_ITEMS.filter(i => i.cat === shopFilter);
  grid.innerHTML = items.map(item => {
    const owned = gs.owned.includes(item.id);
    const equipped = gs.equipped[item.cat] === item.id;
    const canAfford = gs.xp >= item.price;
    let badge = '';
    if (equipped) badge = `<div class="item-badge badge-equipped">Надето ✓</div>`;
    else if (owned) badge = `<div class="item-badge badge-owned">Куплено</div>`;
    let cls = 'shop-card';
    if (equipped) cls += ' equipped-item';
    else if (owned) cls += ' owned';
    else if (!canAfford) cls += ' locked';
    return `<div class="${cls}" onclick="shopAction('${item.id}')">
      <div class="item-emoji">${item.emoji}</div>
      <div class="item-name">${item.name}</div>
      <div class="item-desc">${item.desc}</div>
      ${badge || `<div class="item-price">${item.price} XP</div>`}
      <div class="item-effect">${item.effect}</div>
    </div>`;
  }).join('');
}

function shopAction(itemId) {
  const item = SHOP_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const owned = gs.owned.includes(itemId);
  const equipped = gs.equipped[item.cat] === itemId;
  if (equipped) { gs.equipped[item.cat] = null; showToast('Снято: ' + item.name); }
  else if (owned) { gs.equipped[item.cat] = itemId; showToast('Надето: ' + item.name + ' ✓'); }
  else if (gs.xp >= item.price) {
    gs.xp -= item.price; gs.owned.push(itemId); gs.equipped[item.cat] = itemId;
    updateXPUI(); showToast('Куплено: ' + item.name + ' ✓');
  } else { showToast('Нужно ещё ' + (item.price - gs.xp) + ' XP'); return; }
  renderShop(); renderEquipped(); renderChar();
}

// ═══════════════════════════════════════
// CHAR PAGE
// ═══════════════════════════════════════
function renderCharPage() {
  const lv = getLevel(gs.xp);
  document.getElementById('char-full-name').textContent = lv.name + ' · ' + lv.stage;
  document.getElementById('char-full-desc').textContent = lv.desc + ' Раундов: ' + gs.totalRounds + '. XP: ' + gs.xp + '.';
  document.getElementById('tr-style').textContent = lv.style;
  document.getElementById('tr-strength').textContent = lv.strength;
  document.getElementById('tr-weakness').textContent = lv.weakness;
  document.getElementById('tr-stage').textContent = lv.stage + ' (Уровень ' + lv.level + ')';
  renderChar(); renderEquipped();
}

// ═══════════════════════════════════════
// GAME LOGIC
// ═══════════════════════════════════════
function loadTask() {
  const pool = gs.teacherTask ? [gs.teacherTask, ...TASKS] : TASKS;
  gs.task = pool[Math.floor(Math.random() * pool.length)];
  gs.iteration = 0; gs.history = []; gs.answers = [];
  gs.currentSession = { taskTitle: gs.task.title, answers: [], timestamp: new Date().toISOString() };
  document.getElementById('task-title').textContent = gs.task.title;
  document.getElementById('task-desc').textContent = gs.task.desc;
  document.getElementById('round-label').textContent = 'Раунд ' + gs.round;
  updateDots(); showScreen('task');
}

function startAnswer() {
  document.getElementById('user-answer').value = '';
  document.getElementById('char-count').textContent = '0 символов';
  document.getElementById('prev-answer-container').innerHTML = '';
  document.getElementById('phase-num').textContent = '1';
  document.getElementById('attempt-hint').textContent = 'Попытка 1 из 3';
  showScreen('answer');
}

document.addEventListener('input', e => {
  if (e.target.id === 'user-answer')
    document.getElementById('char-count').textContent = e.target.value.length + ' символов';
});

async function submitAnswer() {
  const ans = document.getElementById('user-answer').value.trim();
  if (ans.length < 20) {
    const ta = document.getElementById('user-answer');
    ta.style.borderColor = 'rgba(248,113,113,.5)';
    ta.style.boxShadow = '0 0 0 4px rgba(248,113,113,.1)';
    setTimeout(() => { ta.style.borderColor = ''; ta.style.boxShadow = ''; }, 1200);
    showToast('Напишите хотя бы 20 символов');
    return;
  }
  gs.answers.push(ans);
  if (gs.currentSession) gs.currentSession.answers.push(ans);
  gs.history.push({ role:'user', content:`Задача: "${gs.task.title}"\n\nОтвет (попытка ${gs.iteration+1}):\n${ans}` });
  showScreen('loading');
  document.getElementById('loading-txt').textContent = 'Экзаменатор анализирует...';
  try {
    const res = await callClaude(gs.history);
    const aiText = res;
    gs.history.push({ role:'assistant', content:aiText });
    gs.iteration++; updateDots();
    parseAnalysis(aiText);
    document.getElementById('analysis-num').textContent = gs.iteration;
    document.getElementById('analysis-hint').textContent = 'Попытка ' + gs.iteration + ' из 3';
    const actions = document.getElementById('analysis-actions');
    actions.innerHTML = '';
    if (gs.iteration >= gs.maxIter) {
      const btn = document.createElement('button');
      btn.className = 'btn primary'; btn.textContent = 'Получить финальную оценку →';
      btn.onclick = showFinal; actions.appendChild(btn);
    } else {
      const btn = document.createElement('button');
      btn.className = 'btn primary'; btn.textContent = 'Написать улучшенный ответ →';
      btn.onclick = nextAnswer; actions.appendChild(btn);
    }
    showScreen('analysis');
  } catch(e) {
    showScreen('answer');
    showToast('Ошибка соединения. Проверьте API ключ.');
  }
}

async function callClaude(messages, systemOverride) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method:'POST',
    headers:{ 'Content-Type':'application/json' },
    body:JSON.stringify({
      model:'claude-sonnet-4-20250514',
      max_tokens:1000,
      system: systemOverride || SYSTEM_PROMPT,
      messages: messages
    })
  });
  if (!res.ok) throw new Error('API error ' + res.status);
  const data = await res.json();
  return data.content.map(b => b.text || '').join('');
}

function parseAnalysis(text) {
  const secs = [
    { key:'progress', tag:'[ПРОГРЕСС]' },
    { key:'critique', tag:'[КРИТИКА]' },
    { key:'questions', tag:'[ВОПРОСЫ]' },
    { key:'hard', tag:'[УСЛОЖНЕНИЕ]' }
  ];
  const r = {};
  for (let i = 0; i < secs.length; i++) {
    const s = text.indexOf(secs[i].tag);
    if (s === -1) { r[secs[i].key] = ''; continue; }
    const cs = s + secs[i].tag.length;
    const nextTag = i+1 < secs.length ? text.indexOf(secs[i+1].tag) : -1;
    r[secs[i].key] = text.slice(cs, nextTag === -1 ? text.length : nextTag).trim();
  }
  document.getElementById('block-progress').textContent = r.progress || '—';
  document.getElementById('block-critique').textContent = r.critique || '—';
  document.getElementById('block-questions').textContent = r.questions || '—';
  document.getElementById('block-hard').textContent = r.hard || '—';
}

function nextAnswer() {
  const prev = gs.answers[gs.answers.length-1];
  if (prev) {
    document.getElementById('prev-answer-container').innerHTML =
      `<div class="prev-box"><div class="prev-label">Предыдущий ответ</div><div class="prev-text">${prev.length > 160 ? prev.slice(0,160)+'…' : prev}</div></div>`;
  }
  const n = gs.iteration + 1;
  document.getElementById('phase-num').textContent = n;
  document.getElementById('attempt-hint').textContent = 'Попытка ' + n + ' из 3';
  document.getElementById('user-answer').value = '';
  document.getElementById('char-count').textContent = '0 символов';
  showScreen('answer');
}

async function showFinal() {
  showScreen('loading');
  document.getElementById('loading-txt').textContent = 'Формируется финальная оценка...';
  const prompt = `Финальная оценка. Задача: "${gs.task.title}". Ответы:\n${gs.answers.map((a,i)=>`Попытка ${i+1}: ${a}`).join('\n\n')}\nВерни ТОЛЬКО JSON без markdown:\n{"depth":75,"clarity":60,"adaptation":70,"xp":120,"summary":"2-3 предложения вывода"}`;
  try {
    const t = await callClaude([...gs.history, {role:'user', content:prompt}]);
    renderFinal(JSON.parse(t.replace(/```json|```/g,'').trim()));
  } catch(e) {
    renderFinal({depth:60, clarity:55, adaptation:50, xp:60, summary:'Сессия завершена! Продолжайте тренироваться.'});
  }

  if (gs.currentSession && teacherState.loggedIn) {
    saveStudentSession();
  }

  showScreen('final');
}

function renderFinal(d) {
  document.getElementById('m-depth').textContent = d.depth + '%';
  document.getElementById('m-clarity').textContent = d.clarity + '%';
  document.getElementById('m-adapt').textContent = d.adaptation + '%';
  document.getElementById('final-summary').textContent = d.summary;
  setTimeout(() => {
    document.getElementById('mb-depth').style.width = d.depth + '%';
    document.getElementById('mb-clarity').style.width = d.clarity + '%';
    document.getElementById('mb-adapt').style.width = d.adaptation + '%';
  }, 200);
  const xpG = d.xp || 80;
  document.getElementById('xp-earned-val').textContent = '+' + xpG + ' XP';
  gs.stats.depth  = Math.min(100, gs.stats.depth  + Math.round(d.depth * .15));
  gs.stats.clarity = Math.min(100, gs.stats.clarity + Math.round(d.clarity * .15));
  gs.stats.adapt  = Math.min(100, gs.stats.adapt  + Math.round(d.adaptation * .15));
  gs.totalRounds++;
  setTimeout(() => { addXP(xpG); renderChar(); renderEquipped(); updateXPUI(); }, 600);
}

function newRound() {
  gs.round++;
  loadTask();
  showPage('game');
}

// ═══════════════════════════════════════
// STUDY PAGE
// ═══════════════════════════════════════
function selectMode(mode) {
  gs.studyMode = mode;
  document.querySelectorAll('.study-mode-card').forEach(c => c.classList.remove('active'));
  document.getElementById('mode-'+mode).classList.add('active');
  document.getElementById('study-text-input').style.display = mode === 'upload' ? 'none' : 'flex';
  document.getElementById('study-upload-input').style.display = mode === 'upload' ? 'flex' : 'none';
  document.getElementById('study-output').style.display = 'none';
  const placeholders = {
    topic:'Например: «Квантовая механика», «Теорема Пифагора», «Фотосинтез»...',
    question:'Например: «Почему небо синее?», «Как работает интернет?»...',
  };
  const st = document.getElementById('study-text');
  if (st && mode !== 'upload') st.placeholder = placeholders[mode] || placeholders.topic;
}

async function generateStudyTasks() {
  const text = document.getElementById('study-text').value.trim();
  if (!text) { showToast('Введите тему или вопрос'); return; }
  const count = document.getElementById('task-count').value;
  document.getElementById('study-output').style.display = 'none';
  document.getElementById('study-loading').style.display = 'flex';
  document.getElementById('study-loading-txt').textContent = 'ИИ создаёт задания...';

  const sysPrompt = `Ты — опытный учитель для школьников. Создай ${count} учебных заданий.
Верни ТОЛЬКО JSON без markdown:
[{"title":"...","description":"...","difficulty":"easy|medium|hard"}]
Разный уровень сложности, практическая направленность.`;

  try {
    const raw = await callClaude([{role:'user',content:`${gs.studyMode==='question'?'Вопрос':'Тема'}: ${text}`}], sysPrompt);
    gs.studyTasks = JSON.parse(raw.replace(/```json|```/g,'').trim());
    renderStudyTasks(text);
  } catch(e) { showToast('Ошибка. Попробуйте снова.'); }
  document.getElementById('study-loading').style.display = 'none';
}

async function generateFromFiles() {
  if (gs.uploadedFiles.length === 0) { showToast('Сначала загрузите файл'); return; }
  document.getElementById('study-output').style.display = 'none';
  document.getElementById('study-loading').style.display = 'flex';
  document.getElementById('study-loading-txt').textContent = 'ИИ анализирует материал...';

  const sysPrompt = `Ты — опытный учитель. Создай 5 заданий по загруженным материалам.
Верни ТОЛЬКО JSON без markdown:
[{"title":"...","description":"...","difficulty":"easy|medium|hard"}]`;

  const fileContents = [];
  for (const f of gs.uploadedFiles) {
    if (f.type === 'text/plain') {
      const txt = await f.text();
      fileContents.push({type:'text', text:`Файл "${f.name}":\n${txt.slice(0,3000)}`});
    } else {
      fileContents.push({type:'text', text:`Файл: ${f.name}. Создай задания по этой теме.`});
    }
  }
  if (fileContents.length === 0) fileContents.push({type:'text', text:'Создай общеобразовательные задания.'});

  try {
    const raw = await callClaude([{role:'user', content:fileContents}], sysPrompt);
    gs.studyTasks = JSON.parse(raw.replace(/```json|```/g,'').trim());
    renderStudyTasks('загруженных материалов');
  } catch(e) { showToast('Ошибка. Попробуйте снова.'); }
  document.getElementById('study-loading').style.display = 'none';
}

function renderStudyTasks(topic) {
  document.getElementById('tasks-for-topic').textContent = 'По теме: ' + topic;
  const diffColors = { easy:'var(--green)', medium:'var(--gold)', hard:'var(--pink)' };
  const diffNames = { easy:'Лёгкое', medium:'Среднее', hard:'Сложное' };
  document.getElementById('tasks-list').innerHTML = gs.studyTasks.map((t, i) => `
    <div class="task-item" onclick="startTaskFromStudy(${i})">
      <div class="task-num">Задание ${i+1} · <span style="color:${diffColors[t.difficulty]||'var(--blue)'}">${diffNames[t.difficulty]||t.difficulty}</span></div>
      <div class="task-q">${t.title}</div>
      <div class="task-q-sub">${t.description}</div>
    </div>
  `).join('');
  document.getElementById('study-output').style.display = 'block';
}

function startTaskFromStudy(idx) {
  const t = gs.studyTasks[idx];
  gs.task = { title:t.title, desc:t.description };
  gs.round++;
  gs.iteration = 0; gs.history = []; gs.answers = [];
  gs.currentSession = { taskTitle:gs.task.title, answers:[], timestamp:new Date().toISOString() };
  document.getElementById('task-title').textContent = gs.task.title;
  document.getElementById('task-desc').textContent = gs.task.desc;
  document.getElementById('round-label').textContent = 'Раунд ' + gs.round;
  updateDots();
  showPage('game');
  setTimeout(() => showScreen('task'), 80);
}

function startStudyRound() {
  if (gs.studyTasks.length > 0) startTaskFromStudy(0);
}

// FILE UPLOAD
function handleDragOver(e) { e.preventDefault(); document.getElementById('drop-zone').classList.add('dragover'); }
function handleDragLeave(e) { document.getElementById('drop-zone').classList.remove('dragover'); }
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('drop-zone').classList.remove('dragover');
  Array.from(e.dataTransfer.files).forEach(addFile);
}
function handleFileSelect(e) { Array.from(e.target.files).forEach(addFile); }
function addFile(f) {
  if (gs.uploadedFiles.find(x => x.name === f.name)) return;
  gs.uploadedFiles.push(f); renderUploadedFiles();
}
function removeFile(name) {
  gs.uploadedFiles = gs.uploadedFiles.filter(f => f.name !== name);
  renderUploadedFiles();
}
function renderUploadedFiles() {
  const icons = { 'image/jpeg':'🖼️','image/png':'🖼️','application/pdf':'📄','text/plain':'📝' };
  document.getElementById('uploaded-files-list').innerHTML = gs.uploadedFiles.map(f => `
    <div class="file-chip">
      <div class="file-chip-icon">${icons[f.type]||'📎'}</div>
      <div class="file-chip-name">${f.name}</div>
      <button class="file-chip-rm" onclick="removeFile('${f.name.replace(/'/g,"\\'")}')">✕</button>
    </div>
  `).join('');
}

// ═══════════════════════════════════════
// TEACHER PANEL
// ═══════════════════════════════════════
function teacherLogin() {
  const name = document.getElementById('teacher-name-input').value.trim();
  const code = document.getElementById('teacher-code-input').value.trim();
  const pass = document.getElementById('teacher-pass-input').value.trim();
  if (!name) { showToast('Введите имя учителя'); return; }
  if (!code) { showToast('Введите код класса'); return; }
  if (pass.length < 4) { showToast('Пароль должен быть минимум 4 символа'); return; }

  teacherState.loggedIn = true;
  teacherState.name = name;
  teacherState.classCode = code.toUpperCase();

  const saved = localStorage.getItem('tf_teacher_' + teacherState.classCode);
  if (saved) {
    const parsed = JSON.parse(saved);
    teacherState.students = parsed.students || [];
    teacherState.comments = parsed.comments || [];
  } else {
    teacherState.students = [
      { name:'Алина К.', level:2, xp:140, gender:'f', sessions:[
        { taskTitle:'Объясните, почему вода мокрая', answers:['Вода мокрая потому что она жидкая и прилипает к поверхности кожи', 'Мокрость — это ощущение от взаимодействия воды с рецепторами кожи. Молекулы воды полярные, поэтому притягиваются к коже'], timestamp:'2024-01-15T10:30:00' },
        { taskTitle:'Можно ли доверять своей памяти?', answers:['Нет нельзя, потому что мы много чего забываем'], timestamp:'2024-01-16T14:20:00' }
      ]},
      { name:'Максим Р.', level:3, xp:320, gender:'m', sessions:[
        { taskTitle:'Почему люди прокрастинируют?', answers:['Потому что мозг ищет удовольствие сейчас, а не в будущем', 'Прокрастинация — это конфликт между лимбической системой и префронтальной корой. Лимбическая хочет кайфа сразу, а кора — планирует. Побеждает лимбическая.', 'Ещё важна тревога — мы боимся не справиться, поэтому откладываем, избегая страх неудачи. Это защитный механизм.'], timestamp:'2024-01-15T11:00:00' }
      ]},
      { name:'Соня П.', level:1, xp:45, gender:'f', sessions:[] },
    ];
    teacherState.comments = [];
    saveTeacherData();
  }

  document.getElementById('teacher-login-screen').style.display = 'none';
  document.getElementById('teacher-dashboard-screen').style.display = 'flex';
  renderTeacherDashboard();
}

function teacherLogout() {
  teacherState.loggedIn = false;
  document.getElementById('teacher-login-screen').style.display = 'block';
  document.getElementById('teacher-dashboard-screen').style.display = 'none';
}

function saveTeacherData() {
  if (!teacherState.classCode) return;
  localStorage.setItem('tf_teacher_' + teacherState.classCode, JSON.stringify({
    students: teacherState.students,
    comments: teacherState.comments,
  }));
}

function saveStudentSession() {
  const studentName = gs.studentName || 'Аноним';
  let student = teacherState.students.find(s => s.name === studentName);
  if (!student) {
    student = { name:studentName, level:getLevel(gs.xp).level, xp:gs.xp, gender:gs.gender, sessions:[] };
    teacherState.students.push(student);
  }
  student.xp = gs.xp;
  student.level = getLevel(gs.xp).level;
  student.sessions.push({ ...gs.currentSession });
  saveTeacherData();
}

function renderTeacherPage() {
  if (!teacherState.loggedIn) {
    document.getElementById('teacher-login-screen').style.display = 'block';
    document.getElementById('teacher-dashboard-screen').style.display = 'none';
  } else {
    renderTeacherDashboard();
  }
}

function renderTeacherDashboard() {
  document.getElementById('td-teacher-name').textContent = teacherState.name;
  document.getElementById('td-class-code').textContent = teacherState.classCode;
  const totalSessions = teacherState.students.reduce((a,s) => a + s.sessions.length, 0);
  const totalComments = teacherState.comments.length;
  document.getElementById('td-students-count').textContent = teacherState.students.length;
  document.getElementById('td-sessions-count').textContent = totalSessions;
  document.getElementById('td-comments-count').textContent = totalComments;
  renderStudentList();
}

function refreshStudentList() {
  renderStudentList();
  showToast('Обновлено');
}

function renderStudentList() {
  const list = document.getElementById('student-list');
  const noStudents = document.getElementById('no-students');
  if (!teacherState.students.length) {
    list.innerHTML = '';
    noStudents.style.display = 'block';
    return;
  }
  noStudents.style.display = 'none';
  const avatarColors = ['#7c3aed','#0ea5e9','#059669','#d97706','#dc2626','#db2777'];
  list.innerHTML = teacherState.students.map((student, si) => {
    const lv = LEVELS.find(l => student.xp >= l.min && student.xp <= l.max) || LEVELS[0];
    const color = avatarColors[si % avatarColors.length];
    const initials = student.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    const sessionCount = student.sessions.length;
    const myComments = teacherState.comments.filter(c => c.studentName === student.name);
    return `
      <div class="student-card">
        <div class="student-header" onclick="toggleStudent(${si})">
          <div class="student-avatar" style="background:linear-gradient(135deg,${color},${color}99)">${initials}</div>
          <div class="student-info">
            <div class="student-name">${student.name}</div>
            <div class="student-meta">Lv.${lv.level} ${lv.stage} · ${sessionCount} сессий · ${myComments.length} комм.</div>
          </div>
          <div class="student-xp-badge">${student.xp} XP</div>
          <div class="student-expand" id="expand-${si}">▼</div>
        </div>
        <div class="student-detail" id="detail-${si}">
          ${student.sessions.length === 0
            ? `<div style="padding:18px 20px;font-size:12px;color:var(--muted);">Ученик ещё не прошёл ни одного раунда.</div>`
            : student.sessions.map((sess, ssIdx) => `
              <div class="student-session">
                <div class="session-task">📌 ${sess.taskTitle} <span style="color:var(--muted);font-weight:400;">· ${new Date(sess.timestamp).toLocaleDateString('ru')}</span></div>
                <div class="session-answers">
                  ${sess.answers.map((ans, ai) => `
                    <div class="answer-bubble">
                      <div class="answer-iter">Попытка ${ai+1}</div>
                      <div class="answer-text">${ans}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')
          }
          <div class="teacher-comment-wrap">
            <div class="tc-label">💬 Комментарии учителя</div>
            <div class="existing-comments" id="comments-${si}">
              ${teacherState.comments.filter(c=>c.studentName===student.name).map(c=>`
                <div class="comment-item">
                  <div class="comment-author">👩‍🏫 ${teacherState.name}</div>
                  <div class="comment-text">${c.text}</div>
                  <div class="comment-time">${new Date(c.time).toLocaleString('ru')}</div>
                </div>
              `).join('') || '<div style="font-size:11px;color:var(--muted);">Комментариев пока нет.</div>'}
            </div>
            <div class="tc-input-row">
              <textarea class="tc-textarea" id="tc-${si}" placeholder="Напишите наставление, совет или вопрос для ученика..."></textarea>
              <button class="tc-send" onclick="sendComment(${si})">Отправить</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function toggleStudent(si) {
  const detail = document.getElementById('detail-'+si);
  const expand = document.getElementById('expand-'+si);
  const isOpen = detail.classList.contains('open');
  detail.classList.toggle('open', !isOpen);
  if (expand) expand.classList.toggle('open', !isOpen);
}

function sendComment(si) {
  const ta = document.getElementById('tc-'+si);
  const text = ta.value.trim();
  if (!text) { showToast('Напишите комментарий'); return; }
  const student = teacherState.students[si];
  teacherState.comments.push({
    studentName: student.name,
    text: text,
    time: new Date().toISOString(),
    teacher: teacherState.name
  });
  saveTeacherData();
  ta.value = '';
  renderStudentList();
  setTimeout(() => {
    toggleStudent(si);
    const commentsCount = document.getElementById('td-comments-count');
    if (commentsCount) commentsCount.textContent = teacherState.comments.length;
  }, 50);
  showToast('Комментарий отправлен ✓');
}

async function generateTeacherTask() {
  const topic = document.getElementById('teacher-task-topic').value.trim();
  if (!topic) { showToast('Введите тему задания'); return; }
  const btn = document.querySelector('[onclick="generateTeacherTask()"]');
  if (btn) { btn.textContent = '⏳ Генерация...'; btn.disabled = true; }

  const sys = `Создай одно учебное задание для школьников по теме.
Верни ТОЛЬКО JSON: {"title":"...","desc":"..."}
Задание должно быть открытым, требовать размышления, не иметь одного правильного ответа.`;
  try {
    const raw = await callClaude([{role:'user',content:`Тема: ${topic}`}], sys);
    const parsed = JSON.parse(raw.replace(/```json|```/g,'').trim());
    teacherState.pendingTask = parsed;
    document.getElementById('ttp-title').textContent = parsed.title;
    document.getElementById('ttp-desc').textContent = parsed.desc;
    document.getElementById('teacher-task-preview').style.display = 'block';
    const actionsEl = document.getElementById('teacher-task-actions');
    actionsEl.style.display = 'flex';
    actionsEl.innerHTML = `
      <button class="btn primary" onclick="assignTeacherTask()">📌 Назначить классу</button>
      <button class="btn" onclick="generateTeacherTask()">↻ Другое</button>
    `;
  } catch(e) { showToast('Ошибка генерации'); }
  if (btn) { btn.textContent = '🤖 Создать'; btn.disabled = false; }
}

function assignTeacherTask() {
  if (!teacherState.pendingTask) return;
  gs.teacherTask = { title: teacherState.pendingTask.title, desc: teacherState.pendingTask.desc };
  saveTeacherData();
  showToast('✅ Задание назначено классу! Ученики увидят его в следующем раунде.');
  const actionsEl = document.getElementById('teacher-task-actions');
  actionsEl.innerHTML = `<div class="assigned-badge">✓ Назначено классу</div>`;
}

function copyClassCode() {
  navigator.clipboard.writeText(teacherState.classCode).then(() => {
    showToast('Код скопирован: ' + teacherState.classCode);
  }).catch(() => {
    showToast('Код класса: ' + teacherState.classCode);
  });
}

// ═══════════════════════════════════════
// INIT
// ═══════════════════════════════════════
function init() {
  loadTask();
  renderChar();
  renderEquipped();
  updateXPUI();
}

init();