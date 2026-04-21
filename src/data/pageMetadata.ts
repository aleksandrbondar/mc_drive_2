const publickUrl: string = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

const defaultSeo = {
  robots: "index, follow",
  lang: "uk",
}

const pageMetadata = {
  "/": {
    title: "Мовна школа Drive - Головна",
    description: "Мовна школа Drive - ваш шлях до вивчення мов. Професійні курси англійської, німецької, французької мов.",
    keywords: ["Language School Drive", "Language School", "курси мов", "вивчення мов"],
    ogTitle: "Мовна школа Drive - Головна сторінка",
    ogDescription: "Професійні курси іноземних мов у Києві",
    canonicalUrl: `${publickUrl}/`,
    ...defaultSeo,
  },
  "/courses": {
    title: "Курси - Мовна школа Drive",
    description: "Оберіть підходящий курс для вивчення іноземної мови",
    keywords: [
      "курси мов",
      "англійська мова",
      "німецька мова",
      "французька мова"
    ],
    canonicalUrl: `${publickUrl}/courses`,
    ...defaultSeo,
  },
  "/about": {
    title: "Про нас - Мовна школа Drive",
    description: "Дізнайтеся більше про мовну школу Drive та нашу методику навчання",
    keywords: [
      "про школу",
      "методика навчання",
      "викладачі"
    ],
    canonicalUrl: `${publickUrl}/about`,
    ...defaultSeo,
  },
  "/contacts": {
    title: "Контакти - Мовна школа Drive",
    description: "Звяжіться з нами для запису на курси або отримання консультації",
    keywords: [
      "контакти",
      "запис на курси",
      "консультація"
    ],
    canonicalUrl: `${publickUrl}/contacts`,
    ...defaultSeo,
  },
  "/week-active": {
    title: "Формати навчання - Мовна школа Drive",
    description: "Опис форматів навчання: індивідуальні, тандем, групові заняття, Speaking Club, WeekActive",
    keywords: [
      "формати навчання",
      "Speaking Club",
      "індивідуальні заняття",
      "тандем",
      "групові заняття"
    ],
    canonicalUrl: `${publickUrl}/week-active`,
    ...defaultSeo,
  }
};

export default pageMetadata;