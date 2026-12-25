(() => {
  'use strict';

  // ---------- Данные ----------
  // Контент свёрстан целиком: середина (Главная / скелетон страницы раздела), справа информеры и ЦУ — одинаковые на всех страницах.
  const SKELETON_ROWS = 8;

  // Пункт подменю: [заголовок, уровень (1|2), элемент справа]
  // right (как в макете, Figma nuC4KFMiS36uDWDUp9wKGl 7706:22744; кликов нет): { count } — счётчик, { accent, count } — двойной
  // (акцентный + обычный), { accent } — только акцентный, 'arrow' — стрелка, 'plus' — плюс. submenu.headRight — то же у заголовка подменю.
  // У счётчика panel: true — своя зона клика и ховера («Открывать панель по клику на счетчик»); у заголовка 'plus-left' — «+»
  // вместо иконки по долгому наведению. pinned: true — пункт закреплён внизу колонки (окно настроек пункта).
  const sub = (title, level = 1, right) => ({ title, level, ...(right && { right }) });

  // Разделы аккордеона. icon — символ шрифта Accordion-Font.
  // submenu.cols — колонки подменю; submenu.head — своя подпись заголовка подменю (по умолчанию — название раздела).
  // submenu.headLabel — заголовок подменю только подпись (не пункт: не кликается, без ховера, в редакторе его нет).
  // Заголовок подменю ведёт на страницу раздела.
  const SECTIONS = [
    { id: 'contacts', title: 'Контакты', short: 'Контакты', icon: '',
      submenu: { cols: [[sub('Группы'), sub('Каналы'), sub('Новости'), sub('Звонки'), sub('Почта'),
        sub('Обсуждения'), sub('Обращения'), sub('Заявки')]] } },
    { id: 'tasks', title: 'Задачи', short: 'Задачи', icon: '',
      submenu: { head: 'Задачи на мне', cols: [
        [sub('От меня', 2), sub('На контроле', 2), sub('По сотрудникам', 2), sub('Разобрать', 2),
         sub('Доски'), sub('Проекты'), sub('Планы работ'), sub('Вехи и сроки'), sub('Кайдзен'), sub('Сбор отчетности')],
      ] } },
    { id: 'business', title: 'Бизнес', short: 'Бизнес', icon: '',
      submenu: { cols: [
        [sub('Продажи/CRM'), sub('Документы', 2), sub('Заказы', 2), sub('Клиенты', 2), sub('Активности', 2),
         sub('Розница/Кассы'), sub('Сервис'), sub('Сметы', 2), sub('Справочники', 2), sub('Виды работ', 2),
         sub('Транспорт'), sub('Машины', 2), sub('ЭТрН', 2), sub('Заказы', 2), sub('Штрафы', 2)],
        [sub('Каталог'), sub('Цены', 2), sub('Скидки и акции', 2), sub('Сертификаты', 2), sub('Списки товаров', 2), sub('Конкуренты', 2),
         sub('Маркетплейсы'), sub('Склад'), sub('Документы', 2), sub('Закупки/Расходы'), sub('Поставщики', 2), sub('Планы потребностей', 2), sub('Маркет')],
      ] } },
    { id: 'staff', title: 'Сотрудники', short: 'Сотр-ки', icon: '',
      submenu: { headRight: 'arrow', cols: [
        [sub('Проверка'), sub('Штат'), sub('Мотивация'), sub('Схемы', 2), sub('KPI', 2), sub('OKR', 2),
         sub('Кадровый учет'), sub('ГПХ', 2), sub('Заявления', 2), sub('Воинский учет', 2), sub('События', 2),
         sub('Вакансии'), sub('Подписи'), sub('Курсы'), sub('Списки')],
        [sub('Графики работ'), sub('Правила'), sub('Зарплата'), sub('Расчет', 2), sub('Больничные и пособия', 2), sub('Отпуска', 2),
         sub('Табели', 2), sub('Доп. начисления и удержания', 2), sub('Натуральный доход', 2), sub('Выплаты', 2),
         sub('Справки сотрудникам', 2), sub('Расчеты с физлицами', 2), sub('Налоги и отчетность', 2)],
      ] } },
    { id: 'docs', title: 'Документы', short: 'Док-ты', icon: '',
      submenu: { cols: [
        [sub('Входящие'), sub('Договоры'), sub('Факторинг'), sub('ЕГАИС'), sub('Меркурий'), sub('Маркировка'),
         sub('Прослеживаемость'), sub('Приказы / Извещения'), sub('Доверенности'), sub('Разобрать')],
        [sub('Исходящие'), sub('Акты сверки'), sub('Инструкции'), sub('База знаний'), sub('База знаний'), sub('Заметки', 1, 'plus')],
      ] } },
    { id: 'accounting', title: 'Учет', short: 'Учет', icon: '',
      submenu: { headLabel: true, cols: [
        [sub('Операции и проводки'), sub('Закрытие месяца'), sub('План счетов'), sub('Баланс'), sub('Имущество/НМА'),
         sub('Комиссия'), sub('Распределение затрат')],
        [sub('Налоги'), sub('ЕНС', 2), sub('НДС', 2), sub('Прибыль', 2), sub('УСН', 2), sub('АУСН', 2), sub('ЕСХН', 2),
         sub('Зарплатные', 2), sub('Взносы ИП', 2), sub('НДФЛ ИП', 2), sub('Патент', 2), sub('Имущественные', 2), sub('Прочие', 2)],
      ] } },
    { id: 'reports', title: 'Отчетность', short: 'Отчет-ть', icon: '',
      submenu: { cols: [[sub('Сдано | не сдано'), sub('Что сдавать'), sub('Доверенности'), sub('Аналитика')]] } },
    { id: 'companies', title: 'Компании', short: 'Комп-и', icon: '',
      submenu: { headRight: 'arrow', cols: [[sub('Наши контрагенты')]] } },
    { id: 'marketing', title: 'Маркетинг', short: 'Марке-нг', icon: '',
      submenu: { headLabel: true, cols: [
        [sub('Реклама'), sub('Реклама партнёров'), sub('Наши площадки'), sub('Реестр гостевого Wi-Fi'), sub('Сайты'),
         sub('Короткие ссылки'), sub('Посты'), sub('Отзывы'), sub('Аудитории')],
        [sub('Источники продаж'), sub('Коллтрекинг'), sub('Рассылки'), sub('Автообзвоны'), sub('Опросы')],
      ] } },
    { id: 'contact-center', title: 'Контакт-центр', short: 'К-центр', icon: '',
      submenu: { cols: [
        [sub('Чаты'), sub('Линии'), sub('Чат-боты'), sub('Почта компании'), sub('Телефония'), sub('Скрипты', 1, 'arrow'), sub('Интенты')],
        [sub('Обращения'), sub('Список', 2), sub('Клиенты', 2), sub('По видам', 2), sub('Инциденты')],
      ] } },
    { id: 'calendar', title: 'Календарь', short: 'Кален-рь', calendar: true,
      submenu: { cols: [[sub('Ежедневник'), sub('Планировщик'), sub('Табель'), sub('Встречи'), sub('Куда уходит время'), sub('Помещения')]] } },
    { id: 'profile', title: 'Сдобников С.В.', short: 'Сдобников', photo: 'assets/img/avatar-sdobnikov.png',
      submenu: { cols: [[sub('Инструкции'), sub('Зарплата'), sub('KPI'), sub('OKR'), sub('Мотивация'), sub('Мои планы'),
        sub('Документы'), sub('Настройки')]] } },
    { id: 'settings', title: 'Настройки', short: 'Настр-ки', icon: '',
      submenu: { cols: [[sub('Наши компании'), sub('Начальные остатки'), sub('Параметры учета'), sub('Кастомизация'),
        sub('Интеграции'), sub('Видеонаблюдение'), sub('KPI')]] } },
  ];

  // Исходный вид разделов — к нему возвращает ↺ в редакторе подменю.
  const PRISTINE = Object.fromEntries(SECTIONS.map((s) => [s.id, {
    title: s.title, short: s.short, icon: null, head: s.submenu.headLabel ? null : s.submenu.head ?? s.title, headRight: s.submenu.headRight ?? null, showHead: true, cols: s.submenu.cols.map((c) => c.slice()),
  }]));

  // Все разделы по id — и исходные, и добавленные в сценарии «Настройка аккордеона» (отмена / повтор возвращает их в список).
  const ALL_SECTIONS = Object.fromEntries(SECTIONS.map((s) => [s.id, s]));

  // Виды панели (окно «Меню» → «Состояние панели»): широкий аккордеон и три вида узкого.
  const PANEL_VIEWS = [
    { id: 'wide', title: 'Широкая' },
    { id: 'labels', title: 'Узкая с названиями' },
    { id: 'icons', title: 'Узкая без названий' },
    { id: 'panel', title: 'Раскрывается по ховеру' },
  ];

  // Настройки аккордеона — меняются в окне «Меню» и применяются сразу.
  const DEFAULTS = {
    view: 'wide',            // 'wide' — раскрытый | 'narrow' — узкий
    narrowView: 'labels',    // 'labels' | 'icons' | 'panel'
    submenuTrigger: 'click', // 'click' | 'hover'
  };
  const settings = { ...DEFAULTS };
  const COMMANDS_DELAY = 600; // мс до появления ✎ ⋮ на пункте
  const LEAVE_DELAY = 200;    // мс до закрытия подменю после ухода курсора (режим «по наведению»)

  const isNarrow = () => settings.view === 'narrow';
  const isPanel = () => isNarrow() && settings.narrowView === 'panel';
  // Без названий и в панели подменю открывается только по наведению.
  const triggerForced = () => isNarrow() && settings.narrowView !== 'labels';
  const trigger = () => (triggerForced() ? 'hover' : settings.submenuTrigger);

  const state = {
    page: { section: null, item: null }, // section=null → Главная
    openSection: null,
    panelOpen: false, // панель раскрыта по ховеру
    align: 'stretch', // позиционирование контента: 'stretch' | 'center' | 'left'
    informers: true, // «Информеры» в настройках правой панели: выкл — в колонке информеров нет кнопок телефона и чата
  };

  // ---------- DOM ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  const stage = $('#stage');
  const acc = $('#accordion');
  const list = $('#accList');
  const layer = $('#submenuLayer');
  const pageMain = $('#pageMain');
  const pageSkeleton = $('#pageSkeleton');

  // Рамка демо — модуль demo-frame (github.com/MarieSmi/ui-kit): шапка, сцена 1600×900 и вспомогательная панель
  // справа масштабируются как одно целое. Выбранный сценарий — в data-scenario у сцены, подсценарий вилки — в data-variant.
  let scale = 1;
  const propertiesScenario = { id: 'properties-editor', title: 'Окно редактора свойств' };
  let propertiesReference;
  let dashboardFileReference;
  let dashboardFileNavigation;
  const frame = window.DemoFrame?.mount({
    stage,
    head: {
      title: 'Вкладки', version: '27.1100',
      href: 'https://axure.tensor.ru/StandardsV8/guidelines.html', status: 'Запущено согласование 30.09.26',
    },
    devices: [
      { id: 'monitor', icon: 'monitor', label: 'Монитор', size: '1600х900', name: 'монитор' },
    ],
    device: 'monitor',
    scenarios: [
      { id: 'editor-admin', title: 'Администратор' },
      { id: 'editor-user', title: 'Пользователь' },
      { group: '', items: [
        { id: 'dashboard-as-file', title: 'Дашборд как файл на диске', variants: [
          { id: 'no-filter', title: 'Без фильтра' },
          { id: 'filter-left', title: 'Фильтр слева' },
          { id: 'filter-right', title: 'Фильтр справа' },
        ] },
      ] },
    ],
    // сценарии «Аккордеон» и «Подменю» — в отдельном прототипе github.com/MarieSmi/accordion-setup;
    // сценарии «Добавление вкладки» (tab-toolbar, tab-dash-head) убраны с панели, код остался
    links: [
      { title: 'Настройка аккордеона', href: 'https://mariesmi.github.io/accordion-setup/' },
      { title: 'Настройка интерфейса', href: 'https://mariesmi.github.io/interface-prototype/' },
    ],
    team: [
      { label: 'Design', name: 'Смирнова Мария', links: [
        { title: 'Описание', href: 'https://project.sbis.ru/shared/disk/a5c11b62-0565-4c5b-9707-a3e7814bd7f3' },
        { title: 'Бизнес процессы', href: 'https://online.saby.ru/shared/disk/ab37cf34-c07b-42d5-aa08-b91e23a37bbc' },
      ] },
      { label: 'Develop', name: 'Зотов Андрей', links: [
        { title: 'Разработка макета', href: 'https://online.saby.ru/opendoc.html?guid=01a217f6-0b19-79d3-9558-f53c484444af&client=3' },
      ] },
    ],
    value: { scenario: stage.dataset.scenario },
    onScale: (s) => { scale = s; },
    onChange: selectDemoScenario,
  });

  function selectDemoScenario(selection) {
    const compareProperties = selection.scenario === propertiesScenario.id;
    if (!compareProperties && propertiesReference) {
      closeTabsWin();
      selectTabs(false);
      propertiesReference.remove();
      propertiesReference = null;
      stage.classList.remove('properties-comparison');
      updatePage();
      if (selection.scenario === stage.dataset.scenario) return;
    }

    if (selection.scenario === 'dashboard-as-file') {
      if (!dashboardFileReference) {
        changeScenario(selection);
        dashboardFileReference = el('iframe', 'dashboard-file-frame');
        dashboardFileReference.title = 'Дашборд как файл на диске';
        dashboardFileReference.addEventListener('load', async (event) => {
          const iframe = event.currentTarget;
          const doc = iframe.contentDocument;
          if (!doc || iframe !== dashboardFileReference) return;
          syncDashboardFilePage();
          doc.addEventListener('dashboard-mode-change', (modeEvent) => {
            setDashboardFileReading(!modeEvent.detail.editing);
          });
          doc.addEventListener('mousedown', () => {
            if (!tw) selectTabs(false);
          });
          // Показываем фрейм вместе с вкладками, когда текст и глифы уже имеют окончательные размеры.
          await doc.fonts.ready;
          if (iframe === dashboardFileReference && iframe.contentDocument === doc) stage.classList.remove('is-dashboard-file-loading');
        });
        dashboardFileReference.src = 'scenarios/dashboard-as-file/index.html';
        stage.append(dashboardFileReference);
        dashboardFileNavigation = el('div', 'dashboard-file-navigation', '<span class="pg-filter">За месяц</span>');
        dashboardFileNavigation.append(tabsW);
        stage.append(dashboardFileNavigation);
        stage.classList.add('is-dashboard-file', 'is-dashboard-file-loading');
      } else {
        stage.dataset.variant = selection.variant;
        syncDashboardFilePage();
      }
      return;
    }

    if (dashboardFileReference) {
      dashboardFileReference.remove();
      dashboardFileReference = null;
      $('.pg-navigation', pageMain).append(tabsW);
      dashboardFileNavigation.remove();
      dashboardFileNavigation = null;
      stage.classList.remove('is-dashboard-file', 'is-dashboard-file-reading', 'is-dashboard-file-loading');
      tabsW.hidden = false;
    }

    if (compareProperties) {
      if (stage.dataset.scenario !== 'editor-admin') changeScenario({ scenario: 'editor-admin' });
      setMobile(false);
      if (!propertiesReference) {
        propertiesReference = el('iframe', 'properties-reference');
        propertiesReference.title = 'Как сейчас';
        propertiesReference.src = 'scenarios/as-is/index.html';
        stage.prepend(propertiesReference);
      }
      stage.classList.add('properties-comparison');
      updatePage();
      openTabsWin();
      return;
    }
    changeScenario(selection);
  }

  function changeScenario({ scenario, variant }) {
    setMobile(false); // каждый сценарий начинается с десктопа
    // смена сценария закрывает все окна и меню на сцене
    closeOtherWindows();
    closePopups();
    closePlusMenu();
    closeIconPick();
    closeAccMore();
    if (ae) closeAe();
    if (ed && !editorOnly()) closeEditor();
    closeSubmenu();
    closeTabsWin();
    selectTabs(false);
    navConfirm.hidden = true;
    navPending = null;
    discardConfirm.hidden = true;
    const previous = stage.dataset.scenario;
    const nextState = previous === scenario ? null : switchScenarioSettings(previous, scenario);
    if (!isLinkedScenario(previous) && snapshot() !== hist[0]) restore(hist[0]);
    stage.dataset.scenario = scenario;
    if (variant) stage.dataset.variant = variant;
    else delete stage.dataset.variant;
    if (nextState) restore(nextState);
    else if (!isLinkedScenario(scenario)) {
      resetTabs(scenario.startsWith('tab-') || scenario === 'dashboard-as-file');
      removeAddedSections();
    }
    resetHistory(); // смена сценария — не правка: история начинается заново
    setEditorOnly();
  }

  // Прямоугольник элемента в координатах сцены.
  function stageRect(node) {
    const s = stage.getBoundingClientRect();
    const r = node.getBoundingClientRect();
    return { left: (r.left - s.left) / scale, top: (r.top - s.top) / scale, width: r.width / scale, height: r.height / scale };
  }

  const calendarHTML = () =>
    `<span class="acc-cal"><span class="acc-glyph acc-cal__frame"></span><span class="acc-cal__day">${new Date().getDate()}</span></span>`;

  // Своя иконка раздела, выбранная в редакторе: { font: 'cbuc24' | 'cbuc', ch }.
  const customGlyph = (ic) => `<span class="acc-glyph acc-glyph--${ic.font}">${ic.ch}</span>`;

  function iconHTML(sec) {
    if (sec.customIcon) return `<span class="acc-item__icon">${customGlyph(sec.customIcon)}</span>`;
    if (sec.photo) return `<img class="acc-item__photo" src="${sec.photo}" alt="">`;
    if (sec.calendar) return calendarHTML();
    return `<span class="acc-item__icon"><span class="acc-glyph">${sec.icon}</span></span>`;
  }

  // Иконка в заголовке подменю — как у пункта аккордеона: фото, календарь или символ шрифта.
  function headIconHTML(sec) {
    if (sec.customIcon) return `<span class="sm-head__icon"><span class="acc-item__icon">${customGlyph(sec.customIcon)}</span></span>`;
    if (sec.photo) return `<span class="sm-head__icon sm-head__icon--photo"><img class="sm-head__photo" src="${sec.photo}" alt=""></span>`;
    // Символ — в той же рамке, что в пункте аккордеона, чтобы иконка не сдвигалась при открытии подменю.
    return `<span class="sm-head__icon">${sec.calendar ? calendarHTML() : `<span class="acc-item__icon"><span class="acc-glyph">${sec.icon}</span></span>`}</span>`;
  }

  // ---------- Аккордеон ----------
  // Счётчик пункта аккордеона — из подменю: счётчик заголовка подменю, а без него — первого пункта (страница раздела по умолчанию).
  // Счётчик пункта аккордеона — счётчик заголовка подменю или его первого пункта
  function secCount(sec) {
    const isCount = (r) => r && typeof r === 'object';
    const r = isCount(sec.submenu?.headRight) ? sec.submenu.headRight : sec.submenu?.cols[0]?.[0]?.right;
    return isCount(r) ? r : null;
  }
  // у пункта аккордеона стрелка и «+» — свои (Figma 7706:22867): стрелка ArrowCutForward 8×16, «+» в круге 28
  function accRightHTML(r) {
    if (!r || r === 'plus-left') return '';
    if (r === 'arrow') return '<span class="sm-right acc-item__count acc-item__count--arrow"><span class="acc-arrow"></span></span>';
    if (r === 'plus') return '<span class="sm-right acc-item__count acc-item__count--plus"><span class="ico">&#xEB25;</span></span>';
    return rightHTML(r).replace('sm-right', 'sm-right acc-item__count');
  }
  const accCountHTML = (sec) => accRightHTML(secCount(sec));

  // Название пункта, не влезающее до элемента справа, помечается is-cut (CSS растворяет его конец) — следим за размером
  const cutObserver = new ResizeObserver((entries) => {
    for (const { target: t } of entries) t.classList.toggle('is-cut', t.scrollWidth > t.clientWidth + .5);
  });
  const watchCut = (root) => { for (const t of root.querySelectorAll('.acc-item__title')) cutObserver.observe(t); };

  function renderAccordion() {
    list.innerHTML = '';
    stage.classList.toggle('items-added', SECTIONS.some((s) => s.added)); // пин на «+» аккордеона — до первого добавленного пункта
    for (const sec of SECTIONS) {
      const li = el('li', 'acc-item' + (sec.pinned ? ' is-pinned' : ''));
      li.dataset.id = sec.id;
      const btn = el('button', 'acc-item__btn' + (sec.photo ? ' acc-item__btn--photo' : '') + (sec.submenu?.headRight === 'plus-left' ? ' has-plus-left' : ''),
        `${iconHTML(sec)}<span class="acc-item__title">${sec.title}</span>${accCountHTML(sec)}
         <span class="acc-item__short">${sec.short}</span>
         <span class="acc-cmds">
           <span class="acc-cmd" role="button" aria-label="Настроить"><span class="ico"></span></span>
           <span class="acc-cmd acc-cmd--dots" role="button" aria-label="Ещё"><span class="ico"></span></span>
         </span>`);
      btn.type = 'button';
      // Вторая строка — выбранный пункт подменю (видна только в раскрытом аккордеоне). Раздел и пункт — один блок
      // (Figma 16016:174944): общий фон у обёртки, ховер и команды ✎ ⋮ — у каждой строки свои.
      const subRow = el('button', 'acc-item__sub', `<span class="acc-item__sub-title"></span>
         <span class="acc-cmds">
           <span class="acc-cmd" role="button" aria-label="Настроить"><span class="ico"></span></span>
           <span class="acc-cmd acc-cmd--dots" role="button" aria-label="Ещё"><span class="ico"></span></span>
         </span>`);
      subRow.type = 'button';
      subRow.addEventListener('click', (e) => {
        const cmd = e.target.closest('.acc-cmd');
        if (cmd) { if (cmd.classList.contains('acc-cmd--dots')) toggleAccMore(sec.id, cmd, true); else openEditor(sec.id); return; }
        if (li.classList.contains('is-renaming')) return;
        btn.click();
      });
      const group = el('div', 'acc-item__group');
      group.append(btn, subRow);
      li.append(group);
      list.append(li);

      let timer = null;
      li.addEventListener('mouseenter', () => {
        li.classList.add('is-hover');
        timer = setTimeout(() => li.classList.add('is-delay'), COMMANDS_DELAY);
        if (trigger() === 'hover') {
          if (hasMenu(sec)) { if (state.openSection !== sec.id) openSubmenu(sec.id); }
          else closeSubmenu();
        }
      });
      li.addEventListener('mouseleave', () => {
        if (li.classList.contains('is-menu')) return; // пока открыто меню «⋮», строка остаётся подсвеченной, с командами
        clearTimeout(timer);
        li.classList.remove('is-hover', 'is-delay', 'is-sub-hover');
      });
      // переход между строками блока: подсветка и команды переезжают, задержка команд — заново
      const hoverRow = (sub) => {
        if (li.classList.contains('is-sub-hover') === sub) return;
        li.classList.toggle('is-sub-hover', sub);
        li.classList.remove('is-delay');
        clearTimeout(timer);
        timer = setTimeout(() => li.classList.add('is-delay'), COMMANDS_DELAY);
      };
      btn.addEventListener('mouseenter', () => hoverRow(false));
      subRow.addEventListener('mouseenter', () => hoverRow(true));
      btn.addEventListener('click', (e) => {
        // ✎ открывает редактор подменю; ⋮ — меню действий пункта.
        const cmd = e.target.closest('.acc-cmd');
        if (cmd) { if (cmd.classList.contains('acc-cmd--dots')) toggleAccMore(sec.id, cmd, false); else openEditor(sec.id); return; }
        if (li.classList.contains('is-renaming')) return;
        // Подменю для раздела ещё не нарисовано — переходим сразу на страницу раздела.
        if (!hasMenu(sec)) { navigate(sec.id, null); return; }
        if (state.openSection === sec.id) { if (trigger() === 'click') closeSubmenu(); }
        else openSubmenu(sec.id);
      });
    }
    syncAccordion();
    watchCut(list);
  }

  // Пункт подменю по ключу «колонка:строка».
  function subItem(sec, key) {
    const [ci, ii] = key.split(':').map(Number);
    return sec.submenu.cols[ci][ii];
  }
  const subTitle = (sec, key) => subItem(sec, key).title;

  function syncAccordion() {
    const { section, item } = state.page;
    for (const li of list.children) {
      const selected = li.dataset.id === section;
      li.classList.toggle('is-selected', selected);
      li.classList.toggle('is-open', li.dataset.id === state.openSection);
      const hasSub = selected && item != null;
      li.classList.toggle('has-sub', hasSub);
      if (hasSub) $('.acc-item__sub-title', li).textContent = subTitle(SECTIONS.find((s) => s.id === section), item);
    }
    renderMobile(); // ННП и мобильный аккордеон повторяют пункты и выбранную страницу
  }

  // Вид аккордеона по настройкам: раскрытый, узкий (с названиями / без), панель (свёрнута / раскрыта).
  // Сворачивание / разворачивание: ширина аккордеона и середины контента меняется плавно (CSS, .stage.is-resizing).
  // При сворачивании аккордеон до конца анимации остаётся раскрытым (обрезается по ширине), затем становится узким.
  const RESIZE_MS = 300;
  let resizeTimer = null;
  let shownNarrow = null; // вид аккордеона, применённый к сцене
  function applyView() {
    const narrow = isNarrow();
    if (shownNarrow !== null && narrow !== shownNarrow) {
      clearTimeout(resizeTimer);
      stage.classList.add('is-resizing');
      stage.classList.toggle('is-narrow', narrow);
      shownNarrow = narrow;
      resizeTimer = setTimeout(() => { stage.classList.remove('is-resizing'); applyAccView(); }, RESIZE_MS);
      if (narrow) return; // узкий вид — в конце анимации
    }
    shownNarrow = narrow;
    stage.classList.toggle('is-narrow', narrow);
    applyAccView();
  }

  function applyAccView() {
    const narrow = isNarrow();
    const panel = isPanel();
    if (!panel) state.panelOpen = false;
    acc.classList.toggle('is-narrow', narrow);
    acc.classList.toggle('is-panel', panel);
    acc.classList.toggle('is-panel-open', panel && state.panelOpen);
    acc.classList.toggle('is-compact', narrow && !(panel && state.panelOpen));
    acc.classList.toggle('is-labels', narrow && settings.narrowView === 'labels');
    $('#accBurger').setAttribute('aria-label', narrow ? 'Развернуть меню' : 'Свернуть меню');
    // в узком аккордеоне птичка не кнопка — клик по ней ведёт на «Главную», как и по всей шапке
    $('.acc-bird').dataset.tip = narrow ? 'На главную' : '';
  }

  function setPanelOpen(open) {
    if (!isPanel() || state.panelOpen === open) return;
    state.panelOpen = open;
    applyView();
  }

  // ---------- Уход курсора (режим «по наведению») ----------
  let leaveTimer = null;
  const cancelLeave = () => clearTimeout(leaveTimer);
  function scheduleLeave() {
    if (trigger() !== 'hover') return;
    cancelLeave();
    leaveTimer = setTimeout(() => { closeSubmenu(); setPanelOpen(false); }, LEAVE_DELAY);
  }

  acc.addEventListener('mouseenter', () => { cancelLeave(); setPanelOpen(true); });
  acc.addEventListener('mouseleave', scheduleLeave);

  // ---------- Подменю ----------
  // Элемент справа у пункта и заголовка подменю: счётчик, двойной счётчик, стрелка или плюс (без кликов)
  function rightHTML(r) {
    if (!r) return '';
    if (r === 'arrow') return '<span class="sm-right sm-right--arrow"><span class="ico">&#xE9AB;</span></span>';
    if (r === 'plus') return '<span class="sm-right sm-right--plus"><span class="ico">&#xEB25;</span></span>';
    if (r === 'plus-left') return ''; // «+» слева — вместо иконки заголовка (CSS .has-plus-left)
    return `<span class="sm-right${r.panel ? ' sm-right--btn' : ''}">${r.accent ? `<span class="sm-count sm-count--accent">${r.accent}</span>` : ''}${r.count ? `<span class="sm-count">${r.count}</span>` : ''}</span>`;
  }
  const itemHTML = (it) => `<span class="sm-item__title">${it.title}</span>${rightHTML(it.right)}`;
  const headTitleHTML = (sec, title) => `<span class="sm-head__title"><span class="sm-head__text">${title}</span>${rightHTML(sec.submenu.headRight)}</span>`;
  // Виджет «Календарь» под пунктами подменю Календаря — во всех видах подменю и в сводной
  function calendarWidgetHTML() {
    // Figma 9eLwMJLQCwT0xHKviN2j1P 16104:266292: «Месяц» со стрелками, дни недели, 6 недель; соседние месяцы серые, сб и вс — акцентным
    const now = new Date();
    const month = new Date(now.getFullYear(), now.getMonth(), 1).toLocaleDateString('ru-RU', { month: 'long' });
    const start = new Date(now.getFullYear(), now.getMonth(), 1 - (new Date(now.getFullYear(), now.getMonth(), 1).getDay() + 6) % 7);
    const cells = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].map((d) => `<span class="kind-cal__wd">${d}</span>`);
    for (let i = 0; i < 42; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const cls = (d.getMonth() !== now.getMonth() ? ' is-other' : '') + (i % 7 > 4 ? ' is-weekend' : '')
        + (d.toDateString() === now.toDateString() ? ' is-today' : '');
      cells.push(`<span class="kind-cal__day${cls}">${d.getDate()}</span>`);
    }
    return `<div class="kind-cal"><div class="kind-cal__head"><span class="kind-cal__arr"></span><span class="kind-cal__month">${month[0].toUpperCase() + month.slice(1)}</span><span class="kind-cal__arr"></span></div><div class="kind-cal__grid">${cells.join('')}</div></div>`;
  }
  // Подменю не бывает из одного пункта (заголовок тоже пункт; подпись headLabel — нет): такое не показывается,
  // клик по пункту аккордеона сразу ведёт на страницу раздела.
  function hasMenu(sec) {
    if (!sec.submenu) return false;
    if (sec.calendar) return true;
    const head = !sec.submenu.noHead && !sec.submenu.headLabel ? 1 : 0;
    return head + sec.submenu.cols.reduce((n, c) => n + c.length, 0) >= 2;
  }

  function openSubmenu(id) {
    const sec = SECTIONS.find((s) => s.id === id);
    closeSubmenu();
    if (!sec || !hasMenu(sec)) return;
    closeRp();
    state.openSection = id;

    // Вид подменю: по клику у раскрытого аккордеона — поверх пункта, с иконкой раздела;
    // по наведению и у узкого — справа от аккордеона, с жирным заголовком; у панели — справа, без заголовка.
    const kind = isPanel() ? 'panel' : (isNarrow() || trigger() === 'hover') ? 'narrow' : 'wide';
    const multi = sec.submenu.cols.length > 1;
    const box = el('div', `submenu submenu--${kind}` + (multi ? ' submenu--multi' : ''));
    const panel = el('div', 'submenu__panel');

    // Заголовок подменю ведёт на страницу раздела; у headLabel — только подпись. Удалённого в редакторе (noHead) нет.
    if (kind !== 'panel' && !sec.submenu.noHead) {
      const head = el('div', 'submenu__head');
      const headTitle = sec.submenu.head || sec.title;
      const label = sec.submenu.headLabel;
      const headBtn = el(label ? 'div' : 'button', 'sm-head' + (sec.submenu.headRight === 'plus-left' ? ' has-plus-left' : ''), kind === 'wide'
        ? `${headIconHTML(sec)}${headTitleHTML(sec, headTitle)}`
        : headTitleHTML(sec, headTitle));
      if (!label) {
        headBtn.type = 'button';
        headBtn.addEventListener('click', () => navigate(sec.id, null));
      }
      head.append(headBtn);
      panel.append(head);
    }

    const cols = el('div', 'submenu__cols');
    sec.submenu.cols.forEach((col, ci) => {
      const c = el('div', 'submenu__col');
      col.forEach((it, ii) => {
        const key = `${ci}:${ii}`;
        const b = el('button', 'sm-item' + (it.level === 2 ? ' sm-item--sub' : ''), itemHTML(it));
        b.type = 'button';
        if (state.page.section === sec.id && state.page.item === key) b.classList.add('is-current');
        b.addEventListener('click', () => navigate(sec.id, key));
        c.append(b);
      });
      cols.append(c);
    });
    panel.append(cols);
    if (sec.calendar) panel.insertAdjacentHTML('beforeend', calendarWidgetHTML());
    box.append(panel);

    // Плавающие кнопки: ✎ — у всех подменю; ✕ — только когда подменю открыто по клику (по наведению оно закрывается само).
    const float = el('div', 'submenu__float');
    if (trigger() === 'click') {
      const close = el('button', 'float-btn', `<img src="assets/img/close-menu.svg" width="12" height="12" alt="">`);
      close.type = 'button';
      close.setAttribute('aria-label', 'Закрыть');
      close.addEventListener('click', closeSubmenu);
      float.append(close);
    }
    const edit = el('button', 'float-btn float-btn--edit', '<span class="ico"></span>');
    edit.type = 'button';
    edit.setAttribute('aria-label', 'Редактировать подменю');
    edit.addEventListener('click', () => openEditor(sec.id));
    float.append(edit);
    box.append(float);

    layer.append(box);

    if (multi) fitMultiHead(box);

    // Позиция: поверх пункта (иконка заголовка совпадает с иконкой пункта)
    // или справа от аккордеона, вровень с пунктом.
    const li = list.querySelector(`[data-id="${id}"]`);
    const top = acc.offsetTop + li.offsetTop; // li позиционируется относительно .accordion
    box.style.left = (kind === 'wide' ? acc.offsetLeft + 4 : acc.offsetLeft + acc.offsetWidth + 4) + 'px';
    box.style.top = Math.min(top, 900 - box.offsetHeight) + 'px';

    box.addEventListener('mouseenter', cancelLeave);
    box.addEventListener('mouseleave', scheduleLeave);
    syncAccordion();
  }

  // Заголовок многоколоночного подменю — по ширине первой колонки (колонки шириной по самому длинному пункту).
  function fitMultiHead(box) {
    const headBtn = $('.sm-head', box);
    const col = $('.submenu__col', box);
    if (headBtn && col) headBtn.style.width = (col.offsetLeft + col.offsetWidth - headBtn.offsetLeft) + 'px';
  }

  function closeSubmenu() {
    layer.innerHTML = '';
    state.openSection = null;
    syncAccordion();
  }

  // ---------- Сводная «Виды подменю и пунктов»: подменю ----------
  // Статичные подменю из аккордеона (вид раскрытого аккордеона: с иконкой раздела): ховеры пунктов работают, кликов нет.
  const KINDS = [
    ['contacts', 'Одноколоночное'],
    ['business', 'Многоколоночное'],
    ['calendar', 'С виджетом'],
  ];
  const kindsBox = $('#submenuKinds');
  for (const [id, label] of KINDS) {
    const sec = SECTIONS.find((s) => s.id === id);
    const box = el('div', 'submenu submenu--wide' + (sec.submenu.cols.length > 1 ? ' submenu--multi' : ''));
    const panel = el('div', 'submenu__panel');
    panel.append(el('div', 'submenu__head', `<button class="sm-head" type="button">${headIconHTML(sec)}${headTitleHTML(sec, sec.submenu.head || sec.title)}</button>`));
    const cols = el('div', 'submenu__cols');
    for (const col of sec.submenu.cols) {
      const c = el('div', 'submenu__col');
      for (const it of col) c.append(el('button', 'sm-item' + (it.level === 2 ? ' sm-item--sub' : ''), itemHTML(it)));
      cols.append(c);
    }
    panel.append(cols);
    if (sec.calendar) panel.insertAdjacentHTML('beforeend', calendarWidgetHTML());
    box.append(panel);
    const kind = el('div', 'kind', `<div class="kind__label">${label}</div>`);
    kind.append(box);
    kindsBox.append(kind);
    // сводная скрыта до выбора сценария — ширина заголовка считается, когда подменю появляется
    if (sec.submenu.cols.length > 1) new ResizeObserver(() => box.offsetWidth && fitMultiHead(box)).observe(box);
  }

  // ---------- Сводная «Виды подменю и пунктов»: пункты ----------
  // Отличающиеся пункты подменю по группам; справа от каждой строки — подпись варианта. Ховеры работают, кликов нет.
  const secById = (id) => SECTIONS.find((s) => s.id === id);
  const wideHead = (id) => `<button class="sm-head" type="button">${headIconHTML(secById(id))}<span class="sm-head__title">${secById(id).title}</span></button>`;
  const ITEM_KINDS = [
    { label: 'Иконка / фото / дата', rows: [
      ['иконка', wideHead('contacts')], ['фото', wideHead('profile')], ['дата', wideHead('calendar')]] },
    { label: 'С действием / без действия', rows: [
      ['с действием', wideHead('contacts')],
      ['без действия', `<div class="sm-head">${headIconHTML(secById('accounting'))}<span class="sm-head__title">Учет</span></div>`]] },
    { label: 'Уровень вложенности', rows: [
      ['первый', '<button class="sm-item" type="button">Продажи/CRM</button>'],
      ['второй', '<button class="sm-item sm-item--sub" type="button">Документы</button>']] },
    { label: 'Элемент справа', rows: [
      ['новые и общие события', `<button class="sm-item" type="button">${itemHTML(sub('Входящие', 1, { accent: '20', count: '20.7K' }))}</button>`],
      ['только новые события', `<button class="sm-item" type="button">${itemHTML(sub('Группы', 1, { accent: '5' }))}</button>`],
      ['общие', `<button class="sm-item" type="button">${itemHTML(sub('Разобрать', 1, { count: '62' }))}</button>`],
      ['стрелка', `<button class="sm-item" type="button">${itemHTML(sub('Скрипты', 1, 'arrow'))}</button>`],
      ['плюс', `<button class="sm-item" type="button">${itemHTML(sub('Заметки', 1, 'plus'))}</button>`]] },
  ];
  const itemKindsBox = kindsBox.appendChild(el('div', 'kinds__items')); // колонкой справа от видов подменю
  for (const k of ITEM_KINDS) {
    const box = el('div', 'submenu submenu--wide');
    const panel = el('div', 'submenu__panel');
    const states = el('div', 'item-kind__states');
    for (const [state, html] of k.rows) {
      const row = html.includes('sm-head') ? el('div', 'submenu__head', html) : el('div', 'submenu__cols', `<div class="submenu__col">${html}</div>`);
      panel.append(row);
      states.append(el('div', 'item-kind__state', state));
    }
    box.append(panel);
    const kind = el('div', 'kind', `<div class="kind__label">${k.label}</div>`);
    const body = el('div', 'item-kind');
    body.append(box, states);
    kind.append(body);
    itemKindsBox.append(kind);
  }

  // ---------- Позиционирование контента (переключатель в шапке) ----------
  // «Растянуть» — контент на всю рабочую область; «По центру» / «Слева» — блок 1238
  // (аккордеон + контент + информеры + ЦУ) по центру области 1538 или у её левого края.
  // Плавно меняются ширина середины и центровка (CSS, --mid / --center): середина перестраивается
  // по ширине, аккордеон и ЦУ идут за её краями.
  const ALIGN_MS = 300; // как transition у .stage.is-aligning
  const alignBtns = [...document.querySelectorAll('#alignGroup .tb-btn')];
  let alignTimer = null;
  function setAlign(align) {
    if (align === state.align) return;
    state.align = align;
    clearTimeout(alignTimer);
    stage.classList.add('is-aligning');
    stage.classList.toggle('is-aligned', align !== 'stretch');
    // Центровку не снимаем при «Растянуть»: сдвиг сам уходит в 0, пока середина расширяется.
    if (align !== 'stretch') stage.classList.toggle('is-align-center', align === 'center');
    for (const b of alignBtns) {
      const on = b.dataset.align === align;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on);
    }
    closeSubmenu();
    alignTimer = setTimeout(() => stage.classList.remove('is-aligning'), ALIGN_MS);
  }
  for (const b of alignBtns) b.addEventListener('click', () => setAlign(b.dataset.align));

  // ---------- Навигация ----------
  // Главная или скелетон страницы раздела (один на все разделы).
  function updatePage() {
    const page = state.page.section && !stage.classList.contains('properties-comparison') ? 'skeleton' : 'main';
    pageMain.hidden = page !== 'main';
    pageSkeleton.hidden = page !== 'skeleton';
    stage.classList.toggle('is-skeleton', page === 'skeleton');
    renderMobile();
  }
  // Строки-заглушки реестра в скелетоне
  $('#skList').innerHTML = '<div class="sk-row"><div class="sk-row__pic"></div><div class="sk-row__body"><div class="sk-row__lines"></div><div class="sk-row__tag"></div></div></div>'.repeat(SKELETON_ROWS);

  // Переход на другую страницу при несохранённых правках (история не на исходном снимке) — сначала «Сохранить изменения
  // текущей страницы?»: «Да» — правки остаются, «Нет» — откатываются, в обоих случаях переход; «Отмена» — остаться.
  const navConfirm = $('#navConfirm');
  let navPending = null;
  function navigate(section, item) {
    const same = state.page.section === section && state.page.item === item;
    if (!same && pageDirty()) {
      navPending = { section, item };
      closeSubmenu();
      setPanelOpen(false);
      navConfirm.hidden = false;
      return;
    }
    goPage(section, item);
  }
  navConfirm.addEventListener('click', (e) => {
    const answer = e.target.closest('[data-answer]')?.dataset.answer;
    if (!answer) return;
    navConfirm.hidden = true;
    const to = navPending;
    navPending = null;
    if (answer === 'cancel' || !to) return;
    if (answer === 'no') restore(hist[0]);
    if (answer === 'yes') saveAdminTabs();
    resetHistory(); // сохранено или откачено — новая страница начинает с чистой истории
    goPage(to.section, to.item);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || navConfirm.hidden) return;
    e.stopImmediatePropagation(); // Esc — как «Отмена»
    navConfirm.hidden = true;
    navPending = null;
  }, true);
  function goPage(section, item) {
    state.page = { section, item };
    if (section) leaveTabs();
    updatePage();
    closeSubmenu();
    setPanelOpen(false);
    setMobAcc(false); // выбор страницы закрывает мобильный аккордеон
  }

  // ---------- Мобильный вид ----------
  // Кнопка «мобилка» в шапке: вместо аккордеона и контента — экран 400 с картинкой страницы
  // (Главная / скелетон раздела) и ННП внизу. ННП: «Меню», «Главная», затем разделы аккордеона по порядку;
  // клик по разделу открывает его страницу. «Меню» открывает аккордеон поверх экрана: закрывается по затемнению,
  // повторному «Меню» и выбору страницы; пункты мобильного аккордеона без кликов (только ховер / нажатие).
  // Узлы ищутся при каждом вызове: renderMobile зовётся и из рендера аккордеона при запуске.
  const isMobile = () => stage.classList.contains('is-mobile');
  const MOB_PAGES = { main: 'assets/img/mobile/main.png', skeleton: 'assets/img/mobile/skeleton.png' };

  // У активного пункта ННП иконка залитая (Figma 18871:38476: Контакты E928 → E98E, Главная E933 → E98A) — пары из Accordion-Font.
  // Свои иконки, фото и календарь — без заливки, только темнее.
  const NNP_FILLED = {
    '': '', '': '', '': '', '': '', '': '', '': '',
    '': '', '': '', '': '', '': '', '': '', '': '',
  };
  const nnpGlyph = (ch, on) => `<span class="nnp__glyph">${on ? NNP_FILLED[ch] ?? ch : ch}</span>`;
  function nnpIconHTML(sec, on) {
    if (sec.customIcon) return customGlyph(sec.customIcon);
    if (sec.photo) return `<img class="acc-item__photo" src="${sec.photo}" alt="">`;
    if (sec.calendar) return calendarHTML();
    return nnpGlyph(sec.icon, on);
  }
  function nnpItemHTML(id, icon, text, on, count) {
    return `<button class="nnp__item${on ? ' is-on' : ''}" type="button" data-id="${id}">
      <span class="nnp__icon">${icon}</span><span class="nnp__text">${text}</span>${count ? `<span class="nnp__count">${count}</span>` : ''}</button>`;
  }

  function renderMobile() {
    if (!stage.classList.contains('is-mobile')) return;
    const { section } = state.page;
    $('#mobPage').src = MOB_PAGES[section ? 'skeleton' : 'main'];
    $('#mobLogo').hidden = !!section; // логотип — только в шапке Главной
    $('#nnpList').innerHTML = nnpItemHTML('', nnpGlyph('', !section), 'Главная', !section)
      + SECTIONS.map((s) => nnpItemHTML(s.id, nnpIconHTML(s, s.id === section), s.short, s.id === section, secCount(s)?.accent)).join('');
    $('#mobAccList').innerHTML = SECTIONS.map((s) => `<li class="mob-acc__item${s.id === section ? ' is-selected' : ''}${s.pinned ? ' is-pinned' : ''}">
      <div class="mob-acc__btn"><span class="mob-acc__icon">${iconHTML(s)}</span><span class="mob-acc__title">${s.title}</span></div></li>`).join('');
  }

  function setMobAcc(open) {
    const box = $('#mobAcc');
    if (box) box.hidden = !open;
    $('#nnpMenu')?.classList.toggle('is-on', open);
  }

  function setMobile(on) {
    if (on === isMobile()) return;
    closeOtherWindows();
    closePopups();
    closeSubmenu();
    closeAccMore();
    stage.classList.toggle('is-mobile', on);
    $('#mob').hidden = !on;
    $('#devDesktop').classList.toggle('is-active', !on);
    $('#devMobile').classList.toggle('is-active', on);
    setMobAcc(false);
    renderMobile();
  }
  $('#devDesktop').addEventListener('click', () => setMobile(false));
  for (const n of document.querySelectorAll('.mob-acc__saby, .mob-logo__saby')) n.innerHTML = $('#goHome').innerHTML;
  $('#nnpMenu').addEventListener('click', () => setMobAcc($('#mobAcc').hidden));
  $('#mobVeil').addEventListener('click', () => setMobAcc(false));
  $('#nnpList').addEventListener('click', (e) => {
    const item = e.target.closest('.nnp__item');
    if (item) navigate(item.dataset.id || null, null);
  });

  // Клик по шапке аккордеона, включая логотип, ведёт на «Главную».
  $('.acc-header__row').addEventListener('click', (e) => {
    if (e.target.closest('.acc-plus')) return;
    navigate(null, null);
  });

  // Клик вне подменю и аккордеона закрывает подменю.
  stage.addEventListener('mousedown', (e) => {
    if (!state.openSection) return;
    if (e.target.closest('.submenu') || e.target.closest('.acc-item')) return;
    closeSubmenu();
  });

  // ---------- Окна настроек (общее) ----------
  // Открыто всегда только одно окно. Окно открывается поверх вызвавшей кнопки (левый край — по кнопке,
  // верх — по верху шапки, как в макете) и перетаскивается за шапку в пределах сцены.
  const windows = {}; // имя → { win, btn, onOpen, onClose }
  let openWin = null;

  // Одновременно открыто одно окно или меню конструктора: «Меню», «Логотип», окна правой панели, «Вкладки», «Язык» или «⋮» правого тулбара.
  // Каждое окно перед открытием закрывает остальные (своё закрывать не нужно — его закрывающая функция ничего не сломает).
  function closeOtherWindows() {
    closeTabsColor();
    setWindow(null);
    closeRp();
    closeRpMore();
    if (tw) closeTabsWin();
    closeLangMenu();
    closeItemWin();
  }

  function registerWindow(name, { win, btn, onOpen = () => {}, onClose = () => {} }) {
    windows[name] = { win, btn, onOpen, onClose };
    btn.addEventListener('click', () => setWindow(openWin === name && !openFrom ? null : name));
    win.querySelector('.sw-done').addEventListener('click', () => setWindow(null));
    win.querySelector('.sw-close').addEventListener('click', () => setWindow(null));
    win.querySelector('.set-win__head').addEventListener('mousedown', (e) => startDrag(e, win));
  }

  // from — элемент, из которого открыто окно (по умолчанию его кнопка в шапке конструктора).
  // Из шапки: левый край по кнопке, верх по верху шапки, кнопка подсвечена. Из аккордеона (птичка): окно
  // встаёт углом на угол шапки аккордеона (отступы 12 и 7 от птички), кнопка в шапке не подсвечена.
  let openFrom = null;
  // from — элемент, от которого открыто окно (птичка аккордеона — окно на нём); side = { right } — окно справа от right в 8px, верх — по from
  function setWindow(name, from = null, side = null) {
    if (name) closeOtherWindows();
    if (openWin) {
      const w = windows[openWin];
      w.win.hidden = true;
      w.btn.classList.remove('is-active');
      w.onClose();
    }
    openFrom?.classList.remove('is-win-open');
    openWin = name;
    openFrom = from;
    if (!name) return;
    from?.classList.add('is-win-open');
    const w = windows[name];
    w.win.hidden = false;
    if (from && side) {
      const r = stageRect(from), edge = stageRect(side.right);
      w.win.style.left = Math.round(Math.min(edge.left + edge.width + 8, 1600 - w.win.offsetWidth)) + 'px';
      w.win.style.top = Math.round(Math.max(0, r.top)) + 'px';
    } else if (from) {
      const r = stageRect(from);
      w.win.style.left = Math.round(Math.max(0, r.left - 12)) + 'px';
      w.win.style.top = Math.round(Math.max(0, r.top - 7)) + 'px';
    } else {
      w.btn.classList.add('is-active');
      // 1 — внутренний отступ группы кнопок: окно встаёт по её краю, как в макете (Меню — 8px, Логотип — 86px).
      w.win.style.left = Math.round(stageRect(w.btn).left - 1) + 'px';
      w.win.style.top = '0px';
    }
    w.onOpen();
  }

  function startDrag(e, win, { frame, moveWindow } = {}) {
    if (e.button !== 0 || e.target.closest('button, input, select, textarea, a, [role="button"], .sme-title, .sme-icon, .iw-title, .ae-brand')) return;
    e.preventDefault();
    closePopups();
    const pointerPosition = (event) => frame
      ? [frame.offsetLeft + event.clientX, frame.offsetTop + event.clientY]
      : [event.clientX / scale, event.clientY / scale];
    const [startX, startY] = pointerPosition(e);
    const left0 = win.offsetLeft + (frame?.offsetLeft ?? 0);
    const top0 = win.offsetTop + (frame?.offsetTop ?? 0);
    const move = (ev) => {
      const [x, y] = pointerPosition(ev);
      const left = Math.max(0, Math.min(stage.clientWidth - win.offsetWidth, left0 + x - startX));
      const top = Math.max(0, Math.min(stage.clientHeight - win.offsetHeight, top0 + y - startY));
      if (moveWindow) moveWindow(left, top);
      else {
        win.style.left = left + 'px';
        win.style.top = top + 'px';
      }
    };
    const head = e.currentTarget;
    if (frame) {
      head.setPointerCapture(e.pointerId);
      head.addEventListener('pointermove', move);
      head.addEventListener('lostpointercapture', () => {
        head.removeEventListener('pointermove', move);
        win.classList.remove('is-dragging');
      }, { once: true });
      win.classList.add('is-dragging');
      return;
    }
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      win.classList.remove('is-dragging');
    };
    win.classList.add('is-dragging');
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  // Всплывающие списки внутри окон («Состояние панели», «Иконка»).
  function closePopups() { closeDropdown(); closeIconMenu(); closeTabMenus(); }

  // ---------- Окно «Меню» ----------
  const menuWin = $('#menuWin');
  const resetBtn = $('#mwReset');
  const narrowLink = $('#mwNarrowLink');
  const dropdown = $('#mwMenu');
  const dropdownList = $('#mwMenuList');

  const panelView = () => (isNarrow() ? settings.narrowView : 'wide');

  function renderWin() {
    narrowLink.textContent = PANEL_VIEWS.find((v) => v.id === panelView()).title;
    const forced = triggerForced();
    for (const r of menuWin.querySelectorAll('.mw-radio')) {
      const value = r.dataset.trigger;
      r.classList.toggle('is-on', value === trigger());
      r.classList.toggle('is-forced', forced && value === 'hover');
      r.disabled = forced && value === 'click';
    }
    resetBtn.disabled = Object.keys(DEFAULTS).every((k) => settings[k] === DEFAULTS[k]);
  }

  // Любое изменение в окне применяется к аккордеону сразу.
  function update(patch) {
    Object.assign(settings, patch);
    closeSubmenu();
    applyView();
    renderWin();
  }

  registerWindow('menu', { win: menuWin, btn: $('#menuBtn'), onOpen: renderWin, onClose: closeDropdown });
  resetBtn.addEventListener('click', () => update(DEFAULTS));
  for (const r of menuWin.querySelectorAll('.mw-radio')) r.addEventListener('click', () => update({ submenuTrigger: r.dataset.trigger }));
  // Бургер в шапке аккордеона сворачивает / разворачивает меню — как «Широкий» и узкие виды в окне «Меню».
  $('#accBurger').addEventListener('click', () => update({ view: isNarrow() ? 'wide' : 'narrow' }));
  // Значки ховера загружаем заранее, иначе при первом наведении круг на миг пустой.
  for (const n of ['collapse', 'expand']) new Image().src = `assets/img/burger-${n}.svg`;

  // Выпадающий список «Состояние панели»: всегда открывается на одном месте — первый пункт встаёт на место ссылки.
  function openDropdown() {
    dropdownList.innerHTML = '';
    PANEL_VIEWS.forEach((v) => {
      const b = el('button', 'mw-menu__item' + (v.id === panelView() ? ' is-on' : ''),
        `<span class="mw-menu__dot"></span><span class="mw-menu__text">${v.title}</span>`);
      b.type = 'button';
      b.addEventListener('click', () => { closeDropdown(); update(v.id === 'wide' ? { view: 'wide', narrowView: DEFAULTS.narrowView } : { view: 'narrow', narrowView: v.id }); });
      dropdownList.append(b);
    });
    dropdown.hidden = false;
    const r = stageRect(narrowLink);
    // 30 = отступ списка 8 + отступ пункта 8 + маркер 12 + 2; 12 — верхний отступ списка, 16 — половина пункта.
    dropdown.style.left = (r.left - 30) + 'px';
    dropdown.style.top = (r.top + r.height / 2 - 12 - 16) + 'px';
  }
  function closeDropdown() { dropdown.hidden = true; }

  narrowLink.addEventListener('click', () => (dropdown.hidden ? openDropdown() : closeDropdown()));
  $('#mwMenuClose').addEventListener('click', closeDropdown);
  stage.addEventListener('mousedown', (e) => {
    if (dropdown.hidden || e.target.closest('#mwMenu') || e.target === narrowLink) return;
    closeDropdown();
  });

  // ---------- Меню «Язык» (Figma 16065:176561) ----------
  // Кнопка «Язык RU» в шапке открывает меню языков. Пока только ховеры: клик по языку и «•••» ничего не делают.
  // Строка выбранного языка встаёт на высоту кнопки, ✕ меню — ровно поверх ✕ шапки конструктора (как на макете экрана).
  const LANGS = [['RU', 'Русский'], ['EN', 'English'], ['KK', 'Қазақша'], ['FR', 'Français'], ['UZ', 'Oʻzbek'], ['AR', 'اللغة العربية'], ['HE', 'עִברִי']];
  const langBtn = $('#langBtn');
  const langMenu = $('#langMenu');
  $('#langMenuList').innerHTML = LANGS.map(([code, name], i) =>
    `<div class="mw-menu__item${i === 0 ? ' is-on' : ''}"><span class="mw-menu__dot"></span><span class="lang-menu__code">${code}</span><span class="mw-menu__text">${name}</span></div>`).join('') +
    '<div class="lang-menu__more"><img src="assets/img/lang-more.svg" width="32" height="10" alt="Ещё"></div>';

  function openLangMenu() {
    closeOtherWindows(); // меню «Язык» — как окно: открыто одно
    langMenu.hidden = false;
    langBtn.classList.add('is-active');
    const btn = stageRect(langBtn);
    const close = stageRect($('.ctor-header .close-btn'));
    // правый край меню — по центру ✕ шапки (✕ меню: right −14, 28px); 12 — верхний отступ списка, 16 — половина строки
    langMenu.style.left = Math.round(close.left + close.width / 2 - langMenu.offsetWidth) + 'px';
    langMenu.style.top = Math.round(btn.top + btn.height / 2 - 12 - 16) + 'px';
  }
  function closeLangMenu() { langMenu.hidden = true; langBtn.classList.remove('is-active'); }

  langBtn.addEventListener('click', () => (langMenu.hidden ? openLangMenu() : closeLangMenu()));
  $('#langMenuClose').addEventListener('click', closeLangMenu);
  stage.addEventListener('mousedown', (e) => {
    if (!langMenu.hidden && !e.target.closest('#langMenu, #langBtn')) closeLangMenu();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !langMenu.hidden) closeLangMenu(); });

  // ---------- Окно «Логотип» ----------
  // Логотип — иконка вместо птички в шапке аккордеона. «Загрузка» подставляет случайную иконку из набора.
  const LOGOS = ['leaf', 'sun', 'drop', 'hex', 'star'].map((n) => `assets/img/logos/${n}.svg`);
  const logoWin = $('#logoWin');
  const logoReset = $('#lwReset');
  const iconMenu = $('#iconMenu');
  let logo = null; // null — стандартная птичка

  const logoHTML = () => (logo ? `<img class="logo-img" src="${logo}" width="24" height="24" alt="">` : '<span class="ico24"></span>');

  // Логотип применяется сразу: в шапке аккордеона и в превью окна.
  function renderLogo() {
    for (const b of document.querySelectorAll('.acc-bird')) b.innerHTML = logoHTML(); // и птичка в шапке редактора аккордеона
    $('#lwBird .lw-bird__logo').innerHTML = logoHTML();
    logoReset.disabled = logo === null;
  }

  function setLogo(src) { logo = src; renderLogo(); }

  // Меню «Иконка»: открывается так, что скрепка в его заголовке встаёт на место нажатой кнопки.
  function openIconMenu(trigger) {
    iconMenu.hidden = false;
    const r = stageRect(trigger);
    // 20 — отступ заголовка слева, 12 — половина иконки 24; 8 — верхний отступ меню, 14 — половина строки заголовка.
    iconMenu.style.left = Math.round(r.left + r.width / 2 - 20 - 12) + 'px';
    iconMenu.style.top = Math.round(r.top + r.height / 2 - 8 - 14) + 'px';
  }
  function closeIconMenu() { iconMenu.hidden = true; }

  registerWindow('logo', { win: logoWin, btn: $('#logoBtn'), onOpen: renderLogo, onClose: closeIconMenu });
  // Птичка в шапке аккордеона открывает то же окно, что кнопка «Логотип» в шапке конструктора.
  // «Пользователь» логотип не настраивает: окна нет ни из шапки конструктора, ни из аккордеона, ни из его редактора.
  logoReset.addEventListener('click', () => setLogo(null));
  $('#lwBird').addEventListener('click', (e) => openIconMenu(e.currentTarget));
  $('#iconMenuClose').addEventListener('click', closeIconMenu);
  for (const item of iconMenu.querySelectorAll('.icon-menu__item')) {
    item.addEventListener('click', () => {
      const choices = LOGOS.filter((src) => src !== logo);
      setLogo(choices[Math.floor(Math.random() * choices.length)]);
      closeIconMenu();
    });
  }
  stage.addEventListener('mousedown', (e) => {
    if (iconMenu.hidden || e.target.closest('#iconMenu') || e.target.closest('#lwBird')) return;
    closeIconMenu();
  });

  // ---------- Окна правой панели ----------
  // Клик по иконке открывает её окно слева от колонки, повторный — закрывает; открыто одно окно.
  // Закрывают также клик мимо окна, Esc, открытие окна настроек, подменю или редактора.
  // Верх окна — по верху иконки, высота — по содержимому; data-fit="full" («Магазин») — до низа панели.
  let rpOpen = null;
  const rpBtn = (name) => $(`.rp-btn[data-rp="${name}"]`);

  const searchPanel = $('#rp-search');
  const searchOptions = $('.rp-add', searchPanel);
  const availableSearches = $('.rp-add__list', searchOptions);
  const searchChip = $('.rp-chip', searchPanel).cloneNode(true);
  const searchField = $('#pageMain .pg-search');
  const searchRow = searchField.closest('.pg-head');
  const headerActions = $('.pg-head__right', searchRow);

  function updateSearchRow() {
    searchField.hidden = !$('.rp-chip', searchPanel);
    searchRow.hidden = searchField.hidden && ![...headerActions.children].some(
      action => getComputedStyle(action).display !== 'none'
    );
  }

  // Сценарий, вариант и лимит вкладок меняют видимость команд в шапке.
  new MutationObserver(updateSearchRow).observe(stage, {
    attributeFilter: ['class', 'data-scenario', 'data-variant']
  });
  updateSearchRow();

  searchPanel.addEventListener('click', (event) => {
    const remove = event.target.closest('.rp-chip__x');
    const add = event.target.closest('.rp-add__item');
    if (remove) {
      const chip = remove.closest('.rp-chip');
      const option = el('button', 'rp-add__item');
      option.type = 'button';
      option.textContent = $('.rp-chip__name', chip).textContent;
      availableSearches.append(option);
      chip.remove();
    } else if (add) {
      const chip = searchChip.cloneNode(true);
      $('.rp-chip__name', chip).textContent = add.textContent;
      searchOptions.before(chip);
      add.remove();
    } else {
      return;
    }
    searchOptions.hidden = !availableSearches.childElementCount;
    updateSearchRow();
  });

  function openRp(name) {
    const win = $('#rp-' + name);
    closeRp();
    if (!win) return;
    closeOtherWindows();
    closeSubmenu();
    rpOpen = name;
    const btn = rpBtn(name);
    btn.classList.add('is-active');
    win.hidden = false;
    win.style.top = Math.round(stageRect(btn).top) + 'px';
    win.style.bottom = win.dataset.fit === 'full' ? '8px' : '';
  }

  function closeRp() {
    if (!rpOpen) return;
    closeRpMenu();
    $('#rp-' + rpOpen).hidden = true;
    rpBtn(rpOpen).classList.remove('is-active');
    rpOpen = null;
  }

  for (const b of document.querySelectorAll('.rp-btn[data-rp]')) {
    b.addEventListener('click', () => (rpOpen === b.dataset.rp ? closeRp() : openRp(b.dataset.rp)));
  }
  stage.addEventListener('mousedown', (e) => {
    if (!rpMenu.hidden && !e.target.closest('#rpMenu, .rp-link')) closeRpMenu();
    if (rpOpen && !e.target.closest('.rp-win, .rp-btn[data-rp], #rpMenu')) closeRp();
  });
  // Esc сначала закрывает выпадающий список, потом окно.
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!rpMenu.hidden) closeRpMenu();
    else closeRp();
  });

  // «Магазин»: список категорий (статика с ховером). open — раскрытый раздел, closed — свёрнутый, child — подраздел.
  const SHOP_CATS = [
    ['Все', 239, 'selected'], ['Секции', 4], ['Продажи', 32, 'open'],
    ['Каталог и цены', 7, 'child'], ['Розница', 10, 'child'], ['Presto', 2, 'child'], ['Saby Clients', 1, 'child'], ['Документы продаж', 6, 'child'],
    ['Отчетность', 7, 'closed'], ['Базовые возможности', 9, 'closed'], ['Документооборот', 5, 'closed'], ['Управление персоналом', 26, 'closed'],
    ['Бухгалтерия и зарплата', 40, 'closed'], ['Деньги', 5], ['Торги', 13], ['Компании', 9], ['Маркетинг', 6],
    ['CRM и контакт центр', 32, 'closed'], ['Задачи и проекты', 6], ['Корпоративная соцсеть', 21, 'closed'], ['Видеонаблюдение', 1],
    ['Управление транспортом', 6], ['Сайт', 21, 'closed'],
  ];
  const ARROWS = { open: '&#xE9AA;', closed: '&#xE9C2;' };
  $('#rpCats').innerHTML = SHOP_CATS.map(([name, count, kind]) =>
    `<div class="rp-cat${kind === 'child' ? ' rp-cat--child' : ''}${kind === 'selected' ? ' is-selected' : ''}">` +
    `<span class="ico rp-cat__arrow">${ARROWS[kind] ?? ''}</span><span class="rp-cat__name">${name}</span><span class="rp-cat__count">${count}</span></div>`).join('');

  // Карточки на картинке превью (координаты из макета 16041:48565, полоса виджета «Вкладки» вырезана): [x, y, ширина, высота, большая — с «+»].
  const SHOP_WIDGETS = [
    [12, 35, 75.5, 32], [95.5, 35, 75.5, 32], [179, 35, 75.5, 32], [262.5, 35, 75.5, 32], // секции
    [12, 154, 326, 50, true], [12, 279, 326, 202, true], [12, 541, 326, 50, true], // наценка, номенклатура, остаток
    [12, 666, 326, 202, true], // отчеты
  ];
  $('#rpShopPv').insertAdjacentHTML('beforeend', SHOP_WIDGETS.map(([x, y, w, h, big]) =>
    `<div class="rp-wz" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${big ? '<span class="ico24 rp-wz__plus">&#xEAE9;</span>' : ''}</div>`).join(''));

  // «Настройки»: переключатель «Информеры» и выпадающие списки «На странице / В окне».
  // Выключенные «Информеры» прячут кнопки телефона и чата в колонке информеров (styles.css, .no-informers).
  const informers = $('#rpInformers');
  informers.addEventListener('click', () => {
    const on = !informers.classList.contains('is-on');
    informers.classList.toggle('is-on', on);
    informers.setAttribute('aria-checked', on);
    state.informers = on;
    stage.classList.toggle('no-informers', !on);
  });

  const rpMenu = $('#rpMenu');
  const rpMenuList = $('#rpMenuList');
  const NOTICE_MODES = ['На странице', 'В окне'];
  let rpMenuLink = null;

  // Как «Состояние панели» в окне «Меню»: выбранный пункт встаёт на место ссылки.
  function openRpMenu(link) {
    rpMenuLink = link;
    rpMenuList.innerHTML = '';
    NOTICE_MODES.forEach((title, i) => {
      const b = el('button', 'mw-menu__item' + (title === link.textContent ? ' is-on' : ''),
        `<span class="mw-menu__dot"></span><span class="mw-menu__text">${title}</span>`);
      b.type = 'button';
      b.addEventListener('click', () => { link.textContent = title; closeRpMenu(); });
      rpMenuList.append(b);
    });
    rpMenu.hidden = false;
    const r = stageRect(link);
    const at = Math.max(0, NOTICE_MODES.indexOf(link.textContent));
    rpMenu.style.left = (r.left - 30) + 'px';
    rpMenu.style.top = (r.top + r.height / 2 - 12 - 16 - at * 38) + 'px';
  }
  function closeRpMenu() { rpMenu.hidden = true; rpMenuLink = null; }

  for (const link of document.querySelectorAll('#rp-settings .rp-link')) {
    link.addEventListener('click', () => (rpMenuLink === link ? closeRpMenu() : openRpMenu(link)));
  }
  $('#rpMenuClose').addEventListener('click', closeRpMenu);

  // «⋮»: меню действий и общий выбор страницы или вкладки.
  const rpMore = $('#rpMore');
  const rpMoreMenu = $('#rpMoreMenu');
  const rpCopyNotice = $('#rpCopyNotice');
  const rpUploadComputer = $('#rpUploadComputer');
  const rpUploadComputerPanel = $('#rpUploadComputerPanel');
  const rpPublishNotice = $('#rpPublishNotice');
  const rpPublishNoticeButton = rpPublishNotice.querySelector('button');
  const headerPublish = $('#headerPublish');
  const headerReset = $('#headerReset');
  const headerResetMenu = el('div', 'mw-menu rp-scope-menu', `
    <div class="mw-menu__list">
      <div class="icon-menu__title rp-scope-menu__title" id="headerResetTitle">Сбросить изменения</div>
      <button class="mw-menu__item" type="button" data-reset="all"><span class="mw-menu__text">Все</span></button>
      <button class="mw-menu__item" type="button" data-reset="tab"><span class="mw-menu__text">Текущей вкладки</span></button>
      <button class="mw-menu__item" type="button"><span class="mw-menu__text">Центр уведомлений</span></button>
    </div>`);
  headerResetMenu.id = 'headerResetMenu';
  headerResetMenu.setAttribute('role', 'group');
  headerResetMenu.setAttribute('aria-labelledby', 'headerResetTitle');
  headerResetMenu.hidden = true;
  const headerResetClose = addHeaderMenuClose(headerResetMenu);
  stage.append(headerResetMenu);

  function addHeaderMenuClose(menu) {
    const title = $('.rp-scope-menu__title', menu);
    const row = el('div', 'rp-scope-menu__head');
    const close = el('button', 'icon-menu__close rp-scope-menu__close',
      '<img src="assets/img/close-popup.svg" width="28" height="28" alt="">');
    close.type = 'button';
    close.setAttribute('aria-label', 'Закрыть');
    title.before(row);
    row.append(title, close);
    return close;
  }
  let publishReturnFocus = rpMore;
  let pendingPublish = null;
  const publishTitle = $('#rpPublishNoticeMsg');
  const publishDetails = $('#rpPublishNoticeDetails');
  const defaultPublishDetails = publishDetails.textContent;
  const rpUploadNotice = $('#rpUploadNotice');
  function openRpUploadNotice() {
    for (const button of rpUploadNotice.querySelectorAll('[data-upload-mode]')) {
      button.hidden = !canUploadTabs(button.dataset.uploadMode);
    }
    rpUploadNotice.hidden = false;
    rpUploadNotice.querySelector('button:not([hidden]):not(:disabled)').focus();
  }
  let rpScopeTrigger = null;
  function setRpScopeTrigger(trigger) {
    if (rpScopeTrigger) {
      rpScopeTrigger.setAttribute('aria-expanded', 'false');
      document.getElementById(rpScopeTrigger.getAttribute('aria-controls')).hidden = true;
    }
    rpScopeTrigger = trigger;
    if (trigger) {
      const submenu = document.getElementById(trigger.getAttribute('aria-controls'));
      if (submenu.id === 'rpScopeMenu') renderTabScope(rpScopeTabs, tabs);
      submenu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      submenu.setAttribute('aria-labelledby', trigger.id);
      const firstItem = submenu.querySelector('.mw-menu__item');
      submenu.style.top = `${trigger.offsetTop - firstItem.offsetTop}px`;
    }
  }
  function openRpMore() {
    closeOtherWindows();
    closeTabMenus();
    rpMoreMenu.hidden = false;
    rpMore.classList.add('is-active');
    const r = stageRect(rpMore);
    rpMoreMenu.style.left = Math.round(r.left + r.width / 2 - rpMoreMenu.offsetWidth) + 'px';
    rpMoreMenu.style.top = Math.round(r.top + r.height / 2 - 8 - 14) + 'px';
  }
  function closeRpMore() {
    setRpScopeTrigger(null);
    rpMoreMenu.hidden = true;
    rpMore.classList.remove('is-active');
  }
  function unpublishedTabs() {
    return stage.dataset.scenario === 'editor-admin' ? tabs.filter(hasUnpublishedTabChanges) : [];
  }

  function draftSharedIds() {
    return tabs.filter((tab) => !isTabPrivate(tab)).map((tab) => tab.id);
  }

  function hasStructureChanges() {
    return stage.dataset.scenario === 'editor-admin' &&
      JSON.stringify(draftSharedIds()) !== JSON.stringify(publishedSharedIds);
  }

  function planPublication(id, beforeId) {
    const all = id === undefined;
    const selected = unpublishedTabs().filter((tab) => all ? !isTabPrivate(tab) : tab.id === id);
    const promoted = all ? [] : selected.filter(isTabPrivate);
    const ids = all ? draftSharedIds() : [...publishedSharedIds];
    if (promoted.length) {
      const index = ids.indexOf(beforeId);
      ids.splice(index < 0 ? ids.length : index, 0, promoted[0].id);
    }
    const availableToAll = ids.some((tabId) => {
      const tab = selected.find((item) => item.id === tabId) ?? publishedTabs.get(tabId)?.tab;
      return tab && !tab.roleGroups?.length;
    });
    return { selected, promoted, ids, beforeId, all, availableToAll };
  }

  function publishTabs({ selected, promoted, ids, beforeId }) {
    for (const tab of selected) {
      delete tab.audience;
      delete tab.publicationWithdrawn;
      publishedTabs.set(tab.id, tabPublication(tab));
    }
    for (const id of publishedSharedIds) {
      if (!ids.includes(id) && !tabs.some((tab) => tab.id === id)) publishedDeletedTabIds.add(id);
    }
    for (const id of ids) publishedDeletedTabIds.delete(id);
    publishedSharedIds = ids;
    if (promoted.length) {
      tabs = tabs.filter((tab) => !promoted.includes(tab));
      const index = tabs.findIndex((tab) => tab.id === beforeId);
      tabs.splice(index < 0 ? tabs.length : index, 0, ...promoted);
    }
    tabsChanged();
  }

  function openPublishNotice(trigger, id, beforeId) {
    const plan = planPublication(id, beforeId);
    if (!plan.selected.length && !(plan.all && hasStructureChanges())) return;
    pendingPublish = plan;
    closeRpMore();
    publishReturnFocus = trigger;
    publishTitle.textContent = plan.all
      ? 'Опубликовать изменения вкладок?'
      : `Опубликовать «${plan.selected[0].title}»?`;
    publishDetails.textContent = !plan.availableToAll
      ? 'В аккаунте должна остаться вкладка, доступная всем. Сначала опубликуйте настройки доступа такой вкладки.'
      : plan.all
        ? 'Изменения общих вкладок будут опубликованы после сохранения редактора. Личные вкладки останутся без изменений.'
        : !plan.promoted.length
          ? 'Изменения этой общей вкладки будут опубликованы после сохранения редактора.'
          : plan.selected[0].roleGroups?.length
            ? 'После сохранения редактора страница будет доступна пользователям с выбранными ролями.'
            : defaultPublishDetails;
    rpPublishNoticeButton.disabled = !plan.availableToAll;
    rpPublishNotice.hidden = false;
    $('button:not(:disabled)', rpPublishNotice).focus();
  }
  function confirmAllPublication(trigger) {
    closeOtherWindows();
    closeTabMenus();
    openPublishNotice(trigger);
  }
  headerPublish.addEventListener('click', () => {
    if (stage.dataset.scenario !== 'dashboard-as-file') confirmAllPublication(headerPublish);
  });

  function positionHeaderMenu(trigger, menu, close) {
    const r = stageRect(trigger);
    const menuRect = stageRect(menu);
    const closeRect = stageRect(close);
    const left = r.left + r.width / 2 - (closeRect.left - menuRect.left + closeRect.width / 2);
    const top = r.top + r.height / 2 - (closeRect.top - menuRect.top + closeRect.height / 2);
    menu.style.left = `${Math.round(Math.max(0, Math.min(left, stage.clientWidth - menu.offsetWidth)))}px`;
    menu.style.top = `${Math.round(Math.max(0, Math.min(top, stage.clientHeight - menu.offsetHeight)))}px`;
    $('.mw-menu__item:not(:disabled)', menu).focus({ preventScroll: true });
  }

  function closeHeaderReset() {
    headerResetMenu.hidden = true;
    headerReset.setAttribute('aria-expanded', 'false');
  }

  headerReset.addEventListener('click', () => {
    const wasOpen = !headerResetMenu.hidden;
    closeHeaderReset();
    if (wasOpen) return;
    closeRpMore();
    closeTabMenus();
    headerResetMenu.hidden = false;
    headerReset.setAttribute('aria-expanded', 'true');
    positionHeaderMenu(headerReset, headerResetMenu, headerResetClose);
  });
  headerResetMenu.addEventListener('click', (event) => {
    const scope = event.target.closest('[data-reset]')?.dataset.reset;
    if (!scope && !event.target.closest('.rp-scope-menu__close')) return;
    closeHeaderReset();
    if (scope) resetHeaderChanges(scope);
    headerReset.focus();
  });
  stage.addEventListener('mousedown', (event) => {
    if (!event.target.closest('#headerReset, #headerResetMenu')) closeHeaderReset();
  });
  stage.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || headerResetMenu.hidden) return;
    closeHeaderReset();
    headerReset.focus();
  });
  rpMore.addEventListener('click', () => (rpMoreMenu.hidden ? openRpMore() : closeRpMore()));
  $('#rpCopy').addEventListener('click', async () => {
    closeRpMore();
    rpMore.focus({ preventScroll: true });
    let copied = false;
    try {
      await navigator.clipboard.writeText(snapshot());
      copied = true;
    } catch {
      // Доступ к буферу может быть запрещён настройками браузера.
    }
    rpCopyNotice.classList.toggle('is-error', !copied);
    $('.rp-copy-notice__check', rpCopyNotice).hidden = !copied;
    rpCopyNotice.hidden = false;
    $('.rp-copy-notice__message', rpCopyNotice).textContent = copied
      ? 'Скопировано в буфер обмена'
      : 'Не удалось скопировать';
  });
  $('.rp-copy-notice__close', rpCopyNotice).addEventListener('click', () => {
    rpCopyNotice.hidden = true;
    rpMore.focus({ preventScroll: true });
  });
  rpMoreMenu.addEventListener('click', (e) => {
    const uploadItem = e.target.closest('#rpUploadMenu button');
    if (uploadItem) {
      closeRpMore();
      if (uploadItem === rpUploadComputer) {
        rpUploadComputerPanel.hidden = false;
        rpUploadComputerPanel.querySelector('button').focus({ preventScroll: true });
      } else {
        openRpUploadNotice();
      }
      return;
    }
    const scopeItem = e.target.closest('#rpScopeMenu button');
    const trigger = e.target.closest('#rpDownload, #rpUpload');
    if (scopeItem) {
      rpScopeTrigger?.focus({ preventScroll: true });
    }
    if (e.target.closest('#rpUploadMenu')) return;
    setRpScopeTrigger(trigger === rpScopeTrigger ? null : trigger);
  });
  for (const notice of [rpPublishNotice, rpUploadNotice, rpUploadComputerPanel]) {
    const buttons = notice.querySelectorAll('button');
    const first = buttons[0];
    const cancel = buttons[buttons.length - 1];
    notice.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      notice.hidden = true;
      if (notice === rpPublishNotice) {
        if (button === first && pendingPublish?.availableToAll) publishTabs(pendingPublish);
        pendingPublish = null;
      }
      const uploadMode = button.dataset.uploadMode;
      if (uploadMode) applyDemoUpload(uploadMode);
      if (notice === rpUploadComputerPanel && button === first) openRpUploadNotice();
      else if (notice === rpPublishNotice) {
        const rowId = publishReturnFocus.closest('.tw-row')?.dataset.id;
        const target = rowId ? $(`#twList [data-id="${rowId}"] [data-cmd="more"]`) : publishReturnFocus;
        target?.focus({ preventScroll: true });
      } else rpMore.focus({ preventScroll: true });
    });
    notice.addEventListener('keydown', (e) => {
      const firstEnabled = notice.querySelector('button:not([hidden]):not(:disabled)');
      if (e.key === 'Tab' && document.activeElement === (e.shiftKey ? firstEnabled : cancel)) {
        e.preventDefault();
        (e.shiftKey ? cancel : firstEnabled).focus();
      }
      if (e.key === 'Escape') {
        e.stopPropagation();
        cancel.click();
      }
    });
  }
  $('#rpMoreClose').addEventListener('click', closeRpMore);
  document.addEventListener('mousedown', (e) => {
    if (!rpMoreMenu.hidden && !e.target.closest('#rpMoreMenu, #rpMore')) closeRpMore();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (rpMoreMenu.hidden) return;
    if (!rpScopeTrigger) closeRpMore();
    else {
      rpScopeTrigger.focus({ preventScroll: true });
      setRpScopeTrigger(null);
    }
  });

  // ---------- Меню «⋮» пункта аккордеона (Figma xMQ3ZEN4AUINgwjVoxR8hS 19401:31603) ----------
  // Во всех сценариях конструктора. Крестик меню — ровно поверх «⋮» (крестик: right −14, top 8, 28×28).
  // «Настроить подменю» — редактор подменю; «Переименовать» — каретка в названии на месте; «Переместить» — только ховер
  // (подменю «Вверх / Вниз / В другой раздел» без действий); «Удалить» — пункт уходит (отмена в шапке возвращает).
  // У второй строки (выбранный пункт подменю) то же меню, действия — с этим пунктом подменю.
  const accMore = $('#accMore');
  let am = null; // { id, sub, li }
  const accMoreOn = () => itemSettingsOn();
  function toggleAccMore(id, cmd, sub) {
    if (am && am.id === id && am.sub === sub) { closeAccMore(); return; }
    closeAccMore();
    if (!accMoreOn()) return;
    closeOtherWindows();
    closeSubmenu();
    const li = cmd.closest('.acc-item');
    am = { id, sub, li };
    li.classList.add('is-menu');
    accMore.hidden = false;
    const r = stageRect(cmd);
    // у левого края сцены меню не помещается целиком — прижимается к краю (крестик тогда правее «⋮»)
    accMore.style.left = Math.max(0, Math.round(r.left + r.width / 2 - accMore.offsetWidth)) + 'px';
    accMore.style.top = Math.round(r.top + r.height / 2 - 8 - 14) + 'px';
  }
  function closeAccMore() {
    if (!am) return;
    const { li } = am;
    am = null;
    accMore.hidden = true;
    li.classList.remove('is-menu');
    if (!li.matches(':hover')) li.dispatchEvent(new Event('mouseleave'));
  }
  $('#accMoreClose').addEventListener('click', closeAccMore);
  stage.addEventListener('mousedown', (e) => {
    if (am && !e.target.closest('#accMore, .acc-cmd--dots')) closeAccMore();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && am) closeAccMore(); });
  accMore.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act || !am) return;
    const { id, sub, li } = am;
    closeAccMore();
    if (act === 'edit') openEditor(id);
    else if (act === 'rename') startAccRename(li, id, sub);
    else if (act === 'delete') deleteAccItem(id, sub);
  });

  // Переименование на месте: поле поверх названия, каретка в конце. Enter или уход фокуса — применить, Esc — отменить.
  // Название раздела не меняет заголовок подменю (как в редакторе); у второй строки меняется название пункта подменю.
  function startAccRename(li, id, sub) {
    const sec = SECTIONS.find((s) => s.id === id);
    const title = $(sub ? '.acc-item__sub-title' : '.acc-item__title', li);
    const row = $(sub ? '.acc-item__sub' : '.acc-item__btn', li);
    const t = stageRect(title), l = stageRect(li), rw = stageRect(row);
    const cs = getComputedStyle(title);
    const input = el('input', 'acc-rename');
    input.value = title.textContent;
    Object.assign(input.style, {
      left: (t.left - l.left) + 'px', top: (t.top - l.top) + 'px', height: t.height + 'px',
      width: (rw.left + rw.width - t.left - 12) + 'px', paddingTop: cs.paddingTop,
      fontSize: cs.fontSize, fontWeight: cs.fontWeight, letterSpacing: cs.letterSpacing,
    });
    li.classList.add('is-renaming');
    li.append(input);
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    let done = false;
    const finish = (apply) => {
      if (done) return;
      done = true;
      const value = input.value.replace(/\s+/g, ' ').trim();
      input.remove();
      li.classList.remove('is-renaming');
      if (!apply || !value || value === title.textContent) return;
      if (sub) {
        const [ci, ii] = state.page.item.split(':').map(Number);
        sec.submenu.cols = sec.submenu.cols.map((c) => c.slice());
        sec.submenu.cols[ci][ii] = { ...sec.submenu.cols[ci][ii], title: value };
      } else {
        if (!sec.submenu.headLabel && sec.submenu.head == null) sec.submenu.head = sec.title;
        sec.title = value;
        sec.short = value === PRISTINE[id].title ? PRISTINE[id].short : value;
      }
      renderAccordion();
      record();
    };
    input.addEventListener('blur', () => finish(true));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); finish(true); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
    });
    // клики по полю не доходят до пункта (не открывают подменю)
    for (const type of ['click', 'mousedown']) input.addEventListener(type, (e) => e.stopPropagation());
  }

  // Удаление: раздел уходит из аккордеона (открытая страница раздела — на «Главную»);
  // у второй строки — пункт подменю (страница — раздела по умолчанию), пустая вторая колонка пропадает.
  function deleteAccItem(id, sub) {
    const sec = SECTIONS.find((s) => s.id === id);
    if (sub) {
      const [ci, ii] = state.page.item.split(':').map(Number);
      sec.submenu.cols = sec.submenu.cols.map((c) => c.slice());
      sec.submenu.cols[ci].splice(ii, 1);
      if (ci > 0 && !sec.submenu.cols[ci].length) sec.submenu.cols.splice(ci, 1);
      state.page.item = null;
      updatePage();
    } else {
      SECTIONS.splice(SECTIONS.indexOf(sec), 1);
      if (state.page.section === id) goPage(null, null);
    }
    renderAccordion();
    record();
  }

  // ---------- Редактор подменю ----------
  // ✎ (команда пункта или плавающая кнопка подменю) закрывает подменю и открывает окно редактора:
  // пункты подменю — виджеты, заголовок подменю — первый виджет. Иконка в шапке окна встаёт на иконку пункта.
  // Изменения копятся в черновике (с отменой / повтором) и применяются по ✓; ✕ при изменениях спрашивает.
  const editor = $('#smEditor');
  const shield = $('#smeShield');
  const smeTitle = $('#smeTitle');
  const smeCard = $('#smeCard');
  const smeConfirm = $('#smeConfirm');
  const smeIcon = $('#smeIcon');
  const smeUndo = $('#smeUndo'), smeRedo = $('#smeRedo'), smeReset = $('#smeReset');

  // ed: { sec, draft, hist, at, selected: 'head' | 'ci:ii' | null }
  // draft: { title — название раздела, icon — своя иконка (null — исходная), head — заголовок подменю (отдельная сущность; null у headLabel), showHead, cols }
  let ed = null;
  let iw = null; // окно настроек пункта: { key, title, level, pinned, cmd, show, panel, side, nums, start }

  const cloneDraft = (d) => ({ ...d, cols: d.cols.map((c) => c.slice()) });
  const draftKey = (d) => JSON.stringify([d.title, d.icon, d.head, d.headRight ?? null, d.showHead, d.cols]);

  function editorIconHTML(sec, icon) {
    if (icon) return customGlyph(icon);
    if (sec.photo) return `<img src="${sec.photo}" alt="">`;
    if (sec.calendar) return calendarHTML();
    return `<span class="acc-glyph">${sec.icon}</span>`;
  }

  function openEditor(id) {
    if (stage.dataset.scenario === 'editor-user') return; // пользователь подменю не настраивает
    const sec = SECTIONS.find((s) => s.id === id);
    closeSubmenu();
    closeOtherWindows();
    cancelLeave();
    setPanelOpen(false);
    const draft = {
      title: sec.title, icon: sec.customIcon ?? null, head: sec.submenu.headLabel ? null : sec.submenu.head ?? sec.title,
      headRight: sec.submenu.headRight ?? null, showHead: !sec.submenu.noHead,
      cols: sec.submenu.cols.map((c) => c.slice()),
    };
    ed = { sec, draft, hist: [cloneDraft(draft)], at: 0, selected: null, base: PRISTINE[id] }; // base — к чему возвращает «Вернуть исходное»
    smeConfirm.hidden = true;
    renderEditor();
    shield.hidden = false;
    editor.hidden = false;

    // Иконка шапки окна (центр: 10 + 14 слева, 7 + 16 сверху) — ровно на иконку пункта аккордеона.
    const li = list.querySelector(`[data-id="${id}"]`);
    const r = stageRect($('.acc-item__icon, .acc-cal, .acc-item__photo', li));
    const left = r.left + r.width / 2 - 24;
    const top = r.top + r.height / 2 - 23;
    editor.style.left = Math.round(left) + 'px';
    // Не помещается до низа сцены — поднимаем (иконка сдвигается, как у нижних подменю).
    editor.style.top = Math.round(Math.max(0, Math.min(top, 900 - editor.offsetHeight))) + 'px';
  }

  function closeEditor() {
    closeItemWin();
    stopTitleEdit(false);
    closeIconPick();
    closePlusMenu();
    itemEdit = null;
    smeConfirm.hidden = true;
    editor.hidden = true;
    shield.hidden = true;
    ed = null;
    if (editorOnly()) openEditorOnly();
  }

  // Группа «Редактор подменю»: на сцене только редактор «Документов» по центру; после ✓/✕ он открывается снова.
  // «С нуля» — тот же редактор, где есть только заголовок «Документы» (подменю из одного пункта в рантайме не показывается);
  // удалить и его — на белой карточке заглушка «+» (открывает меню «+»). Его ✓ не трогает «Документы» в аккордеоне. «Готовое подменю» — подменю как есть.
  const editorOnly = () => stage.dataset.scenario === 'submenu-editor';
  const editorFromScratch = () => editorOnly() && stage.dataset.variant === 'scratch';
  const runtimePreview = $('#runtimePreview');
  function openEditorOnly() {
    openEditor('docs');
    if (editorFromScratch()) {
      Object.assign(ed.draft, { showHead: true, cols: [[]] });
      ed.hist = [cloneDraft(ed.draft)];
      ed.base = cloneDraft(ed.draft);
      renderEditor();
    }
    // редактор — в правой половине, под подписью «Дизайнтайм»
    const design = $('.editor-only__design');
    editor.style.left = $('.kind__label', design).offsetLeft + 'px'; // левый край окна — по подписи «Дизайнтайм»
    editor.style.top = design.offsetTop + 32 + 'px';
  }
  function setEditorOnly() {
    if (editorOnly()) openEditorOnly();
    else if (ed) closeEditor();
  }

  // Плавающий тулбар выделенного виджета (Figma rHabzni5OI5D4fxBLQdj2m 131:17364, состав 854:7145): ⚙, удалить, ⋯ (без ‹).
  // Удаление работает, ⚙ и ⋯ — пока только наведение.
  function toolbar() {
    const tb = el('div', 'sme-tb tb tb--style-info');
    tb.setAttribute('role', 'toolbar');
    tb.setAttribute('aria-label', 'Действия с элементом');
    const btn = (cls, ch, label) => {
      const b = el('button', 'tb__btn' + (cls ? ' ' + cls : ''), `<span class="tb__icon" aria-hidden="true">${ch}</span>`);
      b.type = 'button';
      b.setAttribute('aria-label', label);
      tb.append(b);
      return b;
    };
    // ⚙ — окно настроек пункта (в «Настройке аккордеона» и «Подменю → Редактор»; в остальных сценариях — наведение)
    const gear = btn('sme-tb__btn--gear' + (iw && iw.key === ed.selected ? ' is-selected' : ''), '', 'Настройки');
    // у выделенной пустой колонки («col:N») ⚙ — пока только наведение
    if (itemSettingsOn() && !ed.selected.startsWith('col:')) gear.addEventListener('click', () => (iw && iw.key === ed.selected ? closeItemWin() : openItemWin(ed.selected)));
    btn('tb__btn--delete', '', 'Удалить').addEventListener('click', deleteSelected);
    btn('', '', 'Ещё');
    return tb;
  }

  // Тулбар текста на время переименования виджета (Figma 44fX18O5Huk4hmoaANMNIC 10467:56588, без удаления):
  // Стиль, «Т» и цвет — пока только наведение (без ‹). Нажатие в тулбаре не уводит фокус из текста.
  function textToolbar() {
    const tb = el('div', 'sme-tb sme-tb--text tb tb--style-info');
    tb.setAttribute('role', 'toolbar');
    tb.setAttribute('aria-label', 'Форматирование текста');
    tb.addEventListener('mousedown', (e) => e.preventDefault());
    const btn = (html, label) => {
      const b = el('button', 'tb__btn', html);
      b.type = 'button';
      b.setAttribute('aria-label', label);
      tb.append(b);
      return b;
    };
    btn('<span class="tb__caption">Заголовок 4</span><span class="tb__arrow" aria-hidden="true"></span>', 'Стиль текста');
    btn('<span class="tb__icon" aria-hidden="true">&#xEAC9;</span>', 'Начертание');
    return tb;
  }

  // Двойной клик по тексту виджета — переименование на месте: каретка там, куда кликнули (мимо текста — в конец),
  // текст не выделяется. Enter или клик мимо — применить, Esc — отменить.
  let itemEdit = null; // { w, text, key }
  function startItemEdit(w, x, y) {
    const text = $('.sme-w__text', w);
    itemEdit = { w, text, key: w.dataset.key };
    $('.sme-tb', w)?.replaceWith(textToolbar());
    text.contentEditable = 'plaintext-only';
    text.focus();
    let range = document.caretRangeFromPoint?.(x, y);
    if (!range || !text.contains(range.startContainer)) {
      range = document.createRange();
      range.selectNodeContents(text);
    }
    range.collapse(false);
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(range);
  }
  function stopItemEdit(apply) {
    if (!itemEdit) return;
    const { text, key } = itemEdit;
    itemEdit = null;
    const value = text.textContent.replace(/s+/g, ' ').trim();
    const draft = cloneDraft(ed.draft);
    if (key === 'head') draft.head = value;
    else {
      const [ci, ii] = key.split(':').map(Number);
      draft.cols[ci][ii] = { ...draft.cols[ci][ii], title: value };
    }
    if (apply && value && draftKey(draft) !== draftKey(ed.draft)) {
      commit(draft);
      select(key); // после правки виджет остаётся выделенным
    } else renderEditor();
  }

  function renderEditor() {
    const { draft, selected } = ed;
    if (iw && iw.key !== selected) closeItemWin(); // окно настроек — только у выделенного виджета
    if (!smeTitle.classList.contains('is-editing')) smeTitle.textContent = draft.title;
    smeIcon.innerHTML = editorIconHTML(ed.sec, draft.icon);
    smeCard.innerHTML = '';
    smeCard.classList.toggle('is-multi', draft.cols.length > 1);
    // правки реестра (двухколоночный, плюсы с меню «+», ховер только у виджета)
    const registry = itemSettingsOn();
    smeCard.classList.toggle('is-registry', registry);
    // в реестре плюсы сверху и снизу выделенного виджета открывают меню «+», выбранная страница встаёт на место плюса
    const mk = (side, ci, at) => {
      const m = el('span', `sme-mk sme-mk--${side}`);
      if (registry) Object.assign(m.dataset, { col: ci, at });
      return m;
    };
    const widget = (key, title, sub, right, ci, ii) => {
      const w = el('div', 'sme-w' + (sub ? ' sme-w--sub' : '') + (key === selected ? ' is-selected' : ''));
      w.dataset.key = key;
      w.append(el('span', 'sme-w__text', title), mk('top', ci, ii), mk('bottom', ci, key === 'head' ? 0 : ii + 1));
      // в «Настройке аккордеона» у виджета виден элемент справа из окна настроек
      if (itemSettingsOn() && right) $('.sme-w__text', w).insertAdjacentHTML('afterend', rightHTML(right));
      if (key === selected) w.append(toolbar());
      return w;
    };
    draft.cols.forEach((col, ci) => {
      const l = el('div', 'sme-list');
      if (ci === 0 && draft.head != null && draft.showHead) l.append(widget('head', draft.head, false, draft.headRight, ci, 0));
      col.forEach((it, ii) => l.append(widget(`${ci}:${ii}`, it.title, it.level === 2, it.right, ci, ii)));
      l.classList.toggle('has-selected', !!l.querySelector('.sme-w.is-selected'));
      // в реестре пустая колонка («Добавить колонку») — по клику меню «+», страница встаёт в неё; в остальных — плюсы по сторонам списка
      const empty = registry && !l.querySelector('.sme-w');
      if (empty) Object.assign(l.dataset, { col: ci, at: 0 });
      l.classList.toggle('is-empty', empty);
      if (empty) l.append(el('div', 'sme-empty', '<span class="sme-empty__btn"><span class="ico24">&#xE6D3;</span></span>'));
      // пустую колонку можно выделить, как виджет (ключ «col:N»): рамка и тулбар виджета
      if (empty && selected === `col:${ci}`) { l.classList.add('is-selected'); l.append(toolbar()); }
      if (!registry) l.append(mk('top'), mk('bottom'), mk('left'), mk('right'));
      smeCard.append(l);
    });
    // пустое подменю — заглушка «+» на всю карточку
    if (!smeCard.querySelector('.sme-w')) {
      smeCard.innerHTML = '';
      const stub = el('button', 'sme-stub sme-empty', '<span class="sme-empty__btn"><span class="ico24">&#xE6D3;</span></span>');
      stub.type = 'button';
      stub.setAttribute('aria-label', 'Добавить');
      stub.addEventListener('click', () => smePlus.click());
      smeCard.append(stub);
    }
    smeUndo.disabled = ed.at === 0;
    smeRedo.disabled = ed.at === ed.hist.length - 1;
    smeReset.disabled = draftKey(draft) === draftKey(ed.base);
    if (stage.dataset.scenario === 'submenu-editor') renderRuntime();
  }

  // Слева от редактора в группе «Редактор подменю» — рантайм из черновика, обновляется с каждой правкой:
  // пункт аккордеона (иконка, название, счётчик) и подменю (широкое, как по клику в аккордеоне). Ховеры работают, кликов нет.
  // Пока открыто окно настроек пункта — из черновика с его правками.
  const runtimeAcc = $('#runtimeAcc');
  function renderRuntime(draft = ed.draft) {
    const { sec } = ed;
    const view = { ...sec, title: draft.title, customIcon: draft.icon,
      submenu: { ...sec.submenu, head: draft.head ?? sec.submenu.head, headRight: draft.headRight ?? undefined, cols: draft.cols } };
    const li = el('li', 'acc-item');
    li.append(el('button', 'acc-item__btn' + (view.photo ? ' acc-item__btn--photo' : '') + (view.submenu.headRight === 'plus-left' ? ' has-plus-left' : ''),
      `${iconHTML(view)}<span class="acc-item__title">${view.title}</span>${accCountHTML(view)}`));
    li.addEventListener('mouseenter', () => li.classList.add('is-hover'));
    li.addEventListener('mouseleave', () => li.classList.remove('is-hover'));
    runtimeAcc.replaceChildren(el('ul', 'acc-list', ''));
    runtimeAcc.firstChild.append(li);

    const box = el('div', 'submenu submenu--wide' + (draft.cols.length > 1 ? ' submenu--multi' : ''));
    const panel = el('div', 'submenu__panel');
    if (draft.head == null) panel.append(el('div', 'submenu__head', `<div class="sm-head">${headIconHTML(sec)}${headTitleHTML(sec, sec.submenu.head || draft.title)}</div>`));
    else if (draft.showHead) panel.append(el('div', 'submenu__head', `<button class="sm-head${view.submenu.headRight === 'plus-left' ? ' has-plus-left' : ''}" type="button">${headIconHTML(view)}${headTitleHTML(view, draft.head)}</button>`));
    const cols = el('div', 'submenu__cols');
    for (const col of draft.cols) {
      const c = el('div', 'submenu__col');
      for (const it of col) c.append(el('button', 'sm-item' + (it.level === 2 ? ' sm-item--sub' : ''), itemHTML(it)));
      cols.append(c);
    }
    panel.append(cols);
    box.append(panel);
    // подменю из одного пункта (или пустого) нет — блок «Рантайм — подменю» пропадает
    const kind = runtimePreview.closest('.kind');
    const count = panel.querySelectorAll('button.sm-head, .sm-item').length;
    kind.hidden = count < 2;
    $('#runtimeNote').hidden = count !== 1; // один пункт — бледная подсказка под пунктом аккордеона
    if (kind.hidden) { runtimePreview.replaceChildren(); return; }
    runtimePreview.replaceChildren(box);
    if (draft.cols.length > 1) fitMultiHead(box); // заголовок многоколоночного — по ширине первой колонки, как в аккордеоне
  }

  // Изменение черновика — новый шаг истории (шаги «вперёд» отбрасываются).
  function commit(draft) {
    if (draftKey(draft) === draftKey(ed.draft)) return;
    ed.hist = ed.hist.slice(0, ed.at + 1);
    ed.hist.push(cloneDraft(draft));
    ed.at = ed.hist.length - 1;
    ed.draft = draft;
    ed.selected = null;
    renderEditor();
  }

  function goHistory(step) {
    const at = ed.at + step;
    if (at < 0 || at >= ed.hist.length) return;
    ed.at = at;
    ed.draft = cloneDraft(ed.hist[at]);
    ed.selected = null;
    renderEditor();
  }

  function select(key) {
    if (!ed || ed.selected === key) return;
    ed.selected = key;
    renderEditor();
  }

  function deleteSelected() {
    const key = ed.selected;
    if (!key) return;
    const draft = cloneDraft(ed.draft);
    if (key === 'head') draft.showHead = false;
    else if (key.startsWith('col:')) draft.cols.splice(+key.slice(4), 1); // пустая колонка
    else {
      const [ci, ii] = key.split(':').map(Number);
      draft.cols[ci].splice(ii, 1);
      if (ci > 0 && !draft.cols[ci].length) draft.cols.splice(ci, 1); // вторая колонка без виджетов пропадает
    }
    commit(draft);
  }

  // Применение черновика: аккордеон и подменю раздела перерисовываются с новым названием и списком.
  function saveEditor() {
    if (editorFromScratch()) { closeEditor(); return; }
    const { sec, draft } = ed;
    const pristine = PRISTINE[sec.id];
    // Открытый пункт подменю ищем по самому пункту — после удалений ключ «колонка:строка» мог сдвинуться.
    const current = state.page.section === sec.id && state.page.item != null ? subItem(sec, state.page.item) : null;
    sec.title = draft.title;
    sec.customIcon = draft.icon;
    sec.short = draft.title === pristine.title ? pristine.short : draft.title;
    if (draft.head != null) { sec.submenu.head = draft.head; sec.submenu.noHead = !draft.showHead; sec.submenu.headRight = draft.headRight ?? undefined; }
    sec.submenu.cols = draft.cols.map((c) => c.slice());
    if (current) {
      let key = null;
      sec.submenu.cols.forEach((c, ci) => { const ii = c.indexOf(current); if (ii >= 0 && key == null) key = `${ci}:${ii}`; });
      state.page.item = key;
    }
    closeEditor();
    renderAccordion();
  }

  // Название раздела: клик — правка на месте; Enter или уход фокуса — применить, Esc — отменить.
  // Каретка встаёт туда, куда кликнули (мимо текста — в конец), текст не выделяется.
  function startTitleEdit(e) {
    if (smeTitle.classList.contains('is-editing')) return;
    ed.selected = null;
    renderEditor();
    smeTitle.classList.add('is-editing');
    smeTitle.contentEditable = 'plaintext-only';
    smeTitle.focus();
    let range = document.caretRangeFromPoint?.(e.clientX, e.clientY);
    if (!range || !smeTitle.contains(range.startContainer)) {
      range = document.createRange();
      range.selectNodeContents(smeTitle);
      range.collapse(false);
    }
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(range);
  }

  function stopTitleEdit(apply) {
    if (!smeTitle.classList.contains('is-editing')) return;
    smeTitle.classList.remove('is-editing');
    smeTitle.contentEditable = 'false';
    smeTitle.scrollLeft = 0;
    const value = smeTitle.textContent.replace(/\s+/g, ' ').trim();
    if (ed && apply && value) commit({ ...cloneDraft(ed.draft), title: value });
    if (ed) smeTitle.textContent = ed.draft.title;
  }

  smeTitle.addEventListener('click', startTitleEdit);
  smeTitle.addEventListener('blur', () => stopTitleEdit(true));
  smeTitle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); smeTitle.blur(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stopTitleEdit(false); }
  });

  // Клик по виджету выделяет его, клик мимо (в окне или за ним) — снимает выделение.
  editor.addEventListener('mousedown', (e) => {
    if (!ed || e.target.closest('.sme-mk')) return;
    if (itemEdit) {
      if (itemEdit.text.contains(e.target) || e.target.closest('.sme-tb--text')) return;
      // клик по рамке виджета мимо текста правку не заканчивает: каретка — к ближайшему месту в тексте (мимо — в конец)
      if (itemEdit.w.contains(e.target)) {
        e.preventDefault();
        const { text } = itemEdit;
        let range = document.caretRangeFromPoint?.(e.clientX, e.clientY);
        if (!range || !text.contains(range.startContainer)) {
          range = document.createRange();
          range.selectNodeContents(text);
          range.collapse(e.clientX < text.getBoundingClientRect().left);
        }
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(range);
        return;
      }
      stopItemEdit(true);
    }
    // пустая колонка реестра: клик мимо «+» выделяет её (как виджет), «+» — меню «+» без смены выделения
    const cell = e.target.closest('.sme-list.is-empty');
    if (cell) {
      if (!e.target.closest('.sme-empty__btn')) select(`col:${cell.dataset.col}`);
      return;
    }
    const w = e.target.closest('.sme-w');
    // второе нажатие двойного клика по тексту — переименование (без выделения слова)
    if (w && e.detail === 2 && e.target.closest('.sme-w__text') && !e.target.closest('.sme-tb')) {
      e.preventDefault();
      select(w.dataset.key);
      closeItemWin();
      startItemEdit($(`.sme-w[data-key="${w.dataset.key}"]`, smeCard), e.clientX, e.clientY);
      return;
    }
    // повторный клик по выделенному виджету — окно настроек пункта (там, где оно есть)
    if (w && e.detail === 1 && ed.selected === w.dataset.key && !e.target.closest('.sme-tb') && itemSettingsOn() && iw?.key !== w.dataset.key) {
      openItemWin(w.dataset.key);
      return;
    }
    if (w) select(w.dataset.key);
    else select(null);
  });
  shield.addEventListener('mousedown', () => { if (!ed) return; stopItemEdit(true); select(null); });
  smeCard.addEventListener('keydown', (e) => {
    if (!itemEdit) return;
    if (e.key === 'Enter') { e.preventDefault(); stopItemEdit(true); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stopItemEdit(false); }
  });
  $('.sme-head', editor).addEventListener('mousedown', (e) => startDrag(e, editor));

  smeUndo.addEventListener('click', () => goHistory(-1));
  smeRedo.addEventListener('click', () => goHistory(1));
  smeReset.addEventListener('click', () => commit(cloneDraft(ed.base)));
  $('#smeDone').addEventListener('click', saveEditor);
  $('#smeClose').addEventListener('click', () => {
    if (draftKey(ed.draft) === draftKey(ed.hist[0])) closeEditor();
    else smeConfirm.hidden = false;
  });
  smeConfirm.addEventListener('click', (e) => {
    const answer = e.target.closest('[data-answer]')?.dataset.answer;
    // Подтверждение используется в редакторах вкладок, аккордеона и подменю.
    if (tw) { answerTabsConfirm(answer); return; }
    if (ae) { answerAeConfirm(answer); return; }
    if (answer === 'yes') saveEditor();
    else if (answer === 'no') closeEditor();
    else if (answer === 'cancel') smeConfirm.hidden = true;
  });

  // ---------- Виджет «Вкладки» на Главной (Figma xMQ3ZEN4AUINgwjVoxR8hS 18731:100134) ----------
  // Клик по вкладке переключает содержимое дашборда и выделяет виджет (рамка + тулбар «+ ⚙ ⋯»), клик мимо снимает
  // выделение. Повторный клик по активной вкладке открывает редактор названия или иконки; вкладки перетаскиваются мышью.
  // pane — что показывает вкладка:
  // 'main' — дашборд Главной, 'managers' — «Для менеджеров», 'empty' — пустая ячейка (новые и дублированные вкладки).
  // После перезагрузки страницы всё возвращается к исходному.
  const mainTab = { id: 1, title: 'Главный', pane: 'main' };
  const maxTabs = 7;
  const demoUploadTabs = [
    { title: 'Обзор продаж', pane: 'managers' },
    { title: 'Аналитика', pane: 'empty' },
  ];
  const initialTabs = [mainTab, { id: 2, title: 'Для менеджеров', pane: 'managers' }];
  let tabs = initialTabs.map((tab) => ({ ...tab, inheritedTitle: tab.title }));
  let tabsDisplay = 'name';
  let tabsIconPosition = 'left';
  let tabsStyle = 'primary';
  let tabsLarge = false;
  let pick = null;
  const tabDisplayIcons = ['\uE91B', '\uE632', '\uE735', '\uE66A', '\uE637', '\uE9D9', '\uE9E2'];
  function tabIconValue(id, customIcon) {
    return customIcon === undefined
      ? { ch: tabDisplayIcons[((id ?? nextTabId) - 1) % tabDisplayIcons.length], font: 'cbuc' }
      : customIcon;
  }
  function createTabIcon(id, customIcon, editable = false) {
    const value = tabIconValue(id, customIcon);
    if (!value) return null;
    const icon = el(editable ? 'button' : 'span', 'tabs__icon');
    icon.textContent = value.ch;
    icon.classList.toggle('tabs__icon--font24', value.font === 'cbuc24');
    if (editable) {
      icon.type = 'button';
      icon.classList.add('pg-tab__icon-button');
      icon.setAttribute('aria-label', 'Выбрать иконку вкладки');
      icon.setAttribute('aria-haspopup', 'dialog');
      icon.setAttribute('aria-controls', 'iconPick');
      icon.setAttribute('aria-expanded', 'false');
    } else {
      icon.setAttribute('aria-hidden', 'true');
    }
    return icon;
  }
  const publishedTabs = new Map(tabs.map((tab) => [tab.id, { tab: { ...tab }, layoutChanged: false }]));
  let publishedSharedIds = tabs.map((tab) => tab.id);
  const publishedDeletedTabIds = new Set();
  let savedAdminTabs = structuredClone(tabs);
  function saveAdminTabs() {
    if (stage.dataset.scenario === 'editor-admin') savedAdminTabs = structuredClone(tabs);
  }
  let activeTab = 1;
  let nextTabId = 3;

  const tabsW = $('#tabsWidget');
  const tabsBar = $('#tabsBar');
  new ResizeObserver(([entry]) => {
    const width = entry.borderBoxSize[0].inlineSize;
    if (width > 0) tabsW.style.setProperty('--tabs-toolbar-width', `${width}px`);
  }).observe(tabsBar, { box: 'border-box' });
  const tabsList = $('#tabsList');
  const tabsDel = $('#tabsDel');
  const rpScopeTabs = $('#rpScopeTabs');
  const tabAddMenu = $('#tabAddMenu');
  const tabDotsMenu = $('#tabDotsMenu');
  const tabRowMenu = $('#tabRowMenu');
  let tabRowTrigger = null;
  let tabDotsScopeTrigger = null;
  const tabDotsScope = $('#rpScopeMenu').cloneNode(true);
  tabDotsScope.id = 'tabDotsScope';
  const tabDotsScopeTabs = $('.rp-scope-menu__tabs', tabDotsScope);
  tabDotsScopeTabs.removeAttribute('id');
  tabDotsMenu.append(tabDotsScope);
  const dashResetHint = $('#dashResetHint');
  const dashHintPublish = $('#dashHintPublish');
  const findTab = (id) => tabs.find((t) => t.id === id);
  const dashPanes = [...pageMain.querySelectorAll('.dash')];

  function inheritedDashLayout(tab) {
    return Boolean(publishedTabs.get(tab.id)?.layoutChanged);
  }

  function setDashResetOpen(marker = null) {
    const previous = $('.dash-tab-reset .pe__mark[aria-expanded="true"]', tabsList);
    previous?.setAttribute('aria-expanded', 'false');
    marker?.setAttribute('aria-expanded', 'true');
    dashResetHint.hidden = !marker;
    if (dashResetHint.hidden) return;
    dashHintPublish.hidden = stage.dataset.scenario !== 'editor-admin';
    selectTabs(false);
    const r = stageRect(marker);
    dashResetHint.style.left = `${Math.max(0, Math.min(r.left - 16, stage.clientWidth - dashResetHint.offsetWidth))}px`;
    // Указатель выступает примерно на 7px за корпус подсказки.
    dashResetHint.style.top = `${r.top - dashResetHint.offsetHeight - 11}px`;
  }

  for (const pane of dashPanes) {
    $('.dash-pin, .dash-add-widget', pane).addEventListener('click', () => {
      const tab = findTab(activeTab);
      if (!tab || !isLinkedScenario(stage.dataset.scenario)) return;
      tab.layoutChanged = !tab.layoutChanged;
      renderTabs();
      $(`[data-id="${tab.id}"] .pe__mark`, tabsList)?.focus({ preventScroll: true });
    });
  }
  tabsList.addEventListener('click', (e) => {
    const marker = e.target.closest('.dash-tab-reset .pe__mark');
    if (marker) {
      setDashResetOpen(marker.getAttribute('aria-expanded') === 'false' ? marker : null);
    }
  });
  dashResetHint.addEventListener('click', (event) => {
    const marker = $('.dash-tab-reset .pe__mark[aria-expanded="true"]', tabsList);
    const button = event.target.closest('button');
    if (!marker || !button) return;
    const id = Number(marker.closest('.pg-tab').dataset.id);
    if (button === dashHintPublish) {
      if (dashHintPublish.hidden) return;
      setDashResetOpen();
      openPublishNotice(marker, id);
      return;
    }
    if (stage.dataset.scenario === 'editor-admin') {
      setDashResetOpen();
      const saved = savedAdminTabs.find((tab) => tab.id === id) ?? publishedTabs.get(id).tab;
      tabs[tabs.findIndex((tab) => tab.id === id)] = structuredClone(saved);
      tabsChanged();
      return;
    }
    activeTab = +marker.closest('.pg-tab').dataset.id;
    const tab = findTab(activeTab);
    tab.layoutChanged = inheritedDashLayout(tab);
    if (tab.inheritedTitle !== undefined) tab.title = tab.inheritedTitle;
    renderTabs();
    renderTabsWin();
    $('.dash:not([hidden]) :is(.dash-pin, .dash-add-widget):not([hidden])', pageMain)?.focus({ preventScroll: true });
  });
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.dash-tab-reset, #dashResetHint')) setDashResetOpen();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const marker = $('.dash-tab-reset .pe__mark[aria-expanded="true"]', tabsList);
    if (!marker) return;
    e.stopImmediatePropagation();
    setDashResetOpen();
    marker.focus({ preventScroll: true });
  });

  function isLinkedScenario(scenario) {
    return scenario === 'editor-admin' || scenario === 'editor-user';
  }

  function isInstallationTab(tab) {
    return stage.dataset.scenario === 'editor-user' && tab.inheritedTitle !== undefined;
  }

  function makeTab(id, title, pane = 'empty') {
    const tab = { id, title, pane };
    if (stage.dataset.scenario !== 'dashboard-as-file') tab.audience = 'mine';
    if (stage.dataset.scenario === 'editor-admin') tab.inheritedTitle = title;
    return tab;
  }

  function renameTab(tab, title) {
    if (stage.dataset.scenario === 'editor-admin' && tab.inheritedTitle !== undefined) tab.inheritedTitle = title;
    tab.title = title;
  }

  function canEditTab(tab) {
    return !isInstallationTab(tab);
  }

  function canConfigureTab(tab) {
    const scenario = stage.dataset.scenario;
    return Boolean(tab && scenario !== 'editor-user' && scenario !== 'dashboard-as-file');
  }

  function canEditTabRoles(tab) {
    return canConfigureTab(tab) && canLeaveSharedGroup(tab);
  }

  function canLeaveSharedGroup(tab) {
    return isTabPrivate(tab) || tabs.some((item) => item.id !== tab.id && !isTabPrivate(item));
  }

  function canDeleteTab(tab) {
    const scenario = stage.dataset.scenario;
    return tabs.length > 1 && (scenario === 'editor-user' || scenario === 'dashboard-as-file' || canLeaveSharedGroup(tab));
  }

  function tabsAfterBulkDeletion() {
    const shared = tabs.find((tab) => !isTabPrivate(tab));
    const retained = tabs.filter((tab) => tab === shared || !canDeleteTab(tab) ||
      (stage.dataset.scenario === 'editor-user' && !isTabPrivate(tab)));
    return retained.length ? retained : tabs.slice(0, 1);
  }

  function hasInheritedTitleChange(tab) {
    return isInstallationTab(tab) && tab.title !== tab.inheritedTitle;
  }

  function tabPublication(tab) {
    return { tab: structuredClone(tab), layoutChanged: Boolean(tab.layoutChanged) };
  }

  function isTabPrivate(tab) {
    if (stage.dataset.scenario === 'dashboard-as-file') return false;
    return isAccountTabPrivate(tab);
  }

  function isAccountTabPrivate(tab) {
    return tab.audience === 'mine' || !publishedTabs.has(tab.id) || Boolean(tab.publicationWithdrawn);
  }

  function orderedTabs() {
    return [...tabs.filter((tab) => !isTabPrivate(tab)), ...tabs.filter(isTabPrivate)];
  }

  function hasUnpublishedTabChanges(tab) {
    if (isTabPrivate(tab)) return true;
    const published = publishedTabs.get(tab.id);
    return published.tab.title !== tab.title ||
      published.tab.tooltip !== tab.tooltip ||
      published.tab.icon !== tab.icon ||
      JSON.stringify(published.tab.roleGroups) !== JSON.stringify(tab.roleGroups) ||
      published.layoutChanged !== Boolean(tab.layoutChanged);
  }

  function renderTabScope(container, items) {
    container.replaceChildren(...items.map(({ id, title }) => {
      const item = el('button', 'mw-menu__item');
      item.type = 'button';
      item.dataset.tabId = id;
      const label = el('span', 'mw-menu__text');
      label.textContent = title;
      item.append(label);
      return item;
    }));
  }

  function renderDownloadScope(container, items) {
    const caption = container.previousElementSibling;
    caption.textContent = 'Вкладку';
    caption.hidden = false;
    renderTabScope(container, items);
  }

  function ensurePublicTab() {
    if (stage.dataset.scenario !== 'editor-admin') return;
    const shared = tabs.filter((tab) => !isTabPrivate(tab));
    const first = shared[0];
    if (!first) return;

    if (!shared.some((tab) => !tab.roleGroups?.length)) delete first.roleGroups;
  }

  function renderTabs() {
    if (pick?.anchor.matches('.pg-tab__icon-button')) closeIconPick();
    ensurePublicTab();
    setDashResetOpen();
    const visible = orderedTabs();
    if (!visible.some((tab) => tab.id === activeTab)) activeTab = visible[0]?.id ?? null;
    const canEditDash = isLinkedScenario(stage.dataset.scenario);
    const scenario = stage.dataset.scenario;
    const reading = stage.classList.contains('is-dashboard-file-reading');
    tabsList.innerHTML = '';
    tabsW.classList.toggle('tabs--style-default', tabsStyle === 'default');
    tabsList.classList.toggle('tabs--size-4xl', tabsLarge);
    stage.classList.toggle('tabs-at-limit', tabs.length >= maxTabs);
    const fileMode = scenario === 'dashboard-as-file';
    const canPublish = unpublishedTabs().some((tab) => !isTabPrivate(tab)) || hasStructureChanges();
    headerPublish.disabled = !fileMode && !canPublish;
    if (fileMode) headerPublish.removeAttribute('aria-haspopup');
    else headerPublish.setAttribute('aria-haspopup', 'dialog');
    const tabDotsPublish = $('#tabDotsPublish');
    tabDotsPublish.hidden = !canPublish;
    for (const personal of [false, true]) {
      const items = visible.filter((tab) => isTabPrivate(tab) === personal);
      if (!items.length) continue;
      const group = el('div', 'pg-tabs__group');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', scenario === 'dashboard-as-file' ? 'Страницы' : personal ? 'Мои страницы' : 'Общие страницы');
      tabsList.append(group);
      for (const t of items) {
        const tab = el(reading ? 'button' : 'span', 'pg-tab' + (t.id === activeTab ? ' is-active' : ''));
        if (reading) {
          tab.type = 'button';
          tab.setAttribute('aria-pressed', String(t.id === activeTab));
        }
        tab.dataset.id = t.id;
        tab.dataset.pane = t.pane;
        const text = el('span', 'pg-tab__text tabs__caption');
        const label = el('span', 'pg-tab__label tabs__caption');
        label.textContent = t.title;
        text.append(label);
        text.dataset.text = t.title;
        tab.append(text);
        const icon = tabsDisplay === 'name' ? null : createTabIcon(t.id, t.icon, !reading && t.id === activeTab);
        text.hidden = tabsDisplay === 'icon' && Boolean(icon);
        if (icon) {
          if (tabsDisplay === 'both' && tabsIconPosition === 'left') text.before(icon);
          else tab.append(icon);
        }
        if (text.hidden) {
          tab.title = t.title;
          tab.setAttribute('aria-label', t.title);
        }
        if (t.tooltip) tab.title = t.tooltip;
        const adminTab = scenario === 'editor-admin';
        const titleChanged = hasInheritedTitleChange(t);
        const layoutChanged = scenario === 'editor-user' && Boolean(t.layoutChanged) !== inheritedDashLayout(t);
        if (titleChanged || layoutChanged || (adminTab && !personal && hasUnpublishedTabChanges(t))) {
          tab.append(el('span', 'dash-tab-reset', `
            <button type="button" class="pe__mark" aria-label="${adminTab ? 'Действия с изменениями вкладки' : titleChanged ? 'Показать сброс изменений вкладки' : 'Показать сброс раскладки'}" aria-expanded="false" aria-controls="dashResetHint"></button>`));
        }
        group.append(tab);
      }
    }
    const active = findTab(activeTab);
    const layoutChanged = canEditDash && Boolean(active?.layoutChanged);
    for (const pane of dashPanes) {
      pane.hidden = pane.dataset.pane !== (active?.pane ?? 'main');
      const control = $('.dash-pin, .dash-add-widget', pane);
      control.hidden = pane.hidden || !canEditDash || !active ||
        layoutChanged !== inheritedDashLayout(active);
      $('[data-layout="original"]', pane).hidden = layoutChanged;
      const changed = $('[data-layout="changed"]', pane);
      if (changed) changed.hidden = !layoutChanged;
    }
    syncDashboardFilePage();
  }

  function syncDashboardFilePage() {
    const body = dashboardFileReference?.contentDocument?.body;
    if (!body) return;
    const reading = stage.classList.contains('is-dashboard-file-reading');
    const filterLeft = stage.dataset.variant === 'filter-left';
    tabsW.hidden = reading && orderedTabs().length <= 1;
    body.classList.toggle('with-tabs', !tabsW.hidden);
    body.classList.toggle('empty-tab', findTab(activeTab)?.pane !== 'main');
    body.classList.toggle('with-filter-left', filterLeft);
    body.classList.toggle('with-filter-right', stage.dataset.variant === 'filter-right');
    const navigation = $('.dashboard-navigation', body);
    if (navigation && (!tabsW.hidden || (filterLeft && !reading))) {
      if (filterLeft && !reading && !tabsW.hidden) navigation.style.setProperty('--dashboard-navigation-height', `${tabsList.offsetHeight}px`);
      else navigation.style.removeProperty('--dashboard-navigation-height');
      const paddingTop = parseFloat(body.ownerDocument.defaultView.getComputedStyle(navigation).paddingTop);
      dashboardFileNavigation.style.setProperty('--dashboard-file-tabs-top', `${navigation.getBoundingClientRect().top + paddingTop}px`);
    }
    const layout = $('.dashboard-layout', body);
    if (layout) {
      const rect = layout.getBoundingClientRect();
      const right = dashboardFileReference.clientWidth - rect.right;
      dashboardFileNavigation.style.setProperty('--dashboard-file-tabs-right', `${right}px`);
      dashboardFileNavigation.style.setProperty('--dashboard-file-tabs-width', `${rect.width}px`);
    }
  }

  function setDashboardFileReading(reading) {
    if (reading) {
      leaveTabs();
      tabsPickers.forEach((picker) => picker.close());
      closeFontStyles();
      resetHistory();
    }
    stage.classList.toggle('is-dashboard-file-reading', reading);
    renderTabs();
  }

  // single — сценарии «Добавление вкладки»: изначально доступна только вкладка «Главный».
  function resetTabs(single) {
    tabs = single ? [{ ...mainTab }] : initialTabs.map((tab) => ({ ...tab, inheritedTitle: tab.title }));
    activeTab = tabs[0]?.id ?? null;
    stage.classList.toggle('tabs-added', tabs.length > 1);
    renderTabs();
  }

  // «С чистого листа» в сценариях «Добавление вкладки» (Figma 18797:65818): появляется виджет вкладок с новой
  // пустой вкладкой «Страница N», она активна, виджет выделен.
  function nextTabTitle() {
    return `Страница ${tabs.length + 1}`;
  }

  function addBlankTab() {
    if (tabs.length >= maxTabs) return;
    const id = nextTabId++;
    const title = nextTabTitle();
    const tab = makeTab(id, title);
    tabs.push(tab);
    activeTab = id;
    stage.classList.add('tabs-added');
    tabsChanged();
    selectTabs(true);
  }

  function canUploadTabs(mode) {
    const retained = mode === 'replace' ? tabsAfterBulkDeletion() : tabs;
    return retained.length + demoUploadTabs.length <= maxTabs;
  }

  function applyDemoUpload(mode) {
    if (!canUploadTabs(mode)) return;
    const imported = demoUploadTabs.map(({ title, pane }) => makeTab(nextTabId++, title, pane));
    if (mode === 'replace') tabs = tabsAfterBulkDeletion();
    tabs.push(...imported);
    if (!findTab(activeTab)) activeTab = imported[0].id;
    stage.classList.add('tabs-added');
    renderTabs();
  }

  function setActiveTab(id) {
    if (activeTab === id) return;
    activeTab = id;
    renderTabs();
  }

  // Перестановка строк в окне свойств: элемент едет за курсором через соседей,
  // порядок применяется по отпусканию. Без сдвига (меньше 4px) это просто клик — onEnd(false).
  function startReorder(e, item, axis, onEnd, sharedBox) {
    if (e.button !== 0) return;
    e.preventDefault();
    const box = item.parentElement;
    const personal = isTabPrivate(findTab(+item.dataset.id));
    const siblings = () => [...box.children].filter((node) =>
      node.dataset.id !== undefined && isTabPrivate(findTab(+node.dataset.id)) === personal);
    const pos = (ev) => (axis === 'x' ? ev.clientX : ev.clientY);
    const start = pos(e);
    let moved = false;
    const move = (ev) => {
      const p = pos(ev);
      if (!moved) {
        if (Math.abs(p - start) < 4) return;
        moved = true;
        item.classList.add('is-dragging');
      }
      const bounds = sharedBox?.getBoundingClientRect();
      const target = bounds && ev.clientX >= bounds.left && ev.clientX <= bounds.right &&
        ev.clientY >= bounds.top && ev.clientY <= bounds.bottom ? sharedBox : box;
      const group = target === box ? siblings() : [...target.querySelectorAll('.tw-row')];
      const before = group.find((n) => {
        if (n === item) return false;
        const r = n.getBoundingClientRect();
        return p < (axis === 'x' ? r.left + r.width / 2 : r.top + r.height / 2);
      }) ?? group.at(-1)?.nextElementSibling ?? null;
      if (item.parentElement !== target || item.nextElementSibling !== before) target.insertBefore(item, before);
    };
    const up = (ev) => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      if (moved && sharedBox) move(ev);
      item.classList.remove('is-dragging');
      if (item.parentElement === sharedBox) {
        const before = item.nextElementSibling;
        const trigger = $('[data-cmd="more"]', item);
        renderTabsWin();
        openPublishNotice(trigger, Number(item.dataset.id), before ? Number(before.dataset.id) : undefined);
        return;
      }
      if (moved) {
        const order = siblings().map((node) => findTab(+node.dataset.id));
        const reordered = new Set(order);
        tabs = tabs.map((tab) => reordered.has(tab) ? order.shift() : tab);
        activeTab = Number(item.dataset.id);
      }
      onEnd(moved);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  // ----- выделение виджета -----
  function selectTabs(on) {
    tabsW.classList.toggle('is-selected', on);
    if (!on) {
      if (pick?.anchor.matches('.pg-tab__icon-button')) closeIconPick();
      closeTabsColor();
      closeTabMenus();
    }
  }

  tabsW.addEventListener('mousedown', (e) => {
    if (stage.classList.contains('is-dashboard-file-reading')) return;
    if (e.button !== 0 || e.target.closest('.is-editing, .tabs-w__bar, .dash-tab-reset')) return;
    // Повторный клик редактирует вкладку, если виджет уже выделен.
    const wasSelected = tabsW.classList.contains('is-selected');
    selectTabs(true);
    const tab = e.target.closest('.pg-tab');
    if (!tab) return;
    const id = +tab.dataset.id;
    const edit = wasSelected && id === activeTab;
    const icon = edit ? e.target.closest('.pg-tab__icon-button') : null;
    e.preventDefault();
    document.addEventListener('mouseup', (up) => {
      if (up.button !== 0 || up.target.closest('.pg-tab') !== tab ||
          Math.abs(up.clientX - e.clientX) >= 4 || Math.abs(up.clientY - e.clientY) >= 4) return;
      if (icon) openInlineTabIconPick(id);
      else if (edit) startTabRename(tab, e.clientX, e.clientY);
      else setActiveTab(id);
    }, { once: true });
  });

  tabsList.addEventListener('click', (event) => {
    if (stage.classList.contains('is-dashboard-file-reading')) {
      const tab = event.target.closest('.pg-tab');
      if (!tab) return;
      setActiveTab(Number(tab.dataset.id));
      if (event.detail === 0) $(`.pg-tab[data-id="${activeTab}"]`, tabsList)?.focus();
      return;
    }
    const icon = event.target.closest('.pg-tab__icon-button');
    if (!icon || event.detail !== 0) return;
    selectTabs(true);
    openInlineTabIconPick(Number(icon.closest('.pg-tab').dataset.id));
  });

  // Клик мимо виджета, его меню и окна снимает выделение; пока открыто окно «Вкладки», виджет остаётся выделенным.
  stage.addEventListener('mousedown', (e) => {
    if (tw || e.target.closest('#tabsWidget, .icon-pick--tab, #socialColor, #tabsStyleMenu, #tabAddMenu, #tabDotsMenu, #tabsWin, #smeConfirm, #tabsDelConfirm')) return;
    selectTabs(false);
  });

  // Уход с Главной: меню и окно закрываются (изменения остаются), выделение снимается.
  function leaveTabs() {
    if (tw) closeTabsWin();
    selectTabs(false);
  }

  // ----- переименование на месте (двойной клик): Enter или уход фокуса — применить, Esc — отменить -----
  // Без выделения текста: каретка встаёт в точку клика (x, y), а если клик мимо текста — в конец названия.
  function startTabRename(tabEl, x, y) {
    const t = findTab(+tabEl.dataset.id);
    const caption = $('.pg-tab__text', tabEl);
    const text = $('.pg-tab__label', caption);
    closeTabMenus();
    text.classList.add('is-editing');
    text.contentEditable = 'plaintext-only';
    text.focus();
    let range = null;
    if (document.caretPositionFromPoint) {
      const p = document.caretPositionFromPoint(x, y);
      if (p && text.contains(p.offsetNode)) {
        range = document.createRange();
        range.setStart(p.offsetNode, p.offset);
      }
    } else if (document.caretRangeFromPoint) {
      const r = document.caretRangeFromPoint(x, y);
      if (r && text.contains(r.startContainer)) range = r;
    }
    if (!range) {
      range = document.createRange();
      range.selectNodeContents(text);
    }
    range.collapse(false);
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(range);
    let done = false;
    const finish = (apply) => {
      if (done) return;
      done = true;
      const value = text.textContent.replace(/\s+/g, ' ').trim();
      if (apply && value) renameTab(t, value);
      renderTabs();
      renderTabsWin();
    };
    text.addEventListener('input', () => { caption.dataset.text = text.textContent; });
    text.addEventListener('blur', () => finish(true));
    text.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); text.blur(); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
    });
  }

  // ----- меню «+» и «⋯» -----
  function positionTabAddMenu(left, top) {
    const maxLeft = Math.max(0, stage.clientWidth - tabAddMenu.offsetWidth);
    tabAddMenu.style.left = `${Math.min(maxLeft, Math.max(0, Math.round(left)))}px`;
    tabAddMenu.style.top = `${Math.round(top)}px`;
  }

  // «+»: заголовок меню («+ ВКЛАДКА») встаёт под кнопкой — его «+» по центру кнопки, на 4px ниже неё.
  // Из окна «Вкладки» — «+» меню ровно поверх «+» окна (как меню «Иконка» в окне «Логотип»).
  // 20 — отступ заголовка слева, 12 — половина иконки; 8 — верхний отступ меню, 14 — половина строки заголовка.
  function openAddMenu(trigger, over = false) {
    if (tabs.length >= maxTabs) return;
    if (tw && !tabsWin.contains(trigger)) closeTabsWin(); // меню виджета и окно «Вкладки» вместе не открыты
    closeTabMenus();
    tabAddMenu.hidden = false;
    trigger.classList.add(trigger.id === 'tabsDots' ? 'is-selected' : 'is-active');
    // у ссылки «+вкладка» меню встаёт по её иконке, а не по центру всей ссылки
    const r = stageRect(trigger.querySelector(':scope > .ico') || trigger);
    // вертикальная «+вкладка» в колонке информеров: меню закрывает ссылку целиком — «+» заголовка у её верхнего края
    const top = trigger.id === 'infAddTab'
      ? stageRect(trigger).top + 6 - 8 - 14
      : over ? r.top + r.height / 2 - 8 - 14 : r.top + r.height + 4;
    positionTabAddMenu(r.left + r.width / 2 - 20 - 12, top);
    tabAddMenu.trigger = trigger;
  }
  // «⋯»: под кнопкой на 4px, иконка первого пункта — под кнопкой (8 — отступ списка, 12 — отступ пункта).
  function openDotsMenu(trigger, contextEvent) {
    if (tw && !tabsWin.contains(trigger)) closeTabsWin(); // меню виджета и окно «Вкладки» вместе не открыты
    closeTabMenus();
    for (const item of tabDotsMenu.querySelectorAll('[data-toolbar-command]')) {
      const command = document.getElementById(item.dataset.toolbarCommand);
      item.hidden = command.hidden;
      item.disabled = command.disabled;
    }
    tabDotsMenu.hidden = false;
    const close = $('.mw-menu__close', tabDotsMenu);
    const menuWidth = Math.max(tabDotsMenu.offsetWidth, close.offsetLeft + close.offsetWidth);
    const maxLeft = Math.max(0, stage.clientWidth - menuWidth - 8);
    const maxTop = Math.max(0, stage.clientHeight - tabDotsMenu.offsetHeight - 8);
    let left, top;
    if (contextEvent) {
      const bounds = stage.getBoundingClientRect();
      left = (contextEvent.clientX - bounds.left) / scale;
      top = (contextEvent.clientY - bounds.top) / scale;
    } else {
      trigger.classList.add('is-selected');
      const r = stageRect(trigger);
      left = r.left + r.width / 2 - 8 - 12 - 12;
      top = r.top + r.height + 4;
    }
    tabDotsMenu.style.left = Math.round(Math.max(0, Math.min(left, maxLeft))) + 'px';
    tabDotsMenu.style.top = Math.round(Math.max(0, Math.min(top, maxTop))) + 'px';
  }
  function closeTabDotsScope() {
    tabDotsScope.hidden = true;
    tabDotsScopeTrigger?.setAttribute('aria-expanded', 'false');
    tabDotsScopeTrigger = null;
  }

  function closeTabMenus() {
    closeTabRowMenu();
    closeTabDotsScope();
    tabAddMenu.hidden = true;
    tabDotsMenu.hidden = true;
    $('#tabsDots').classList.remove('is-selected');
    for (const b of document.querySelectorAll('.tw-plus.is-active, .inf-plus.is-active, .pg-link.is-active, .pg-chip.is-active')) b.classList.remove('is-active');
  }
  const tabMenuOpen = () => !tabAddMenu.hidden || !tabDotsMenu.hidden || !tabRowMenu.hidden;

  $('#tabsItems').addEventListener('click', (e) => { closeTabMenus(); openTabsWin(e.currentTarget); });
  $('#tabsDots').addEventListener('click', (e) => (tabDotsMenu.hidden ? openDotsMenu(e.currentTarget) : closeTabMenus()));
  tabsW.addEventListener('contextmenu', (e) => {
    if (stage.classList.contains('is-dashboard-file-reading')) return;
    if (e.target.closest('.is-editing')) return;
    e.preventDefault();
    openDotsMenu($('#tabsDots'), e);
  });
  $('#tabsGear').addEventListener('click', () => { closeTabMenus(); openTabsWin(); });

  const tabsColor = $('#socialColor');
  const tabsColorToggle = $('#tabsColorToggle');
  const twColor = $('#twColor');
  const tabsColorHex = $('#socialColorHex');
  const tabsColorOpacity = tabsColor.querySelector('[name=opacity]');
  const tabsColorNative = tabsColor.querySelector('[name=nativeColor]');
  tabsColorHex.required = true;
  tabsColorHex.pattern = '#[0-9a-fA-F]{6}';
  let tabsColors = {};
  let tabsRestColors = {};
  let tabsAppearance = {};
  let tabsColorTrigger = null;

  function defaultTabsColor() {
    const token = tabsStyle === 'default' ? '--extra-item_selected_color' : '--accent2';
    const hex = getComputedStyle(tabsW).getPropertyValue(token).trim();
    return { hex: hex || (tabsStyle === 'default' ? '#05121e' : '#cc3d00'), opacity: '100' };
  }

  function defaultTabsRestColor() {
    return { hex: getComputedStyle(tabsW).getPropertyValue('--c-name').trim(), opacity: 100 };
  }

  function syncTabsColor() {
    const activeDefault = defaultTabsColor();
    const restDefault = defaultTabsRestColor();
    const active = tabsColors[tabsStyle] ?? activeDefault;
    const rest = tabsRestColors[tabsStyle] ?? restDefault;
    stage.style.setProperty('--tabs-accent', tabsRgba(active));
    stage.style.setProperty('--tabs-rest-color', tabsRgba(rest));
    const appearance = tabsAppearance[tabsStyle] ?? {};
    for (const state of ['rest', 'hover', 'active']) {
      const { family, fontSize, bold, italic, underline, strike, iconSize, gap, icon, text, marker,
        radius, radiusCorners, border, borderWidth, borderSides, borderEnabled, stroke, background, shadow } = appearance[state] ?? {};
      const decoration = [underline && 'underline', strike && 'line-through'].filter(Boolean).join(' ');
      const properties = {
        family, size: fontSize && fontSize + 'px',
        weight: bold == null ? '' : bold ? '600' : '400',
        italic: italic == null ? '' : italic ? 'italic' : 'normal',
        decoration: decoration || (underline != null || strike != null ? 'none' : ''),
        'icon-size': iconSize && iconSize + 'px',
        gap: gap == null ? '' : gap + 'px',
        icon: icon && tabsRgba(icon),
        text: text && tabsRgba(text),
        marker: marker === null ? 'transparent' : marker && tabsRgba(marker),
        radius: (radiusCorners ?? (radius == null ? [] : [radius])).map((value) => `${Number(value)}px`).join(' '),
        'border-width': border || borderEnabled
          ? (borderSides ?? [borderWidth ?? 1]).map((value) => `${Number(value)}px`).join(' ') : '',
        'border-style': border || borderEnabled ? stroke || 'solid' : '',
        'border-color': border && tabsRgba(border),
        background: background && tabsRgba(background),
        shadow: shadow && `0 2px 6px ${tabsRgba(shadow)}`,
      };
      for (const [property, value] of Object.entries(properties)) {
        tabsList.style.setProperty(`--tab-${state}-${property}`, value ?? '');
      }
    }
    const editor = $('.tabs-appearance-frame', stage)?.contentDocument;
    if (!editor) return;

    // Measure the widget's base styles outside the list's custom overrides.
    const sample = el('span', 'pg-tab');
    const caption = el('span', 'pg-tab__text tabs__caption');
    const icon = createTabIcon(1);
    if (tabsDisplay === 'icon') caption.hidden = true;
    if (tabsDisplay === 'both' && tabsIconPosition === 'left') sample.append(icon, caption);
    else sample.append(caption, icon);
    sample.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none';
    tabsW.append(sample);
    const states = {};
    const defaults = {};
    const hoverMarker = getComputedStyle(tabsW).getPropertyValue('--tabs-hover-marker-default').trim();
    for (const state of ['rest', 'hover', 'active']) {
      sample.classList.toggle('is-active', state === 'active');
      const css = getComputedStyle(caption);
      const iconCss = getComputedStyle(icon);
      defaults[state] = {
        family: css.fontFamily.split(',')[0].trim().replace(/["']/g, ''),
        fontSize: parseFloat(css.fontSize),
        bold: Number(css.fontWeight) >= 600,
        italic: css.fontStyle === 'italic',
        underline: false,
        strike: false,
        iconSize: parseFloat(iconCss.width),
        gap: parseFloat(iconCss.marginLeft) + parseFloat(iconCss.marginRight),
        icon: iconCss.color,
        text: { active: activeDefault, rest: restDefault, hover: rest }[state],
        marker: { active, hover: { hex: hoverMarker, opacity: 100 } }[state],
      };
      states[state] = { ...defaults[state], ...appearance[state] };
    }
    sample.remove();
    states.rest.text = rest;
    states.hover.text = appearance.hover?.text ?? rest;
    states.active.text = active;
    editor.dispatchEvent(new CustomEvent('tabs-appearance-values', {
      detail: { states, defaults, display: tabsDisplay },
    }));
  }

  function tabsRgba({ hex, opacity }) {
    const alpha = Math.round(Number(opacity) * 255 / 100).toString(16).padStart(2, '0');
    return hex + alpha;
  }

  function editTabsAppearance(state, changes) {
    const appearance = tabsAppearance[tabsStyle] ?? {};
    for (const target of state === 'all' ? ['rest', 'hover', 'active'] : [state]) {
      appearance[target] = { ...appearance[target], ...changes };
    }
    tabsAppearance[tabsStyle] = appearance;
    syncTabsColor();
  }

  function closeTabsColor(restoreFocus = false) {
    if (tabsColor.hidden) return;
    tabsColor.hidden = true;
    const trigger = tabsColorTrigger;
    tabsColorTrigger = null;
    tabsColorTarget = null;
    trigger.classList.remove('is-selected');
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  function updateTabsColorPreview() {
    if (!tabsColorHex.validity.valid || !tabsColorOpacity.validity.valid) return;
    tabsColor.style.setProperty('--social-color-preview', tabsRgba({ hex: tabsColorHex.value, opacity: tabsColorOpacity.value }));
  }

  function setTabsColorFields({ hex, opacity }) {
    tabsColorHex.value = hex.toUpperCase();
    tabsColorOpacity.value = opacity;
    updateTabsColorPreview();
  }

  let tabsColorTarget = null;

  function openTabsColor(event, target = null) {
    const trigger = event.currentTarget;
    if (tabsColorTrigger === trigger) { closeTabsColor(true); return; }
    closeTabsColor();
    if (trigger === tabsColorToggle) closeOtherWindows();
    closeTabMenus();
    selectTabs(true);
    tabsColorTrigger = trigger;
    tabsColorTarget = target;
    setTabsColorFields(target?.color ?? tabsColors[tabsStyle] ?? defaultTabsColor());
    tabsColor.hidden = false;
    const anchor = target?.anchor ?? stageRect(trigger);
    const fromProperties = target || trigger === twColor;
    const preview = stageRect(tabsColor.querySelector('.social-color__current'));
    const panel = stageRect(tabsColor);
    const above = anchor.top - tabsColor.offsetHeight - 4;
    const left = fromProperties ? anchor.left + (anchor.width - preview.width) / 2 - (preview.left - panel.left) : anchor.left;
    const top = fromProperties ? anchor.top + (anchor.height - preview.height) / 2 - (preview.top - panel.top)
      : above >= 0 ? above : anchor.top + anchor.height + 4;
    tabsColor.style.left = Math.round(Math.max(0, Math.min(left, stage.clientWidth - tabsColor.offsetWidth))) + 'px';
    tabsColor.style.top = Math.round(Math.max(0, Math.min(top, stage.clientHeight - tabsColor.offsetHeight))) + 'px';
    trigger.classList.add('is-selected');
    trigger.setAttribute('aria-expanded', 'true');
    tabsColorHex.focus({ preventScroll: true });
  }

  tabsColorToggle.addEventListener('click', openTabsColor);
  twColor.addEventListener('click', openTabsColor);
  $('.pe__head', tabsColor).addEventListener('mousedown', (event) => startDrag(event, tabsColor));
  syncTabsColor();

  const tabsPalette = ['#F47745', '#6A6F79', '#000000', '#999999', '#8991A9', '#2562AA', '#5A49AB', '#CC3D00', '#C2140A', '#298E3C'];
  for (const hex of tabsPalette) {
    const swatch = el('button', 'pe__pal');
    swatch.type = 'button';
    swatch.setAttribute('aria-label', hex);
    swatch.style.setProperty('--pe-color', hex);
    swatch.addEventListener('click', () => applyTabsColor(hex, tabsColorOpacity.validity.valid ? tabsColorOpacity.value : '100'));
    $('#socialColorPalette').append(swatch);
  }
  $('#socialColorForm').addEventListener('input', updateTabsColorPreview);
  $('#socialColorForm').addEventListener('submit', (event) => {
    event.preventDefault();
    applyTabsColor(tabsColorHex.value, tabsColorOpacity.value);
  });

  function applyTabsColor(hex, opacity) {
    if (tabsColorTarget) {
      tabsColorTarget.apply({ hex, opacity: Number(opacity) });
      closeTabsColor(true);
      return;
    }
    tabsColors[tabsStyle] = { hex, opacity };
    syncTabsColor();
    if (tabsColorTrigger === twColor) renderTabsWin();
    closeTabsColor(true);
  }
  tabsColor.querySelector('.pe__reset').addEventListener('click', () => setTabsColorFields(tabsColorTarget?.defaultColor ?? defaultTabsColor()));
  tabsColor.querySelector('.pe__close').addEventListener('click', () => closeTabsColor(true));
  $('#socialColorOther').addEventListener('click', () => {
    tabsColorNative.value = tabsColorHex.validity.valid ? tabsColorHex.value : (tabsColorTarget?.color ?? tabsColors[tabsStyle] ?? defaultTabsColor()).hex;
    tabsColorNative.click();
  });
  tabsColorNative.addEventListener('change', () => applyTabsColor(tabsColorNative.value, tabsColorOpacity.validity.valid ? tabsColorOpacity.value : '100'));
  document.addEventListener('pointerdown', (event) => {
    if (!tabsColor.contains(event.target) && !tabsColorTrigger?.contains(event.target)) closeTabsColor();
  });
  tabsColor.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    closeTabsColor(true);
  });
  // Команда удаляет собственные вкладки после подтверждения.
  const tabsDelConfirm = $('#tabsDelConfirm');
  function deleteUserTabs() {
    if (tw) closeTabsWin();
    tabs = tabsAfterBulkDeletion();
    selectTabs(false);
    stage.classList.toggle('tabs-added', tabs.length > 1);
    renderTabs();
  }
  tabsDel.addEventListener('click', () => {
    if (tabsDel.hidden) return;
    closeTabMenus();
    tabsDelConfirm.hidden = false;
  });
  tabsDelConfirm.addEventListener('click', (e) => {
    const answer = e.target.closest('[data-answer]')?.dataset.answer;
    if (!answer) return;
    tabsDelConfirm.hidden = true;
    if (answer === 'yes') deleteUserTabs();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || tabsDelConfirm.hidden) return;
    e.stopImmediatePropagation(); // Esc — как «Отмена»
    tabsDelConfirm.hidden = true;
  }, true);
  $('#tabAddClose').addEventListener('click', closeTabMenus);
  $('#tabDotsClose').addEventListener('click', closeTabMenus);
  $('#infPlus').addEventListener('click', (e) => (tabAddMenu.hidden ? openAddMenu(e.currentTarget, true) : closeTabMenus()));
  // Сценарий «+вкладка в тулбаре»: вертикальная ссылка в колонке информеров, «+» меню ровно поверх её «+».
  $('#infAddTab').addEventListener('click', (e) => (tabAddMenu.hidden ? openAddMenu(e.currentTarget, true) : closeTabMenus()));
  // Сценарий «Из шапки дашборда»: ссылка «+вкладка» справа в шапке, «+» меню ровно поверх её «+».
  $('#dashAddTab').addEventListener('click', (e) => (tabAddMenu.hidden ? openAddMenu(e.currentTarget, true) : closeTabMenus()));
  // Сценарий «Чипса в тулбаре»: вертикальная чипса в колонке информеров, «+» меню — по её центру.
  $('#infChipTab').addEventListener('click', (e) => (tabAddMenu.hidden ? openAddMenu(e.currentTarget, true) : closeTabMenus()));
  // Подсценарий «По чипсе»: чипса «вкладки» открывает то же меню «+» поверх себя — «+» заголовка меню (иконка 24 в точке 20,10;
  // сам знак — с отступом 5 внутри) по середине чипсы, над началом слова. «С чистого листа» добавляет виджет вкладок, чипса пропадает.
  $('#dashChipTab').addEventListener('click', (e) => {
    if (!tabAddMenu.hidden) return closeTabMenus();
    const chip = e.currentTarget;
    openAddMenu(chip);
    const range = document.createRange();
    range.selectNodeContents(chip);
    const text = stageRect(range);
    const r = stageRect(chip);
    positionTabAddMenu(text.left - 5 - 20, r.top + r.height / 2 - 12 - 10);
  });
  $('#tabAddBlank').addEventListener('click', () => {
    const fromTabsWindow = tabAddMenu.trigger?.id === 'twPlus';
    closeTabMenus();
    if (fromTabsWindow) editTabRow(null);
    else addBlankTab();
  });
  tabDotsMenu.addEventListener('click', (e) => {
    const toolbarItem = e.target.closest('[data-toolbar-command]');
    if (toolbarItem) {
      const command = document.getElementById(toolbarItem.dataset.toolbarCommand);
      if (command.hidden || command.disabled) return;
      closeTabMenus();
      command.click();
      return;
    }
    const scopeItem = e.target.closest('#tabDotsScope button');
    if (scopeItem && tabDotsScopeTrigger) {
      const trigger = tabDotsScopeTrigger;
      closeTabDotsScope();
      trigger.focus();
      return;
    }
    const trigger = e.target.closest('[data-act]');
    const act = trigger?.dataset.act;
    if (act === 'publish') confirmAllPublication($('#tabsDots'));
    else if (act === 'download') {
      const wasOpen = tabDotsScopeTrigger === trigger;
      closeTabDotsScope();
      if (wasOpen) return;
      renderDownloadScope(tabDotsScopeTabs, tabs);
      tabDotsScopeTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
      tabDotsScope.setAttribute('aria-labelledby', trigger.id);
      tabDotsScope.hidden = false;
      const menu = stageRect(tabDotsMenu);
      const spaceOnRight = stage.clientWidth - (menu.left + menu.width);
      const availableWidth = Math.floor(Math.max(menu.left, spaceOnRight));
      tabDotsScope.style.maxWidth = `${availableWidth}px`;
      tabDotsScope.classList.toggle('is-right', spaceOnRight >= tabDotsScope.offsetWidth);
      const firstItem = tabDotsScope.querySelector('button');
      const top = trigger.offsetTop - firstItem.offsetTop;
      tabDotsScope.style.top = `${Math.max(-menu.top, Math.min(top, stage.clientHeight - menu.top - tabDotsScope.offsetHeight))}px`;
    }
  });
  stage.addEventListener('mousedown', (e) => {
    if (!tabMenuOpen() || e.target.closest('#tabAddMenu, #tabDotsMenu, #tabRowMenu, #tabsDots, #twPlus, #infPlus, #infChipTab, #dashAddTab, #dashChipTab, #twList [data-cmd="more"]')) return;
    closeTabMenus();
  });

  // ---------- Окно «Вкладки» (Figma 18772:35266) ----------
  // Встаёт справа от виджета (8px). Экраны: список вкладок и одна вкладка (название, доступ).
  // Изменения сразу видны на дашборде; ↺ возвращает всё как было при открытии окна, ✓ закрывает,
  // ✕ при изменениях спрашивает «Сохранить изменения?» («Нет» — вернуть как было).
  const tabsWin = $('#tabsWin');
  function syncWidgetDimensions() {
    const dimensions = { w: tabsW.offsetWidth, h: tabsW.offsetHeight };
    for (const input of tabsWin.querySelectorAll('[data-pe-editor="size"] input[data-f]')) {
      input.placeholder = String(dimensions[input.dataset.f]);
      input.readOnly = true;
      input.tabIndex = -1;
    }
    for (const unit of tabsWin.querySelectorAll('[data-pe-editor="size"] .pge__unit')) {
      unit.disabled = true;
    }
  }

  const widgetProperties = window.PropertyEditor?.mount(tabsWin, {
    editors: {
      size: { value: { w: { mode: 'auto' }, h: { mode: 'auto' } } },
    },
    onChange: syncWidgetDimensions,
    onScreen: (screen) => tabsWin.classList.toggle('is-size-screen', screen === 'size'),
    onDone: () => $('#twDone').click(),
    onClose: () => $('#twClose').click(),
  });
  if (widgetProperties) {
    syncWidgetDimensions();
    new ResizeObserver(syncWidgetDimensions).observe(tabsW, { box: 'border-box' });
  }
  const twList = $('#twList');
  const twInput = $('#twInput');
  const twEditTitle = $('#twEditTitle');
  const twEditNameField = $('#twEditNameField');
  const twTooltip = $('#twTooltip');
  const twEditWindow = $('#twEditWindow');
  const twEditReset = $('#twEditReset');
  const twEditDone = $('#twEditDone');
  const twNameIcon = $('#twNameIcon');
  const twReset = $('#twReset');
  // tw: { start — снимок при открытии, screen: 'list' | 'edit', editId — открытая вкладка, draft — черновик свойств вкладки }
  let tw = null;
  const twAccess = $('#twAccess');
  const twRoleSelection = $('#twRoleSelection');
  const twRoleNames = $('#twRoleNames');
  const twRoleCount = $('#twRoleCount');
  const twRoleMore = $('#twRoleMore');
  const rolesLayer = $('#tabRolesLayer');
  const rolesDialog = $('#tabRoles');
  const rolesSearch = $('#tabRolesSearch');
  const rolesAll = $('#tabRolesAll');
  const rolesClose = $('#tabRolesClose');
  const rolesDone = $('#tabRolesDone');
  const roleGroups = [
    'Бухгалтерия', 'Проверяющие', 'Продвижение ЭДО', 'Распределяющие',
    'Служба персонала', 'Согласующие', 'Специальные', 'Служба персонала',
    'Дополнительные', 'Специалисты', 'Обслуживающая бухгалтерия', 'Разработка',
    'Должностные', 'Служебные', 'Менеджеры/продавцы', 'Обучение',
  ];
  const functionalRoles = el('button', 'tab-roles__row');
  functionalRoles.type = 'button';
  functionalRoles.innerHTML = '<span class="ico" aria-hidden="true"></span>Функциональные роли';
  const roleRows = roleGroups.map((name, index) => {
    const row = el('label', 'tab-roles__row' + (index < 8 ? ' tab-roles__row--child' : ''));
    const checkbox = el('input', 'tab-roles__select');
    checkbox.type = 'checkbox';
    const arrow = el('span', 'ico', '&#xE96E;');
    const plus = el('span', 'ico tab-roles__plus', '&#xEADD;');
    arrow.setAttribute('aria-hidden', 'true');
    plus.setAttribute('aria-hidden', 'true');
    row.append(checkbox, arrow, name, plus);
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) selectedRoles.add(index);
      else selectedRoles.delete(index);
      updateRoleSelection();
    });
    return row;
  });
  $('#tabRolesList').append(functionalRoles, ...roleRows);
  let functionalOpen = true;
  let selectedRoles = new Set();

  function filterRoleRows() {
    const query = rolesSearch.value.trim().toLocaleLowerCase('ru');
    const groupMatches = functionalRoles.lastChild.textContent.toLocaleLowerCase('ru').includes(query);
    const expanded = functionalOpen || Boolean(query);
    functionalRoles.hidden = !groupMatches && !roleGroups.slice(0, 8).some((name) => name.toLocaleLowerCase('ru').includes(query));
    functionalRoles.setAttribute('aria-expanded', String(expanded));
    functionalRoles.firstElementChild.textContent = expanded ? '\uE96D' : '\uE96E';
    roleRows.forEach((row, index) => {
      const matches = roleGroups[index].toLocaleLowerCase('ru').includes(query);
      row.hidden = index < 8 ? !expanded || !(matches || groupMatches) : !matches;
    });
  }

  function updateRoleSelection() {
    rolesAll.checked = selectedRoles.size === roleRows.length;
    rolesAll.indeterminate = selectedRoles.size > 0 && !rolesAll.checked;
    rolesDone.hidden = selectedRoles.size === 0;
    roleRows.forEach((row, index) => { row.firstElementChild.checked = selectedRoles.has(index); });
  }

  function closeTabRoles(returnFocus = false) {
    if (rolesLayer.hidden) return;
    rolesLayer.hidden = true;
    twAccess.setAttribute('aria-expanded', 'false');
    twRoleCount.setAttribute('aria-expanded', 'false');
    twRoleMore.setAttribute('aria-expanded', 'false');
    if (returnFocus) (twAccess.hidden ? twRoleMore : twAccess).focus();
  }

  function tabForRoleEditing() {
    return tw?.draft;
  }

  function openTabRoles(event) {
    const tab = tabForRoleEditing();
    if (!canEditTabRoles(tab)) return;
    closeTabMenus();
    selectedRoles = new Set(tab.roleGroups);
    rolesSearch.value = '';
    functionalOpen = true;
    filterRoleRows();
    updateRoleSelection();
    rolesLayer.hidden = false;
    event.currentTarget.setAttribute('aria-expanded', 'true');
    rolesDialog.focus();
  }
  twAccess.addEventListener('click', openTabRoles);
  twRoleCount.addEventListener('click', openTabRoles);
  twRoleMore.addEventListener('click', openTabRoles);
  $('#twRoleClear').addEventListener('click', () => {
    const tab = tabForRoleEditing();
    if (!canEditTabRoles(tab)) return;
    delete tab.roleGroups;
    renderTabsWin();
    twAccess.focus();
  });
  functionalRoles.addEventListener('click', () => {
    functionalOpen = !functionalOpen;
    filterRoleRows();
  });
  rolesSearch.addEventListener('input', filterRoleRows);
  rolesAll.addEventListener('change', () => {
    selectedRoles = new Set(rolesAll.checked ? roleRows.keys() : []);
    updateRoleSelection();
  });
  function applyTabRoles() {
    const tab = tabForRoleEditing();
    if (!canEditTabRoles(tab)) {
      closeTabRoles();
      return;
    }
    if (selectedRoles.size === 0 || selectedRoles.size === roleRows.length) delete tab.roleGroups;
    else tab.roleGroups = [...selectedRoles].sort((a, b) => a - b);
    renderTabsWin();
    closeTabRoles(true);
  }
  rolesClose.addEventListener('click', applyTabRoles);
  rolesDone.addEventListener('click', applyTabRoles);
  rolesLayer.addEventListener('click', (e) => {
    if (e.target === rolesLayer) closeTabRoles(true);
  });
  document.addEventListener('keydown', (e) => {
    if (rolesLayer.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopImmediatePropagation();
      closeTabRoles(true);
    } else if (e.key === 'Tab') {
      const first = rolesAll;
      const last = rolesClose;
      if (e.shiftKey && (document.activeElement === first || document.activeElement === rolesDialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, true);

  function bindTabsPicker(toggle, menu, getValue, setValue, updateToggle, settingsToggle) {
    const toolbar = Boolean(settingsToggle);
    let opener = toggle;
    const options = Array.from(menu.querySelectorAll('[data-value]'));
    function sync() {
      for (const option of options) {
        const selected = option.dataset.value === getValue();
        option.setAttribute('aria-checked', String(selected));
        if (selected) {
          if (updateToggle) updateToggle(option);
          else if (!toolbar) toggle.textContent = option.textContent;
        }
      }
    }

    function close(restoreFocus = false) {
      if (menu.hidden) return;
      menu.hidden = true;
      opener.setAttribute('aria-expanded', 'false');
      if (toolbar) toggle.classList.remove('is-selected');
      if (restoreFocus) opener.focus();
    }

    function open(event) {
      if (!menu.hidden) { close(true); return; }
      opener = event.currentTarget;
      if (toolbar && opener === toggle) {
        closeOtherWindows();
        closeTabMenus();
        selectTabs(true);
        toggle.classList.add('is-selected');
        sync();
      }
      menu.hidden = false;
      menu.style.left = '';
      menu.style.top = '';
      opener.setAttribute('aria-expanded', 'true');
      const selected = options.find((option) => option.dataset.value === getValue());
      if (toolbar && opener === toggle) {
        positionBelowTabsToolbar(menu, opener);
        selected.focus({ preventScroll: true });
        return;
      }
      const anchor = opener.firstElementChild.getBoundingClientRect();
      const menuAnchor = menu.querySelector('.social-style__option .btn__caption').getBoundingClientRect();
      const parent = menu.offsetParent;
      const scale = parent.getBoundingClientRect().width / parent.offsetWidth || 1;
      const bounds = stage.getBoundingClientRect();
      const panel = menu.getBoundingClientRect();
      const closeButton = menu.querySelector('.lsb__pick-close').getBoundingClientRect();
      const dx = anchor.left - menuAnchor.left + (opener === toggle ? (anchor.width - menuAnchor.width) / 2 : 0);
      const dy = anchor.top + anchor.height / 2 - menuAnchor.top - menuAnchor.height / 2;
      const left = Math.max(bounds.left, 0) - Math.min(panel.left, closeButton.left);
      const right = Math.min(bounds.right, document.documentElement.clientWidth) - Math.max(panel.right, closeButton.right);
      const top = Math.max(bounds.top, 0) - Math.min(panel.top, closeButton.top);
      const bottom = Math.min(bounds.bottom, document.documentElement.clientHeight) - Math.max(panel.bottom, closeButton.bottom);
      menu.style.left = menu.offsetLeft + Math.max(left, Math.min(dx, right)) / scale + 'px';
      menu.style.top = menu.offsetTop + Math.max(top, Math.min(dy, bottom)) / scale + 'px';
      selected.focus({ preventScroll: true });
    }
    toggle.addEventListener('click', open);
    settingsToggle?.addEventListener('click', open);
    menu.addEventListener('click', (event) => {
      const option = event.target.closest('[data-value]');
      if (option) {
        setValue(option.dataset.value);
        renderTabs();
        renderTabsWin();
        close(true);
      } else if (event.target.closest('.lsb__pick-close')) {
        close(true);
      }
    });
    menu.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close(true);
        return;
      }
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      const index = options.indexOf(document.activeElement);
      const offset = event.key === 'ArrowDown' ? 1 : -1;
      options[(index + offset + options.length) % options.length].focus();
    });
    document.addEventListener('pointerdown', (event) => {
      if (!(menu.contains(event.target) || opener.contains(event.target))) close();
    });

    return { sync, close };
  }

  function setTabsStyle(value) {
    tabsStyle = value;
    syncTabsColor();
  }

  const toolbarStyleMenu = $('#twStyleMenu');
  const settingsStyleToggle = $('#twStyleToggle');
  toolbarStyleMenu.id = 'tabsStyleMenu';
  toolbarStyleMenu.className = 'social-style social-style--grouped';
  toolbarStyleMenu.removeAttribute('aria-labelledby');
  toolbarStyleMenu.setAttribute('aria-label', 'Стили оформления');
  const toolbarStyleGroup = toolbarStyleMenu.firstElementChild;
  toolbarStyleGroup.className = 'social-style__group';
  const toolbarStyleClose = $('.lsb__pick-close', toolbarStyleMenu);
  toolbarStyleClose.classList.add('social-style__close', 'close-button--size-m');
  toolbarStyleMenu.prepend(toolbarStyleClose);
  toolbarStyleGroup.prepend(el('div', 'social-style__heading', 'Вкладка'));
  for (const option of toolbarStyleGroup.querySelectorAll('[data-value]')) {
    option.className = 'social-style__option social-style__tile';
    option.setAttribute('aria-label', option.textContent.trim());
    const sample = el('span', 'pg-tab is-active tabs-style-sample', 'Пункт');
    sample.setAttribute('aria-hidden', 'true');
    option.replaceChildren(sample);
  }

  const stylePreviews = el('div', 'social-style__group tabs-style-previews');
  stylePreviews.setAttribute('role', 'presentation');
  stylePreviews.setAttribute('aria-hidden', 'true');
  function appendStylePreview(classes) {
    const preview = el('div', 'social-style__option tabs-style-preview');
    const sample = el('span', `btn btn--style-primary btn--size-l ${classes}`);
    sample.append(el('span', 'btn__caption', 'Пункт'));
    preview.append(sample);
    stylePreviews.append(preview);
  }
  stylePreviews.append(el('div', 'social-style__heading', 'Кнопка'));
  for (const corners of ['pill', 'rounded', 'square']) {
    for (const appearance of ['outlined', 'filled']) {
      appendStylePreview(`btn--${appearance} tabs-style-preview__button--${corners}`);
    }
  }
  stylePreviews.append(el('div', 'social-style__heading', 'Ссылка'));
  appendStylePreview('btn--link');
  appendStylePreview('btn--link btn--underline');
  toolbarStyleGroup.before(stylePreviews);
  stage.append(toolbarStyleMenu);
  const tabsPickers = [
    bindTabsPicker($('#tabsStyleToggle'), toolbarStyleMenu, () => tabsStyle, setTabsStyle, (option) => {
      settingsStyleToggle.dataset.value = option.dataset.value;
      settingsStyleToggle.setAttribute('aria-label', `Стиль: ${option.getAttribute('aria-label')}`);
    }, settingsStyleToggle),
  ];

  const twDisplayText = $('#twDisplayText');
  const twDisplayIcon = $('#twDisplayIcon');

  function syncTabsDisplay() {
    twDisplayText.checked = tabsDisplay !== 'icon';
    twDisplayIcon.checked = tabsDisplay !== 'name';
    twDisplayText.disabled = !twDisplayIcon.checked;
    twDisplayIcon.disabled = !twDisplayText.checked;
  }

  function changeTabsDisplay() {
    if (!twDisplayText.checked && !twDisplayIcon.checked) {
      syncTabsDisplay();
      return;
    }
    tabsDisplay = twDisplayText.checked ? (twDisplayIcon.checked ? 'both' : 'name') : 'icon';
    renderTabs();
    renderTabsWin();
  }
  twDisplayText.addEventListener('change', changeTabsDisplay);
  twDisplayIcon.addEventListener('change', changeTabsDisplay);

  const twSizeDecrease = $('#twSizeDecrease');
  const twSizeIncrease = $('#twSizeIncrease');
  function setTabsSize(large) {
    tabsLarge = large;
    renderTabs();
    renderTabsWin();
  }
  twSizeDecrease.addEventListener('click', () => setTabsSize(false));
  twSizeIncrease.addEventListener('click', () => setTabsSize(true));

  const tabsSnapshot = () => JSON.stringify({ tabs, activeTab, tabsDisplay, tabsIconPosition, tabsStyle, tabsLarge, tabsColors, tabsRestColors, tabsAppearance });
  function restoreTabs(snap) {
    const s = JSON.parse(snap);
    tabs = s.tabs;
    activeTab = s.activeTab;
    tabsDisplay = s.tabsDisplay;
    tabsIconPosition = s.tabsIconPosition ?? 'left';
    tabsStyle = s.tabsStyle ?? 'primary';
    tabsColors = s.tabsColors ?? {};
    tabsRestColors = s.tabsRestColors ?? {};
    tabsAppearance = s.tabsAppearance ?? {};
    syncTabsColor();
    tabsLarge = s.tabsLarge ?? false;
  }

  function positionBelowTabsToolbar(panel, trigger) {
    const anchor = stageRect(trigger);
    const toolbar = stageRect($('#tabsBar'));
    const left = Math.max(0, Math.min(anchor.left, stage.clientWidth - panel.offsetWidth));
    panel.style.left = Math.round(left) + 'px';
    panel.style.top = Math.round(toolbar.top + toolbar.height + 4) + 'px';
  }

  function openTabsWin(trigger = $('#tabsGear'), screen) {
    closeTabsAppearance();
    const itemsOnly = trigger.id === 'tabsItems';
    tabsWin.classList.toggle('is-items-only', itemsOnly);
    if (tabsWin.classList.contains('is-size-screen')) widgetProperties?.open();
    if (!tw) {
      closeOtherWindows();
      tw = { start: tabsSnapshot() };
      tabsWin.hidden = false;
    }
    syncWidgetDimensions();
    selectTabs(true);
    tw.trigger?.classList.remove('is-selected');
    tw.trigger = trigger;
    trigger.classList.add('is-selected');
    showTabList();
    if (screen) widgetProperties?.open(screen);
    if (screen === 'size') {
      positionBelowTabsToolbar(tabsWin, trigger);
    } else {
      const r = stageRect(tabsW);
      const left = itemsOnly ? r.left : r.left + r.width + 8;
      const rightEdge = stage.clientWidth - tabsWin.offsetWidth;
      const belowWidget = propertiesReference && left > rightEdge;
      tabsWin.style.left = Math.round(belowWidget ? r.left : Math.min(left, rightEdge)) + 'px';
      tabsWin.style.top = Math.round(belowWidget ? r.top + r.height + 8 : Math.max(0, r.top)) + 'px';
    }
  }

  $('#tabsPosition').addEventListener('click', ({ currentTarget }) => {
    closeTabMenus();
    openTabsWin(currentTarget, 'size');
  });

  const tabsAppearanceTrigger = $('.tw-style__more', tabsWin);
  const tabsFontTrigger = $('#tabsFont');
  const twFont = $('#twFont');
  const tabsFontStyles = el('section', 'ui-menu tabs-font-styles');
  tabsFontStyles.hidden = true;
  tabsFontStyles.tabIndex = -1;
  tabsFontStyles.setAttribute('role', 'dialog');
  tabsFontStyles.setAttribute('aria-label', 'Выбор стиля текста');
  const tabsFontStyleList = el('ul', 'ui-menu__list');
  const mainFontStyle = el('button', 'ui-menu__item ui-menu__choice');
  mainFontStyle.type = 'button';
  mainFontStyle.setAttribute('aria-haspopup', 'dialog');
  for (const [label, size, action] of [
    ['Основной текст', 'xl', mainFontStyle],
    ['Усиленный текст', '2xl'],
    ['Дополнительный текст', 'm'],
    ['Акцентный текст', '3xl'],
    ['Крупный текст', '4xl'],
    ['Усиленно-крупный текст', '5xl'],
    ['Свой стиль', 'xl'],
  ]) {
    const item = el('li');
    const row = action ?? el('div', 'ui-menu__item ui-menu__choice');
    row.style.fontSize = `var(--font-font-size-font-size_${size})`;
    const marker = el('span', 'ui-menu__radio-marker');
    marker.setAttribute('aria-hidden', 'true');
    const caption = el('span', 'ui-menu__choice-text');
    caption.textContent = label;
    const arrow = el('span', 'arrow-button tabs-font-styles__arrow');
    arrow.setAttribute('aria-hidden', 'true');
    row.append(marker, caption, arrow);
    item.append(row);
    tabsFontStyleList.append(item);
  }
  const fontStylesClose = el('button', 'close-button close-button--external close-button--size-l ui-menu__external-close');
  fontStylesClose.type = 'button';
  fontStylesClose.hidden = true;
  fontStylesClose.setAttribute('aria-label', 'Закрыть список стилей текста');
  fontStylesClose.addEventListener('click', () => closeFontStyles(true));
  tabsFontStyles.append(tabsFontStyleList, fontStylesClose);
  stage.append(tabsFontStyles);
  let fontStylesOpener = null;
  let tabsFontOpener = null;
  let tabsAppearanceFrame;
  let tabsAppearanceShadow;
  let tabsAppearanceReady = false;
  let tabsAppearanceRequested = false;
  let tabsAppearanceEntry;

  function syncTabsAppearanceShadow() {
    if (tabsAppearanceShadow.hidden || tabsAppearanceFrame.hidden) return;
    const panel = $('#socialList', tabsAppearanceFrame.contentDocument);
    const rect = panel.getBoundingClientRect();
    Object.assign(tabsAppearanceShadow.style, {
      left: `${tabsAppearanceFrame.offsetLeft + rect.left}px`,
      top: `${tabsAppearanceFrame.offsetTop + rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      borderRadius: panel.ownerDocument.defaultView.getComputedStyle(panel).borderRadius,
    });
  }

  function positionTabsAppearance(position) {
    const windowStyle = getComputedStyle(tabsWin);
    const shadowMargin = parseFloat(windowStyle.getPropertyValue('--blur-shadow-blur_a2')) || 46;
    const anchor = stageRect(tabsFontTrigger);
    const fromToolbar = tabsFontOpener === tabsFontTrigger;
    const panelLeft = position?.left ?? (fromToolbar ? Math.max(0, Math.min(anchor.left, stage.clientWidth - tabsWin.offsetWidth)) : tabsWin.offsetLeft);
    const panelTop = position?.top ?? (fromToolbar ? anchor.top + anchor.height + 4 : tabsWin.offsetTop);
    const left = Math.max(0, Math.min(panelLeft - shadowMargin, stage.clientWidth - 480));
    const top = Math.max(0, fromToolbar ? panelTop - 4 : panelTop - shadowMargin);
    tabsAppearanceFrame.style.left = `${left}px`;
    tabsAppearanceFrame.style.top = `${top}px`;
    tabsAppearanceFrame.style.height = `${stage.clientHeight - top}px`;
    const frameRoot = tabsAppearanceFrame.contentDocument?.documentElement;
    frameRoot?.style.setProperty('--appearance-left', `${panelLeft - left}px`);
    frameRoot?.style.setProperty('--appearance-top', `${panelTop - top}px`);
    frameRoot?.style.setProperty('--appearance-shadow', fromToolbar ? 'none' : windowStyle.boxShadow);
    tabsAppearanceShadow.style.boxShadow = windowStyle.boxShadow;
    tabsAppearanceShadow.hidden = !fromToolbar;
    syncTabsAppearanceShadow();
  }

  function closeFontStyles(restoreFocus = false) {
    if (!fontStylesOpener) return;
    tabsFontStyles.hidden = true;
    fontStylesOpener.setAttribute('aria-expanded', 'false');
    if (fontStylesOpener === tabsFontTrigger) {
      tabsFontTrigger.classList.remove('is-selected');
      tabsWin.classList.remove('is-appearance-open');
    }
    if (restoreFocus) fontStylesOpener.focus({ preventScroll: true });
    fontStylesOpener = null;
  }

  function showFontStyles(opener) {
    const fromProperties = opener === twFont;
    fontStylesOpener = opener;
    tabsFontStyles.classList.toggle('is-properties-menu', fromProperties);
    fontStylesClose.hidden = !fromProperties;
    mainFontStyle.tabIndex = fromProperties ? -1 : 0;
    if (fromProperties) mainFontStyle.setAttribute('aria-disabled', 'true');
    else mainFontStyle.removeAttribute('aria-disabled');
    tabsFontStyles.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    if (fromProperties) {
      tabsFontStyles.style.left = '0px';
      tabsFontStyles.style.top = '0px';
      const anchor = stageRect(opener);
      const firstText = stageRect($('.ui-menu__choice-text', mainFontStyle));
      const endInset = fontStylesClose.offsetWidth / 2;
      const left = Math.max(0, Math.min(anchor.left - firstText.left, stage.clientWidth - tabsFontStyles.offsetWidth - endInset));
      const top = Math.max(0, anchor.top + (anchor.height - firstText.height) / 2 - firstText.top);
      tabsFontStyles.style.left = `${left}px`;
      tabsFontStyles.style.top = `${top}px`;
      tabsFontStyles.focus({ preventScroll: true });
    } else {
      tabsWin.classList.add('is-appearance-open');
      tabsFontTrigger.classList.add('is-selected');
      positionBelowTabsToolbar(tabsFontStyles, tabsFontTrigger);
      mainFontStyle.focus({ preventScroll: true });
    }
  }

  function closeTabsAppearance(restoreFocus = false) {
    closeFontStyles();
    if (!tabsAppearanceRequested) return;
    tabsAppearanceRequested = false;
    if (tabsColorTarget) closeTabsColor();
    tabsAppearanceFrame.hidden = true;
    tabsAppearanceShadow.hidden = true;
    tabsWin.classList.remove('is-appearance-open');
    const opener = tabsFontOpener ?? tabsAppearanceTrigger;
    opener.setAttribute('aria-expanded', 'false');
    tabsFontTrigger.classList.remove('is-selected');
    tabsFontOpener = null;
    if (restoreFocus) {
      twReset.disabled = tabsSnapshot() === tw.start;
      opener.focus({ preventScroll: true });
    }
  }

  function showTabsAppearance() {
    if (!tabsAppearanceReady || !tabsAppearanceRequested) return;
    const view = tabsFontOpener === tabsFontTrigger ? 'toolbar-font' : tabsFontOpener ? 'font' : 'appearance';
    tabsAppearanceFrame.contentDocument.dispatchEvent(new CustomEvent('tabs-appearance-view', { detail: view }));
    positionTabsAppearance();
    tabsAppearanceFrame.hidden = false;
    syncTabsAppearanceShadow();
    syncTabsColor();
    tabsWin.classList.add('is-appearance-open');
    (tabsFontOpener ?? tabsAppearanceTrigger).setAttribute('aria-expanded', 'true');
    tabsFontTrigger.classList.toggle('is-selected', tabsFontOpener === tabsFontTrigger);
  }

  function openTabsAppearance(fontOpener = null) {
    tabsFontOpener = fontOpener;
    tabsPickers.forEach((picker) => picker.close());
    closeTabsColor();
    tabsAppearanceRequested = true;
    tabsAppearanceEntry = structuredClone({ tabsColors, tabsRestColors, tabsAppearance });
    if (!tabsAppearanceFrame) {
      tabsAppearanceShadow = el('div', 'tabs-appearance-shadow');
      tabsAppearanceShadow.hidden = true;
      tabsAppearanceShadow.setAttribute('aria-hidden', 'true');
      stage.append(tabsAppearanceShadow);
      tabsAppearanceFrame = el('iframe', 'tabs-appearance-frame');
      tabsAppearanceFrame.title = 'Оформление вкладок';
      tabsAppearanceFrame.hidden = true;
      tabsAppearanceFrame.src = 'scenarios/common-appearance/index.html?mode=advanced&panel=appearance';
      tabsAppearanceFrame.addEventListener('load', () => {
        const panel = $('#socialList', tabsAppearanceFrame.contentDocument);
        new ResizeObserver(syncTabsAppearanceShadow).observe(panel);
        $('.pe__head', panel).addEventListener('pointerdown', (event) => {
          startDrag(event, panel, {
            frame: tabsAppearanceFrame,
            moveWindow: (left, top) => {
              positionTabsAppearance({ left, top });
              if (tabsFontOpener !== tabsFontTrigger) {
                tabsWin.style.left = left + 'px';
                tabsWin.style.top = top + 'px';
              }
            },
          });
        });
        tabsAppearanceReady = true;
        showTabsAppearance();
      });
      tabsAppearanceFrame.addEventListener('tabs-appearance-back', ({ detail: action }) => {
        if (tabsFontOpener === tabsFontTrigger) {
          if (action === 'back') {
            closeTabsAppearance();
            showFontStyles(tabsFontTrigger);
          } else {
            closeTabsWin();
            tabsFontTrigger.focus({ preventScroll: true });
          }
        } else {
          closeTabsAppearance(true);
        }
      });
      tabsAppearanceFrame.addEventListener('tabs-appearance-dismiss-color', () => {
        if (tabsColorTarget) closeTabsColor();
      });
      tabsAppearanceFrame.addEventListener('tabs-appearance-edit', ({ detail }) => {
        editTabsAppearance(detail.state, detail.changes);
      });
      tabsAppearanceFrame.addEventListener('tabs-appearance-reset', () => {
        closeTabsColor();
        ({ tabsColors, tabsRestColors, tabsAppearance } = structuredClone(tabsAppearanceEntry));
        syncTabsColor();
      });
      tabsAppearanceFrame.addEventListener('tabs-appearance-color', ({ detail }) => {
        const { trigger, color, defaultColor, state, property } = detail;
        const textColors = property === 'text' ? { active: tabsColors, rest: tabsRestColors }[state] : undefined;
        const rect = trigger.getBoundingClientRect();
        const anchor = {
          left: tabsAppearanceFrame.offsetLeft + rect.left,
          top: tabsAppearanceFrame.offsetTop + rect.top,
          width: rect.width,
          height: rect.height,
        };
        openTabsColor({ currentTarget: trigger }, {
          anchor,
          color,
          defaultColor,
          apply: textColors ? (value) => {
            textColors[tabsStyle] = value;
            syncTabsColor();
          } : (value) => editTabsAppearance(state, { [property]: value }),
        });
      });
      stage.append(tabsAppearanceFrame);
    }
    showTabsAppearance();
  }
  tabsAppearanceTrigger.addEventListener('click', () => openTabsAppearance());
  twFont.addEventListener('click', () => {
    if (fontStylesOpener === twFont) {
      closeFontStyles(true);
      return;
    }
    tabsPickers.forEach((picker) => picker.close());
    closeTabsColor();
    showFontStyles(twFont);
  });
  mainFontStyle.addEventListener('click', () => {
    if (fontStylesOpener !== tabsFontTrigger) return;
    closeTabsAppearance();
    openTabsAppearance(tabsFontTrigger);
    $('#socialTextStyleBack', tabsAppearanceFrame.contentDocument)?.focus({ preventScroll: true });
  });
  tabsFontTrigger.addEventListener('click', () => {
    if (tabsFontOpener === tabsFontTrigger || fontStylesOpener === tabsFontTrigger) { closeTabsWin(); return; }
    closeTabMenus();
    openTabsWin(tabsFontTrigger);
    openTabsAppearance(tabsFontTrigger);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!fontStylesOpener || tabsFontStyles.contains(event.target) || fontStylesOpener.contains(event.target)) return;
    if (fontStylesOpener === twFont) closeFontStyles();
    else closeTabsWin();
  });
  tabsFontStyles.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    if (fontStylesOpener === twFont) {
      closeFontStyles(true);
      return;
    }
    closeTabsWin();
    tabsFontTrigger.focus({ preventScroll: true });
  });

  function closeTabsWin() {
    if (tabsColorTrigger === twColor) closeTabsColor();
    widgetProperties?.open();
    closeTabIconPick();
    closeTabsAppearance();
    tabsPickers.forEach((picker) => picker.close());
    closeTabRoles();
    closeTabMenus();
    smeConfirm.hidden = true;
    tabsWin.hidden = true;
    twEditWindow.hidden = true;
    for (const child of tabsWin.children) child.removeAttribute('inert');
    tw?.trigger?.classList.remove('is-selected');
    tw = null;
    // При возврате к одной вкладке снимаем выделение виджета.
    if (tabs.length < 2) {
      selectTabs(false);
      stage.classList.remove('tabs-added');
    }
  }

  function showTabList() {
    closeTabIconPick();
    closeTabRoles();
    tw.screen = 'list';
    tw.editId = null;
    tw.draft = null;
    renderTabsWin();
  }

  function showTabEdit(id, trigger) {
    const tab = findTab(id);
    if (!canConfigureTab(tab)) return;
    closeTabMenus();
    tw.editTrigger = trigger;
    tw.screen = 'edit';
    tw.editId = id;
    tw.draft = structuredClone(tab);
    twEditNameField.hidden = true;
    twEditTitle.hidden = false;
    twTooltip.value = tab.tooltip ?? '';
    const row = trigger.closest('.tw-row');
    twEditWindow.style.top = `${stageRect(row).top - stageRect(tabsWin).top - tabsWin.clientTop}px`;
    renderTabsWin();
    twEditWindow.focus({ preventScroll: true });
  }

  function activateTabRow(id, trigger) {
    if (canConfigureTab(findTab(id))) showTabEdit(id, trigger);
    else editTabRow(id);
  }

  function appendTabsWinGroup(personal) {
    const group = el('div', 'tw-group');
    group.dataset.group = stage.dataset.scenario === 'dashboard-as-file' ? 'all' : personal ? 'mine' : 'shared';
    if (personal && tabs.some((tab) => !isTabPrivate(tab))) {
      const heading = el('h3', 'ml__group tw-group__heading');
      const label = el('span', 'ml__group-header');
      const caption = el('span', 'ml__group-caption');
      caption.textContent = 'Мои';
      label.append(caption);
      heading.append(label);
      group.append(heading);
    }
    twList.append(group);
    return group;
  }

  function renderTabsWin() {
    if (!tw) return;
    closeTabRowMenu();
    const edit = tw.screen === 'edit';
    if (edit) tabsPickers.forEach((picker) => picker.close());
    twEditWindow.hidden = !edit;
    for (const child of tabsWin.children) {
      if (child !== twEditWindow) child.toggleAttribute('inert', edit);
    }
    const listTitle = tw.trigger.id === 'tabsItems' ? 'Пункты' : 'Навигация';
    $('#twTitle').textContent = listTitle;
    twReset.disabled = tabsSnapshot() === tw.start;
    syncTabsDisplay();
    tabsPickers.forEach((picker) => picker.sync());
    twSizeDecrease.disabled = !tabsLarge;
    twSizeIncrease.disabled = tabsLarge;
    if (edit) {
      const tab = tabForRoleEditing();
      twEditTitle.textContent = tab.title;
      twNameIcon.hidden = tabsDisplay === 'name';
      $('#twIconField').hidden = twNameIcon.hidden;
      $('.tw-access', twEditWindow).hidden = !canConfigureTab(tab);
      twAccess.disabled = !canEditTabRoles(tab);
      if (!twNameIcon.hidden && tab) {
        const icon = createTabIcon(tab.id, tab.icon) ?? el('span', 'tabs__icon', '&#xEADD;');
        icon.setAttribute('aria-hidden', 'true');
        twNameIcon.replaceChildren(icon);
      }
      syncTabEditCommands();
      const roles = twAccess.disabled ? [] : (tab.roleGroups ?? []);
      twAccess.textContent = isTabPrivate(tab) ? 'Доступна только мне' : 'Доступна всем пользователям';
      twAccess.hidden = roles.length > 0;
      twRoleSelection.hidden = roles.length === 0;
      twRoleCount.textContent = `(${roles.length})`;
      twRoleCount.setAttribute('aria-label', `Открыть выбор ролей, выбрано: ${roles.length}`);
      twRoleNames.replaceChildren(...roles.map((index) => {
        const name = roleGroups[index];
        const item = el('li', 'tw-access__role');
        const remove = el('button', 'tw-access__remove', '<span aria-hidden="true">&#xE66C;</span>');
        remove.type = 'button';
        remove.setAttribute('aria-label', `Убрать роль «${name}»`);
        remove.addEventListener('click', () => {
          if (!canEditTabRoles(tab)) return;
          tab.roleGroups = roles.filter((role) => role !== index);
          if (!tab.roleGroups.length) delete tab.roleGroups;
          renderTabsWin();
          (twAccess.hidden ? twRoleMore : twAccess).focus();
        });
        item.append(name, remove);
        return item;
      }));
      return;
    }
    twList.innerHTML = '';
    for (const personal of [false, true]) {
      const items = tabs.filter((tab) => isTabPrivate(tab) === personal);
      if (!items.length) continue;
      const group = appendTabsWinGroup(personal);
      for (const t of items) {
        const row = el('div', 'tw-row');
        row.dataset.id = t.id;
        const text = el('button', 'tw-row__text tabs__caption');
        text.type = 'button';
        if (canConfigureTab(t)) {
          text.setAttribute('aria-haspopup', 'dialog');
          text.setAttribute('aria-controls', 'twEditWindow');
        }
        text.addEventListener('click', (event) => {
          if (event.detail === 0) activateTabRow(t.id, text);
        });
        text.textContent = t.title;
        const cmds = el('span', 'tw-row__cmds',
          (canDeleteTab(t) ? '<button class="tw-row__cmd btn btn--link btn--style-danger btn--icon" type="button" data-cmd="delete" aria-label="Удалить"><span class="btn__icon ico24" aria-hidden="true">&#xE65C;</span></button>' : '') +
          '<button class="tw-row__cmd btn btn--link btn--style-secondary btn--icon" type="button" data-cmd="more" aria-label="Ещё" aria-controls="tabRowMenu" aria-expanded="false"><span class="btn__icon ico ico--20" aria-hidden="true">&#xE9D9;</span></button>');
        const icon = tabsDisplay === 'name' ? null : createTabIcon(t.id, t.icon);
        if (icon || (tabsDisplay !== 'name' && !canConfigureTab(t))) {
          const button = el('button', 'tw-row__icon-button');
          button.type = 'button';
          button.setAttribute('aria-label', 'Выбрать иконку вкладки');
          button.setAttribute('aria-haspopup', 'dialog');
          button.setAttribute('aria-controls', 'iconPick');
          button.setAttribute('aria-expanded', 'false');
          renderRowIcon(button, t);
          button.addEventListener('click', () => {
            const anchor = $('.tw-row__rename', row)
              ? button
              : $('.tw-row__icon-button', editTabRow(t.id, false));
            anchor.focus({ preventScroll: true });
            openTabIconPick(anchor, t, () => {
              renderRowIcon(anchor, t);
              renderTabs();
              twReset.disabled = tabsSnapshot() === tw.start;
            });
          });
          row.append(button);
        }
        row.append(text);
        const names = canEditTabRoles(t) &&
          t.roleGroups?.map((index) => roleGroups[index]).filter(Boolean).join(', ');
        if (names) {
          const roles = el('span', 'tw-row__roles');
          roles.textContent = names;
          roles.title = names;
          row.append(roles);
        }
        row.append(cmds);
        group.append(row);
      }
    }
  }

  // После любой правки — дашборд и окно перерисовываются.
  function tabsChanged() {
    renderTabs();
    renderTabsWin();
  }

  function editTabRow(id, focusInput = true) {
    const tab = findTab(id);
    renderTabsWin();
    const row = id == null ? el('div', 'tw-row') : $(`.tw-row[data-id="${id}"]`, twList);
    if (id == null) {
      const personal = stage.dataset.scenario !== 'dashboard-as-file';
      const group = $(personal ? '[data-group="mine"]' : '[data-group="all"]', twList) ?? appendTabsWinGroup(personal);
      group.append(row);
    }
    const form = el('form', 'tw-row__rename', `
      <input type="text" class="tw-row__input" aria-label="Название вкладки" autocomplete="off" spellcheck="false">
      <button class="tw-row__cmd tw-row__cmd--save" type="submit" aria-label="Сохранить название"><span class="ico" aria-hidden="true">&#xE75E;</span></button>
      <button class="tw-row__cmd" type="button" aria-label="Отменить переименование"><span class="ico ico--20" aria-hidden="true">&#xE66C;</span></button>`);
    const input = $('input', form);
    input.value = tab?.title ?? '';
    if (id == null) input.placeholder = nextTabTitle();
    const icon = $(':scope > :is(.tabs__icon, .tw-row__icon-button)', row);
    row.replaceChildren(form);
    if (icon) row.prepend(icon);
    if (focusInput) input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = input.value.replace(/\s+/g, ' ').trim() || (id == null ? input.placeholder : '');
      if (!title) {
        input.focus();
        return;
      }
      if (id == null) {
        if (tabs.length >= maxTabs) return;
        const newTab = makeTab(nextTabId++, title);
        tabs.push(newTab);
        activeTab = newTab.id;
        stage.classList.add('tabs-added');
      } else renameTab(tab, title);
      tabsChanged();
    });
    $('button[type="button"]', form).addEventListener('click', renderTabsWin);
    form.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      renderTabsWin();
    });
    return row;
  }

  twList.addEventListener('mousedown', (e) => {
    const row = e.target.closest('.tw-row');
    if (!row || e.target.closest('[data-cmd], .tw-row__icon-button') || $('.tw-row__rename', row)) return;
    const id = +row.dataset.id;
    const shared = stage.dataset.scenario === 'editor-admin' && isTabPrivate(findTab(id))
      ? $('[data-group="shared"]', twList) : null;
    startReorder(e, row, 'y', (moved) => (moved ? tabsChanged() : activateTabRow(id, $('.tw-row__text', row))), shared);
  });

  function closeTabRowMenu() {
    if (!tabRowTrigger) return;
    tabRowTrigger.setAttribute('aria-expanded', 'false');
    tabRowTrigger = null;
    tabRowMenu.hidden = true;
  }

  function deleteTabRow(tab) {
    if (!canDeleteTab(tab)) return;
    tabs = tabs.filter((item) => item !== tab);
    tabsChanged();
  }

  twList.addEventListener('click', (e) => {
    const button = e.target.closest('[data-cmd]');
    if (!button) return;
    const tab = findTab(+button.closest('.tw-row').dataset.id);
    if (button.dataset.cmd === 'delete') {
      deleteTabRow(tab);
      return;
    }
    const wasOpen = tabRowTrigger === button;
    closeTabMenus();
    if (wasOpen) return;
    tabRowTrigger = button;
    button.setAttribute('aria-expanded', 'true');
    $('[data-act="settings"]', tabRowMenu).hidden = !canConfigureTab(tab);
    $('[data-act="publish"]', tabRowMenu).hidden = stage.dataset.scenario !== 'editor-admin' || !isTabPrivate(tab);
    $('[data-act="copy"]', tabRowMenu).hidden = tabs.length >= maxTabs;
    $('[data-act="delete"]', tabRowMenu).hidden = !canDeleteTab(tab);
    tabRowMenu.hidden = false;
    const r = stageRect(button);
    const close = $('.mw-menu__close', tabRowMenu);
    const left = r.left + r.width / 2 - close.offsetLeft - close.offsetWidth / 2;
    const top = r.top + r.height / 2 - close.offsetTop - close.offsetHeight / 2;
    tabRowMenu.style.left = `${Math.max(0, Math.round(left))}px`;
    tabRowMenu.style.top = `${Math.max(0, Math.round(top))}px`;
    $('button:not([hidden])', tabRowMenu).focus();
  });

  tabRowMenu.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button || button.hidden || button.disabled || !tabRowTrigger) return;
    const trigger = tabRowTrigger;
    const action = button.dataset.act;
    closeTabRowMenu();
    if (action === 'download') {
      if (e.detail === 0) trigger.focus();
      return;
    }
    const tab = findTab(+trigger.closest('.tw-row').dataset.id);
    trigger.focus();
    if (action === 'publish') openPublishNotice(trigger, tab.id);
    if (action === 'settings') showTabEdit(tab.id, trigger);
    if (action === 'rename') editTabRow(tab.id);
    if (action === 'delete') deleteTabRow(tab);
    if (action === 'copy' && tabs.length < maxTabs) {
      const copy = makeTab(nextTabId++, tab.title);
      if (tab.icon !== undefined) copy.icon = tab.icon;
      if (tab.tooltip) copy.tooltip = tab.tooltip;
      tabs.splice(tabs.indexOf(tab) + 1, 0, copy);
      activeTab = copy.id;
      tabsChanged();
    }
  });

  function syncTabEditCommands() {
    const changed = JSON.stringify(tw.draft) !== JSON.stringify(findTab(tw.editId));
    twEditReset.disabled = !changed;
  }

  function saveTabEdit() {
    finishTabNameEdit(true);
    const index = tabs.findIndex((tab) => tab.id === tw.editId);
    if (index < 0) return;
    tabs[index] = tw.draft;
    renderTabs();
    finishTabEdit();
  }

  function finishTabEdit() {
    const trigger = tw.editTrigger;
    const id = tw.editId;
    showTabList();
    tw.editTrigger = null;
    if (trigger) {
      const selector = trigger.dataset.cmd ? `[data-cmd="${trigger.dataset.cmd}"]` : '.tw-row__text';
      $(`[data-id="${id}"] ${selector}`, twList)?.focus();
    }
  }

  function finishTabNameEdit(apply) {
    if (twEditNameField.hidden) return;
    const title = twInput.value.replace(/\s+/g, ' ').trim();
    if (apply && title && tw?.draft) renameTab(tw.draft, title);
    twEditNameField.hidden = true;
    twEditTitle.hidden = false;
    if (!tw?.draft) return;
    twEditTitle.textContent = tw.draft.title;
    syncTabEditCommands();
  }
  twEditTitle.addEventListener('click', () => {
    twInput.value = tw.draft.title;
    twEditTitle.hidden = true;
    twEditNameField.hidden = false;
    twInput.focus();
    twInput.setSelectionRange(twInput.value.length, twInput.value.length);
  });
  twInput.addEventListener('blur', () => finishTabNameEdit(true));
  twInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    finishTabNameEdit(e.key === 'Enter');
    twEditTitle.focus();
  });
  twTooltip.addEventListener('input', () => {
    const value = twTooltip.value.trim();
    if (value) tw.draft.tooltip = value;
    else delete tw.draft.tooltip;
    syncTabEditCommands();
  });

  // The parent PropertyEditor delegates clicks on its header button classes.
  $('.pe__cmds', twEditWindow).addEventListener('click', (event) => event.stopPropagation());
  twEditReset.addEventListener('click', () => {
    tw.draft = structuredClone(findTab(tw.editId));
    twTooltip.value = tw.draft.tooltip ?? '';
    renderTabsWin();
    twEditTitle.focus();
  });
  twEditDone.addEventListener('click', saveTabEdit);
  $('#twEditClose').addEventListener('click', finishTabEdit);
  twEditWindow.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    finishTabEdit();
  });
  $('#twPlus').addEventListener('click', (e) => (tabAddMenu.hidden ? openAddMenu(e.currentTarget, true) : closeTabMenus()));
  $('#twDone').addEventListener('click', () => {
    closeTabsWin();
  });
  twReset.addEventListener('click', () => {
    widgetProperties?.reset();
    restoreTabs(tw.start);
    tabsChanged();
    showTabList();
  });
  $('#twClose').addEventListener('click', () => {
    if (tabsSnapshot() === tw.start) closeTabsWin();
    else smeConfirm.hidden = false;
  });
  function answerTabsConfirm(answer) {
    if (answer === 'yes') closeTabsWin();
    else if (answer === 'no') { restoreTabs(tw.start); closeTabsWin(); renderTabs(); }
    else if (answer === 'cancel') smeConfirm.hidden = true;
  }
  tabsWin.querySelectorAll('.pe__head').forEach((head) => {
    head.addEventListener('mousedown', (event) => startDrag(event, tabsWin));
  });

  // Esc: подтверждение — «Отмена»; иначе снимает выделение виджета (если окно не открыто).
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || ed) return;
    if (tabRowTrigger) {
      e.stopImmediatePropagation();
      const trigger = tabRowTrigger;
      closeTabRowMenu();
      trigger.focus();
      return;
    }
    if (tw && !smeConfirm.hidden) { e.stopImmediatePropagation(); smeConfirm.hidden = true; return; }
    if (!tw && !tabMenuOpen() && e.target === document.body) selectTabs(false);
  });

  renderTabs();

  // ---------- Выбор иконки раздела (Figma 44fX18O5Huk4hmoaANMNIC 10506:57779; кружок цвета — 10506:66144, пока без выбора) ----------
  // Открывается по клику на иконку в шапке редактора, встаёт под ней. Выбранная иконка — в черновик (с отменой),
  // в аккордеон — по ✓. Вкладки справа прокручивают к группе; у последних вкладок групп в макете нет.
  const ICON_GROUPS = [
    { tab: '\uE68D', title: null, icons: ['E758', 'E90F', 'E61F', 'EAF8', ['cbuc', 'EA38'], 'E95B', 'EAA0', 'E9B1'] },
    { tab: '\uE931', title: 'Люди', icons: ['E9A7', 'E92D', 'E92E', 'E92F', 'E926', 'E6A9', 'E6AA', 'E6AB', 'E6AC', 'E6AD', 'E6AE', 'E6AF',
      'E6B0', 'E6B1', 'E6B2', 'E6B3', 'E6B4', 'E6B5', 'E6B6', 'E6B7', 'E6B8', 'E6B9', 'E6BA', 'E6BB', 'E6BC', 'E6BD', 'E6BE', 'EB6F'] },
    { tab: '\uE940', title: 'Статусы пользователя', icons: ['EB3E', 'EAAA', 'EA1C', 'EA1F', 'E96A', 'E949', 'E94A', 'E94B', 'E931', 'E932',
      'E933', 'E934', 'E935', 'E936', 'E937', 'E938', 'E939', 'E93A', 'E93B', 'E93C', 'E93D', 'E93E', 'E93F', 'E940', 'E941', 'E942',
      'E943', 'E944', 'E945', 'E67E', 'E618', 'E620'] },
    { tab: '\uE641', title: 'Финансы', icons: ['EAF2', 'EAD9', 'EA9E', 'EA9F', 'EAA0', 'EAA1', 'EAA2', 'EAA3', 'EAA4', 'EAA5', 'EAA6', 'EAB2',
      'EA93', 'EA38', 'EA35', 'EA06', 'EA0D', 'E9CD', 'E9BB', 'E98E', 'E981', 'E95B', 'E6D6', 'E6D7', 'E6A3', 'E695', 'E696', 'E641', 'E66F'] },
  ].map((g) => ({
    ...g,
    // строка — символ cbuc-icons24; [шрифт, код] — символ другого шрифта
    icons: g.icons.map((i) => (Array.isArray(i)
      ? { font: i[0], ch: String.fromCharCode(parseInt(i[1], 16)) }
      : { font: 'cbuc24', ch: String.fromCharCode(parseInt(i, 16)) })),
  }));
  const ICON_TABS_REST = ['\uE637', '\uE735', '\uE9E2', '\uE91B', '\uE9D9'];

  const iconPick = $('#iconPick');
  const iconPickList = $('#iconPickList');
  const iconPickTabs = $('#iconPickTabs');

  // Общий выбор иконки для вкладок, подменю и аккордеона:
  // pick — { anchor — что нажато, cur — текущая иконка, apply(icon) — выбор }.
  function renderIconPick() {
    const cur = pick.cur;
    iconPickList.innerHTML = '';
    iconPickTabs.innerHTML = '';
    ICON_GROUPS.forEach((g, gi) => {
      const group = el('div', 'icon-pick__group');
      group.dataset.group = gi;
      if (g.title) group.append(el('div', 'icon-pick__title', g.title));
      const grid = el('div', 'icon-pick__grid');
      if (gi === 0 && pick.tabIcon) {
        const remove = el('button', 'icon-pick__btn', '<span class="ico24" aria-hidden="true">&#xE66C;</span>');
        remove.type = 'button';
        remove.setAttribute('aria-label', 'Убрать иконку');
        remove.classList.toggle('is-current', cur === null);
        remove.addEventListener('click', () => { const { apply } = pick; closeIconPick(); apply(null); });
        grid.append(remove);
      }
      for (const ic of g.icons) {
        const b = el('button', 'icon-pick__btn', `<span class="${ic.font === 'cbuc' ? 'ico' : 'ico24'}">${ic.ch}</span>`);
        b.type = 'button';
        if (cur && cur.font === ic.font && cur.ch === ic.ch) b.classList.add('is-current');
        b.addEventListener('click', () => { const { apply } = pick; closeIconPick(); apply(ic); });
        grid.append(b);
      }
      group.append(grid);
      iconPickList.append(group);
    });
    [...ICON_GROUPS.map((g) => g.tab), ...ICON_TABS_REST].forEach((ch, i) => {
      const t = el('button', 'icon-pick__tab' + (i === 0 ? ' is-active' : ''), `<span class="ico">${ch}</span>`);
      t.type = 'button';
      if (i < ICON_GROUPS.length) t.addEventListener('click', () => {
        iconPickList.scrollTop = iconPickList.querySelector(`[data-group="${i}"]`).offsetTop;
      });
      iconPickTabs.append(t);
    });
  }

  // Активная вкладка — группа, которая сейчас вверху списка (в конце прокрутки — последняя).
  iconPickList.addEventListener('scroll', () => {
    const top = iconPickList.scrollTop + 1;
    let active = 0;
    for (const g of iconPickList.children) if (g.offsetTop <= top) active = +g.dataset.group;
    if (iconPickList.scrollTop + iconPickList.clientHeight >= iconPickList.scrollHeight - 1) active = ICON_GROUPS.length - 1;
    [...iconPickTabs.children].forEach((t, i) => t.classList.toggle('is-active', i === active));
  });

  function openIconPick(anchor = smeIcon, cur, apply, tabIcon = false) {
    if (pick && pick.anchor !== anchor) closeIconPick();
    if (anchor === smeIcon) {
      stopTitleEdit(true);
      ed.selected = null;
      renderEditor();
      cur = ed.draft.icon;
      apply = (ic) => commit({ ...cloneDraft(ed.draft), icon: ic });
    }
    pick = { anchor, cur, apply, tabIcon };
    renderIconPick();
    $('#iconPickSearch').value = '';
    iconPick.hidden = false;
    iconPick.classList.toggle('icon-pick--tab', tabIcon);
    iconPickList.scrollTop = 0;
    anchor.classList.add('is-active');
    const r = stageRect(anchor);
    let { left, top } = r;
    if (tabIcon) {
      const trigger = stageRect(anchor.matches('.tabs__icon') ? anchor : anchor.querySelector('.tabs__icon'));
      const first = stageRect(iconPickList.querySelector('.icon-pick__btn > span'));
      const panel = stageRect(iconPick);
      const firstIconCenter = first.left - panel.left + first.width / 2;
      left = trigger.left + trigger.width / 2 - firstIconCenter;
      top = r.top + r.height;
    }
    iconPick.style.left = Math.round(Math.max(0, Math.min(left, stage.clientWidth - iconPick.offsetWidth))) + 'px';
    iconPick.style.top = Math.round(Math.max(0, Math.min(top, stage.clientHeight - iconPick.offsetHeight))) + 'px';
  }
  function closeIconPick() {
    iconPick.hidden = true;
    pick?.anchor.classList.remove('is-active');
    if (pick?.tabIcon) pick.anchor.setAttribute('aria-expanded', 'false');
    pick = null;
  }

  function closeTabIconPick() {
    if (pick?.tabIcon) closeIconPick();
  }

  function renderRowIcon(button, tab) {
    const icon = createTabIcon(tab.id, tab.icon) ?? el('span', 'tabs__icon', '&#xEADD;');
    icon.setAttribute('aria-hidden', 'true');
    button.replaceChildren(icon);
  }

  function openTabIconPick(anchor, tab, update) {
    if (pick?.anchor === anchor) { closeIconPick(); return; }
    if (!tab) return;
    openIconPick(anchor, tabIconValue(tab.id, tab.icon), (icon) => {
      tab.icon = icon;
      const focusTarget = update() ?? anchor;
      focusTarget.focus({ preventScroll: true });
    }, true);
    anchor.setAttribute('aria-expanded', 'true');
  }

  function openInlineTabIconPick(id) {
    closeTabMenus();
    closeTabsColor();
    const iconSelector = `.pg-tab[data-id="${id}"] .pg-tab__icon-button`;
    $(iconSelector, tabsList)?.focus({ preventScroll: true });
    // Завершение редактирования при потере фокуса может перерисовать панель.
    const anchor = $(iconSelector, tabsList);
    if (!anchor?.getClientRects().length) return;
    openTabIconPick(anchor, findTab(id), () => {
      tabsChanged();
      return $(iconSelector, tabsList) ?? $('#tabsGear');
    });
    if (!iconPick.hidden) $('#iconPickSearch').focus({ preventScroll: true });
  }

  twNameIcon.addEventListener('click', () => openTabIconPick(twNameIcon, tabForRoleEditing(), renderTabsWin));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !pick?.tabIcon) return;
    event.stopImmediatePropagation();
    const { anchor } = pick;
    closeTabIconPick();
    anchor.focus({ preventScroll: true });
  }, true);

  smeIcon.addEventListener('click', () => (iconPick.hidden ? openIconPick() : closeIconPick()));
  $('#iconPickClose').addEventListener('click', closeIconPick);
  // Клик мимо панели закрывает её (клик по самой иконке переключает панель).
  stage.addEventListener('mousedown', (e) => {
    if (iconPick.hidden || e.target.closest('#iconPick') || pick?.anchor.contains(e.target)) return;
    closeIconPick();
  }, true);

  // ---------- Меню «+» редактора (Figma 9eLwMJLQCwT0xHKviN2j1P 16090:257796) ----------
  // Строка шапки (поиск) — вровень с «+», левый край по «+». Клик по странице добавляет её виджетом в конец первой колонки.
  // Раскрываются «Моей компании» и «Отчетность» (остальные группы — пока без содержимого), «Добавить виджет» — только наведение.
  const PLUS_TREE = [
    { title: 'Моей компании', kind: 'group', open: true, items: ['О компании', 'Новости', 'Структура', 'Сотрудники', 'База знаний'] },
    { sep: true },
    { title: 'Отчетность', kind: 'group', open: true, items: ['Отчетность', 'Письма', 'Требования'] },
    { title: 'Документооборот', kind: 'folder' },
    { title: 'Управление персоналом', kind: 'folder' },
    { title: 'Бухгалтерия и зарплата', kind: 'folder' },
    { title: 'Госсистемы', kind: 'folder' },
    { title: 'Деньги', kind: 'group', items: [] },
    { title: 'Торги', kind: 'group', items: [] },
    { title: 'Маркетинг', kind: 'folder' },
    { title: 'Прочее', kind: 'folder' },
  ];
  const PLUS_OPEN = PLUS_TREE.filter((n) => n.open).map((n) => n.title);
  const plusMenu = $('#plusMenu');
  const plusList = $('#plusMenuList');
  const plusSearch = $('#plusMenuSearch');
  const smePlus = $('.sme-plus', editor);
  const accPlus = $('.acc-plus');
  let plusOwner = smePlus; // кнопка, открывшая меню: «+» редактора, плюс у виджета или «+» шапки аккордеона
  let plusAt = null; // плюс у виджета или пустая колонка: куда встанет страница — { col, at }

  function renderPlusMenu() {
    const q = plusSearch.value.trim().toLowerCase();
    const match = (t) => !q || t.toLowerCase().includes(q);
    const fromAcc = accEditor.contains(plusOwner); // плюс у пункта в редакторе аккордеона
    const fromEditor = plusOwner !== accPlus && !fromAcc;
    // В «Настройке аккордеона» и «Подменю → Редактор» уже добавленной страницы в меню нет: в редакторе — пунктов
    // и заголовка подменю, в «+» шапки аккордеона — добавленных пунктов аккордеона.
    const used = new Set(fromAcc ? ae.draft.map((it) => it.title) : fromEditor
      ? (itemSettingsOn() ? [ed.draft.showHead ? ed.draft.head : null, ...ed.draft.cols.flat().map((it) => it.title)] : [])
      : (accAddItems() ? SECTIONS.filter((s) => s.added).map((s) => s.title) : []));
    const pages = (n) => (n.items || []).filter((t) => !used.has(t));
    plusList.innerHTML = '';
    const row = (cls, html, onClick) => {
      const r = el('button', 'pm-row' + (cls ? ' ' + cls : ''), html);
      r.type = 'button';
      if (onClick) r.addEventListener('click', onClick);
      plusList.append(r);
    };
    // У «+» шапки аккордеона строк «Добавить виджет» и «Добавить колонку» нет. Реестр двухколоночный:
    // «Добавить колонку» — пока колонка одна (вторая без виджетов при удалении последнего пропадает).
    if (!q && fromEditor) {
      row('', '<span class="ico pm-ico">&#xEADD;</span><span>Добавить виджет</span>');
      if (itemSettingsOn() && ed.draft.cols.length < 2) row('', '<span class="ico24 pm-ico pm-ico--col">&#xEAEE;</span><span>Добавить колонку</span>', addColumn);
    }
    for (const n of PLUS_TREE) {
      if (n.sep) { if (!q) plusList.append(el('div', 'pm-sep')); continue; }
      const kids = pages(n).filter(match);
      if (q && !match(n.title) && !kids.length) continue;
      const arrow = n.kind === 'folder' ? '' : (n.open || (q && kids.length)) ? '' : '';
      // В меню «+» шапки аккордеона не кликаются страницы и пустые группы («Деньги», «Торги»).
      row('', `<span class="ico pm-ico">${arrow}</span><span>${n.title}</span>`,
        n.kind === 'group' && (fromEditor || fromAcc || n.items.length) ? () => { n.open = !n.open; renderPlusMenu(); } : null);
      // В «Настройке аккордеона» страница «Моей компании» из «+» шапки аккордеона добавляет пункт в аккордеон.
      const onPage = (t) => (fromAcc ? () => aeAddPage(t) : fromEditor ? () => addPage(t) : accAddItems() && n.title === 'Моей компании' ? () => addAccItem(t) : null);
      if (n.open || (q && kids.length)) for (const t of (q ? kids : pages(n))) row('pm-row--page', `<span>${t}</span>`, onPage(t));
    }
  }

  function addPage(title) {
    const draft = cloneDraft(ed.draft);
    let key;
    if (plusAt) { draft.cols[plusAt.col].splice(plusAt.at, 0, sub(title)); key = `${plusAt.col}:${plusAt.at}`; } // плюс у виджета или пустая колонка
    else {
      // новый пункт — в конец первой колонки, но над закреплёнными внизу
      const pinned = draft.cols[0].findIndex((it) => it.pinned);
      const at = pinned < 0 ? draft.cols[0].length : pinned;
      draft.cols[0].splice(at, 0, sub(title));
      key = `0:${at}`;
    }
    closePlusMenu();
    commit(draft);
    if (itemSettingsOn()) select(key); // добавленный пункт — выделен
  }

  // «Добавить колонку» — пустая колонка справа
  function addColumn() {
    const draft = cloneDraft(ed.draft);
    draft.cols.push([]);
    closePlusMenu();
    commit(draft);
  }

  // Во всех сценариях конструктора: страница из меню «+» шапки аккордеона становится пунктом в конце аккордеона
  // и открывается её страница (скелетон). Пустого подменю нет: в нём сразу заголовок — название пункта. Редактор подменю — по ✎ пункта, как у остальных разделов.
  const accAddItems = () => itemSettingsOn();
  const ADDED_ICON = ICON_GROUPS[0].icons[0]; // иконка нового пункта — первая из выбора иконок (меняется в редакторе)
  let addedCount = 0;
  function addAccItem(title) {
    const id = 'added-' + ++addedCount;
    const sec = { id, title, short: title, added: true, customIcon: ADDED_ICON, submenu: { head: title, cols: [[]] } };
    PRISTINE[id] = { title, short: title, icon: ADDED_ICON, head: title, showHead: true, cols: [[]] };
    ALL_SECTIONS[id] = sec;
    SECTIONS.push(sec);
    closePlusMenu();
    renderAccordion();
    goPage(id, null);
    record();
  }
  // Смена сценария: добавленные пункты уходят, удалённые меню «⋮» исходные разделы возвращаются на свои места.
  const ORIGINAL_IDS = SECTIONS.map((s) => s.id);
  function removeAddedSections() {
    const keep = ORIGINAL_IDS.map((id) => ALL_SECTIONS[id]);
    if (keep.length === SECTIONS.length && keep.every((s, i) => SECTIONS[i] === s)) return;
    SECTIONS.splice(0, SECTIONS.length, ...keep);
    if (ALL_SECTIONS[state.page.section]?.added) goPage(null, null);
    renderAccordion();
  }

  // ---------- Редактор аккордеона («Аккордеон → Настройка аккордеона») ----------
  // Кнопка-ссылка «Настроить» внизу аккордеона (в узком — карандаш, разворачивает аккордеон) открывает окно поверх аккордеона — как редактор подменю:
  // птичка в шапке окна встаёт на птичку аккордеона. В шапке окна — виджет шапки (птичка и saby): не удаляется,
  // ховер как в аккордеоне, клик — окно «Логотип». В карточке — аккордеон в его цветах: «ПРЕДПРИЯТИЕ» — статика,
  // разделы — виджеты. Клик выделяет (повторный — пока ничего, окно настроек позже), двойной клик по названию —
  // переименование, клик по иконке — выбор иконки, перетаскивание мышью — порядок, плюсы выделенного — меню «+»
  // (страница встаёт новым пунктом), тулбар: ⚙ и ⋯ — наведение, удаление. Правки — в черновике с отменой; ✓ применяет.
  const accEditor = $('#accEditor');
  const aeList = $('#aeList');
  const accGear = $('#accGear');
  const aeUndo = $('#aeUndo'), aeRedo = $('#aeRedo'), aeReset = $('#aeReset');
  $('#aeLogo').innerHTML = $('#goHome').innerHTML;

  // ae: { draft — [{ id, title, icon }], hist, at, selected — id | null }
  let ae = null;
  let aeEdit = null; // переименование: { text, id }
  const aeItem = (s) => ({ id: s.id, title: s.title, icon: s.customIcon ?? null, ...(s.pinned ? { pinned: true } : {}) });
  const aeKey = (d) => JSON.stringify(d);
  const aeBase = () => ORIGINAL_IDS.map((id) => ({ id, title: PRISTINE[id].title, icon: null })); // «Вернуть исходное»

  function openAe() {
    closeAccMore();
    closeSubmenu();
    closeOtherWindows();
    cancelLeave();
    const draft = SECTIONS.map(aeItem);
    ae = { draft, hist: [aeKey(draft)], at: 0, selected: null };
    smeConfirm.hidden = true;
    $('.ae-bird', accEditor).innerHTML = logoHTML();
    renderAe();
    shield.hidden = false;
    accEditor.hidden = false;
    stage.classList.add('is-ae-open');
    accGear.classList.add('is-active');
    // аккордеон окна — на аккордеоне страницы (у левого края сцены окно прижимается к краю), до низа сцены
    const acc = stageRect($('.accordion'));
    const card = $('.ae-card', accEditor);
    const top = Math.round(Math.max(0, acc.top - card.offsetTop));
    accEditor.style.left = Math.round(Math.max(0, acc.left - card.offsetLeft)) + 'px';
    accEditor.style.top = top + 'px';
    accEditor.style.height = (900 - top) + 'px';
  }
  function closeAe() {
    closeItemWin();
    closeAeMore();
    stopAeEdit(false);
    closeIconPick();
    closePlusMenu();
    if (openWin === 'logo') setWindow(null);
    smeConfirm.hidden = true;
    accEditor.hidden = true;
    shield.hidden = true;
    stage.classList.remove('is-ae-open');
    accGear.classList.remove('is-active');
    ae = null;
  }

  // элемент справа пункта в редакторе: свой из окна настроек или счётчик раздела
  const aeRight = (it) => ('right' in it ? it.right : secCount(ALL_SECTIONS[it.id]));

  function renderAe() {
    const { draft, selected } = ae;
    if (iw?.ae && iw.key !== selected) closeItemWin(); // окно настроек — только у выделенного пункта
    closeAeMore(); // меню «⋯» — от тулбара, который сейчас перерисуется
    aeList.innerHTML = '';
    const mk = (side, at) => {
      const m = el('span', `sme-mk sme-mk--${side}`);
      Object.assign(m.dataset, { col: 0, at });
      return m;
    };
    draft.forEach((it, i) => {
      const s = ALL_SECTIONS[it.id];
      const view = { ...s, title: it.title, customIcon: it.icon };
      const w = el('div', 'sme-w ae-w' + (it.id === selected ? ' is-selected' : '') + (it.pinned ? ' is-pinned' : ''));
      w.dataset.id = it.id;
      w.append(el('div', 'acc-item__btn' + (view.photo && !view.customIcon ? ' acc-item__btn--photo' : ''),
        `${iconHTML(view)}<span class="acc-item__title">${it.title}</span>${accRightHTML(aeRight(it))}`));
      // у закреплённого снизу плюсов нет (над ним добавляют плюсом пункта выше)
      if (it.id === selected) w.append(...(it.pinned ? [] : [mk('top', i), mk('bottom', i + 1)]), aeToolbar());
      aeList.append(w);
    });
    watchCut(aeList);
    aeUndo.disabled = ae.at === 0;
    aeRedo.disabled = ae.at === ae.hist.length - 1;
    aeReset.disabled = aeKey(draft) === aeKey(aeBase());
    if (iw?.ae) renderItemWin(); // правки окна настроек видны на пункте и после перерисовки
  }

  // Тулбар выделенного пункта (Figma 18582:28278): «Закрепить снизу» / «Открепить» (18585:28344), ⚙ — окно настроек пункта
  // справа, удаление, ⋯ — наведение.
  function aeToolbar() {
    const tb = el('div', 'sme-tb tb tb--style-info');
    tb.setAttribute('role', 'toolbar');
    tb.setAttribute('aria-label', 'Действия с элементом');
    const btn = (cls, ch, label) => {
      const b = el('button', 'tb__btn' + (cls ? ' ' + cls : ''), `<span class="tb__icon" aria-hidden="true">${ch}</span>`);
      b.type = 'button';
      b.setAttribute('aria-label', label);
      tb.append(b);
      return b;
    };
    const pinned = !!ae.draft.find((it) => it.id === ae.selected)?.pinned;
    const pin = btn('sme-tb__btn--pin', pinned ? '' : '', pinned ? 'Открепить' : 'Закрепить снизу');
    pin.dataset.tip = pinned ? 'Открепить' : 'Закрепить снизу';
    pin.addEventListener('click', () => aeSetPin(ae.selected, !pinned));
    btn('sme-tb__btn--gear' + (iw?.ae && iw.key === ae.selected ? ' is-selected' : ''), '', 'Настройки')
      .addEventListener('click', () => (iw?.ae && iw.key === ae.selected ? closeItemWin() : openAeItemWin(ae.selected)));
    btn('tb__btn--delete', '', 'Удалить').addEventListener('click', () => {
      aeCommit(ae.draft.filter((it) => it.id !== ae.selected));
    });
    const more = btn('sme-tb__btn--more' + (aeMoreOpen() ? ' is-selected' : ''), '', 'Ещё');
    more.addEventListener('click', () => (aeMoreOpen() ? closeAeMore() : openAeMore(more)));
    return tb;
  }

  // Меню «⋯» тулбара пункта (Figma 18588:28495): в 8 под тулбаром, иконки пунктов — ровно под «⋯»
  const aeMore = $('#aeMore');
  const aeMoreOpen = () => !aeMore.hidden;
  function openAeMore(btnMore) {
    closeIwMenu();
    const pinned = !!ae.draft.find((it) => it.id === ae.selected)?.pinned;
    $('#aeMorePinIco').textContent = pinned ? '' : '';
    $('#aeMorePinText').textContent = pinned ? 'Открепить' : 'Закрепить снизу';
    aeMore.hidden = false;
    btnMore.classList.add('is-selected');
    const tb = btnMore.closest('.sme-tb');
    const t = stageRect(tb), moreIco = stageRect($('.tb__icon', btnMore));
    aeMore.style.left = '0px';
    aeMore.style.top = Math.round(t.top + t.height + 8) + 'px';
    const shift = stageRect($('.ico24', aeMore)).left - stageRect(aeMore).left; // от края меню до первой иконки
    aeMore.style.left = Math.round(moreIco.left - shift) + 'px';
  }
  function closeAeMore() {
    if (aeMore.hidden) return;
    aeMore.hidden = true;
    $('.sme-tb__btn--more.is-selected', aeList)?.classList.remove('is-selected');
  }
  $('#aeMoreClose').addEventListener('click', closeAeMore);
  stage.addEventListener('mousedown', (e) => { if (aeMoreOpen() && !e.target.closest('#aeMore, .sme-tb__btn--more')) closeAeMore(); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && aeMoreOpen()) closeAeMore(); });
  aeMore.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act || !ae?.selected) return;
    const id = ae.selected;
    closeAeMore();
    if (act === 'pin') aeSetPin(id, !ae.draft.find((it) => it.id === id).pinned);
    else if (act === 'settings') openAeItemWin(id);
    else if (act === 'delete') aeCommit(ae.draft.filter((it) => it.id !== id));
  });

  // Закрепить снизу можно только один пункт: он уходит в самый низ, у прежнего закреплённого закрепление снимается.
  // Открепленный пункт остаётся на месте.
  function aePin(draft, id, on) {
    const next = draft.map((it) => {
      const { pinned, ...rest } = it;
      return (on ? it.id === id : pinned && it.id !== id) ? { ...rest, pinned: true } : rest;
    });
    return on ? [...next.filter((it) => it.id !== id), next.find((it) => it.id === id)] : next;
  }

  // Закрепить / открепить — сразу шагом в черновик (из тулбара, меню «⋯» и окна настроек). Открытое окно пункта
  // следует за ним: закрепление в окне — уже применённое, ✕ окна его не откатывает.
  function aeSetPin(id, on) {
    aeCommit(aePin(ae.draft, id, on), id);
    if (!(iw?.ae && iw.key === id)) return;
    iw.pinned = on;
    const start = JSON.parse(iw.start);
    start[2] = on;
    iw.start = JSON.stringify(start);
    renderItemWin();
    placeAeItemWin(id);
  }

  function aeCommit(draft, selected = null) {
    if (aeKey(draft) === aeKey(ae.draft)) { aeSelect(selected); return; }
    ae.hist = ae.hist.slice(0, ae.at + 1);
    ae.hist.push(aeKey(draft));
    ae.at = ae.hist.length - 1;
    ae.draft = draft;
    ae.selected = selected;
    renderAe();
  }
  function aeGo(step) {
    const at = ae.at + step;
    if (at < 0 || at >= ae.hist.length) return;
    ae.at = at;
    ae.draft = JSON.parse(ae.hist[at]);
    ae.selected = null;
    renderAe();
  }
  function aeSelect(id) {
    if (!ae || ae.selected === id) return;
    // выделен может быть только один виджет: выделение пункта закрывает «Логотип», открытый по шапке
    if (id && openWin === 'logo' && openFrom === $('#aeBrand')) setWindow(null);
    ae.selected = id;
    renderAe();
  }

  // Новый пункт из меню «+» — как при добавлении из «+» шапки аккордеона: своя иконка, подменю из одного заголовка; встаёт на место плюса.
  function aeAddPage(title) {
    const id = 'added-' + ++addedCount;
    ALL_SECTIONS[id] = { id, title, short: title, added: true, customIcon: ADDED_ICON, submenu: { head: title, cols: [[]] } };
    PRISTINE[id] = { title, short: title, icon: ADDED_ICON, head: title, showHead: true, cols: [[]] };
    const draft = ae.draft.slice();
    // под закреплённым снизу пунктом новый не встаёт — только над ним
    const last = draft.length - (draft.some((it) => it.pinned) ? 1 : 0);
    draft.splice(Math.min(plusAt ? plusAt.at : draft.length, last), 0, { id, title, icon: ADDED_ICON });
    closePlusMenu();
    aeCommit(draft, id); // добавленный пункт — выделен
  }

  // ✓: аккордеон по черновику — порядок, названия, иконки; удалённые пропадают, новые встают. Заголовки подменю
  // при переименовании не меняются (как в редакторе подменю).
  function saveAe() {
    const items = ae.draft.map((it) => {
      const s = ALL_SECTIONS[it.id];
      if (it.title !== s.title && !s.submenu.headLabel && s.submenu.head == null) s.submenu.head = s.title;
      s.title = it.title;
      s.short = it.title === PRISTINE[it.id].title ? PRISTINE[it.id].short : it.title;
      s.customIcon = it.icon;
      s.pinned = !!it.pinned; // закреплённый снизу — в самом низу аккордеона
      return s;
    });
    SECTIONS.splice(0, SECTIONS.length, ...items);
    closeAe();
    if (state.page.section && !SECTIONS.some((s) => s.id === state.page.section)) goPage(null, null);
    renderAccordion();
    record();
  }
  function answerAeConfirm(answer) {
    if (answer === 'yes') saveAe();
    else if (answer === 'no') closeAe();
    else if (answer === 'cancel') smeConfirm.hidden = true;
  }

  // Переименование на месте: каретка там, куда кликнули (мимо текста — в конец). Enter или клик мимо — применить, Esc — отменить.
  function startAeEdit(id, x, y) {
    aeSelect(id);
    const text = $(`.ae-w[data-id="${id}"] .acc-item__title`, aeList);
    aeEdit = { text, id };
    $('.sme-tb', text.closest('.ae-w'))?.remove();
    text.contentEditable = 'plaintext-only';
    text.focus();
    let range = document.caretRangeFromPoint?.(x, y);
    if (!range || !text.contains(range.startContainer)) {
      range = document.createRange();
      range.selectNodeContents(text);
    }
    range.collapse(false);
    const s = getSelection();
    s.removeAllRanges();
    s.addRange(range);
  }
  function stopAeEdit(apply) {
    if (!aeEdit) return;
    const { text, id } = aeEdit;
    aeEdit = null;
    const value = text.textContent.replace(/\s+/g, ' ').trim();
    if (apply && value) aeCommit(ae.draft.map((it) => (it.id === id ? { ...it, title: value } : it)), id);
    else renderAe();
  }
  aeList.addEventListener('keydown', (e) => {
    if (!aeEdit) return;
    if (e.key === 'Enter') { e.preventDefault(); stopAeEdit(true); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stopAeEdit(false); }
  });

  // Перетаскивание: нажатие на пункт и сдвиг больше 4px — пункт едет за курсором по вертикали, остальные расступаются;
  // отпускание ставит его на новое место. Без сдвига — клик: выделение.
  function aeDrag(e, w) {
    const ws = [...aeList.children];
    const from = ws.indexOf(w);
    const tops = ws.map((x) => x.offsetTop);
    const step = ws.length > 1 ? tops[1] - tops[0] : w.offsetHeight;
    const y0 = e.clientY;
    let to = from, dragging = false;
    const move = (ev) => {
      const dy = (ev.clientY - y0) / scale;
      if (!dragging) {
        if (Math.abs(dy) < 4) return;
        dragging = true;
        aeList.classList.add('is-dragging');
        w.classList.add('is-dragged');
      }
      const d = Math.max(tops[0] - tops[from], Math.min(tops[ws.length - 1] - tops[from], dy));
      w.style.transform = `translateY(${d}px)`;
      to = Math.max(0, Math.min(ws.length - 1, Math.round((tops[from] + d - tops[0]) / step)));
      ws.forEach((x, i) => {
        if (i === from) return;
        const shift = from < i && i <= to ? -step : to <= i && i < from ? step : 0;
        x.style.transform = shift ? `translateY(${shift}px)` : '';
      });
    };
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
      if (!dragging) {
        // повторный клик по выделенному — окно настроек пункта, как по ⚙ (если ещё не открыто)
        const id = w.dataset.id;
        if (ae.selected === id && e.detail === 1 && iw?.key !== id) openAeItemWin(id);
        else aeSelect(id);
        return;
      }
      aeList.classList.remove('is-dragging');
      const draft = ae.draft.slice();
      draft.splice(to, 0, ...draft.splice(from, 1));
      // закреплённый пункт всегда последний: перетаскивание его не сдвигает и других под него не ставит
      const p = draft.findIndex((it) => it.pinned);
      if (p >= 0) draft.push(...draft.splice(p, 1));
      aeCommit(draft, w.dataset.id);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  }

  accEditor.addEventListener('mousedown', (e) => {
    if (!ae || e.button !== 0 || e.target.closest('.sme-mk, .sme-tb, .sme-head')) return;
    const w = e.target.closest('.ae-w');
    if (aeEdit) {
      if (aeEdit.text.contains(e.target)) return;
      stopAeEdit(true);
    }
    if (!w) { aeSelect(null); return; }
    const id = w.dataset.id;
    // второе нажатие двойного клика по названию — переименование
    if (e.detail === 2 && e.target.closest('.acc-item__title')) { e.preventDefault(); startAeEdit(id, e.clientX, e.clientY); return; }
    // иконка — выбор иконки пункта
    const icon = e.target.closest('.acc-item__icon, .acc-cal, .acc-item__photo');
    if (icon) {
      aeSelect(id);
      const anchor = $(`.ae-w[data-id="${id}"] :is(.acc-item__icon, .acc-cal, .acc-item__photo)`, aeList);
      if (pick?.anchor === anchor) { closeIconPick(); return; }
      openIconPick(anchor, ae.draft.find((it) => it.id === id).icon, (ic) => aeCommit(ae.draft.map((it) => (it.id === id ? { ...it, icon: ic } : it)), id));
      return;
    }
    e.preventDefault();
    aeDrag(e, w);
  });
  aeList.addEventListener('click', (e) => {
    const m = e.target.closest('.sme-mk');
    if (!m) return;
    const again = !plusMenu.hidden && plusOwner === m;
    if (!plusMenu.hidden) closePlusMenu();
    if (!again) openPlusMenu(m);
  });
  shield.addEventListener('mousedown', () => { if (!ae) return; stopAeEdit(true); aeSelect(null); });
  $('.sme-head', accEditor).addEventListener('mousedown', (e) => startDrag(e, accEditor));
  // виджет шапки: клик — окно «Логотип» (повторный — закрывает)

  // в узком аккордеоне (снизу только карандаш) сначала разворачиваем его, редактор — по окончании анимации
  accGear.addEventListener('click', () => {
    if (ae) return;
    if (!isNarrow()) { openAe(); return; }
    update({ view: 'wide' });
    setTimeout(openAe, RESIZE_MS + 20);
  });
  // «+» шапки окна — меню «+», страница встаёт пунктом в конец
  const aePlus = $('#aePlus');
  aePlus.addEventListener('click', () => (plusMenu.hidden ? openPlusMenu(aePlus) : closePlusMenu()));
  aeUndo.addEventListener('click', () => aeGo(-1));
  aeRedo.addEventListener('click', () => aeGo(1));
  aeReset.addEventListener('click', () => aeCommit(aeBase()));
  $('#aeDone').addEventListener('click', saveAe);
  $('#aeClose').addEventListener('click', () => {
    if (aeKey(ae.draft) === ae.hist[0]) closeAe();
    else smeConfirm.hidden = false;
  });

  // ---------- Окно настроек пункта подменю (Figma 9eLwMJLQCwT0xHKviN2j1P 18562:24378) ----------
  // По ⚙ тулбара выделенного виджета, в «Настройке аккордеона» и «Подменю → Редактор». Встаёт справа от виджета (как «Вкладки»),
  // перетаскивается за шапку. Правки сразу видны на виджете: ✓ — одним шагом в черновик редактора, ✕ — без изменений,
  // ↺ — к виду на момент открытия. У заголовка подменю нет «Вложенности» и «Закрепить», зато есть «Размещение» плюса.
  const itemWin = $('#itemWin');
  const iwTitle = $('#iwTitle');
  const iwMenu = $('#iwMenu');
  const IW_LEVELS = [[1, '1 уровень'], [2, '2 уровень']];
  const IW_CMDS = [['none', 'Не выбрано'], ['count', 'Счетчик'], ['panel', 'Открытие панели'], ['add', 'Добавление']];
  const IW_SHOWS = [['both', 'Новые и общие события'], ['new', 'Только новые события'], ['total', 'Общее количество событий']];
  const IW_DEMO = { accent: '3', count: '12' }; // демо-цифры счётчика, если своих у пункта нет
  // окно и правки реестра — во всех сценариях, кроме скрытых «Добавления вкладки»
  function itemSettingsOn() { return !stage.dataset.scenario.startsWith('tab-'); }

  // Элемент справа пункта ⇄ настройки окна
  function iwFromRight(r) {
    const cfg = { cmd: 'none', show: 'new', panel: false, side: 'right', nums: { ...IW_DEMO } };
    if (r === 'arrow') cfg.cmd = 'panel';
    else if (r === 'plus' || r === 'plus-left') Object.assign(cfg, { cmd: 'add', side: r === 'plus' ? 'right' : 'left' });
    else if (r && typeof r === 'object') {
      Object.assign(cfg, { cmd: 'count', panel: !!r.panel, show: r.accent && r.count ? 'both' : r.accent ? 'new' : 'total' });
      cfg.nums = { accent: r.accent ?? IW_DEMO.accent, count: r.count ?? IW_DEMO.count };
    }
    return cfg;
  }
  function iwRight() {
    if (iw.cmd === 'panel') return 'arrow';
    if (iw.cmd === 'add') return iw.key === 'head' && iw.side === 'left' ? 'plus-left' : 'plus';
    if (iw.cmd !== 'count') return null;
    const r = {};
    if (iw.show !== 'total') r.accent = iw.nums.accent;
    if (iw.show !== 'new') r.count = iw.nums.count;
    if (iw.panel) r.panel = true;
    return r;
  }
  const iwState = () => JSON.stringify([iw.title, iw.level, iw.pinned, iwRight()]);

  function openItemWin(key) {
    closeOtherWindows();
    if (!plusMenu.hidden) closePlusMenu(); // два меню / окна сразу не открыты
    const d = ed.draft;
    const head = key === 'head';
    const [ci, ii] = head ? [] : key.split(':').map(Number);
    const it = head ? null : d.cols[ci][ii];
    const right = head ? d.headRight : it.right;
    iw = { key, title: head ? d.head : it.title, level: it?.level ?? 1, pinned: !!it?.pinned, ...iwFromRight(right) };
    iw.start = iwState();
    iwTitle.textContent = iw.title;
    renderItemWin();
    itemWin.hidden = false;
    // левый край — в 8 от правого края виджета, верх — по верху виджета
    const r = stageRect($(`.sme-w[data-key="${key}"]`, editor));
    itemWin.style.left = Math.round(Math.min(r.left + r.width + 8, 1600 - itemWin.offsetWidth)) + 'px';
    itemWin.style.top = Math.round(Math.max(0, Math.min(r.top, 900 - itemWin.offsetHeight))) + 'px';
    $('.sme-tb__btn--gear', editor)?.classList.add('is-selected');
  }

  // Пункт аккордеона в его редакторе: то же окно (Figma 18585:28421) — иконка у названия, «Наполнение пункта»
  // (Команды, Выводить, чекбокс) и «Закрепить пункт снизу»; встаёт справа от пункта в 8px.
  function openAeItemWin(id) {
    closeOtherWindows();
    if (!plusMenu.hidden) closePlusMenu();
    closeIconPick();
    const it = ae.draft.find((x) => x.id === id);
    iw = { ae: true, key: id, title: it.title, level: 1, pinned: !!it.pinned, ...iwFromRight(aeRight(it)) };
    iw.start = iwState();
    iwTitle.textContent = iw.title;
    $('#iwIcon').innerHTML = iconHTML({ ...ALL_SECTIONS[id], customIcon: it.icon });
    renderItemWin();
    itemWin.hidden = false;
    placeAeItemWin(id);
    $('.sme-tb__btn--gear', aeList)?.classList.add('is-selected');
  }
  // окно — справа от пункта в 8, верх — по верху пункта
  function placeAeItemWin(id) {
    const r = stageRect($(`.ae-w[data-id="${id}"]`, aeList));
    itemWin.style.left = Math.round(Math.min(r.left + r.width + 8, 1600 - itemWin.offsetWidth)) + 'px';
    itemWin.style.top = Math.round(Math.max(0, Math.min(r.top, 900 - itemWin.offsetHeight))) + 'px';
  }

  function closeItemWin() {
    if (!iw) return;
    iw = null;
    closeIwMenu();
    itemWin.hidden = true;
    for (const g of document.querySelectorAll('.sme-tb__btn--gear.is-selected')) g.classList.remove('is-selected');
  }

  function renderItemWin() {
    const acc = !!iw.ae; // пункт аккордеона в его редакторе
    const head = !acc && iw.key === 'head';
    // «Закрепить пункт снизу» — только у пункта аккордеона; «Вложенность» и «По клику» — только у пункта подменю
    const rows = { main: !acc, level: !head && !acc, show: iw.cmd === 'count', side: head && iw.cmd === 'add', pin: acc && !iw.pinned };
    $('#iwIcon').hidden = !acc;
    $('#iwFillTitle').textContent = acc ? 'Наполнение пункта' : 'Дополнительно';
    $('#iwCmdName').textContent = acc ? 'Команды' : 'Команда';
    for (const n of itemWin.querySelectorAll('[data-row]')) n.hidden = !rows[n.dataset.row];
    $('#iwLevel').textContent = IW_LEVELS.find(([v]) => v === iw.level)[1];
    $('#iwPage').textContent = iw.title;
    $('#iwCmd').textContent = IW_CMDS.find(([v]) => v === iw.cmd)[1];
    $('#iwShow').textContent = IW_SHOWS.find(([v]) => v === iw.show)[1];
    $('#iwPanel').classList.toggle('is-on', iw.panel);
    for (const b of $('#iwSide').children) b.classList.toggle('is-on', b.dataset.side === iw.side);
    $('#iwPinned').hidden = !(acc && iw.pinned); // закреплённый — свойство «Закреплен снизу ×» в блоке вместо чипсы
    $('#iwReset').disabled = iwState() === iw.start;
    // настройки сразу видны на виджете (название, уровень, элемент справа); в черновик — по ✓, ✕ возвращает виджет как был
    if (acc) {
      const aw = $(`.ae-w[data-id="${iw.key}"]`, aeList);
      if (!aw) return;
      $('.acc-item__title', aw).textContent = iw.title;
      $('.acc-item__count', aw)?.remove();
      $('.acc-item__title', aw).insertAdjacentHTML('afterend', accRightHTML(iwRight()));
      return;
    }
    const w = $(`.sme-w[data-key="${iw.key}"]`, editor);
    if (!w) return;
    $('.sme-w__text', w).textContent = iw.title;
    if (!head) w.classList.toggle('sme-w--sub', iw.level === 2);
    $('.sm-right', w)?.remove();
    const right = iwRight();
    if (right) $('.sme-w__text', w).insertAdjacentHTML('afterend', rightHTML(right));
    if (stage.dataset.scenario === 'submenu-editor') renderRuntime(iwDraft().draft);
  }
  function iwSet(patch) { Object.assign(iw, patch); renderItemWin(); }

  // Черновик с настройками окна; закреплённый пункт уходит в конец своей колонки.
  function iwDraft() {
    const { key } = iw;
    const title = iw.title.replace(/\s+/g, ' ').trim() || JSON.parse(iw.start)[0];
    const right = iwRight();
    const draft = cloneDraft(ed.draft);
    let selKey = key;
    if (key === 'head') Object.assign(draft, { head: title, headRight: right });
    else {
      const [ci, ii] = key.split(':').map(Number);
      const col = draft.cols[ci];
      const wasPinned = !!col[ii].pinned;
      const it = { ...col[ii], title, level: iw.level };
      delete it.right;
      delete it.pinned;
      if (right) it.right = right;
      if (iw.pinned) it.pinned = true;
      col[ii] = it;
      if (iw.pinned && !wasPinned) { col.splice(ii, 1); col.push(it); selKey = `${ci}:${col.length - 1}`; }
    }
    return { draft, selKey };
  }
  // ✓: настройки — в черновик одним шагом. Виджет остаётся выделенным.
  function applyItemWin() {
    if (iw.ae) { applyAeItemWin(); return; }
    const { draft, selKey } = iwDraft();
    closeItemWin();
    commit(draft);
    select(selKey);
  }

  // ✓ у пункта аккордеона: название, элемент справа (если отличается от счётчика раздела) и закрепление — шагом в черновик;
  // закреплённый пункт уходит в конец списка. Пункт остаётся выделенным.
  function applyAeItemWin() {
    const id = iw.key;
    const title = iw.title.replace(/\s+/g, ' ').trim() || JSON.parse(iw.start)[0];
    const right = iwRight();
    const same = JSON.stringify(right) === JSON.stringify(secCount(ALL_SECTIONS[id]));
    const { pinned } = iw;
    const wasPinned = !!ae.draft.find((it) => it.id === id).pinned;
    let draft = ae.draft.map((it) => {
      if (it.id !== id) return it;
      const next = { ...it, title };
      delete next.right;
      if (!same) next.right = right;
      return next;
    });
    if (pinned !== wasPinned) draft = aePin(draft, id, pinned);
    closeItemWin();
    aeCommit(draft, id);
  }

  $('#iwDone').addEventListener('click', applyItemWin);
  $('#iwClose').addEventListener('click', () => {
    const acc = iw?.ae;
    closeItemWin();
    if (acc) renderAe();
    else renderEditor(); // виджет — снова из черновика
  });
  $('#iwReset').addEventListener('click', () => {
    const [title, level, pinned, right] = JSON.parse(iw.start);
    iwTitle.textContent = title;
    iwSet({ title, level, pinned, ...iwFromRight(right), nums: iw.nums });
  });
  $('.set-win__head', itemWin).addEventListener('mousedown', (e) => startDrag(e, itemWin));
  // Название правится на месте: Enter — закончить, Esc — вернуть как было при открытии окна; пустое — тоже возвращается.
  const iwTitleBack = () => { iwTitle.textContent = JSON.parse(iw.start)[0]; iwSet({ title: iwTitle.textContent }); };
  iwTitle.addEventListener('input', () => iwSet({ title: iwTitle.textContent }));
  iwTitle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); iwTitle.blur(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); iwTitleBack(); iwTitle.blur(); }
  });
  iwTitle.addEventListener('blur', () => { if (iw && !iw.title.trim()) iwTitleBack(); });
  $('#iwPanel').addEventListener('click', () => iwSet({ panel: !iw.panel }));
  $('#iwSide').addEventListener('click', (e) => { const b = e.target.closest('[data-side]'); if (b) iwSet({ side: b.dataset.side }); });
  // у пункта аккордеона чипса и × свойства — то же действие, что в тулбаре: применяются сразу
  $('#iwPin').addEventListener('click', () => (iw.ae ? aeSetPin(iw.key, true) : iwSet({ pinned: true })));
  $('#iwUnpin').addEventListener('click', () => (iw.ae ? aeSetPin(iw.key, false) : iwSet({ pinned: false })));

  // Выпадающие списки окна («Вложенность», «Команда», «Выводить»): первый пункт встаёт на место ссылки, выбранный — с точкой.
  let iwMenuFor = null;
  function openIwMenu(link, options, current, width, pick) {
    iwMenuFor = link;
    const box = $('#iwMenuList');
    box.innerHTML = '';
    for (const [v, text] of options) {
      const b = el('button', 'mw-menu__item' + (v === current ? ' is-on' : ''), `<span class="mw-menu__dot"></span><span class="mw-menu__text">${text}</span>`);
      b.type = 'button';
      b.addEventListener('click', () => { closeIwMenu(); pick(v); });
      box.append(b);
    }
    iwMenu.style.width = width + 'px';
    iwMenu.hidden = false;
    const r = stageRect(link);
    // 30 = отступ списка 8 + отступ пункта 8 + маркер 12 + 2; 12 — верхний отступ списка, 16 — половина пункта.
    iwMenu.style.left = (r.left - 30) + 'px';
    iwMenu.style.top = (r.top + r.height / 2 - 12 - 16) + 'px';
  }
  function closeIwMenu() { iwMenu.hidden = true; iwMenuFor = null; }
  const iwToggle = (link, ...args) => (iwMenuFor === link ? closeIwMenu() : openIwMenu(link, ...args));
  $('#iwLevel').addEventListener('click', (e) => iwToggle(e.currentTarget, IW_LEVELS, iw.level, 190, (v) => iwSet({ level: v })));
  $('#iwCmd').addEventListener('click', (e) => iwToggle(e.currentTarget, IW_CMDS, iw.cmd, 190, (v) => iwSet({ cmd: v })));
  $('#iwShow').addEventListener('click', (e) => iwToggle(e.currentTarget, IW_SHOWS, iw.show, 271, (v) => iwSet({ show: v })));
  $('#iwMenuClose').addEventListener('click', closeIwMenu);
  stage.addEventListener('mousedown', (e) => {
    if (iwMenu.hidden || e.target.closest('#iwMenu') || e.target.closest('.iw-link') === iwMenuFor) return;
    closeIwMenu();
  }, true);

  // Зона счётчика с «Открывать панель по клику на счетчик» — свой клик: пункт по нему не открывается (панели пока нет).
  for (const box of [list, layer]) box.addEventListener('click', (e) => { if (e.target.closest('.sm-right--btn')) e.stopPropagation(); }, true);

  function openPlusMenu(owner) {
    // окно настроек пункта закрывается без сохранения (как по ✕); виджеты перерисовываются — плюс находим заново
    if (iw) {
      const m = owner.classList.contains('sme-mk') && owner.className.match(/sme-mk--\w+/)[0];
      const w = m && owner.parentElement.closest('.sme-w');
      const li = owner.classList.contains('sme-list') ? [...smeCard.children].indexOf(owner) : -1;
      const acc = iw.ae;
      closeItemWin();
      if (acc) renderAe();
      else renderEditor();
      if (w && acc) owner = $(`.ae-w[data-id="${w.dataset.id}"] > .${m}`, aeList);
      else if (w) owner = $(`.sme-w[data-key="${w.dataset.key}"] > .${m}`, smeCard);
      else if (li >= 0) owner = smeCard.children[li];
    }
    if (owner !== accPlus) stopTitleEdit(true);
    plusOwner = owner;
    plusAt = owner.dataset.at == null ? null : { col: +owner.dataset.col, at: +owner.dataset.at };
    plusSearch.value = '';
    // каждое открытие — исходный вид: раскрыты «Моей компании» и «Отчетность»
    for (const n of PLUS_TREE) if (n.kind === 'group') n.open = PLUS_OPEN.includes(n.title);
    renderPlusMenu();
    plusMenu.hidden = false;
    owner.classList.add('is-active');
    const r = stageRect(owner);
    // 9 — верхний отступ меню, 14 — половина строки поиска.
    plusMenu.style.left = Math.round(Math.min(r.left, 1600 - plusMenu.offsetWidth)) + 'px';
    plusMenu.style.top = Math.round(Math.max(0, Math.min(r.top + r.height / 2 - 9 - 14, 900 - plusMenu.offsetHeight))) + 'px';
    plusSearch.focus();
  }
  function closePlusMenu() {
    plusMenu.hidden = true;
    plusOwner.classList.remove('is-active');
  }

  smePlus.addEventListener('click', () => (plusMenu.hidden ? openPlusMenu(smePlus) : closePlusMenu()));
  accPlus.addEventListener('click', () => (plusMenu.hidden ? openPlusMenu(accPlus) : closePlusMenu()));
  smeCard.addEventListener('click', (e) => {
    const m = e.target.closest('.sme-mk') ?? (e.target.closest('.sme-empty__btn') && e.target.closest('.sme-list.is-empty'));
    if (!m || m.dataset.at == null) return; // вне реестра плюсы пока ничего не добавляют
    const again = !plusMenu.hidden && plusOwner === m;
    if (!plusMenu.hidden) closePlusMenu();
    if (!again) openPlusMenu(m);
  });
  $('#plusMenuClose').addEventListener('click', closePlusMenu);
  plusSearch.addEventListener('input', renderPlusMenu);
  stage.addEventListener('mousedown', (e) => {
    if (plusMenu.hidden || e.target.closest('#plusMenu') || e.target.closest('.sme-plus, .acc-plus, .sme-mk, .sme-list.is-empty .sme-empty__btn')) return;
    closePlusMenu();
  }, true);

  document.addEventListener('keydown', (e) => {
    if (!plusMenu.hidden && e.key === 'Escape') { e.stopImmediatePropagation(); closePlusMenu(); }
  }, true);

  document.addEventListener('keydown', (e) => {
    if (!ed || smeTitle.classList.contains('is-editing') || itemEdit || e.target === plusSearch) return;
    if (!iconPick.hidden) {
      if (e.key === 'Escape') { e.stopImmediatePropagation(); closeIconPick(); }
      return;
    }
    // Пока открыто подтверждение — только Esc (= «Отмена»).
    if (!smeConfirm.hidden) { if (e.key === 'Escape') { e.stopImmediatePropagation(); smeConfirm.hidden = true; } return; }
    if (e.key === 'Delete') { e.preventDefault(); deleteSelected(); }
    else if (e.key === 'Escape') {
      e.stopImmediatePropagation();
      select(null);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!dropdown.hidden || !iconMenu.hidden || tabMenuOpen()) closePopups();
    else closeSubmenu();
  });

  // ---------- Тултип ----------
  // Подсказка из data-tip ближайшего элемента: появляется через паузу под курсором, прячется при клике и уходе.
  const tip = el('div', 'tooltip');
  tip.hidden = true;
  stage.append(tip);
  let tipTarget = null, tipTimer = 0, tipX = 0, tipY = 0;
  const hideTip = () => { clearTimeout(tipTimer); tip.hidden = true; };
  stage.addEventListener('mousemove', (e) => { tipX = e.clientX; tipY = e.clientY; });
  stage.addEventListener('mouseover', (e) => {
    const t = e.target.closest('[data-tip]');
    if (t === tipTarget) return;
    tipTarget = t;
    hideTip();
    if (!t) return;
    tipTimer = setTimeout(() => {
      if (!t.dataset.tip) return;
      tip.textContent = t.dataset.tip;
      tip.hidden = false;
      const s = stage.getBoundingClientRect();
      tip.style.left = `${Math.min((tipX - s.left) / scale, 1600 - tip.offsetWidth - 4)}px`;
      tip.style.top = `${(tipY - s.top) / scale + 18}px`;
    }, 500);
  });
  stage.addEventListener('mousedown', () => { hideTip(); tipTarget = null; });
  stage.addEventListener('mouseleave', () => { hideTip(); tipTarget = null; });


  // ---------- Оформление ----------
  // Настройки темы и цветов в этом прототипе нет: оформление одно — тёмный аккордеон, синий маркер, рыжий акцент.
  const THEME_TOKENS = { '--acc-bg': '#2c3e50', '--acc-marker': '#0c94ff', '--accent2': '#cc3d00', '--content-bg': '#f8f8f8', '--cu-bg': '#ecedee' };
  for (const [p, v] of Object.entries(THEME_TOKENS)) stage.style.setProperty(p, v);

  // ---------- Отмена / повтор в шапке конструктора ----------
  // История — снимки всего, что пользователь меняет на странице: вид аккордеона, логотип, позиционирование, «Информеры»,
  // вкладки, разделы (после ✓ редактора подменю). Шаг записывается после действия пользователя
  // (клик, отпускание ползунка, Enter / Esc, уход фокуса); ввод в поля — одним шагом после паузы.
  // Новый шаг отбрасывает шаги «вперёд». Пока открыт редактор подменю, шапка под его подложкой — у него своя история.
  const undoBtn = $('#undoBtn'), redoBtn = $('#redoBtn');
  const INPUT_PAUSE = 500;
  let hist = [], histAt = 0, inputTimer = null;
  let adminSettings = null, personalSettings = null, personalBase = null, dashboardFileSettings = null;
  let overflowPersonalTabs = [];

  // Снимок хранит настройки. Активная вкладка, выделение и открытые окна в него не входят.
  const snapshot = () => JSON.stringify({
    ...settings,
    logo, align: state.align, informers: state.informers,
    tabs, tabsAdded: stage.classList.contains('tabs-added'),
    sections: SECTIONS.map((s) => ({ id: s.id, title: s.title, short: s.short, customIcon: s.customIcon ?? null, pinned: !!s.pinned,
      head: s.submenu.head ?? null, headRight: s.submenu.headRight ?? null, noHead: !!s.submenu.noHead, cols: s.submenu.cols })),
  });

  function switchScenarioSettings(previous, next) {
    if (previous === 'editor-admin') adminSettings = snapshot();
    if (previous === 'dashboard-as-file') dashboardFileSettings = snapshot();
    if (previous === 'editor-user') {
      const personal = JSON.parse(snapshot());
      personal.tabs.push(...overflowPersonalTabs);
      personalSettings = JSON.stringify(personal);
    }
    if (next === 'editor-admin') return adminSettings;
    if (next === 'dashboard-as-file') return dashboardFileSettings;
    if (next !== 'editor-user' || !adminSettings) return null;

    const admin = JSON.parse(adminSettings);
    admin.tabs = publishedSharedIds.map((id) => publishedTabs.get(id).tab);
    const user = personalSettings && personalBase
      ? inheritSettings(admin, JSON.parse(personalBase), JSON.parse(personalSettings))
      : admin;
    personalBase = JSON.stringify(admin);
    const personalSlots = maxTabs - user.tabs.filter((tab) => !isAccountTabPrivate(tab)).length;
    overflowPersonalTabs = user.tabs.filter(({ inheritedTitle }) => inheritedTitle === undefined).slice(personalSlots);
    const overflowIds = new Set(overflowPersonalTabs.map(({ id }) => id));
    user.tabs = user.tabs.filter(({ id }) => !overflowIds.has(id));
    return JSON.stringify(user);
  }

  function inheritSettings(admin, base, personal) {
    const equal = (left, right) => JSON.stringify(left) === JSON.stringify(right);
    const applyOverrides = (current, original, edited) => {
      const result = { ...current };
      for (const key of Object.keys(edited)) {
        if (!equal(edited[key], original[key])) result[key] = edited[key];
      }
      return result;
    };

    function inheritList(current, original, edited, inheritItem) {
      const originalById = new Map(original.map((item) => [item.id, item]));
      const editedById = new Map(edited.map((item) => [item.id, item]));
      const merged = current
        .filter((item) => !originalById.has(item.id) || editedById.has(item.id))
        .map((item) => originalById.has(item.id)
          ? inheritItem(item, originalById.get(item.id), editedById.get(item.id))
          : item);
      merged.push(...edited.filter((item) => !originalById.has(item.id)));

      const editedIds = edited.map((item) => item.id);
      const originalIds = original.filter((item) => editedById.has(item.id)).map((item) => item.id);
      originalIds.push(...editedIds.filter((id) => !originalById.has(id)));
      if (equal(editedIds, originalIds)) return merged;

      // Переставляем знакомые позиции, сохраняя места новых элементов администратора.
      const mergedById = new Map(merged.map((item) => [item.id, item]));
      const ordered = editedIds.filter((id) => mergedById.has(id)).map((id) => mergedById.get(id));
      let index = 0;
      return merged.map((item) => editedById.has(item.id) ? ordered[index++] : item);
    }

    const { tabs: adminTabs, sections: adminSections, ...adminOptions } = admin;
    const { tabs: baseTabs, sections: baseSections, ...baseOptions } = base;
    const { tabs: personalTabs, sections: personalSections, ...personalOptions } = personal;
    const user = applyOverrides(adminOptions, baseOptions, personalOptions);
    user.tabs = inheritList(adminTabs, baseTabs, personalTabs, (tab, before, after) => ({
      ...tab,
      title: before.title === after.title ? tab.title : after.title,
      tooltip: before.tooltip === after.tooltip ? tab.tooltip : after.tooltip,
      layoutChanged: Boolean(before.layoutChanged) === Boolean(after.layoutChanged) ? tab.layoutChanged : after.layoutChanged,
    }));
    const baseTabsById = new Map(baseTabs.map((tab) => [tab.id, tab]));
    for (const tab of personalTabs) {
      const before = baseTabsById.get(tab.id);
      if (!before || !publishedDeletedTabIds.has(tab.id)) continue;
      if (before.title === tab.title && before.tooltip === tab.tooltip && Boolean(before.layoutChanged) === Boolean(tab.layoutChanged)) continue;
      const { id, inheritedTitle, roleGroups, ...copy } = tab;
      user.tabs.push({ ...copy, id: nextTabId++, audience: 'mine' });
    }
    if (!user.tabs.length && adminTabs.length) user.tabs.push(adminTabs[0]);
    if (!admin.tabsAdded && personal.tabsAdded && user.tabs.length > 1 &&
        user.tabs.some((tab) => tab.audience === 'mine')) user.tabsAdded = true;
    user.sections = inheritList(adminSections, baseSections, personalSections, applyOverrides);
    return user;
  }

  function renderHistory() {
    undoBtn.disabled = histAt === 0;
    redoBtn.disabled = histAt === hist.length - 1;
  }
  // Есть несохранённые правки: снимок отличается от начала истории (недописанный ввод — сначала записать).
  function pageDirty() {
    record();
    return snapshot() !== hist[0];
  }
  function resetHistory() {
    hist = [snapshot()];
    histAt = 0;
    renderHistory();
  }
  function record() {
    clearTimeout(inputTimer);
    const snap = snapshot();
    if (snap === hist[histAt]) return;
    hist = hist.slice(0, histAt + 1);
    hist.push(snap);
    histAt = hist.length - 1;
    renderHistory();
  }

  function restore(snap) {
    const s = JSON.parse(snap);
    if (tw) closeTabsWin();
    closePopups();
    closeSubmenu();
    for (const key of Object.keys(DEFAULTS)) settings[key] = s[key];
    applyView();
    renderWin();
    setLogo(s.logo);
    setAlign(s.align);
    if (s.informers !== state.informers) informers.click();
    // вкладки
    // активная вкладка остаётся, если она есть в восстановленных
    tabs = s.tabs;
    stage.classList.toggle('tabs-added', s.tabsAdded);
    if (!s.tabsAdded) selectTabs(false);
    renderTabs();
    // разделы; открытый пункт подменю, которого больше нет, снимается
    // список разделов — по снимку (добавленные в «Настройке аккордеона» уходят и возвращаются)
    SECTIONS.splice(0, SECTIONS.length, ...s.sections.map((d) => ALL_SECTIONS[d.id]));
    if (state.page.section && !SECTIONS.some((x) => x.id === state.page.section)) { state.page = { section: null, item: null }; updatePage(); }
    SECTIONS.forEach((sec, i) => {
      const d = s.sections[i];
      Object.assign(sec, { title: d.title, short: d.short, customIcon: d.customIcon, pinned: d.pinned });
      Object.assign(sec.submenu, { head: d.head ?? undefined, headRight: d.headRight ?? undefined, noHead: d.noHead, cols: d.cols });
    });
    const { section, item } = state.page;
    if (section && item != null && !subItem(SECTIONS.find((x) => x.id === section), item)) {
      state.page.item = null;
      updatePage();
    }
    renderAccordion();
  }

  function goGlobal(step) {
    record(); // недописанный ввод — отдельным шагом
    const at = histAt + step;
    if (at < 0 || at >= hist.length) return;
    histAt = at;
    restore(hist[at]);
    renderHistory();
  }

  function resetHeaderChanges(scope) {
    record();
    if (scope === 'all') {
      restore(hist[0]);
    } else {
      const current = findTab(activeTab);
      if (!current) return;
      const original = JSON.parse(hist[0]).tabs.find((tab) => tab.id === current.id);
      if (!original) return;
      tabs = tabs.map((tab) => tab.id === current.id ? original : tab);
      tabsChanged();
    }
    record();
  }
  undoBtn.addEventListener('click', () => goGlobal(-1));
  redoBtn.addEventListener('click', () => goGlobal(1));

  // Перехват на фазе погружения: обработчики, останавливающие событие, не мешают записи; запись — после них.
  const later = () => setTimeout(record);
  for (const type of ['click', 'pointerup', 'focusout']) document.addEventListener(type, later, true);
  document.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === 'Escape' || e.key === 'Delete') later(); }, true);
  document.addEventListener('input', () => { clearTimeout(inputTimer); inputTimer = setTimeout(record, INPUT_PAUSE); }, true);

  // ---------- Сохранение и откат в шапке конструктора ----------
  const discardConfirm = $('#editorDiscardConfirm');
  const editorClose = $('.ctor-header .close-btn');

  $('.ctor-header .done-btn').addEventListener('click', () => {
    saveAdminTabs();
    resetHistory();
  });
  editorClose.addEventListener('click', () => {
    if (!pageDirty()) return;
    closeOtherWindows();
    discardConfirm.hidden = false;
    $('[data-answer="cancel"]', discardConfirm).focus();
  });
  function closeDiscardConfirm() {
    discardConfirm.hidden = true;
    editorClose.focus();
  }
  discardConfirm.addEventListener('click', (e) => {
    const answer = e.target.closest('[data-answer]')?.dataset.answer;
    if (!answer) return;
    if (answer === 'discard') {
      restore(hist[0]);
      resetHistory();
    }
    closeDiscardConfirm();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || discardConfirm.hidden) return;
    e.stopImmediatePropagation();
    closeDiscardConfirm();
  }, true);

  renderAccordion();
  applyView();
  resetHistory();
})();
