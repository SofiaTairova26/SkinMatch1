const questions = [
  { title: 'Какой у вас тип кожи?', options: ['Нормальная', 'Сухая', 'Жирная', 'Комбинированная', 'Не знаю'] },
  { title: 'Какая проблема кожи беспокоит вас больше всего?', options: ['Сухость и шелушение', 'Жирный блеск', 'Акне и воспаления', 'Покраснения и чувствительность'] },
  { title: 'Есть ли у вас акне или регулярные высыпания?', options: ['Нет, высыпаний практически нет', 'Иногда появляются единичные прыщи', 'Высыпания появляются регулярно', 'Акне является основной проблемой кожи'] },
  { title: 'Какие высыпания встречаются у вас чаще всего?', options: ['Чёрные точки и забитые поры', 'Белые подкожные высыпания', 'Красные воспалённые прыщи', 'Глубокие и болезненные высыпания'] },
  { title: 'Насколько ваша кожа чувствительна?', options: ['Практически не чувствительная', 'Иногда появляется раздражение', 'Часто бывает покраснение или раздражение', 'Очень чувствительная, легко реагирует на косметику'] },
  { title: 'Что вы хотите получить от ухода в первую очередь?', options: ['Увлажнение', 'Уменьшение жирности и очищение пор', 'Борьбу с акне и воспалениями', 'Восстановление и успокоение кожи'] },
  { title: 'Есть ли у вас чёрные точки или расширенные поры?', options: ['Нет', 'Иногда появляются', 'Есть заметно', 'Это одна из основных проблем'] },
  { title: 'Насколько часто кожа ощущается сухой или стянутой?', options: ['Практически никогда', 'Иногда', 'Часто', 'Почти постоянно'] },
  { title: 'Бывает ли у вас раздражение после использования косметики?', options: ['Никогда', 'Редко', 'Иногда', 'Часто'] },
  { title: 'Нужен ли вам уход для профилактики возрастных изменений?', options: ['Нет, это не актуально', 'Немного интересует', 'Да, хочу профилактический уход', 'Это одна из главных целей ухода'] },
];

const priorities = {
  cleanser: ['акне', 'себоконтроль', 'чувствительность', 'очищение', 'увлажнение', 'восстановление'],
  serum: ['акне', 'чувствительность', 'восстановление', 'себоконтроль', 'увлажнение'],
  day: ['акне', 'себоконтроль', 'чувствительность', 'восстановление', 'увлажнение'],
  night: ['восстановление', 'чувствительность', 'акне', 'себоконтроль', 'увлажнение'],
  spf: ['акне', 'чувствительность', 'себоконтроль', 'восстановление', 'увлажнение'],
};
const roleNames = { cleanser: 'Очищение', serum: 'Сыворотка', day: 'Дневной крем', night: 'Ночной крем', spf: 'SPF', 'anti-age': 'Anti-age' };
const categories = [
  { key: 'budget', label: 'Доступный уход' },
  { key: 'medium', label: 'Средняя категория' },
  { key: 'premium', label: 'Премиальный уход' },
];
const needNames = { 'увлажнение': 'Увлажнение', 'себоконтроль': 'Контроль жирности', 'акне': 'Уход при высыпаниях', 'чувствительность': 'Бережный уход', 'восстановление': 'Восстановление', 'очищение': 'Очищение пор', 'anti-age': 'Профилактика возрастных изменений' };
const app = document.querySelector('#quiz-app');
let catalog = null;
let step = -1;
let answers = Array(questions.length).fill(null);
let selectedCategory = 'budget';

