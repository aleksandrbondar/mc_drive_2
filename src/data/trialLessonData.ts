export interface ICardData {
  id: number;
  title: string;
  content: string;
  image: string;
  isButton: boolean;
  href?: string;
  label?: string;
}

interface ITrialLessonData {
  title: string;
  imageURL: string;
  cardsData: ICardData[];
}

export const TRIAL_LESSON_DATA: ITrialLessonData = {
  title: 'Запис на безкоштовне пробне заняття!',
  imageURL: "/images/trial-lesson/1.jpg",
  cardsData: [
    {
      id: 0,
      title: "Маршрут пробного заняття",
      content: "Пробне заняття — це твоя перша мовна поїздка в супроводі досвідченого “інструктора”. Ми покажемо, як працює навчання, оцінимо твій рівень і допоможемо вибрати правильний маршрут.",
      image: "/images/trial-lesson/2.jpg",
      isButton: true,
      href: "/trial-lesson",
      label: "Записатися",
    },
    {
      id: 1,
      title: "Виїзд на трасу — початок навчання",
      content: "Ти вже “за кермом” — отримуєш доступ до матеріалів, інтерактивної платформи, графіку занять і починаєш рухатися до своєї мети!",
      image: "/images/trial-lesson/3.jpg",
      isButton: false,
    },
    {
      id: 2,
      title: "Оплата курсу",
      content: "Після оплати ти отримуєш “зелений сигнал світлофора” — підтвердження оплати на email або у месенджері.",
      image: "/images/trial-lesson/4.jpg",
      isButton: false,
    },
    {
      id: 3,
      title: "Тест-драйв",
      content: "Знайомство з тічером та групою у форматі онлайн-уроку; ознайомлення з “приладами” — навчальними матеріалами, онлайн- платформою, додатками; цільовий огляд системи “ГІПЕРДРАЙВ”;  демонстрація методики та пояснення структури подальшого “маршруту” навчання.",
      image: "/images/trial-lesson/1.jpg",
      isButton: false,
    },
    {
      id: 4,
      title: "Техогляд",
      content: "Безкоштовний комплексний тест, який допоможе визначити твій рівень володіння мовою за всіма параметрами.",
      image: "/images/trial-lesson/2.jpg",
      isButton: false
    },
    {
      id: 5,
      title: "Визначення твого пункту призначення",
      content: "Загальна англійська (General English), ділова англійська (Business English), англійська для спеціальних цілей (English for Specific Purposes) та підготовка до міжнародних іспитів (Exam Preparation).",
      image: "/images/trial-lesson/3.jpg",
      isButton: false
    },
  ]
};