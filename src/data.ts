export const categories = [
	"Стандарт",
	"Латина",
	"10 танцев",
	"Сибирские",
	"Молодые",
] as const;
export type Category = (typeof categories)[number];

type Trainer = {
	name: string;
	price: number | [solo: number, pair: number, miniGroup: number];
	details?: string;
	image?: string;
};

export const trainerGroups: Record<Category, Trainer[]> = {
	Стандарт: [
		{
			name: "Роман Воронин",
			price: 6800,
			details: "Санкт-Петербург",
			image: "trainer-0-7.webp",
		},
		{
			name: "Михаил Сарматов",
			price: 6500,
			details: "Саранск",
			image: "trainer-0-5.webp",
		},
		{
			name: "Екатерина Стрелкова",
			price: 7600,
			details: "Москва",
			image: "trainer-0-1.webp",
		},
		{
			name: "Наталия Смирнова",
			price: 6500,
			details: "Москва",
			image: "trainer-0-0.webp",
		},
		{
			name: "Егор Романюк",
			price: 5800,
			details: "Москва",
			image: "trainer-egor-romanyuk.webp",
		},
		{
			name: "Анастасия Пташинская",
			price: 5800,
			details: "Москва",
			image: "trainer-anastasia-ptashinskaya.webp",
		},
		{
			name: "Илья Корнев",
			price: 5500,
			details: "Москва",
			image: "trainer-ilya-kornev.webp",
		},
		{
			name: "Дария Жукова",
			price: 5500,
			details: "Москва",
			image: "trainer-daria-zhukova.webp",
		},
		{
			name: "Евгений Никитин",
			price: 5800,
			details: "Москва",
			image: "trainer-0-6.webp",
		},
	],
	Латина: [
		{
			name: "Андрей Зайцев",
			price: 6800,
			details: "Санкт-Петербург",
			image: "trainer-1-1.webp",
		},
		{ name: "Андрей Боровский", price: 8500, details: "Москва" },
		{ name: "Илья Боровский", price: 6800, details: "Москва" },
		{
			name: "Денис Старостин",
			price: 6800,
			details: "Москва",
			image: "trainer-1-2.webp",
		},
		{ name: "Андрей Просвирнин", price: 7500, details: "Москва" },
		{
			name: "Юлия Рогозина",
			price: 7500,
			details: "Москва",
			image: "trainer-1-6.webp",
		},
		{
			name: "Мария Тзапташвилли",
			price: 6800,
			details: "Москва",
			image: "trainer-1-5.webp",
		},
		{
			name: "Анастасия Дубровская",
			price: 8000,
			details: "Санкт-Петербург",
			image: "trainer-1-7.webp",
		},
		{
			name: "Ксения Пятахина",
			price: 6500,
			details: "Москва",
			image: "trainer-1-4.webp",
		},
	],
	"10 танцев": [{ name: "Олег Чжен", price: 5500, image: "trainer-1-0.webp" }],
	Сибирские: [
		{
			name: "Галина Зайцева",
			price: 3000,
			details: "Стандарт · Северск",
			image: "trainer-2-2.webp",
		},
		{
			name: "Алексей Святов",
			price: 3000,
			details: "Стандарт · Новокузнецк",
			image: "trainer-2-1.webp",
		},
		{
			name: "Денис Козлов",
			price: 3000,
			details: "Стандарт · Томск",
			image: "trainer-2-0.webp",
		},
		{
			name: "Виктория Редько",
			price: 3800,
			details: "Латина · Омск",
			image: "trainer-2-3.webp",
		},
		{
			name: "Саркис Акопян",
			price: 4500,
			details: "Латина · Красноярск",
			image: "trainer-2-4.webp",
		},
		{
			name: "Ваге Смбатян",
			price: 4500,
			details: "Латина · Красноярск",
			image: "trainer-2-5.webp",
		},
		{
			name: "Данис Шарипов",
			price: 3000,
			details: "Латина · Омск",
			image: "trainer-2-6.webp",
		},
		{ name: "Игорь Котов", price: 4800, details: "Спортивная психология" },
		{
			name: "Ирина Дробышева",
			price: [2200, 2600, 4000],
			details: "Хореография",
		},
		{ name: "Инна Свечникова", price: 4000, details: "10 танцев и прочее" },
	],
	Молодые: [
		{ name: "Матвей Осетров", price: 2500 },
		{ name: "Виктория Гракович", price: 2500 },
		{ name: "Мария Цветова", price: 2500 },
		{ name: "Евгений Ефимов", price: 2500 },
	],
};

