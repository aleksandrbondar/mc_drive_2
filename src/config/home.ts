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
  primary: 'Multilingual',
  accent: 'Center Drive',
}

