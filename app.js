const COURSE_URLS = {
  1: "https://osvita.diia.gov.ua/courses/pidpriemnictvo-dla-skolariv-modul-1-idea",
  2: "https://osvita.diia.gov.ua/courses/pidpriemnictvo-dla-skolariv-modul-2",
  3: "https://osvita.diia.gov.ua/courses/pidpriemnictvo-dla-skolariv-modul-3",
  4: "https://osvita.diia.gov.ua/courses/pidpriemnictvo-dla-skolariv-modul-4-finansi-ta-prodazi",
  5: "https://osvita.diia.gov.ua/courses/pidpriemnictvo-dla-skolariv-modul-5-prezentacia-produktu",
  6: "https://osvita.diia.gov.ua/courses/pidpriemnictvo-dla-skolariv-modul-6-uridicni-aspekti"
};

const MODULES = [
  {
    id: 1,
    name: "Ідея",
    color: "#2f8f6b",
    lessons: [
      ["Про що цей курс і навіщо він тобі?", "Старт курсу: навіщо дивитися серіал і як підприємницьке мислення допомагає у житті."],
      ["Чи є ідеальний час для того, щоб стати підприємцем?", "Успішні й неуспішні історії в різному віці, шлях героя та перші рішення."],
      ["Як згенерувати і зафіксувати ідею?", "Design Thinking, пошук ідей, тренди та спосіб не загубити хороший задум."],
      ["Прототипування та тестування", "Як зробити першу просту версію і перевірити її на реальних людях."],
      ["Як створити цінність для клієнта?", "Чим ідея корисна клієнту і як описати її через бізнес-канву."],
      ["Як скласти бізнес-план своєї ідеї за 30 хвилин?", "Швидкий план: що робиш, для кого, як заробляєш і що потрібно для старту."]
    ]
  },
  {
    id: 2,
    name: "Маркетинг",
    color: "#4387c7",
    lessons: [
      ["Що таке маркетинг? Продукт чи послуга?", "Що таке маркетинг, за що він відповідає і як створити потрібний продукт."],
      ["Як зрозуміти, для кого твоя ідея?", "Цільова аудиторія і сегментація: B2B, B2C, B2G, P2P."],
      ["Як знайти свою нішу на ринку?", "Закони ринку, аналіз макро- та мікросередовища."],
      ["Як зробити так, щоб твій проєкт запам'ятався?", "Відмінність від інших, позиціонування і перше враження."],
      ["Як зробити так, щоб про твій проєкт дізналися?", "Три М у маркетингу і перші кроки просування."],
      ["Що таке інтернет-маркетинг?", "Соціальні мережі, контент, аналітика і цифрові канали."],
      ["Майбутнє маркетингу", "Трендвотчинг, футурологія і спостереження за змінами."],
      ["Сервісна стратегія компанії", "Як сервіс допомагає клієнту повернутися і довіряти бренду."],
      ["Особистий бренд: що це і навіщо?", "Як людина може стати частиною довіри до свого проєкту."]
    ]
  },
  {
    id: 3,
    name: "Команда",
    color: "#f47d64",
    lessons: [
      ["Як створити команду та знайти однодумців?", "Самому чи з партнером: як знайти перших людей для команди."],
      ["Ролі в команді", "Хто за що відповідає і які ролі потрібні проєкту."],
      ["Agile-підхід та навіщо він потрібен бізнесу", "Процеси, швидкі зміни і командна робота без хаосу."],
      ["Як організувати процес роботи?", "Як домовлятися про задачі, дедлайни і порядок дій."],
      ["Як ефективно комунікувати в команді?", "Коротка, чесна і зрозуміла комунікація між людьми."],
      ["Креативне та стратегічне мислення", "Helicopter view: як дивитися на проєкт ширше."],
      ["Систематизація бізнесу", "Як робити процеси повторюваними і зрозумілими."]
    ]
  },
  {
    id: 4,
    name: "Фінанси і продажі",
    color: "#8769c7",
    lessons: [
      ["Як розмовляти з фінансами на ти?", "Базові фінансові поняття без страху: дохід, витрати, прибуток."],
      ["Навіщо мені фінансове планування?", "Як план допомагає не витратити більше, ніж заробляєш."],
      ["Як ти будеш заробляти гроші?", "Модель заробітку, ціна і цінність для клієнта."],
      ["Стратегія продажів. Вибір CRM-системи", "Як продавати, вести клієнтів і не губити домовленості."]
    ]
  },
  {
    id: 5,
    name: "Презентація",
    color: "#d9a318",
    lessons: [
      ["Як створити ідеальну презентацію для будь-кого?", "Основні правила презентації для клієнтів, партнерів і постачальників."],
      ["Нетворкінг", "Навіщо потрібні професійні знайомства і як їх будувати."],
      ["Де шукати партнерів та інвесторів?", "Способи фінансування і пошуку людей, які можуть підтримати ідею."],
      ["Elevator Pitch та Pitch deck", "Як пояснити ідею дуже коротко і зібрати презентацію."],
      ["Що запропонувати інвесторам? Створюємо MVP", "Мінімальна версія продукту і пропозиція для підтримки."],
      ["Як вибудувати стосунки з інвестором?", "Довіра, комунікація і довгострокове партнерство."]
    ]
  },
  {
    id: 6,
    name: "Юридичні аспекти",
    color: "#7e7a35",
    lessons: [
      ["Реєстрація компанії: як обрати ФОП чи ТОВ?", "Переваги й недоліки форматів реєстрації власної справи."],
      ["Документи, потрібні для реєстрації власної справи", "Які документи готують і як виглядає порядок реєстрації."],
      ["Основи оподаткування для підприємців", "Податкова система і базові правила для підприємців."],
      ["Підприємництво - це твоє!", "Фінальне підсумування курсу і впевненість у власному проєкті."]
    ]
  }
];

const VIDEO_EMBEDS = [
  "https://www.youtube.com/embed/qriq_DUpVj8",
  "https://www.youtube.com/embed/HLHNdH4P2i0",
  "https://www.youtube.com/embed/rzdCKSxTLQ0",
  "https://www.youtube.com/embed/zACSdUr4sOM",
  "https://www.youtube.com/embed/HAmAAbUtpgA",
  "https://www.youtube.com/embed/PpHcC4Fc9eI",
  "https://www.youtube.com/embed/hf6Zpm8mw58",
  "https://www.youtube.com/embed/7yuux1lTUps",
  "https://www.youtube.com/embed/OEDWEn4deNk",
  "https://www.youtube.com/embed/m3iNUU4mRkw",
  "https://www.youtube.com/embed/GSqbeUdRO0Y",
  "https://www.youtube.com/embed/XvHWZs_9HfM",
  "https://www.youtube.com/embed/VM168p7HX5k",
  "https://www.youtube.com/embed/QwN6s6ZxXCE",
  "https://www.youtube.com/embed/1F1HRqz4tLA",
  "https://www.youtube.com/embed/aipFmuLZCsI",
  "https://www.youtube.com/embed/K9XqQx3Ai10",
  "https://www.youtube.com/embed/BOTjbA7ipiE",
  "https://www.youtube.com/embed/TXmRFxXcUms",
  "https://www.youtube.com/embed/1j3WiTf5CS4",
  "https://www.youtube.com/embed/zuu11iLxoCs",
  "https://www.youtube.com/embed/_RRSQHK6Xhk",
  "https://www.youtube.com/embed/nK9yKigWyKo",
  "https://www.youtube.com/embed/TopNdK_egKU",
  "https://www.youtube.com/embed/NM8Mz7-p8po",
  "https://www.youtube.com/embed/Uiy6n82iyGU",
  "https://www.youtube.com/embed/uFJDAlcPfj8",
  "https://www.youtube.com/embed/3NIpSM6x61Q",
  "https://www.youtube.com/embed/XgntHeNmsaI",
  "https://www.youtube.com/embed/-XfN2tH3hRM",
  "https://www.youtube.com/embed/zHNuMcxp9gA",
  "https://www.youtube.com/embed/FPgalIgC7BM",
  "https://www.youtube.com/embed/w5mG2Qq0FPk",
  "https://www.youtube.com/embed/FH8aJO1IUYQ",
  "https://www.youtube.com/embed/YnvMT0-OdZU",
  "https://www.youtube.com/embed/Y2StjWQZJ5M"
];

const LESSON_PATHS = [
  "/courses/lesson/pro-so-cej-kurs-i-naviso-vin-tobi",
  "/courses/lesson/ci-e-idealnij-cas-dla-togo-sob-stati-pidpriemcem",
  "/courses/lesson/ak-zgeneruvati-i-zafiksuvati-ideu",
  "/courses/lesson/prototipuvanna-ta-testuvanna",
  "/courses/lesson/ak-stvoriti-cinnist-dla-klienta",
  "/courses/lesson/pd-1-ideaseria-6-ak-sklasti-biznes-plan-svoei-idei-za-30-hvilin",
  "/courses/lesson/seria-1-so-take-marketing-za-so-vidpovidae-marketing-produkt-ci-posluga",
  "/courses/lesson/seria-2-ak-zrozumiti-dla-kogo-tvoa-idea-segmentacia-ca-b2b-b2c-b2g-p2p",
  "/courses/lesson/seria-3-ak-znajti-svou-nisu-na-rinku-zakoni-rinku-analiz-makro--ta-mikroseredovisa",
  "/courses/lesson/seria-4-ak-zrobiti-tak-sob-tvij-proekt-zapamatavsa-j-vidriznavsa-vid-insih",
  "/courses/lesson/seria-5-ak-zrobiti-tak-sob-pro-tvij-proekt-diznalisa-tri-m-u-marketingu",
  "/courses/lesson/seria-6-so-take-internet-marketing-socialni-merezi-kontent-ta-analitika",
  "/courses/lesson/seria-7-majbutne-marketingu-trendvotcing-ta-futurologia",
  "/courses/lesson/seria-8-servisna-strategia-kompanii",
  "/courses/lesson/seria-9-osobistij-brend-so-ce-i-naviso",
  "/courses/lesson/seria-1-ak-stvoriti-komandu-ta-znajti-odnodumciv",
  "/courses/lesson/seria-2-roli-v-komandi",
  "/courses/lesson/seria-3-agile-pidhid-ta-naviso-vin-potriben-biznesu",
  "/courses/lesson/seria-4-ak-organizuvati-proces-roboti",
  "/courses/lesson/seria-5-ak-efektivno-komunikuvati-v-komandi",
  "/courses/lesson/seria-6-kreativne-ta-strategicne-mislenna-helicopter-view",
  "/courses/lesson/seria-7-sistematizacia-biznesu",
  "/courses/lesson/seria-1-ak-rozmovlati-z-finansami-na-ti",
  "/courses/lesson/seria-2-naviso-meni-finansove-planuvanna",
  "/courses/lesson/seria-3-ak-ti-budes-zaroblati-grosi",
  "/courses/lesson/seria-4-strategia-prodaziv-vibir-crm-sistemi",
  "/courses/lesson/seria-1-ak-stvoriti-idealnu-prezentaciu-dla-bud-kogo",
  "/courses/lesson/seria-2-netvorking",
  "/courses/lesson/seria-3-de-sukati-partneriv-ta-investoriv",
  "/courses/lesson/seria-4-elevator-pitch-ta-pitch-deck",
  "/courses/lesson/seria-5-so-zaproponuvati-investoram-stvoruemo-mvp",
  "/courses/lesson/seria-6-ak-vibuduvati-stosunki-z-investorom",
  "/courses/lesson/seria-1-reestracia-kompanii-ak-obrati-fop-ci-tov",
  "/courses/lesson/seria-2-dokumenti-potribni-dla-reestracii-vlasnoi-spravi",
  "/courses/lesson/seria-3-osnovi-opodatkuvanna-dla-pidpriemciv",
  "/courses/lesson/seria-4-pidpriemnictvo---ce-tvoe"
];

