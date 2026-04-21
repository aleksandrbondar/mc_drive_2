import { SITE_NAME } from '@/config/public';
import type { IconName } from 'lucide-react/dynamic';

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

export const BRAND_NAME = {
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
  description: 'Дізнатись більше можна на сторінці навчання',
  link: {
    text: 'До сторінки',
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

//***********************************
// Race4Fun component
//***********************************

export const RACE4FUN_TITLE = 'Програма <strong>&quot;Race4Fun&quot;</strong>';
export const RACE4FUN_DESCRIPTION = 'Щотижневі вайбові івенти.Тут прокачка мозку й драйв йдуть пліч-о-пліч!';
export const RACE4FUN_LIST_ARIA_LABEL = `Список активностей, які пропонує програма "Race4Fun"`;

interface Race4FunListItem {
  order: number;
  variant: 'default' | 'accent';
  icon: IconName;
  title: string;
  rowSpan?: number | undefined;
  columnSpan?: number | undefined;
}

export const RACE4FUN_LIST: Race4FunListItem[] = [
  { order: 1, variant: 'accent', icon: 'monitor-play', title: 'Вебінари' },
  { order: 2, variant: 'default', icon: 'user-round-check', title: 'Коучинги' },
  { order: 3, variant: 'accent', icon: 'messages-square', title: 'Live-дискусії' },
  { order: 4, variant: 'default', icon: 'hammer', title: 'Воркшопи' },
  { order: 5, variant: 'default', icon: 'zap', title: 'Практичні інтенсиви' },
  { order: 6, variant: 'accent', icon: 'compass', title: 'Веб-квести' },
  { order: 7, variant: 'default', icon: 'languages', title: 'Мовні марафони' },
  { order: 8, variant: 'accent', icon: 'circle-help', title: 'Q&A-сесії з викладачами та носіями' },
  { order: 9, variant: 'accent', icon: 'handshake', title: 'Нетворкінг-зустрічі' },
  { order: 10, variant: 'default', icon: 'party-popper', title: 'Тематичні вечірки' },
  { order: 11, variant: 'accent', icon: 'trophy', title: 'Фан-ігри з призами' },
  { order: 12, variant: 'default', icon: 'sparkles', title: 'Креативні мовні челленджі' },
];

export const RACE4FUN_REDIRECT = {
  description: 'Дізнатись більше на сторінці програми',
  link: {
    text: 'До сторінки',
    url: '/race4fun',
    ariaLabel: 'Перейти на сторінку програми Race4Fun',
  }
}

//***********************************
// Support component
//***********************************
// TODO: