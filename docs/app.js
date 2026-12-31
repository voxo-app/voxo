const gallery = [
  ['home', 'Главная', 'Главная VOXO'],
  ['movies', 'Фильмы', 'Каталог фильмов'],
  ['film', 'Карточка фильма', 'Карточка фильма «Дюна: Часть третья»'],
  ['series', 'Сериалы', 'Карточка сериала «Очень странные дела»'],
  ['season', 'Сезоны и серии', 'Список серий первого сезона «Очень странных дел»'],
];
const controls = document.querySelector('.controls');
const devices = document.querySelector('.devices');
const screens = [...devices.querySelectorAll('button')];
const modal = document.querySelector('dialog');
const heading = document.querySelector('#viewer-title');
const zoom = document.querySelector('#zoom');
const title = { tv: 'Android TV', ph: 'Смартфон', feature: 'Карточка фильма · Android TV', tablet: 'Плеер · Планшет' };
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let current = 0;
let revision = 0;

async function change(step) {
  const request = ++revision;
  const next = (current + step + gallery.length) % gallery.length;
  const [file, name, label] = gallery[next];
  const previews = screens.map(button => {
    const img = new Image();
    img.src = 'assets/' + button.dataset.platform + '-' + file + '.webp';
    return img;
  });
  try {
    await Promise.all(previews.map(img => img.decode()));
  } catch {
    if (request === revision) controls.querySelector('.caption').textContent = 'Ошибка загрузки';
    return;
  }
  if (request !== revision) return;
  current = next;
  screens.forEach((button, i) => {
    const img = button.querySelector('img');
    img.src = previews[i].src;
    img.alt = label + ' · ' + title[button.dataset.platform];
    if (motion.matches && img.animate) img.animate([{opacity: .45}, {opacity: 1}], {duration: 260});
  });
  controls.querySelector('.caption').textContent = name;
  controls.querySelector('.number').textContent = String(current + 1).padStart(2, '0');
  controls.style.setProperty('--filled', (current + 1) * 100 / gallery.length + '%');
}

controls.hidden = false;
controls.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => change(Number(button.dataset.step)));
});
document.querySelector('.hero').addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    change(event.key === 'ArrowRight' ? 1 : -1);
  }
});
let start;
devices.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
devices.addEventListener('touchcancel', () => { start = null; });
devices.addEventListener('touchend', event => {
  if (!start) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(40, Math.abs(touch.clientY - start.clientY) * 1.5)) {
    if (event.cancelable) event.preventDefault();
    change(dx > 0 ? -1 : 1);
  }
  start = null;
});

document.querySelectorAll('.screen').forEach(button => {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    zoom.src = source.src;
    zoom.alt = source.alt;
    const platform = button.dataset.platform;
    heading.textContent = button.classList.contains('catalog') ? title[platform] : gallery[current][1] + ' · ' + title[platform];
    modal.showModal();
  });
});
modal.addEventListener('click', event => {
  if (event.target === modal || event.target.closest('.close')) modal.close();
});

const options = document.querySelector('.view-options');
options.hidden = false;
options.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    options.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('.catalog').forEach(item => { item.hidden = item.dataset.platform !== view; });
    document.querySelector('.credit').hidden = view !== 'tablet';
  });
});