const projectFields = [
  "Назва бренду",
  "Що я створюю / продаю",
  "Для кого це",
  "Чому людям це цікаво",
  "Чим мій продукт відрізняється",
  "Ціна продукту",
  "Витрати на 1 продукт",
  "Прибуток з 1 продукту"
];

const finalChecklist = [
  "Назва бренду",
  "Опис продукту",
  "Портрет клієнта",
  "Логотип",
  "Рекламний постер у Canva",
  "Рекламний текст",
  "Ціна продукту",
  "Проста фінансова модель",
  "Акція / спецпропозиція",
  "Презентація на 5 слайдів",
  "Відеопрезентація на 1 хвилину"
];

const stateKey = "tymofii-marketing-school-state-v3";
const sessionKey = "tymofii-marketing-school-session-v1";
const apiStateUrl = "/api/state";
const accounts = {
  admin: { password: "admin2026", role: "admin", label: "Адмін" },
  tymofii: { password: "summer2026", role: "student", label: "Тимофій" }
};
const lessons = buildLessons();
const views = {
  lessons: "#lessonsView",
  project: "#projectView",
  results: "#resultsView"
};
let state = loadState();
let currentLessonId = state.currentLessonId || 1;
let currentModule = "all";
let syncTimer = null;

const els = {
  progressPercent: document.querySelector("#progressPercent"),
  totalScore: document.querySelector("#totalScore"),
  completedCount: document.querySelector("#completedCount"),
  testCount: document.querySelector("#testCount"),
  taskCount: document.querySelector("#taskCount"),
  voiceCount: document.querySelector("#voiceCount"),
  moduleFilter: document.querySelector("#moduleFilter"),
  lessonList: document.querySelector("#lessonList"),
  lessonModule: document.querySelector("#lessonModule"),
  lessonTitle: document.querySelector("#lessonTitle"),
  lessonDescription: document.querySelector("#lessonDescription"),
  lessonStatus: document.querySelector("#lessonStatus"),
  lessonScore: document.querySelector("#lessonScore"),
  lessonDate: document.querySelector("#lessonDate"),
  videoFrame: document.querySelector("#videoFrame"),
  youtubeLink: document.querySelector("#youtubeLink"),
  diiaLink: document.querySelector("#diiaLink"),
  videoWatched: document.querySelector("#videoWatched"),
  quizScore: document.querySelector("#quizScore"),
  quizList: document.querySelector("#quizList"),
  projectFields: document.querySelector("#projectFields"),
  finalChecklist: document.querySelector("#finalChecklist"),
  projectDone: document.querySelector("#projectDone"),
  resultsGrid: document.querySelector("#resultsGrid"),
  resultsSummary: document.querySelector("#resultsSummary"),
  exportProgressButton: document.querySelector("#exportProgressButton"),
  resetButton: document.querySelector("#resetButton"),
  logoutButton: document.querySelector("#logoutButton"),
  userPill: document.querySelector("#userPill"),
  loginScreen: document.querySelector("#loginScreen"),
  loginForm: document.querySelector("#loginForm"),
  loginName: document.querySelector("#loginName"),
  loginPassword: document.querySelector("#loginPassword"),
  loginError: document.querySelector("#loginError"),
  exportDialog: document.querySelector("#exportDialog"),
  exportText: document.querySelector("#exportText")
};

init();

function init() {
  renderModuleFilter();
  renderProject();
  bindEvents();
  applySession();
  switchView(viewFromHash(), { replaceHash: true });
  renderAll();
  syncFromServer();
}

function buildLessons() {
  let lessonId = 1;
  return MODULES.flatMap((module) =>
    module.lessons.map(([title, description], index) => {
      const lesson = {
        id: lessonId,
        moduleId: module.id,
        moduleName: module.name,
        moduleColor: module.color,
        title,
        description,
        series: index + 1,
        videoEmbed: VIDEO_EMBEDS[lessonId - 1],
        diiaUrl: `https://osvita.diia.gov.ua${LESSON_PATHS[lessonId - 1]}`
      };
      lesson.quiz = makeQuiz(lesson);
      lessonId += 1;
      return lesson;
    })
  );
}

