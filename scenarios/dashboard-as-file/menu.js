import { icon } from './dashboard.js';

const commandGroups = [
  [
    ['share', 'Ссылка/Поделиться', 'E6A7'],
    ['download', 'Скачать', 'E628'],
    ['rename', 'Переименовать', 'E698'],
  ],
  [
    ['favorite', 'В избранное', 'E607'],
    ['cut', 'Вырезать', 'E969'],
    ['copy', 'Копировать', 'E669'],
    ['remove', 'Удалить', 'E65C'],
    ['unpublish', 'Снять с публикации', 'E62F'],
    ['flag', 'Пометить цветом', 'E9BD'],
  ],
  [
    ['discuss', 'Обсудить', 'E65D'],
    ['access', 'Доступ', 'E654'],
    ['history', 'Изменения', 'E9C3'],
  ],
];

function commandRow([id, label, glyph]) {
  const info = id === 'download' ? '<span class="command-info">3 КБ</span>' : '';
  const arrow = id === 'share' ? `<span class="command-arrow">${icon('E9AB')}</span>` : '';
  return `<div class="command-row${id === 'remove' ? ' danger' : ''}">
    <button type="button" class="command-button" data-command="${id}">${icon(glyph, 24)}<span>${label}</span>${info}${arrow}</button>
  </div>`;
}

export function bindViewerMenu(trigger) {
  const menu = document.createElement('section');
  menu.className = 'floating-panel viewer-menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', 'Меню файла');
  menu.innerHTML = `<div class="command-scroll">${commandGroups.map(group =>
    `<div class="command-group">${group.map(commandRow).join('')}</div>`
  ).join('<hr class="command-divider">')}<div class="command-footer"><img src="assets/e0ddf.svg" alt=""></div></div>
  <button type="button" class="panel-close" aria-label="Закрыть меню"><img src="assets/02939.svg" alt=""></button>`;

  const closeButton = menu.querySelector('.panel-close');
  function positionMenu() {
    const maxTop = window.innerHeight - menu.offsetHeight - 8;
    menu.style.top = `${Math.max(8, Math.min(maxTop, trigger.getBoundingClientRect().top - 6))}px`;
  }
  function closeMenu() {
    menu.remove();
    trigger.classList.remove('is-active');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus({ preventScroll: true });
  }

  trigger.addEventListener('click', () => {
    if (menu.isConnected) {
      closeMenu();
      return;
    }
    document.body.append(menu);
    trigger.classList.add('is-active');
    trigger.setAttribute('aria-expanded', 'true');
    positionMenu();
    closeButton.focus({ preventScroll: true });
  });
  closeButton.addEventListener('click', closeMenu);
  window.addEventListener('resize', () => {
    if (menu.isConnected) positionMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.isConnected) {
      event.preventDefault();
      closeMenu();
    }
  });
  return () => { if (menu.isConnected) closeMenu(); };
}