export const groupPricePeriods = [
	"До 31.10.2026",
	"До 30.11.2026",
	"До 31.12.2026",
	"Полная цена",
] as const;

export const groupPackages = [
	{
		name: "Две программы (стандарт и латина)",
		prices: [
			[11900, 8900, 4500],
			[12900, 9900, 5500],
			[13900, 10900, 5900],
			[15000, 12000, 6000],
		],
	},
	{
		name: "Одна программа (стандарт или латина)",
		prices: [
			[9900, 6900, 3500],
			[10900, 7900, 4500],
			[11900, 8900, 5000],
			[13000, 11000, 5500],
		],
	},
] as const;

export const extraPrices = [
	{
		title: "Отдельные занятия для танцоров, не участвующих в сборах",
		items: [
			["Группа с приглашёнными тренерами (45 мин)", 1500],
			["Группа с сибирскими тренерами (45 мин)", 1000],
			["Теоретическая лекция (45 мин)", 1000],
			["Практика с живым звуком (1 дисциплина)", 1500],
			["Конкурсная практика (1 дисциплина)", 1000],
			["Пакет практик на 3 дня", 4000],
		],
	},
	{
		title: "Питание на одного человека",
		items: [
			["Обед", 700],
			["Ужин", 600],
		],
	},
	{
		title: "Аккредитация сопровождающих",
		items: [
			["3 дня", 10000],
			["2 дня", 8000],
			["1 день", 5000],
		],
	},
] as const;

export const campDocuments = [
	{
		label: "Общая информация",
		url: "https://drive.google.com/file/d/1eY4EWCCBKnB3qQ8oXaZzMkS69w76Knyv/view?usp=drive_link",
	},
	{
		label: "Прайс-лист",
		url: "https://drive.google.com/file/d/1uEBVSbu_QztfyUVTkr82Dk2wt6ud5yZf/view?usp=drive_link",
	},
] as const;

export const campContacts = {
	organizer: {
		name: "Александр",
		role: "Организатор",
		number: "+7 (913) 907-87-77",
		href: "tel:+79139078777",
	},
	administrator: {
		name: "Денис",
		role: "Администратор",
		number: "+7 (913) 062-71-88",
		href: "tel:+79130627188",
	},
	accountant: {
		name: "Наталья",
		role: "Бухгалтер",
		number: "+7 (923) 507-61-50",
		href: "tel:+79235076150",
	},
} as const;

export const services = [
	{
		name: "Алексей Куперштох",
		category: "Фото и видео",
		slug: "akupershtokh",
		avatar: "service-akupershtokh.webp",
	},
	{
		name: "svetlana_fotolifes",
		category: "Фото и видео",
		slug: "svetlana_fotolifes",
		avatar: "service-svetlana_fotolifes.webp",
	},
	{
		name: "Dance ICON",
		category: "Тренировочная одежда",
		slug: "danceicon_dw",
		avatar: "service-danceicon_dw.webp",
	},
	{
		name: "Танцевальный Бутик",
		category: "Одежда и обувь",
		slug: "dance_boutique",
		avatar: "service-dance_boutique.webp",
	},
	{
		name: "Ольга Устинова-Занкина",
		category: "Платья и одежда",
		slug: "olga_ustinova_zankina",
		avatar: "service-olga_ustinova_zankina.webp",
	},
];