function makeQuiz(lesson) {
  const topic = lesson.title.toLowerCase();
  const bank = [];

  bank.push(
    smartQ(lesson, 1, `Як найкраще перевірити, що ти зрозумів урок "${lesson.title}"?`, "Пояснити головну ідею своїми словами і застосувати її до свого проєкту", "Повторити назву уроку майже дослівно", "Виписати всі нові слова без прикладу"),
    smartQ(lesson, 2, "Який результат після уроку найкорисніший для міні-бренду?", "Конкретне рішення або висновок, який можна використати в проєкті", "Красивий текст без зв'язку з продуктом", "Загальне враження, що тема була цікава"),
    smartQ(lesson, 3, "Як відрізнити хорошу бізнес-ідею від просто цікавої фантазії?", "Вона має зрозумілу користь для конкретних людей і її можна перевірити", "Вона звучить незвично і ніхто такого не чув", "Її можна описати одним модним словом"),
    smartQ(lesson, 4, "Якщо після тесту відповідь була неправильною, що найрозумніше зробити?", "Знайти, яка логіка стоїть за правильною відповіддю", "Запам'ятати правильну літеру без пояснення", "Одразу переходити далі, бо бали вже не зміняться")
  );

  if (topic.includes("іде") || topic.includes("прототип") || topic.includes("цінність") || topic.includes("бізнес-план")) {
    bank.push(
      smartQ(lesson, 5, "Яке питання найкраще допоможе перевірити бізнес-ідею?", "Яку проблему це вирішує і для кого вона справді важлива?", "Який колір логотипу виглядає дорожче?", "Чи можна придумати назву за п'ять хвилин?"),
      smartQ(lesson, 6, "Що показує якісний прототип?", "Як людина буде користуватися продуктом або що вона отримає", "Що продукт уже повністю готовий до великого запуску", "Що автор вміє красиво презентувати ідею"),
      smartQ(lesson, 7, "Чому бізнес-план навіть на 30 хвилин корисний?", "Він змушує зв'язати ідею, клієнта, витрати і перші дії", "Він гарантує прибуток без перевірки ринку", "Він замінює тестування продукту з людьми"),
      smartQ(lesson, 8, "Що означає створити цінність для клієнта?", "Дати клієнту помітну користь, за яку він готовий обміняти час або гроші", "Зробити продукт складнішим, щоб він здавався серйозним", "Додати більше функцій, навіть якщо ними не користуються")
    );
  } else if (topic.includes("маркет") || topic.includes("аудитор") || topic.includes("ринк") || topic.includes("бренд") || topic.includes("сервіс") || topic.includes("контент")) {
    bank.push(
      smartQ(lesson, 5, "Що найкраще описує роль маркетингу?", "Зрозуміти клієнта, сформувати пропозицію і донести її цінність", "Зробити рекламу голоснішою за конкурентів", "Підібрати стиль, а продукт доробити потім"),
      smartQ(lesson, 6, "Чому не варто казати, що продукт 'для всіх'?", "Бо різні групи мають різні потреби, мотиви і спосіб вибору", "Бо тоді доведеться робити дорожчу рекламу", "Бо бренд обов'язково має мати тільки одну соцмережу"),
      smartQ(lesson, 7, "Що є сильнішою ознакою ніші?", "Є група клієнтів з повторюваною потребою і неідеальними рішеннями", "Є популярна тема в TikTok цього тижня", "Є товар, який подобається самому автору"),
      smartQ(lesson, 8, "Що робить бренд помітним, але не поверхневим?", "Послідовне враження: назва, стиль, обіцянка і досвід клієнта", "Один яскравий логотип без зрозумілої користі", "Схожість на бренд, який уже відомий")
    );
  } else if (topic.includes("команд") || topic.includes("agile") || topic.includes("комуніку") || topic.includes("мислення") || topic.includes("систематиза")) {
    bank.push(
      smartQ(lesson, 5, "Коли команда справді допомагає проєкту?", "Коли ролі й відповідальність зрозумілі, а рішення не губляться", "Коли всі учасники роблять однакову роботу", "Коли є багато людей, навіть без плану"),
      smartQ(lesson, 6, "Що в Agile-підході найцінніше для маленького проєкту?", "Регулярно перевіряти результат і швидко коригувати дії", "Писати багато правил перед першою спробою", "Працювати тільки тоді, коли план ідеальний"),
      smartQ(lesson, 7, "Що є ознакою хорошої командної комунікації?", "Після розмови зрозуміло, хто що робить і до якого часу", "Усі погодилися, але задачі не записали", "Обговорення було довгим і дуже детальним"),
      smartQ(lesson, 8, "Навіщо систематизувати бізнес?", "Щоб важливі дії можна було повторити без постійного хаосу", "Щоб зробити роботу формальною і повільнішою", "Щоб замінити живе спілкування таблицями")
    );
  } else if (topic.includes("фінанс") || topic.includes("заробляти") || topic.includes("продаж") || topic.includes("crm")) {
    bank.push(
      smartQ(lesson, 5, "Яка фінансова думка найважливіша перед стартом продажів?", "Ціна має покривати витрати і залишати сенс для покупця", "Достатньо поставити ціну нижче за всіх", "Прибуток можна рахувати вже після всіх продажів"),
      smartQ(lesson, 6, "Що показує проста фінансова модель?", "Скільки коштує створити продукт, за скільки його продають і що лишається", "Скільки лайків потрібно для популярності", "Який дизайн виглядає дорожчим"),
      smartQ(lesson, 7, "Коли стратегія продажів працює краще?", "Коли зрозуміло, кому продавати, як звертатися і як вести наступні кроки", "Коли всім надсилати однаковий текст", "Коли продавець говорить більше, ніж слухає"),
      smartQ(lesson, 8, "Навіщо маленькому проєкту CRM або простий список клієнтів?", "Щоб не втрачати контакти, домовленості й статуси замовлень", "Щоб замінити рекламу", "Щоб автоматично збільшити ціну")
    );
  } else if (topic.includes("презента") || topic.includes("нетвор") || topic.includes("інвест") || topic.includes("pitch") || topic.includes("mvp")) {
    bank.push(
      smartQ(lesson, 5, "Що робить презентацію переконливою?", "Вона швидко показує проблему, рішення, користь і наступний крок", "Вона має багато тексту, щоб виглядати серйозно", "Вона починається з усіх деталей історії автора"),
      smartQ(lesson, 6, "Що має бути в сильному Elevator Pitch?", "Коротко: для кого продукт, яку проблему вирішує і чому це важливо", "Усі фінансові таблиці без пояснення ідеї", "Довга біографія команди перед суттю"),
      smartQ(lesson, 7, "Навіщо створювати MVP перед великим запуском?", "Щоб перевірити ключову цінність з мінімальними витратами", "Щоб одразу показати фінальну версію продукту", "Щоб не спілкуватися з майбутніми клієнтами"),
      smartQ(lesson, 8, "Що важливо у стосунках з інвестором або партнером?", "Довіра, зрозумілі очікування і регулярна чесна комунікація", "Говорити тільки про сильні сторони і не згадувати ризики", "Швидко погоджуватися на все заради підтримки")
    );
  } else {
    bank.push(
      smartQ(lesson, 5, "Чому юридичні правила важливі навіть для маленького проєкту?", "Вони допомагають домовлятися чесно і зменшують ризики", "Вони потрібні тільки великим компаніям", "Вони замінюють якість продукту"),
      smartQ(lesson, 6, "Що найкраще показує відповідальний підхід до реєстрації справи?", "Порівняти варіанти, зрозуміти обов'язки і вибрати формат під ситуацію", "Обрати перший варіант, бо так швидше", "Копіювати рішення іншого бізнесу без аналізу"),
      smartQ(lesson, 7, "Як підприємець має ставитися до податків?", "Планувати їх як частину фінансової моделі", "Згадувати про них тільки в кінці року", "Вважати їх окремою темою, яка не впливає на ціну"),
      smartQ(lesson, 8, "Що означає безпечна комунікація з клієнтом?", "Зрозуміло пояснювати умови, оплату, строки і повернення", "Писати тільки коротко, без деталей", "Домовлятися усно, щоб було швидше")
    );
  }

  bank.push(
    smartQ(lesson, 9, "Який тип відповіді в цьому курсі найцінніший?", "Той, що можна перетворити на рішення для власного проєкту", "Той, що звучить максимально загально", "Той, що повторює формулювання з відео без прикладу"),
    smartQ(lesson, 10, "Як зрозуміти, що урок пов'язаний із фінальним проєктом?", "Після нього стає яснішою хоча б одна частина бренду, клієнта, грошей або презентації", "Після нього просто збільшується кількість переглянутих відео", "Після нього можна пропустити практичні рішення")
  );

  return bank.slice(0, 10);
}

