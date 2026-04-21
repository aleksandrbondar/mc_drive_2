export interface ICoirsesItem {
  title: string;
  imgUrl: string;
  color: string;
  description: string;
  lessonDuration: number;
  countOfPeople: number;
  countOfLessonsPerWeek: number;
  countOfLessons: number;
  advantages: string[];
  price: number;
  link: string;
  sale: {
    isSale: boolean,
    salePrice?: number,
    endSale?: number,
  }
}

interface ICoursesData {
  title: string;
  description: string;
  backgroundImage: string;
  courses: ICoirsesItem[];
}

export const COURSES_DATA: ICoursesData = {
  title: 'Заціни 4 треки для справжнього дрифту',
  description: 'Обери який підходить саме тобі:',
  backgroundImage: '/images/courses/courses-bg.png',
  courses: [
    {
      title: 'Группові заняття',
      imgUrl: '/images/courses/courses-group.jpg',
      color: '255, 0, 0',
      description: 'Групові заняття з носіями мови, які допоможуть вам покращити ваші навички спілкування та розуміння англійської мови.',
      lessonDuration: 60,
      countOfPeople: 8,
      countOfLessonsPerWeek: 2,
      countOfLessons: 50,
      advantages: [
        'Мінімальне навантаження',
        'Приваблива ціна',
        'Коло однодумців',
      ],
      price: 500,
      link: '/courses/group',
      sale: {
        isSale: false,
      }
    },
    {
      title: 'Тандеми',
      imgUrl: '/images/courses/courses-tandem.jpg',
      color: '0, 0, 255',
      description: 'Тандемні заняття з носіями мови, які дозволяють вам практикувати англійську в парі з іншим учасником.',
      lessonDuration: 60,
      countOfPeople: 2,
      countOfLessonsPerWeek: 0,
      countOfLessons: 0,
      advantages: [
        'Лише ти та твій партнер',
        'Гнучкий графік занять',
        'Програма навчання для двох',
      ],
      price: 600,
      link: '/courses/tandem',
      sale: {
        isSale: true,
        salePrice: 400,
        endSale: 1809180683007 // Акція діє до 29 березня 2027
      }
    },
    {
      title: 'Індивідуальні заняття',
      imgUrl: '/images/courses/courses-individual.jpg',
      color: '0, 255, 0',
      description: 'Індивідуальні заняття з носіями мови, які дозволяють вам отримати персоналізований підхід до вивчення англійської.',
      lessonDuration: 60,
      countOfPeople: 1,
      countOfLessonsPerWeek: 0,
      countOfLessons: 0,
      advantages: [
        'Індивідуальний підхід',
        'Власна програма навчання',
        'Максимальна ефективність',
      ],
      price: 800,
      link: '/courses/individual',
      sale: {
        isSale: false
      }
    },
    {
      title: 'Speaking club',
      imgUrl: '/images/courses/courses-speaking-club.jpg',
      color: '255, 255, 0',
      description: 'Speaking club для практики розмовної англійської мови в неформальній обстановці.',
      lessonDuration: 60,
      countOfPeople: 0,
      countOfLessonsPerWeek: 1,
      countOfLessons: 0,
      advantages: [
        'Неформальна обстановка',
        'Практика розмовної мови',
        'Групові розмови'
      ],
      price: 300,
      link: '/courses/speaking-club',
      sale: {
        isSale: false
      }
    }
  ]
}