export const merch = [
	{ name: "Шопер", image: "merch-shopper.webp", price: 3000 },
	{ name: "Спортивная сумка", image: "merch-bag.webp", price: 6000 },
	{ name: "Рюкзак", image: "merch-backpack.webp", price: 8000 },
];

export const participantReviews = [
	{
		subject: "О сборах",
		text: "Спасибо большое за сборы, зарядились, многому научились. Ждём следующих! С нетерпением!",
		author: "Наталья",
	},
	{
		subject: "Приглашённые тренеры",
		text: "Нам тоже понравилось. Ждём анонс от вас приглашённых тренеров на следующие сборы.",
		author: "Елена",
	},
	{
		subject: "Уровень преподавателей",
		text: "Спасибо вам всем большое за организацию и такой уровень преподавателей! Ребёнок приехал заряженный! Ждёт зимние сборы!",
		author: "Олеся",
	},
	{
		subject: "Организация",
		text: "Александр, большое спасибо вам и вашей команде за возможность заниматься с лучшими. От Лангепаса вам большой поклон за крутую организацию и внимание.",
		author: "Юлия",
	},
	{
		subject: "Лекции и беседы",
		text: "Большое спасибо всем причастным к этим сборам! Очень всё чётко, организованно, с заботой! Уникальная, важная и необходимая информация и атмосфера! Потрясающие лекторы не только в залах, но и на „беседах“! Всё просто 🔥!",
		author: "Александр",
	},
	{
		subject: "Первые сборы",
		text: "Огромное спасибо! Дочь в восторге от сборов! Мы впервые участвуем. Несмотря на то, что танцует соло-программу, получила массу удовольствия и многому научилась! Переполняют эмоции, что оказалась в одном зале, на одном паркете с ребятами, достигшими больших успехов в нашем красивом спорте! Александр! Благодаря вам спортсмены имеют возможность больше общаться, делиться опытом, заводить друзей из других городов! Ещё раз огромное спасибо!",
		author: "Лора",
	},
	{
		subject: "Помощь с подготовкой",
		text: "Также хочу выразить огромную благодарность Наталье! На протяжении всего времени, с мая месяца, всегда была с нами на связи, подсказывала, помогала. Без вас, Наталья, мы бы не справились!",
		author: "Лора",
	},
	{
		subject: "Запись на уроки",
		text: "Отдельное спасибо Денису за оперативную работу со свободными окошками преподавателей! Благодаря налаженной работе появлялась возможность дополнительно позаниматься ребёнку!",
		author: "Лора",
	},
] as const;

export const storyPhotos = [
	{
		image: "practice.webp",
		caption: "Танцевать вместе",
		alt: "Пара отрабатывает движение на светлом паркете",
		width: 900,
		height: 900,
	},
	{
		image: "coach.webp",
		caption: "Работа над деталями",
		alt: "Тренер разбирает движение с участниками",
		width: 900,
		height: 900,
	},
	{
		image: "movement.webp",
		caption: "Свобода движения",
		alt: "Танцовщица в движении во время занятия",
		width: 900,
		height: 900,
	},
	{
		image: "guidance.webp",
		caption: "Точность жеста",
		alt: "Тренер объясняет движение ученику",
		width: 1080,
		height: 1080,
	},
	{
		image: "connection.webp",
		caption: "Контакт в паре",
		alt: "Педагог помогает танцовщице найти положение рук",
		width: 1080,
		height: 1080,
	},
	{
		image: "together.webp",
		caption: "Участники и тренеры сборов",
		alt: "Участники и тренеры сборов в спортивном зале",
		width: 1400,
		height: 1056,
	},
] as const;

export const sections = [
	["about", "О сборах"],
	["trainers", "Тренеры"],
	["experience", "Атмосфера"],
	["stories", "Как это было"],
	["contacts", "Контакты"],
	["merch", "Мерч"],
] as const;

export const imageUrl = (name: string) =>
	`${import.meta.env.BASE_URL}images/${name}`;
export const rubles = (value: number) => `${value.toLocaleString("ru-RU")} ₽`;