function q(text, options, correct) {
  return { text, options, correct };
}

function smartQ(lesson, questionSeed, text, correct, optionA, optionB) {
  const options = [correct, optionA, optionB];
  const shift = (lesson.id + questionSeed) % options.length;
  const rotated = options.slice(shift).concat(options.slice(0, shift));
  return q(text, rotated, rotated.indexOf(correct));
}

function bindEvents() {
  els.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    login();
  });

  els.logoutButton.addEventListener("click", logout);

  document.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-view]");
    if (!tab) return;
    event.preventDefault();
    switchView(tab.dataset.view);
  });

  window.addEventListener("hashchange", () => switchView(viewFromHash(), { replaceHash: true }));

  els.videoWatched.addEventListener("change", () => {
    lessonState(currentLessonId).videoWatched = els.videoWatched.checked;
    touchLessonDate(currentLessonId);
    saveState();
    renderAll();
  });

  els.exportProgressButton.addEventListener("click", showExport);
  els.resetButton.addEventListener("click", resetProgress);

  els.resultsGrid.addEventListener("click", (event) => {
    const resetLessonButton = event.target.closest("[data-reset-lesson]");
    if (!resetLessonButton) return;
    resetSelectedLesson();
  });
}

function login() {
  const name = els.loginName.value.trim().toLowerCase();
  const password = els.loginPassword.value;
  const account = accounts[name];

  if (!account || account.password !== password) {
    els.loginError.textContent = "Невірний логін або пароль";
    return;
  }

  localStorage.setItem(sessionKey, JSON.stringify({ name, role: account.role, label: account.label }));
  els.loginPassword.value = "";
  els.loginError.textContent = "";
  applySession();
  renderAll();
}

function logout() {
  localStorage.removeItem(sessionKey);
  applySession();
}

function getSession() {
  try {
    const session = JSON.parse(localStorage.getItem(sessionKey) || "null");
    return session && accounts[session.name] ? session : null;
  } catch {
    return null;
  }
}

function applySession() {
  const session = getSession();
  clearInterval(syncTimer);
  syncTimer = null;

  if (!session) {
    document.body.dataset.auth = "locked";
    document.body.dataset.role = "guest";
    els.userPill.textContent = "Гість";
    els.loginScreen.hidden = false;
    setTimeout(() => els.loginName.focus(), 0);
    return;
  }

  document.body.dataset.auth = "unlocked";
  document.body.dataset.role = session.role;
  els.userPill.textContent = session.label;
  els.loginScreen.hidden = true;
  renderRoleState();
  if (session.role === "admin") {
    syncFromServer();
    syncTimer = setInterval(syncFromServer, 5000);
  }
}