function getNeeds(a) {
  const needs = new Set();
  if (a[0] === 'Сухая') needs.add('увлажнение');
  else if (a[0] === 'Жирная') { needs.add('себоконтроль'); needs.add('очищение'); }
  else if (a[0] === 'Комбинированная') { needs.add('себоконтроль'); needs.add('увлажнение'); }

  if (a[1] === 'Сухость и шелушение') needs.add('увлажнение');
  else if (a[1] === 'Жирный блеск') { needs.add('себоконтроль'); needs.add('очищение'); }
  else if (a[1] === 'Акне и воспаления') { needs.add('акне'); needs.add('очищение'); }
  else if (a[1] === 'Покраснения и чувствительность') { needs.add('чувствительность'); needs.add('восстановление'); }

  if (['Высыпания появляются регулярно', 'Акне является основной проблемой кожи'].includes(a[2])) { needs.add('акне'); needs.add('очищение'); }
  else if (a[2] === 'Иногда появляются единичные прыщи') needs.add('себоконтроль');
  if (['Красные воспалённые прыщи', 'Глубокие и болезненные высыпания'].includes(a[3])) needs.add('акне');
  else if (['Чёрные точки и забитые поры', 'Белые подкожные высыпания'].includes(a[3])) needs.add('себоконтроль');

  if (['Часто бывает покраснение или раздражение', 'Очень чувствительная, легко реагирует на косметику'].includes(a[4])) { needs.add('чувствительность'); needs.add('восстановление'); }
  else if (a[4] === 'Иногда появляется раздражение') needs.add('чувствительность');
  if (['Часто', 'Почти постоянно'].includes(a[8])) { needs.add('чувствительность'); needs.add('восстановление'); }
  else if (a[8] === 'Иногда') needs.add('чувствительность');

  if (a[5] === 'Увлажнение') needs.add('увлажнение');
  else if (a[5] === 'Уменьшение жирности и очищение пор') { needs.add('себоконтроль'); needs.add('очищение'); }
  else if (a[5] === 'Борьбу с акне и воспалениями') needs.add('акне');
  else if (a[5] === 'Восстановление и успокоение кожи') { needs.add('восстановление'); needs.add('чувствительность'); }

  if (['Иногда появляются', 'Есть заметно', 'Это одна из основных проблем'].includes(a[6])) needs.add('восстановление');
  if (['Часто', 'Почти постоянно'].includes(a[7])) needs.add('увлажнение');
  if (['Да, хочу профилактический уход', 'Это одна из главных целей ухода'].includes(a[9])) needs.add('anti-age');
  if (!needs.size) needs.add('увлажнение');
  return needs;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function priceNumber(value) {
  const normalized = String(value || '').replace(/\s/g, '').replace(/[^\d.,]/g, '').replace(',', '.');
  return Number.parseFloat(normalized) || 0;
}
function priceText(value) {
  const number = priceNumber(value);
  return number ? `≈ ${Math.round(number).toLocaleString('ru-RU')} ₽` : 'Цена по ссылке';
}
function productFor(needs, role, category) {
  const need = priorities[role].find(item => needs.has(item) && catalog[item]?.[role]?.[category]?.name);
  return need ? catalog[need][role][category] : null;
}

function renderWelcome() {
  app.innerHTML = `<div class="welcome"><div class="welcome-symbol" aria-hidden="true">✳</div><h3>Начнём с вашей кожи</h3><p>Десять ответов помогут составить три набора ухода. В конце вы увидите каждое средство, его описание и ориентировочную цену.</p><button type="button" class="button button-primary" id="start">Начать опрос</button></div>`;
  app.querySelector('#start').addEventListener('click', () => { step = 0; renderQuestion(); });
}

function renderQuestion() {
  const question = questions[step];
  app.innerHTML = `<div class="quiz-top"><span>Вопрос ${step + 1} из ${questions.length}</span><span>${Math.round((step / questions.length) * 100)}% пройдено</span></div><div class="progress" aria-label="Прогресс опроса"><div class="progress-fill" style="width:${(step / questions.length) * 100}%"></div></div><h3 class="quiz-question" id="question-title">${escapeHtml(question.title)}</h3><div class="answer-grid" role="group" aria-labelledby="question-title">${question.options.map((option, index) => `<button type="button" class="answer ${answers[step] === option ? 'selected' : ''}" data-option="${index}" aria-pressed="${answers[step] === option}"><span>${escapeHtml(option)}</span><span class="answer-check" aria-hidden="true">✓</span></button>`).join('')}</div><div class="quiz-actions"><button type="button" class="back-button" id="back" ${step === 0 ? 'disabled' : ''}>Назад</button><button type="button" class="button button-primary next-button" id="next" ${answers[step] === null ? 'disabled' : ''}>${step === questions.length - 1 ? 'Показать результат' : 'Продолжить'}</button></div>`;
  app.querySelectorAll('.answer').forEach(button => button.addEventListener('click', () => {
    answers[step] = question.options[Number(button.dataset.option)];
    app.querySelectorAll('.answer').forEach(item => { const active = item === button; item.classList.toggle('selected', active); item.setAttribute('aria-pressed', String(active)); });
    app.querySelector('#next').disabled = false;
  }));
  app.querySelector('#back').addEventListener('click', () => { if (step > 0) { step--; renderQuestion(); } });
  app.querySelector('#next').addEventListener('click', () => { if (answers[step] === null) return; if (step < questions.length - 1) { step++; renderQuestion(); } else renderResults(); });
  app.querySelector('.quiz-question').focus?.();
}

function productMarkup(product, role) {
  if (!product) return '';
  let url = '';
  try { const parsed = new URL(product.url); if (parsed.protocol === 'https:' || parsed.protocol === 'http:') url = parsed.href; } catch { /* No valid purchase URL in source. */ }
  return `<article class="product"><div class="product-role">${roleNames[role]}</div><div><h5 class="product-name">${escapeHtml(product.name)}</h5><p class="product-description">${escapeHtml(product.description)}</p><button type="button" class="read-more" aria-expanded="false">Подробнее</button></div><div class="product-aside"><div class="product-price">${priceText(product.price)}</div>${url ? `<a class="buy-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Посмотреть в магазине</a>` : ''}</div></article>`;
}

function renderResults() {
  if (!catalog) { app.innerHTML = '<p>Не удалось загрузить каталог средств. Обновите страницу и попробуйте ещё раз.</p>'; return; }
  const needs = getNeeds(answers);
  const category = categories.find(item => item.key === selectedCategory);
  const products = Object.keys(priorities).map(role => ({ role, product: productFor(needs, role, category.key) }));
  const antiage = needs.has('anti-age') ? catalog['anti-age'][category.key] : null;
  const sum = [...products.map(item => item.product), antiage].filter(Boolean).reduce((total, item) => total + priceNumber(item.price), 0);
  app.innerHTML = `<div class="result-head"><span class="section-kicker">Ваш результат</span><h3>Уход, собранный для вас</h3><p>На основе ответов мы выделили ваши основные задачи и подобрали средства для каждого шага ухода.</p><div class="need-tags">${[...needs].map(item => `<span class="need-tag">${needNames[item]}</span>`).join('')}</div></div><div class="result-nav" role="tablist" aria-label="Ценовая категория">${categories.map(item => `<button type="button" role="tab" class="result-tab ${item.key === category.key ? 'active' : ''}" aria-selected="${item.key === category.key}" data-category="${item.key}">${item.label}<small>${item.key === 'budget' ? 'Бюджет' : item.key === 'medium' ? 'Средний сегмент' : 'Премиум'}</small></button>`).join('')}</div><div role="tabpanel"><div class="result-section-head"><h4>${category.label}</h4><span>Общая стоимость набора: ≈ ${Math.round(sum).toLocaleString('ru-RU')} ₽</span></div><div class="product-list">${products.map(item => productMarkup(item.product, item.role)).join('')}${antiage ? productMarkup(antiage, 'anti-age') : ''}</div>${antiage ? '<p class="antiage-note">Anti-age средство добавлено по вашему запросу. Вводите новые активные средства постепенно и следуйте инструкции производителя.</p>' : ''}<p class="source-note">Перед покупкой средства из шага SPF проверьте уровень солнцезащиты в карточке магазина: в исходной таблице есть позиции без указания SPF.</p></div><div class="result-actions"><button type="button" class="button button-secondary" id="restart">Пройти опрос заново</button></div>`;
  app.querySelectorAll('.result-tab').forEach(button => button.addEventListener('click', () => { selectedCategory = button.dataset.category; renderResults(); }));
  app.querySelectorAll('.read-more').forEach(button => button.addEventListener('click', () => { const description = button.previousElementSibling; const expanded = description.classList.toggle('expanded'); button.textContent = expanded ? 'Свернуть' : 'Подробнее'; button.setAttribute('aria-expanded', String(expanded)); }));
  app.querySelector('#restart').addEventListener('click', () => { answers = Array(questions.length).fill(null); selectedCategory = 'budget'; step = -1; renderWelcome(); document.querySelector('#quiz').scrollIntoView({ behavior: 'smooth' }); });
  document.querySelector('#quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

fetch('./catalog.json').then(response => { if (!response.ok) throw new Error('Catalog fetch failed'); return response.json(); }).then(data => { catalog = data; }).catch(() => { catalog = null; });
renderWelcome();
