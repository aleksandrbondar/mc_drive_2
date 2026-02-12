export const SITE_NAME = 'Multilingual Centre Drive';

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
  url: '/some-path'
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
  url: '/some-path',
  ariaLabel: 'Переглянути доступні курси іноземних мов',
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

export const COURSES_TITLE = 'Обирай <b>комфортний формат</b> навчання!';

export const COURSES_LIST = [
  {
    id: 1,
    imageSrc: '/courses-individual.jpg',
    title: 'Індивідуальні заняття',
    description: 'Якщо тобі треба максимум практики та уваги викладача, якщо хочеш прокачати конкретну ціль, якщо хочеш вчитися у своєму темпі.',
  },
  {
    id: 2,
    imageSrc: '/courses-pair.jpg',
    title: 'Парні заняття',
    description: 'Якщо тобі страшно стартувати самому, якщо важлива підтримка й командний вайб, якщо хочеш більше спілкування.',
  },
  {
    id: 3,
    imageSrc: '/courses-group.jpg',
    title: 'Групові заняття',
    description: 'Якщо ти любиш драйвову конкуренцію, якщо обожнюєш швидкість та адреналін у навчанні, якщо ти тримаєш ритм і креатив.  ',
  },
  {
    id: 4,
    imageSrc: '/courses-speakingClub.jpg',
    title: 'Розмовний клуб',
    description: 'Якщо тебе заводить розмовний ритм, якщо хочеш розширити мовний тулкіт, якщо ти любиш фейлити і сміятися, якщо хочеш вийти з зони "тиші", якщо мрієш перетворити страх на драйв.',
  },
];