function renderRoleState() {
  const session = getSession();
  const isAdmin = session?.role === "admin";
  els.videoWatched.disabled = isAdmin;
  els.projectFields.querySelectorAll("textarea").forEach((input) => {
    input.disabled = isAdmin;
  });
  els.finalChecklist.querySelectorAll("input").forEach((input) => {
    input.disabled = isAdmin;
  });
}

function switchView(view, options = {}) {
  const activeView = views[view] ? view : "lessons";

  document.body.dataset.activeView = activeView;
  document.querySelectorAll(".tab").forEach((tab) => {
    const isActive = tab.dataset.view === activeView;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  Object.entries(views).forEach(([viewName, selector]) => {
    const panel = document.querySelector(selector);
    const isActive = viewName === activeView;
    panel.hidden = !isActive;
    panel.classList.toggle("is-hidden", !isActive);
  });

  if (!options.replaceHash && window.location.hash !== `#${activeView}`) {
    history.replaceState(null, "", `#${activeView}`);
  }

  if (activeView === "results") renderResults();
}

function viewFromHash() {
  return window.location.hash.replace("#", "") || "lessons";
}

function renderAll() {
  renderStats();
  renderLessons();
  renderLesson();
  renderProjectCompletion();
  renderResults();
  renderRoleState();
}

function renderStats() {
  const scores = lessons.map((lesson) => scoreLesson(lesson.id));
  const total = scores.reduce((sum, item) => sum + item.total, 0);
  const completed = scores.filter((item) => item.completed).length;
  const tests = scores.filter((item) => item.quizDone).length;
  const projectDone = finalChecklist.filter((item) => state.checklist[item]).length;
  const percent = Math.round((completed / lessons.length) * 100);

  els.totalScore.textContent = total;
  els.completedCount.textContent = `${completed} з ${lessons.length} уроків`;
  els.progressPercent.textContent = `${percent}%`;
  els.testCount.textContent = tests;
  els.taskCount.textContent = `${projectDone}/${finalChecklist.length}`;
  els.voiceCount.textContent = completed;
  els.resultsSummary.textContent = `${completed} з ${lessons.length}`;
  document.querySelector(".score-ring").style.setProperty("--ring", `${percent}%`);
}

function renderModuleFilter() {
  const chips = [`<button class="module-chip is-active" data-module="all" type="button">Усі модулі</button>`]
    .concat(MODULES.map((module) => `<button class="module-chip" data-module="${module.id}" type="button">Модуль ${module.id}<br><strong>${module.name}</strong></button>`));
  els.moduleFilter.innerHTML = chips.join("");
  els.moduleFilter.querySelectorAll(".module-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentModule = chip.dataset.module;
      els.moduleFilter.querySelectorAll(".module-chip").forEach((item) => item.classList.remove("is-active"));
      chip.classList.add("is-active");
      renderLessons();
    });
  });
}

