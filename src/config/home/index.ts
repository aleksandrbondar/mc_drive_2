export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Multilingual Centre Drive';

//***********************************
// Logo component
//***********************************
export const VIDEO_SRC = '/logo-video.webm';
export const POSTER_SRC = '/logo-image.webp';

//***********************************
// Navbar component
//***********************************
export const NAV_LINKS = [
  { title: 'Головна сторінка', label: 'Головна', url: '/', order: 1 },
  { title: 'Про Центр', label: 'Про Центр', url: '/about', order: 2 },
  { title: 'Вибрати тип навчання', label: 'Навчання', url: '/courses', order: 3 },
  { title: 'Система "Гіпердрайв"', label: 'Гіпердрайв', url: '/hyperdrive', order: 4 },
  { title: 'Програма "Race4Fun"', label: 'Race4Fun', url: '/race4fun', order: 5 },
  { title: 'Контакт з Центром', label: 'Контакт', url: '/contact', order: 6 },
];

export const ACCENT_NAV_LINK = {
  title: 'Особистий кабінет',
  url: '/some-path',
  ariaLabel: 'Перейти до особистого кабінету',
}

//***********************************
// Hero component
//***********************************
export const H1_TEXT = 'Центр для вивчення англійської, німецької та польської, який допомагає вам стати експертом у спілкуванні. З нами ви зможете вільно спілкуватися, розуміти та використовувати мову у повсякденному житті.';

export const HERO_ACTION = {
  prefixText: 'Вчи',
  suffixText: 'з нами!',
  words: ['Німецьку', 'Англійську', 'Польську'] as const,
}

export const HERO_LINK = {
  text: 'Йди на обгін',
  url: '/about',
  ariaLabel: `Дізнатись більше про навчальний центр ${SITE_NAME}`,
};

export const BRAND_TEXT = {
  primary: SITE_NAME.split(' ')[0],
  accent: SITE_NAME.split(' ').slice(1).join(' '),
}

export const HERO_IMAGE = {
  src: '/home-hero.png',
  alt: `Студенти ${SITE_NAME} вивчають іноземні мови в інтерактивному класі`,
  width: 2939,
  height: 2471,
};

//***********************************
// Courses component
//***********************************

export const COURSES_TITLE = 'Обирай <strong>комфортний формат</strong> навчання!';

export const COURSES_LIST_ARIA_LABEL = `Список форматів навчання, які пропонує ${SITE_NAME}`;
export const COURSES_LIST = [
  {
    id: 1,
    imageSrc: '/courses-individual.jpg',
    imageWidth: 200,
    imageHeight: 200,
    title: 'Індивідуальні заняття',
    description: 'Якщо тобі треба максимум практики та уваги викладача, якщо хочеш прокачати конкретну ціль, якщо хочеш вчитися у своєму темпі.',
  },
  {
    id: 2,
    imageSrc: '/courses-pair.jpg',
    imageWidth: 200,
    imageHeight: 200,
    title: 'Парні заняття',
    description: 'Якщо тобі страшно стартувати самому, якщо важлива підтримка й командний вайб, якщо хочеш більше спілкування.',
  },
  {
    id: 3,
    imageSrc: '/courses-group.jpg',
    imageWidth: 200,
    imageHeight: 200,
    title: 'Групові заняття',
    description: 'Якщо ти любиш драйвову конкуренцію, якщо обожнюєш швидкість та адреналін у навчанні, якщо ти тримаєш ритм і креатив.  ',
  },
  {
    id: 4,
    imageSrc: '/courses-speakingClub.jpg',
    imageWidth: 200,
    imageHeight: 200,
    title: 'Розмовний клуб',
    description: 'Якщо тебе заводить розмовний ритм, якщо хочеш розширити мовний тулкіт, якщо ти любиш фейлити і сміятися, якщо хочеш вийти з зони "тиші", якщо мрієш перетворити страх на драйв.',
  },
];

export const COURSES_REDIRECT = {
  description: 'Дізнатись більше на сторінці <strong>навчання</strong>',
  link: {
    text: 'Перейти',
    url: '/courses',
    ariaLabel: 'Перейти на сторінку курсів',
  }
}

//***********************************
// HyperDrive component
//***********************************

export const HYPERDRIVE_TITLE = 'Система <strong>&quot;Гіпердрайв&quot;</strong>';
export const HYPERDRIVE_DESCRIPTION = 'Навчайся з драйвом та накопичуй <strong>&quot;мовні кілометри&quot;</strong> - внутрішню валюту, яку можна обміняти на топові <strong>бонуси</strong>.';
export const HYPERDRIVE_IMAGE = {
  src: '/home-hyper.png',
  alt: 'Ілюстрація системи Гіпердрайв: студенти збирають мовні кілометри та обмінюють їх на бонуси',
  width: 2779,
  height: 2471,
};
export const HYPERDRIVE_LIST_HEADER = 'На що можна обміняти <strong>&quot;кілометри&quot;</strong>?';
export const HYPERDRIVE_LIST = [
  { id: 1, text: 'безкоштовні додаткові заняття з тічером' },
  { id: 2, text: 'індивідуальна консультація з мовним коучем' },
  { id: 3, text: 'кешбек кілометрами, заморозка ціни курсу або знижка на наступний курс (від 5% до 20%)' },
  { id: 4, text: 'доступ до Speaking Clubs на VIP-умовах' },
  { id: 5, text: 'безкоштовна участь у програмі "Race4Fun"' },
  { id: 6, text: 'багажник подарунків: навчальні матеріали, сертифікати, сувенірна продукція з логотипом центру' },
];

export const HYPERDRIVE_LIST_LINK = {
  text: 'Дізнатись більше',
  url: '/hyperdrive',
  ariaLabel: 'Перейти на сторінку с системою Гіпердрайв',
}