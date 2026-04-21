export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Multilingual Center Drive';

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
  { title: 'Контакт з Центром', label: 'Контакти', url: '/contact', order: 6 },
];

export const ACCENT_NAV_LINK = {
  title: 'Особистий кабінет',
  url: '/some-path',
  ariaLabel: 'Перейти до особистого кабінету',
}

//***********************************
// Footer component
//***********************************

export const FOOTER_SITE_NAME = `© ${new Date().getFullYear()} ${SITE_NAME}.`;
export const FOOTER_COPYRIGHT = 'Всі права захищені.';