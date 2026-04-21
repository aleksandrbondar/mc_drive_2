export interface TeamMember {
  id: number;
  name: string;
  role: string;
  photo: string;
  languages: string[];
  education: string;
  interests: string;
  age: number;
  experience: number;
}

export interface TeamDescriptionItem {
  icon: string;
  header: string;
  text: string;
}

export interface TeamData {
  title: string;
  descriptionTitle: string;
  description: TeamDescriptionItem[];
  membersTitle: string;
  members: TeamMember[];
}

export const TEAM_DATA: TeamData = {
  title: "Знайомтеся з нашими викладачами — професіоналами, які допоможуть вам досягти нових вершин у вивченні мов!",
  descriptionTitle: "Наша драйвова команда",
  description: [
    {
      icon: "/images/icons/4.PNG",
      header: "Професіонали з \"водійськими правами\" міжнародного рівня",
      text: "Наші викладачі мають сертифікати CELTA, DELTA, Goethe-Zertifikat, TELC, TestDaF, TKT, дипломи філологічних вишів та досвід викладання як в Україні, так і за кордоном."
    },
    {
      icon: "/images/icons/1.PNG",
      header: "Знають, як вести і на автобані, і на гірському серпантині",
      text: "Працюємо з різними студентами: від початківців до просунутих, від туристів до водіїв-міжнародників, логістів і технічних спеціалістів.",
    },
    {
      icon: "/images/icons/8.PNG",
      header: "Підлаштовуються під ваш маршрут і швидкість руху",
      text: "Кожен викладач обирає методику під рівень, ціль і графік студента. Немає \"типових\" уроків — тільки особисто налаштовані \"навчальні GPS-системи\"."
    },
    {
      icon: "/images/icons/7.PNG",
      header: "Говорять просто про складне і вмикають розмовну практику з першого заняття",
      text: "Уроки — це не \"теорія в гаражі\", а постійна практика: діалоги, рольові ігри, моделювання ситуацій, відеоаналіз і живе спілкування."
    }
  ],
  membersTitle: "Твої друзі і помічники у навчанні",
  members: [
    {
      id: 1,
      name: "Єлизавета Ганушкевич",
      role: "Засновниця центру, філолог, перекладач, сертифікований викладач TESOL/TEFL.",
      photo: "/images/team/lisa.webp",
      languages: ["англійська", "німецька"],
      education: "філолог, перекладач",
      interests: "smoking, radler, chillout",
      age: 26,
      experience: 10
    },
    {
      id: 3,
      name: "Олексій Петренко",
      role: "Викладач англійської мови, спеціаліст з бізнес-англійської та підготовки до IELTS.",
      photo: "/images/team/lisa.webp",
      languages: ["англійська"],
      education: "філолог, перекладач",
      interests: "smoking, radler, chillout",
      age: 30,
      experience: 12
    },
    {
      id: 4,
      name: "Марія Сидоренко",
      role: "Викладач французької мови, магістр романської філології.",
      photo: "/images/team/lisa3.PNG",
      languages: ["французька"],
      education: "філолог, перекладач",
      interests: "smoking, radler, chillout",
      age: 32,
      experience: 8
    }
  ],
};
