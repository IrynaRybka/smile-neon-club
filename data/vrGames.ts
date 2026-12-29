// data/vrGames.ts

export type Category =
  | "all"
  | "1p"
  | "2p"
  | "popular"
  | "arcade"
  | "sport-music"
  | "action";

export interface VrGame {
  id: number;
  title: string;
  meta: string;
  description: string;
  image: string;
  age: string;
  categories: Exclude<Category, "all">[];
}

export const filterTabs: { id: Category; label: string }[] = [
  { id: "all", label: "Переглянути всі" },
  { id: "1p", label: "1 гравець" },
  { id: "2p", label: "Мультиплеєр" },
  { id: "popular", label: "Популярні" },
  { id: "arcade", label: "Аркади" },
  { id: "sport-music", label: "Спортивні-Музичні" },
  { id: "action", label: "Екшн" },
];

export const vrGames: VrGame[] = [
  {
    id: 2,
    title: "AimXR",
    meta: "1 гравець до 16 гравців або мультиплеєр • Екшн • Шутер",
    description:
      "Це динамічний багатокористувацький шутер 8 на 8. Дуже соціальний, спілкуйтеся з обома командами будь-де на карті. Грайте онлайн з друзями або офлайн проти ботів. Заходьте на сервер і грайте одразу з іншими.",
    image: "/gallery/vr_games/AimXR.jpg",
    age: "12+",
    categories: ["1p", "2p", "action", "popular"],
  },
  {
    id: 3,
    title: "Airport Security",
    meta: "1 гравець або мультиплеєр • Аркади • Пісочниця• Симуляція",
    description:
      "Скануйте багаж , оглядайте пасажирів , виявляйте контрабанду , обшукуйте нову службу видачі багажу та зупиняйте кожного контрабандиста, поки не пізно.",
    image: "/gallery/vr_games/Airport_Security.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 4,
    title: "Angry Birds VR Isle of Pigs",
    meta: "1 гравець • Аркади• Головоломка• Екшн• Створення світу",
    description:
      "Знайомі злі пташки у форматі VR: запускайте їх із рогатки та руйнуйте хитромудрі конструкції свиней на яскравих островах. Зовсім новий погляд на класичний ігровий процес Angry Birds",
    image: "/gallery/vr_games/Angry_Birds_VR_Isle_of_Pigs.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 5,
    title: "Animal Company",
    meta: "1 гравець або мультиплеєр • Пригоди• Пісочниця• Виживання",
    description:
      "Пригодницька VR-гра з кумедними персонажами, дослідженням локацій, міні-іграми та веселою взаємодією.",
    image: "/gallery/vr_games/Animal_Company.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade", "popular"],
  },
  {
    id: 6,
    title: "Animal Rivals",
    meta: "1 гравець або мультиплеєр •  Шутер• Файтинг• Екшн• Тусовка",
    description:
      "Найзахопливіший шутер про мавп. Натхненний класичними шутерами та системою пересування горил, ви можете кинути виклик друзям (або ворогам!) на дуелі 1 на 1, 2 на 2 або 3 на 3, влаштувати хаос у командному смертному матчі або перемогти орду зомбі в режимі Infected!",
    image: "/gallery/vr_games/Animal_Rivals.jpg",
    age: "7+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 7,
    title: "Archery Pro",
    meta: "1 гравець або мультиплеєр • Спорт• Гра для вечірок• Симулятор",
    description:
      "Найреалістичніший симулятор стрільби з лука.У гру можна грати як у розслабленому режимі, так і в змагальному. Киньте виклик найкращим лучникам світу або просто своїм друзям.",
    image: "/gallery/vr_games/Archery_Pro.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "sport-music"],
  },
  {
    id: 8,
    title: "Assasins Creed Nexus VR",
    meta: "1 гравець або мультиплеєр • Файтинги • Екшн",
    description:
      "Легендарні пригоди асасинів у віртуальній реальності: паркур по дахах, прихований рух, акробатика та динамічні бої.  Ви станете асасином, обираючи, як виконувати свої місії, крадучись, перетинаючи та пробиваючись крізь відкриті карти в незабутній історії.",
    image: "/gallery/vr_games/Assasins_Creed_Nexus_VR.jpg",
    age: "18+",
    categories: ["1p", "action", "popular"],
  },
  {
    id: 9,
    title: "Bait!",
    meta: "1 гравець або мультиплеєр • Спілкування • Симулятор",
    description:
      "Спокійна та барвиста VR-риболовля на сонячному острові з різними видами риб і легкими завданнями.",
    image: "/gallery/vr_games/Bait.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade", "popular"],
  },
  {
    id: 10,
    title: "BattleTalent",
    meta: "1 гравець або мультиплеєр • Файтинг • Пригоди • Екшн",
    description:
      "Фентезійний екшн у VR із боями на мечах, магією, зброєю та підземеллями, де важлива реакція й рух. Бийся як воїн: Поринь у складний roguelite екшн з елементами фізики, дія якого відбувається у середньовічному фентезійному світі.",
    image: "/gallery/vr_games/BattleTalent.jpg",
    age: "18+",
    categories: ["1p", "action"],
  },
  {
    id: 11,
    title: "BattleWarrior",
    meta: "1 гравець • Файтинг• Шутер• Екшн• Виживання",
    description:
      "Динамічні бойові сутички та випробування на арені у віртуальній реальності.",
    image: "/gallery/vr_games/BattleWarrior.jpg",
    age: "16+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 12,
    title: "Blacktop Hoops",
    meta: "1 гравець або мультиплеєр •  Спорт• Симулятори",
    description:
      "Це найкраща VR-баскетбольна гра. Вирушайте в баскетбольну подорож у режимі кар'єри, грайте з ботами, спілкуйтеся з друзями на онлайн-кортах або піднімайтеся в рейтингу в змагальних іграх на пікап.",
    image: "/gallery/vr_games/Blacktop_Hoops.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "sport-music"],
  },
  {
    id: 13,
    title: "BlobTown",
    meta: "1 гравець або мультиплеєр • Платформер• Боротьба• Пісочниця• Спілкування• Екшен",
    description:
      "Яскрава аркадна пригода у кумедному світі з легким ігровим процесом та позитивним настроєм. Створіть свій avatar, майже будь-який, і тусіть з іншими гравцями.",
    image: "/gallery/vr_games/BlobTown.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 14,
    title: "Crime Shop Simulator",
    meta: "1 гравець або мультиплеєр •  Пісочниця • Командна гра • Симулятор",
    description:
      "Ти керуєш крамницею в Нью-Йорку, виготовляєш і збуваєш контрабанду (пиво, цигарки, еротичні журнали та інше). Поліція влаштовує рейди й вилучає товар, мер постійно міняє правила заборон, а виконання спеціальних замовлень підіймає репутацію серед фракцій і відкриває апгрейди магазину, обладнання та зовнішності.",
    image: "/gallery/vr_games/CrimeShop.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 15,
    title: "Doodle Board",
    meta: "1 гравець або мультиплеєр • Креативність",
    description:
      "Творча дошка для малювання та скетчів у VR, де можна легко створювати яскраві малюнки й ідеї.",
    image: "/gallery/vr_games/DoodleBoard.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 16,
    title: "DressUp DanceOff",
    meta: "1 гравець або мультиплеєр • Гра для вечірки • Тусовка • Ритм",
    description:
      "Приготуйтеся вбратися, танцювати та привернути до себе увагу в цьому енергійному змаганні, де мода зустрічається з танцями. Приєднуйтесь до багатокористувацьких сесій у прямому ефірі та змагайтеся в танцювальних битвах віч-на-віч.",
    image: "/gallery/vr_games/DressUpDanceOff.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "sport-music", "arcade"],
  },
  {
    id: 17,
    title: "Dungeons of Eternity",
    meta: "1 або мультиплеєр • Файтинги • Рольові ігри • Екшн",
    description:
      "Нескінченні фентезійні екшн та пригоди чекають на вас та ваших друзів. У віртуальній реальності: розмахуйте мечами, кидайте сокири, використовуйте луки, володійте магічними посохами та багато іншого, щоб вибратися живим.",
    image: "/gallery/vr_games/DungeronsOfEternity.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 18,
    title: "Epic Roller Coasters",
    meta: "1 або мультиплеєр • Шутери• Симулятори • Екшн • Спортивні",
    description:
      "Захопливі віртуальні американські гірки з крутими віражами, падіннями та яскравими світами. Ідеальне поєднання двох дивовижних всесвітів! Американські гірки та змагання зі стрільби по мішенях! Збери друзів, щоб покататися разом.",
    image: "/gallery/vr_games/EpicRollerCoaster.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade", "popular"],
  },
  {
    id: 19,
    title: "Exer Gale",
    meta: "1 гравець або мультиплеєр • Аркади • Спорт • Екшн",
    description:
      "Махайте руками, як птах, щоб пролетіти по небу. Гонки разом у захопливих умовах, використовуючи руки як крила",
    image: "/gallery/vr_games/ExerGale.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "sport-music", "arcade", "popular"],
  },
  {
    id: 20,
    title: "First Encounters",
    meta: "1 гравець • Аркада• Екшн",
    description:
      "Ви перебуваєте на дивній новій планеті, і надокучливі космічні пафіани ось-ось заполонять вашу кімнату. Спіймайте якомога більше, перш ніж закінчиться час.",
    image: "/gallery/vr_games/FirstEncouters.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 21,
    title: "First Hand",
    meta: "1 гравець • Взаємодія",
    description:
      "Інтерактивний досвід керування руками у VR з простими та захопливими міні-завданнями.",
    image: "/gallery/vr_games/FirstHand.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 22,
    title: "First Person Tennis",
    meta: "1 гравець або мультиплеєр • Спорт• Тусовка• Симулятор",
    description:
      "Теніс у віртуальній реальності з реалістичними подачами, ударами та азартом корту.",
    image: "/gallery/vr_games/FirstPersonTennis.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "sport-music", "popular"],
  },
  {
    id: 23,
    title: "First Steps",
    meta: "1 гравець • Взаємодія",
    description:
      "Ідеальна гра для першого знайомства з VR: танці з роботом, запуск ракет і прості інтерактивні активності.",
    image: "/gallery/vr_games/FirstSteps.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 24,
    title: "Five Nights at Freddy's: Help Wanted",
    meta: "1 гравець • Виживання",
    description:
      "Напружений хорор-набір міні-ігор у знайомому всесвіті з аніматроніками-вбивцями, де головне — уважність і холодна голова. Переживіть жахливі зустрічі в колекції нових та класичних ігор FIVE NIGHTS AT FREDDY'S",
    image: "/gallery/vr_games/FNAF.jpg",
    age: "12+",
    categories: ["1p", "action", "popular"],
  },
  {
    id: 25,
    title: "Fruit Ninja",
    meta: "1 гравець • Аркада• Екшен",
    description:
      "Класичне розрізання фруктів у повітрі мечами з ухиленням від бомб — швидка та азартна гра для будь-якого віку.",
    image: "/gallery/vr_games/FruitNinja.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 26,
    title: "Gorilla Tag",
    meta: "1 гравець або мультиплеєр • Платформер • Екшн",
    description:
      "Суперрухлива гра у «квача» від першої особи. Бігайте, лазіть та стрибайте разом з іншими горилами, використовуючи лише рухи ваших рук і передпліч.",
    image: "/gallery/vr_games/GorillaTag.jpg",
    age: "7+",
    categories: ["1p", "2p", "arcade", "popular"],
  },
  {
    id: 27,
    title: "Grapple VR",
    meta: "1 гравець або мультиплеєр • Шутер • Екшн",
    description:
      "Швидке переміщення за допомогою гака. Стріляй. Отримуй очки. Опануйте вертикальний бій. Насолоджуйтесь повною свободою руху в 3D, бігаючи, стрибаючи по стінах, лазячи та використовуючи свій гак для захоплення у привабливому стилізованому світі. ",
    image: "/gallery/vr_games/GrappleTournament.jpg",
    age: "7+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 28,
    title: "Gravity Sketch",
    meta: "1 гравець • Креативність",
    description:
      "Інструмент для об'ємного 3D-малювання та моделювання прямо в повітрі навколо себе. Створюйте те, що думаєте, у 3D, та занурюйтесь у свої ідеї з головою. Експорт дизайнів, готових для використання в таких програмах як Blender.",
    image: "/gallery/vr_games/GravitySketch.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 29,
    title: "Grid Legends",
    meta: "1 гравець • Спорт",
    description:
      "Швидкісні автоперегони з драйвовою динамікою, боротьбою на трасі та відчуттям швидкості.",
    image: "/gallery/vr_games/GridLegends.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "sport-music"],
  },
  {
    id: 30,
    title: "Grill on Wheels",
    meta: "1 гравець • Симулятор",
    description:
      "Веселий кулінарний екшн на колесах, де треба швидко готувати страви та встигати за замовленнями. На вас чекають палаюча їжа, вогнедишні клієнти та вибухові інструменти! Чи впораєтесь ви зі спекою?",
    image: "/gallery/vr_games/GrillOnWheels.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 31,
    title: "Gun Raiders",
    meta: "1 гравець або мультиплеєр • Шутер • Екшн",
    description:
      "Динамічний багатокористувацький шутер з активним рухом, різною зброєю та швидкими раундами.",
    image: "/gallery/vr_games/GunRaiders.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 32,
    title: "Hamster Simulator",
    meta: "1 гравець • Симулятор",
    description:
      "Милий та кумедний симулятор життя хом'ячка з біговим колесом, ласощами та веселими міні-активностями.",
    image: "/gallery/vr_games/IamHamster.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade", "popular"],
  },
  {
    id: 33,
    title: "Hyper Bullet",
    meta: "1 гравець •  Шутер • Аркада • Екшн • Стратегія",
    description:
      "Швидкий аркадний шутер з ефектними пострілами, мішенями та динамічним темпом.",
    image: "/gallery/vr_games/HyperBullet.jpg",
    age: "7+",
    categories: ["1p", "action", "popular"],
  },
  {
    id: 34,
    title: "Hyper Dash",
    meta: "1 гравець або мультиплеєр • Шутер • Екшен • Стратегія • Спілкування",
    description:
      "Швидкісний командний VR-шутер із миттєвими ривками, рейками для руху та командними режимами.",
    image: "/gallery/vr_games/HyperDash.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 35,
    title: "Hyper Hyper Hook",
    meta: "1 гравець • Экшен • Создание миров",
    description:
      "Енергійна аркада з польотами та маневрами на гаку, де важлива точність і темп.",
    image: "/gallery/vr_games/HyperHyperHook.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 36,
    title: "I Am Cat",
    meta: "1 гравець або мультиплеєр • Симулятор • Пісочниця",
    description:
      "Кумедний симулятор кота у VR: стрибайте по меблях, досліджуйте кімнату та влаштовуйте пустощі.",
    image: "/gallery/vr_games/IamCat.jpg",
    age: "12+", 
    categories: ["1p", "2p", "arcade", "popular"],
  },
  {
    id: 37,
    title: "I Am Monkey",
    meta: "1 гравець • Симулятор",
    description:
      "Простір зоопарку перетворюється на інтерактивний майданчик. Банани, камери та випадкові предмети можна хапати, їсти або кидати. Грані, підлога та кожен подарунок від відвідувачів повністю інтерактивні.",
    image: "/gallery/vr_games/IamMonkey.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 38,
    title: "I Am Security",
    meta: "1 гравець • Симулятор",
    description:
      "Інтерактивний симулятор охоронця з контролем проходу, перевіркою відвідувачів і кумедними ситуаціями.",
    image: "/gallery/vr_games/IamSecurity.jpg",
    age: "12+",
    categories: ["1p", "arcade", "popular"],
  },
  {
    id: 39,
    title: "Job Simulator",
    meta: "1 гравець • Симулятор",
    description:
      "Культовий комедійний симулятор професій (кухар, офісний працівник, продавець, механік) із повною взаємодією з предметами.",
    image: "/gallery/vr_games/JobSimulator.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 40,
    title: "Legendary Tales",
    meta: "1 гравець або мультиплеєр • Екшн • Бійки• Рольові ігри",
    description:
      "Масштабна рольова пригода у фентезі-світі з боями на зброї, магією та дослідженням локацій. Вступайте в напружений бій, заснований на фізиці, де зброя має реальну вагу, імпульс та можливості зіткнення. ",
    image: "/gallery/vr_games/LegendaryTales.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 41,
    title: "LiftOff XR",
    meta: "1 гравець • Симулятор",
    description:
      "Керування дроном у віртуальній реальності: проходьте траси, тренуйте маневреність і відчуйте політ. Відчуйте як керувати FPV дроном.",
    image: "/gallery/vr_games/LiftOffDroneXR.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "sport-music"],
  },
  {
    id: 42,
    title: "Maestro",
    meta: "1 гравець • Аркад • Ритм",
    description:
      "Музична VR-гра, де ви стаєте диригентом оркестру та керуєте звучанням і темпом композицій.",
    image: "/gallery/vr_games/Maestro.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "sport-music"],
  },
  {
    id: 43,
    title: "Minecraft",
    meta: "1 гравець або мультиплеєр • Пригоди• Пісочниця• Виживання",
    description:
      "Культовий блоковий світ у віртуальній реальності з будівництвом, дослідженням і пригодами.",
    image: "/gallery/vr_games/Minecraft.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 44,
    title: "Mission: ISS",
    meta: "1 гравець • Cимулятор • Подорожі та дослідження",
    description:
      "Пізнавальна космічна подорож на Міжнародну космічну станцію з невагомістю та інтерактивними завданнями.",
    image: "/gallery/vr_games/MissionISS.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 45,
    title: "Monkey Space 2",
    meta: "1 гравець або мультиплеєр • Платформер• Екшен• Пісочниця",
    description:
      "Космічна версія веселих пригод із мавпами, стрибками та активною командною взаємодією.",
    image: "/gallery/vr_games/MonkeySpace2.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 46,
    title: "MotoX",
    meta: "1 гравець або мультиплеєр • Спорт• Перегони",
    description:
      "Мотоперегони та трюки на трасах у віртуальній реальності з драйвом і швидкістю.",
    image: "/gallery/vr_games/MotoX.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "sport-music"],
  },
  {
    id: 47,
    title: "NoClip VR",
    meta: "1 гравець або мультиплеєр • Екшн",
    description:
      "Це багатокористувацька гра жахів з унікальним пересуванням та чатом наближення. Атмосферна пригода у таємничих лабіринтах «Закулісся» з дослідженням, напругою та пошуком виходу.",
    image: "/gallery/vr_games/NoclipVR.jpg",
    age: "16+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 48,
    title: "Onward",
    meta: "1 гравець або мультиплеєр • Шутер• Екшн",
    description:
      "Реалістичний тактичний шутер із командною взаємодією, укриттями та ретельною підготовкою до бою.",
    image: "/gallery/vr_games/Onward.jpg",
    age: "16+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 49,
    title: "Open Brush",
    meta: "1 гравець • Творчість",
    description:
      "Простір для малювання тривимірних картин і світлових мазків у VR із великим вибором пензлів.",
    image: "/gallery/vr_games/OpenBrush.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 50,
    title: "Pets & Stuff",
    meta: "1 гравець  • Аркада • Пісочниця • Симулятор",
    description:
      "Добра та затишна гра з доглядом за тваринками й веселими інтерактивними дрібницями.",
    image: "/gallery/vr_games/PetsStuff.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade", "popular"],
  },
  {
    id: 51,
    title: "Population: ONE",
    meta: "1 гравець або мультиплеєр • Шутер• Екшн",
    description:
      "Королівська битва у VR з вертикальним переміщенням, будівництвом укриттів і напруженими перестрілками.",
    image: "/gallery/vr_games/PopulationOne.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 52,
    title: "Racket Club",
    meta: "1 або 2 гравці • Спорт• Спілкування• Симулятор",
    description:
      "Сучасний ракетковий спорт у VR із динамічними розіграшами, швидкою реакцією та азартом гри удвох.",
    image: "/gallery/vr_games/RacketClub.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "sport-music"],
  },
  {
    id: 53,
    title: "Real VR Fishing",
    meta: "1 гравець або мультиплеєр • Спорт• Спілкування• Симулятор",
    description:
      "Мальовнича та спокійна риболовля у різних куточках світу з реалістичною природою та приємним відпочинком.",
    image: "/gallery/vr_games/RealVRFishing.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 54,
    title: "Rec Room",
    meta: "1 гравець або мультиплеєр • Пригоди • Тусовка • Створення світу",
    description:
      "Соціально багатокористувацький досвід, де ви можете проводити час з друзями, досліджувати кімнати, грати в ігри та створювати власні спогади.",
    image: "/gallery/vr_games/RecRoom.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 55,
    title: "Road Ready VR",
    meta: "1 гравець • Симулятор",
    description:
      "Керування автомобілем у віртуальній реальності з уважністю до дороги та маневрів.",
    image: "/gallery/vr_games/RoadReadyVR.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "sport-music"],
  },
  {
    id: 56,
    title: "Roblox",
    meta: "1 гравець або мультиплеєр • Створення світів• Пісочниця",
    description:
      "Улюблений дітьми та підлітками світ різноманітних міні-ігор і пригод у віртуальному форматі.",
    image: "/gallery/vr_games/RobloxVR.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 57,
    title: "Sail",
    meta: "1 гравець або мультипеєр • Боротьба• Пригоди• Екшен",
    description:
      "Піратські пригоди на кораблі у відкритому морі з навігацією, скарбами та морськими сутичками.",
    image: "/gallery/vr_games/SailVR.jpg",
    age: "7+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 58,
    title: "Shave & Stuff",
    meta: "1 гравець • Пісочниця• Симулятор",
    description:
      "Веселий інтерактивний симулятор барбершопу та догляду з кумедними клієнтами і простим керуванням.",
    image: "/gallery/vr_games/ShaveStuff.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade", "popular"],
  },
  {
    id: 59,
    title: "Sketchar Meta",
    meta: "1 гравець • Навчання• Продуктивність• Творчість",
    description:
      "Творчий додаток для малювання та розвитку навичок скетчингу у змішаній/віртуальній реальності.",
    image: "/gallery/vr_games/SketcharVR.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "arcade"],
  },
  {
    id: 60,
    title: "Spellcastia",
    meta: "1 гравець 2 гравця • Шутер • Файтинг",
    description:
      "Магічні дуелі на арені, де ви чаклуєте жестами та захищаєтеся заклинаннями від суперників.",
    image: "/gallery/vr_games/SpellCastia.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 61,
    title: "SuperHot VR",
    meta: "1 гравець • Екшн • Шутер",
    description:
      "Культовий стильовий екшн, де час рухається лише тоді, коли рухаєтеся ви — ухиляйтеся від куль і плануйте кожен крок.",
    image: "/gallery/vr_games/SuperHotVR.jpg",
    age: "12+",
    categories: ["1p", "action", "popular"],
  },
  {
    id: 62,
    title: "The Climb 2",
    meta: "1 гравець • Симулятор ",
    description:
      "Скелелазіння на високих скелях, хмарочосах і каньйонах із перевіркою витримки та точності рухів.",
    image: "/gallery/vr_games/TheClimb2.jpg",
    age: "Для всіх вікових груп",
    categories: ["1p", "sport-music"],
  },
  {
    id: 63,
    title: "The Thrill Of The Fight",
    meta: "1 гравець • Спортивні-Музичні",
    description:
      "Інтенсивний симулятор боксу у VR із реальними ударами, захистом і чудовою фізичною активністю.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "sport-music"],
  },
  {
    id: 64,
    title: "Titans Clinic",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Кумедна гра-симулятор лікування велетнів із незвичними інструментами та веселими завданнями.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 65,
    title: "Tripto VR",
    meta: "1 або 2 гравці • Дитячі-Аркади",
    description:
      "Віртуальні подорожі та цікаві локації для дослідження і нових вражень.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 66,
    title: "Untangled",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Логічна та розслаблююча головоломка у VR, де потрібно розплутувати зв'язки та знаходити правильні рішення.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 67,
    title: "Vacation Simulator",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Сонячна відпустка у VR з пляжем, горами, міні-іграми та безліччю інтерактивних предметів для веселого відпочинку.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 68,
    title: "VinciProjectM",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Інтерактивний проєкт у VR із творчими та дослідницькими елементами.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 69,
    title: "VRChat",
    meta: "1 або 2 гравці • Дитячі-Аркади",
    description:
      "Віртуальний простір спілкування, інтерактивних світів та тематичних кімнат з різними аватарами.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 70,
    title: "Walkabout Mini Golf",
    meta: "1 або 2 гравці • Спортивні-Музичні",
    description:
      "Затишний і дуже атмосферний міні-гольф на десятках креативних полів — чудово підходить для спокійної гри та змагань.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "sport-music", "arcade"],
  },
  {
    id: 71,
    title: "War of Wizards",
    meta: "1 або 2 гравці • Екшн-Шутери",
    description:
      "Битви чарівників з магічними атаками, маневруванням і динамічними поєдинками.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 72,
    title: "Wrath 2",
    meta: "1 гравець • Екшн-Шутери",
    description:
      "Масштабний екшн у темному фентезі-світі з боями, дослідженням і напруженими сутичками.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "action"],
  },
  {
    id: 73,
    title: "Yeeps",
    meta: "1 або 2 гравці • Дитячі-Аркади",
    description:
      "Рухлива та весела гра з хованками, будуванням укриттів і активними іграми для дітей і підлітків.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 74,
    title: "Zero Caliber: Reloaded",
    meta: "1 або 2 гравці • Екшн-Шутери",
    description:
      "Динамічний військовий шутер із реалістичною перезарядкою зброї, укриттями та насиченими місіями.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 76,
    title: "Hyper Climb",
    meta: "1 гравець • Спортивні-Музичні",
    description:
      "Динамічне підкорення висот і перешкод у віртуальній реальності з акцентом на спритність і швидкий темп.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "sport-music"],
  },
  {
    id: 77,
    title: "Sunvisor",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Інтерактивний VR-досвід із незвичними візуальними сценаріями та легкими активностями.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 78,
    title: "Elixir",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Магічний інтерактивний досвід із керуванням руками, зіллями та чарівними ефектами у віртуальній реальності.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 79,
    title: "Spatial Zone",
    meta: "1 або 2 гравці • Дитячі-Аркади",
    description:
      "Просторова інтерактивна гра з дослідженням оточення, рухом та візуальними ефектами.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 80,
    title: "Beat Blaster",
    meta: "1 гравець • Спортивні-Музичні",
    description:
      "Ритмічна VR-гра під музику з влучанням у цілі в такт трекам та активним рухом.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "sport-music"],
  },
  {
    id: 81,
    title: "Beat Saber",
    meta: "1 або 2 гравці • Спортивні-Музичні",
    description:
      "Хітова музична гра у VR, де світловими мечами потрібно розрізати ритмічні блоки під динамічні треки.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "sport-music"],
  },
  {
    id: 82,
    title: "Backrooms",
    meta: "1 гравець • Екшн-Шутери",
    description:
      "Атмосферний хорор-квест у безкінечних жовтих коридорах «Закулісся» з пошуком виходу та напруженою атмосферою.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "action"],
  },
  {
    id: 83,
    title: "SteamVR",
    meta: "1 або 2 гравці • Дитячі-Аркади",
    description:
      "Запуск ПК-ігор та віртуальних просторів у шоломі для розширених сценаріїв і пригод.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "arcade"],
  },
  {
    id: 84,
    title: "Portal 2 VR",
    meta: "1 гравець • Екшн-Шутери",
    description:
      "Легендарні головоломки з порталами у науковому комплексі, де простір і фізика працюють по-новому.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "action", "arcade"],
  },
  {
    id: 85,
    title: "Arizona Sunshine",
    meta: "1 або 2 гравці • Екшн-Шутери",
    description:
      "Динамічний зомбі-шутер у сонячних пустелях та локаціях із різною зброєю і напруженими хвилями.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 86,
    title: "All-In-One Sports VR",
    meta: "1 або 2 гравці • Спортивні-Музичні",
    description:
      "Збірник популярних видів спорту у VR: теніс, баскетбол, бейсбол, гольф, дартс, боулінг та інші активності.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "sport-music", "arcade"],
  },
  {
    id: 87,
    title: "Half-Life: Alyx",
    meta: "1 гравець • Екшн-Шутери",
    description:
      "Сюжетний науково-фантастичний екшн-шутер з глибоким зануренням, взаємодією з оточенням та продуманими перестрілками.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "action"],
  },
  {
    id: 88,
    title: "House Flipper VR",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Симулятор ремонту та оновлення приміщень у VR: прибирайте, фарбуйте стіни та облаштовуйте простір.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 89,
    title: "Pavlov VR",
    meta: "1 або 2 гравці • Екшн-Шутери",
    description:
      "Динамічний тактичний і командний шутер із реалістичним керуванням зброєю та різними режимами бою.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 90,
    title: "Propagation VR",
    meta: "1 або 2 гравці • Екшн-Шутери",
    description:
      "Напружений шутер на виживання проти хвиль заражених у темних локаціях, де важлива точність і витримка.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+", 
    categories: ["1p", "2p", "action"],
  },
  {
    id: 91,
    title: "Phasmophobia",
    meta: "1 або 2 гравці • Екшн-Шутери",
    description:
      "Кооперативний хорор про розслідування паранормальної активності з приладами, пошуком доказів та напруженою атмосферою.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "2p", "action"],
  },
  {
    id: 92,
    title: "Thief Simulator VR",
    meta: "1 гравець • Екшн-Шутери",
    description:
      "Стелс-симулятор із розвідкою, підбором ключів та виконанням завдань без зайвого шуму.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "action"],
  },
  {
    id: 93,
    title: "Winexy VR",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Легка та весела VR-гра з інтерактивними завданнями й невимушеним ігровим процесом.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
  {
    id: 94,
    title: "Car Mechanic Simulator VR",
    meta: "1 гравець • Дитячі-Аркади",
    description:
      "Симулятор автомайстерні у VR: розбирайте деталі, діагностуйте авто та збирайте машини власноруч.",
    image: "/gallery/vr_games/noimage.jpg",
    age: "12+",
    categories: ["1p", "arcade"],
  },
];