function renderLessons() {
  const visibleLessons = currentModule === "all"
    ? lessons
    : lessons.filter((lesson) => String(lesson.moduleId) === currentModule);

  els.lessonList.innerHTML = visibleLessons.map((lesson) => {
    const score = scoreLesson(lesson.id);
    return `
      <button class="lesson-item ${lesson.id === currentLessonId ? "is-active" : ""}" data-lesson="${lesson.id}" type="button">
        <span>Урок ${lesson.id} · ${lesson.moduleName}</span>
        <strong>${lesson.title}</strong>
        <span>${score.status} · ${score.total} балів</span>
      </button>
    `;
  }).join("");

  els.lessonList.querySelectorAll(".lesson-item").forEach((item) => {
    item.addEventListener("click", () => {
      currentLessonId = Number(item.dataset.lesson);
      state.currentLessonId = currentLessonId;
      saveState();
      renderAll();
      document.querySelector("#lessonsView").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderLesson() {
  const lesson = lessons.find((item) => item.id === currentLessonId);
  const entry = lessonState(currentLessonId);
  const score = scoreLesson(currentLessonId);
  const youtubeWatchUrl = lesson.videoEmbed.replace("/embed/", "/watch?v=");

  els.lessonModule.textContent = `Модуль ${lesson.moduleId}: ${lesson.moduleName}`;
  els.lessonModule.style.color = lesson.moduleColor;
  els.lessonTitle.textContent = `${lesson.id}. ${lesson.title}`;
  els.lessonDescription.textContent = lesson.description;
  els.lessonStatus.textContent = score.status;
  els.lessonScore.textContent = `${score.total} балів`;
  els.lessonDate.textContent = entry.date ? `Дата: ${entry.date}` : "Без дати";
  els.videoFrame.src = lesson.videoEmbed;
  els.youtubeLink.href = youtubeWatchUrl;
  els.diiaLink.href = lesson.diiaUrl;
  els.videoWatched.checked = Boolean(entry.videoWatched);
  els.videoWatched.disabled = getSession()?.role === "admin";
  els.quizScore.textContent = `${score.quizScore} / 20`;
  renderQuiz(lesson, entry);
}

function renderQuiz(lesson, entry) {
  const answers = entry.answers || {};
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === lesson.quiz.length;
  const quizChecked = Boolean(entry.quizChecked);
  const isAdmin = getSession()?.role === "admin";

  els.quizList.innerHTML = lesson.quiz.map((question, questionIndex) => {
    const selected = answers[questionIndex];
    const keyText = !quizChecked || selected === undefined
      ? ""
      : selected === question.correct
        ? `Правильно. Відповідь: ${letter(question.correct)}`
        : `Тут правильна відповідь: ${letter(question.correct)}`;
    return `
      <div class="question">
        <div class="question-title">${questionIndex + 1}. ${question.text}</div>
        <div class="answers">
          ${question.options.map((option, optionIndex) => {
            const selectedClass = selected === optionIndex ? "is-selected" : "";
            const correctClass = quizChecked && selected !== undefined && question.correct === optionIndex ? "is-correct" : "";
            const wrongClass = quizChecked && selected === optionIndex && question.correct !== optionIndex ? "is-wrong" : "";
            const disabled = isAdmin ? "disabled" : "";
            return `<button class="answer ${selectedClass} ${correctClass} ${wrongClass}" data-question="${questionIndex}" data-answer="${optionIndex}" type="button" ${disabled}><strong>${letter(optionIndex)}.</strong> ${option}</button>`;
          }).join("")}
        </div>
        <div class="answer-key">${keyText}</div>
      </div>
    `;
  }).join("") + `
    <div class="quiz-check">
      <div>
        <strong>${quizChecked ? "Тест перевірено" : `Відповіді: ${answeredCount} / ${lesson.quiz.length}`}</strong>
        <span>${quizChecked ? "Можна змінити відповідь і перевірити ще раз." : "Обери відповідь у кожному питанні, тоді натисни перевірку."}</span>
      </div>
      <button class="secondary-button" id="checkQuizButton" type="button" ${!allAnswered || isAdmin ? "disabled" : ""}>Перевірити тест</button>
    </div>
  `;

  els.quizList.querySelectorAll(".answer").forEach((button) => {
    button.addEventListener("click", () => {
      const lessonEntry = lessonState(currentLessonId);
      lessonEntry.answers ||= {};
      lessonEntry.answers[button.dataset.question] = Number(button.dataset.answer);
      lessonEntry.quizChecked = false;
      touchLessonDate(currentLessonId);
      saveState();
      renderAll();
    });
  });

  const checkButton = document.querySelector("#checkQuizButton");
  checkButton?.addEventListener("click", () => {
    const lessonEntry = lessonState(currentLessonId);
    lessonEntry.quizChecked = true;
    touchLessonDate(currentLessonId);
    saveState();
    renderAll();
  });
}

function renderProject() {
  els.projectFields.innerHTML = projectFields.map((field) => `
    <div class="project-field">
      <label for="project-${slug(field)}">${field}</label>
      <textarea class="project-input" id="project-${slug(field)}" data-project-field="${field}" rows="3">${state.project[field] || ""}</textarea>
    </div>
  `).join("");

  els.finalChecklist.innerHTML = finalChecklist.map((item) => `
    <label class="checklist-item">
      <input type="checkbox" data-checklist="${item}" ${state.checklist[item] ? "checked" : ""} />
      <span>${item}</span>
    </label>
  `).join("");

  els.projectFields.querySelectorAll("[data-project-field]").forEach((input) => {
    input.addEventListener("input", () => {
      state.project[input.dataset.projectField] = input.value;
      saveState();
      renderProjectCompletion();
      renderStats();
    });
  });

  els.finalChecklist.querySelectorAll("[data-checklist]").forEach((input) => {
    input.addEventListener("change", () => {
      state.checklist[input.dataset.checklist] = input.checked;
      saveState();
      renderProjectCompletion();
      renderStats();
      renderResults();
    });
  });
}

function renderProjectCompletion() {
  const done = finalChecklist.filter((item) => state.checklist[item]).length;
  els.projectDone.textContent = `${done} / ${finalChecklist.length}`;
}

function renderResults() {
  const completed = lessons.filter((lesson) => scoreLesson(lesson.id).completed).length;
  const tests = lessons.filter((lesson) => scoreLesson(lesson.id).quizDone).length;
  const total = lessons.reduce((sum, lesson) => sum + scoreLesson(lesson.id).total, 0);
  const projectDone = finalChecklist.filter((item) => state.checklist[item]).length;
  const nextLesson = lessons.find((lesson) => !scoreLesson(lesson.id).completed) || lessons[lessons.length - 1];
  const lastCompleted = [...lessons].reverse().find((lesson) => scoreLesson(lesson.id).completed);
  const completedQuizScores = lessons
    .map((lesson) => scoreLesson(lesson.id))
    .filter((score) => score.quizDone)
    .map((score) => score.quizScore);
  const averageQuiz = completedQuizScores.length
    ? Math.round(completedQuizScores.reduce((sum, score) => sum + score, 0) / completedQuizScores.length)
    : 0;

  els.resultsGrid.innerHTML = `
    <div class="admin-panel admin-only">
      <h3>Адмінський огляд Тимофія</h3>
      <div class="admin-insights">
        <div>
          <span>Поточний етап</span>
          <strong>${nextLesson ? `Урок ${nextLesson.id}: ${nextLesson.title}` : "Курс завершено"}</strong>
        </div>
        <div>
          <span>Останній завершений</span>
          <strong>${lastCompleted ? `Урок ${lastCompleted.id}: ${lastCompleted.title}` : "Ще немає"}</strong>
        </div>
        <div>
          <span>Середній тестовий бал</span>
          <strong>${averageQuiz} / 20</strong>
        </div>
      </div>
      <div class="admin-reset-lesson">
        <label for="resetLessonSelect">Скинути окремий урок</label>
        <select id="resetLessonSelect">
          ${lessons.map((lesson) => `<option value="${lesson.id}">Урок ${lesson.id}: ${lesson.title}</option>`).join("")}
        </select>
        <button class="ghost-button danger" data-reset-lesson type="button">Скинути вибраний урок</button>
      </div>
    </div>
    <div class="result-card">
      <span>${completed}</span>
      <p>уроків завершено</p>
    </div>
    <div class="result-card">
      <span>${tests}</span>
      <p>тестів пройдено</p>
    </div>
    <div class="result-card">
      <span>${total}</span>
      <p>балів набрано</p>
    </div>
    <div class="result-card">
      <span>${projectDone}/${finalChecklist.length}</span>
      <p>пунктів проєкту</p>
    </div>
    <div class="result-table">
      ${lessons.map((lesson) => {
        const score = scoreLesson(lesson.id);
        return `
          <div class="result-row">
            <span>${lesson.id}</span>
            <strong>${lesson.title}</strong>
            <em>${score.status}</em>
            <b>${score.total}</b>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function scoreLesson(lessonId) {
  const lesson = lessons.find((item) => item.id === lessonId);
  const entry = lessonState(lessonId);
  const videoScore = entry.videoWatched ? 10 : 0;
  const answerValues = Object.values(entry.answers || {});
  const correctAnswers = answerValues.filter((value, index) => lesson.quiz[index]?.correct === value).length;
  const allAnswered = answerValues.length === lesson.quiz.length;
  const quizDone = Boolean(entry.quizChecked && allAnswered);
  const quizScore = quizDone ? Math.round((correctAnswers / lesson.quiz.length) * 20) : 0;
  const total = videoScore + quizScore;
  const completed = Boolean(entry.videoWatched && quizDone);

  let status = "Не почато";
  if (completed) status = "Завершено";
  else if (quizDone) status = "Тест пройдено";
  else if (allAnswered) status = "Готовий до перевірки";
  else if (entry.videoWatched || answerValues.length) status = "В процесі";

  return { total, videoScore, quizScore, quizDone, completed, status, allAnswered };
}

function lessonState(lessonId) {
  state.lessons[lessonId] ||= {};
  return state.lessons[lessonId];
}

function touchLessonDate(lessonId) {
  lessonState(lessonId).date = new Date().toLocaleDateString("uk-UA");
}

function loadState() {
  const fallback = { currentLessonId: 1, lessons: {}, project: {}, checklist: {} };
  try {
    return normalizeState(JSON.parse(localStorage.getItem(stateKey) || "{}"));
  } catch {
    return fallback;
  }
}

function normalizeState(candidate) {
  const fallback = { currentLessonId: 1, lessons: {}, project: {}, checklist: {} };
  return {
    ...fallback,
    ...candidate,
    lessons: candidate?.lessons || {},
    project: candidate?.project || {},
    checklist: candidate?.checklist || {}
  };
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(state));
  saveStateToServer();
}

async function syncFromServer() {
  try {
    const response = await fetch(apiStateUrl, { cache: "no-store" });
    if (!response.ok) return;
    const remoteState = await response.json();
    if (!remoteState || !Object.keys(remoteState).length) {
      await saveStateToServer();
      return;
    }
    state = normalizeState(remoteState);
    currentLessonId = state.currentLessonId || currentLessonId || 1;
    localStorage.setItem(stateKey, JSON.stringify(state));
    renderProject();
    renderAll();
  } catch {
    // Static hosting fallback: localStorage keeps the site usable.
  }
}

async function saveStateToServer() {
  try {
    await fetch(apiStateUrl, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    });
  } catch {
    // Static hosting fallback: localStorage keeps the site usable.
  }
}

function letter(index) {
  return ["А", "Б", "В"][index];
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-zа-яіїєґ0-9]+/gi, "-");
}

function showExport() {
  const lines = [];
  lines.push("Літня маркетинг-школа Тимофія");
  lines.push(`Дата звіту: ${new Date().toLocaleDateString("uk-UA")}`);
  lines.push("");
  lines.push(`Загальні бали: ${els.totalScore.textContent}`);
  lines.push(`Прогрес: ${els.completedCount.textContent}`);
  lines.push("");
  lines.push("Уроки:");
  lessons.forEach((lesson) => {
    const score = scoreLesson(lesson.id);
    lines.push(`${lesson.id}. ${lesson.title} - ${score.status}, ${score.total} балів`);
  });
  lines.push("");
  lines.push("Фінальний проєкт:");
  projectFields.forEach((field) => lines.push(`${field}: ${state.project[field] || ""}`));
  lines.push("");
  lines.push("Чеклист:");
  finalChecklist.forEach((item) => lines.push(`${state.checklist[item] ? "[x]" : "[ ]"} ${item}`));

  els.exportText.value = lines.join("\n");
  els.exportDialog.showModal();
}

function resetProgress() {
  const ok = confirm("Скинути весь прогрес, тести і проєкт?");
  if (!ok) return;
  state = { currentLessonId: 1, lessons: {}, project: {}, checklist: {} };
  currentLessonId = 1;
  saveState();
  renderProject();
  renderAll();
}

function resetSelectedLesson() {
  const select = document.querySelector("#resetLessonSelect");
  const lessonId = Number(select?.value);
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson) return;

  const ok = confirm(`Скинути прогрес тільки для уроку ${lesson.id}: ${lesson.title}?`);
  if (!ok) return;

  delete state.lessons[lessonId];
  if (state.currentLessonId === lessonId) currentLessonId = lessonId;
  saveState();
  renderAll();
}
