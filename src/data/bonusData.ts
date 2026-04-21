export interface BonusEarnAction {
  action: string;
  kilometers: string;
}

export interface BonusStatusLevel {
  id: string;
  icon: string;
  name: string;
  range: string;
  description: string;
  color: string;
}

export interface BonusData {
  earnActions: BonusEarnAction[];
  spendOptions: string[];
  statusLevels: BonusStatusLevel[];
}

export const BONUS_DATA: BonusData = {
  earnActions: [
    { action: 'Успішне проходження рівня', kilometers: '+100 км' },
    { action: 'Відвідування 5 занять поспіль', kilometers: '+50 км' },
    { action: 'Виконання домашнього завдання', kilometers: '+10 км' },
    { action: 'Рекомендація друга', kilometers: '+75 км' },
    { action: 'Активність на заняттях', kilometers: '+5-30 км' },
    { action: 'Участь у мовному клубі / speaking club', kilometers: '+20 км' },
    { action: 'Участь у майстер-класі чи онлайн-події', kilometers: '+15 км' },
    { action: 'Залишення відгуку про школу', kilometers: '+10 км' }
  ],
  spendOptions: [
    'безкоштовне заняття з викладачем;',
    'індивідуальна консультація з мовним коучем;',
    'знижка на наступний курс (від 5% до 20%);',
    'багажник подарунків: навчальні матеріали, сертифікати, сувенірна продукція з логотипом центру;',
    'доступ до Speaking Clubs на VIP-умовах;',
    'безкоштовна участь у програмі "Race4Fun"'
  ],
  statusLevels: [
    {
      id: 'beginner',
      icon: '🔴',
      name: 'Новачок',
      range: 'До 200 км',
      description: 'Доступ до бонусної системи',
      color: '#FF5500'
    },
    {
      id: 'active',
      icon: '🟡',
      name: 'Активний',
      range: '200–500 км',
      description: 'Знижки та безкоштовні заходи',
      color: '#F3AE1B'
    },
    {
      id: 'pro',
      icon: '🟢',
      name: 'Профі',
      range: '500+ км',
      description: 'Персональні подарунки та VIP-запрошення',
      color: '#00B300'
    }
  ]
};
