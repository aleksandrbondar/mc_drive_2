export interface LevelCard {
  id: string;
  level: string;
  title: string;
  description: string;
  skills: string[];
  color: string;
}

export const LEVEL_DATA: LevelCard[] = [
  {
    id: 'a1',
    level: 'A1',
    title: 'Початковий',
    description: 'Перші кроки в англійській мові',
    skills: ['Базова граматика', 'Прості фрази', 'Знайомство'],
    color: '#4CAF50'
  },
  {
    id: 'a2',
    level: 'A2',
    title: 'Елементарний',
    description: 'Впевнене використання базових знань',
    skills: ['Повсякденні теми', 'Прості діалоги', 'Опис подій'],
    color: '#8BC34A'
  },
  {
    id: 'b1',
    level: 'B1',
    title: 'Середній',
    description: 'Самостійне володіння мовою',
    skills: ['Робота і навчання', 'Подорожі', 'Хобі та інтереси'],
    color: '#FF9800'
  },
  {
    id: 'b2',
    level: 'B2',
    title: 'Вище середнього',
    description: 'Впевнене спілкування',
    skills: ['Складні тексти', 'Технічні теми', 'Аргументація'],
    color: '#FF5722'
  },
  {
    id: 'c1',
    level: 'C1',
    title: 'Просунутий',
    description: 'Вільне володіння мовою',
    skills: ['Академічна мова', 'Нюанси', 'Ідіоми'],
    color: '#9C27B0'
  },
  {
    id: 'c2',
    level: 'C2',
    title: 'Досконалий',
    description: 'Рівень носія мови',
    skills: ['Усі стилі', 'Літературна мова', 'Експертність'],
    color: '#673AB7'
  }
];
