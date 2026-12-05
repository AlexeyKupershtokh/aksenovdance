import { SegmentedControl } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import {
	IconArrowDown,
	IconArrowRight,
	IconArrowUpRight,
	IconCalendar,
	IconMapPin,
	IconPhone,
	IconSnowflake,
	IconUser,
} from "@tabler/icons-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { CampPricing } from "./components/camp-pricing";
import { AppButton } from "./components/ui/app-button";
import { AppHeading, AppText } from "./components/ui/typography";
import {
	type Category,
	campContacts,
	campDocuments,
	categories,
	imageUrl,
	merch,
	participantReviews,
	rubles,
	sections,
	services,
	storyPhotos,
	trainerGroups,
} from "./data";

const MediaLightbox = lazy(() => import("./components/media-lightbox"));

const desktopPosterMedia = "(min-width: 768px)";
const desktopPoster = "poster_desktop.jpeg";
const mobilePoster = "poster2.jpeg";

function SectionTitle({
	title,
	description,
}: {
	title: string;
	description?: string;
}) {
	return (
		<div className="section-heading">
			<AppHeading level={2}>{title}</AppHeading>
			{description && (
				<AppText tone="muted" className="section-description">
					{description}
				</AppText>
			)}
		</div>
	);
}

export function App() {
	const campPoster = useMediaQuery(desktopPosterMedia)
		? desktopPoster
		: mobilePoster;
	const [rosterCategory, setRosterCategory] = useState<Category>("Стандарт");
	const [activeSection, setActiveSection] = useState("about");
	const navRef = useRef<HTMLElement>(null);
	const [gallery, setGallery] = useState<{
		index: number;
		poster?: typeof campPoster | "live-music.webp";
	} | null>(null);

	useEffect(() => {
		let frame = 0;
		function updateSection() {
			frame = 0;
			let current = "about";
			for (const [id] of sections) {
				const element = document.getElementById(id);
				if (element && element.getBoundingClientRect().top <= 180) current = id;
			}
			if (
				window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 8
			)
				current = "merch";
			setActiveSection(current);
		}
		function scheduleUpdate() {
			if (!frame) frame = requestAnimationFrame(updateSection);
		}
		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		window.addEventListener("resize", scheduleUpdate);
		updateSection();
		return () => {
			window.removeEventListener("scroll", scheduleUpdate);
			window.removeEventListener("resize", scheduleUpdate);
			cancelAnimationFrame(frame);
		};
	}, []);

	useEffect(() => {
		const nav = navRef.current;
		const item = nav?.querySelector<HTMLElement>(`[href="#${activeSection}"]`);
		if (nav && item)
			nav.scrollTo({ left: item.offsetLeft - 12, behavior: "instant" });
	}, [activeSection]);

	return (
		<>
			<a className="skip-link" href="#main">
				Перейти к содержимому
			</a>
			<header className="site-header">
				<div className="header-inner">
					<a className="brand" href="https://glamdance.ru/">
						<img
							src={`${import.meta.env.BASE_URL}logo.svg`}
							alt=""
							width="25"
							height="25"
						/>
						<span>Glamdance</span>
					</a>
					<div className="header-links">
						<a href="https://glamdance.ru/services">Сервисы</a>
						<a href="https://glamdance.ru/tournaments">Турниры</a>
					</div>
					<AppButton
						component="a"
						href={campContacts.organizer.href}
						intent="secondary"
						size="compact"
						leftSection={<IconPhone size={16} />}
					>
						<span>
							Связаться<span className="desktop-word"> с организатором</span>
						</span>
					</AppButton>
				</div>
			</header>
			<main id="main">
				<section className="hero wrap" aria-labelledby="hero-title">
					<div className="hero-copy">
						<AppText kind="overline" tone="accent" className="with-icon">
							<IconSnowflake size={17} />
							Зимние танцевальные сборы
						</AppText>
						<div className="hero-date">
							<IconCalendar size={16} />
							5–7 января 2027<span>Новосибирск</span>
						</div>
						<AppHeading level={1} kind="display" id="hero-title">
							кАллигрАфия
							<br />
							<span className="title-accent">телА</span>
						</AppHeading>
						<AppText kind="lead" tone="muted" className="hero-lead">
							Стандарт, латина и сибирские педагоги. Три дня групповых и
							индивидуальных занятий.
						</AppText>
						<div className="hero-actions">
							<AppButton
								component="a"
								href="#trainers"
								intent="accent"
								size="large"
								rightSection={<IconArrowUpRight size={18} />}
							>
								Выбрать тренера
							</AppButton>
							<AppButton
								component="a"
								href="#about"
								intent="quiet"
								size="large"
								rightSection={<IconArrowDown size={17} />}
							>
								О сборах
							</AppButton>
						</div>
						<AppText kind="compact" tone="muted" className="hero-location">
							<IconMapPin size={17} />
							МЦ «Содружество» · Кропоткина, 119/3
						</AppText>
					</div>
					<div className="hero-visual">
						<img
							className="hero-photo"
							src={imageUrl("hero.webp")}
							alt="Пара танцует на занятии под руководством тренера"
							width="1200"
							height="1200"
							fetchPriority="high"
						/>
					</div>
				</section>
				<div className="section-nav-shell">
					<div className="nav-inner wrap">
						<nav
							ref={navRef}
							className="section-nav"
							aria-label="Разделы сборов"
						>
							{sections.map(([id, label]) => (
								<a
									key={id}
									href={`#${id}`}
									aria-current={activeSection === id ? "location" : undefined}
								>
									{label}
								</a>
							))}
						</nav>
					</div>
				</div>

				<section id="about" className="section wrap about-layout">
					<div className="about-copy">
						<SectionTitle title="Участие в сборах" />
						<div className="about-facts">
							<div>
								<IconCalendar />
								<div>
									<AppText kind="label">5–7 января 2027</AppText>
									<AppText kind="compact" tone="muted">
										Вторник — четверг
									</AppText>
								</div>
							</div>
							<div>
								<IconMapPin />
								<div>
									<AppText kind="label">МЦ «Содружество»</AppText>
									<AppText kind="compact" tone="muted">
										Новосибирск, ул. Кропоткина, 119/3
									</AppText>
								</div>
							</div>
						</div>
						<div className="camp-document-links">
							{campDocuments.map(({ label, url }) => (
								<AppButton
									key={url}
									component="a"
									href={url}
									target="_blank"
									rel="noopener noreferrer"
									intent="secondary"
									rightSection={
										<IconArrowUpRight size={16} aria-hidden="true" />
									}
								>
									{label} (PDF)
								</AppButton>
							))}
						</div>
						<CampPricing />
					</div>
					<figure className="camp-poster-block">
						<a
							className="camp-poster"
							href={imageUrl(campPoster)}
							onClick={(event) => {
								if (
									event.metaKey ||
									event.ctrlKey ||
									event.shiftKey ||
									event.altKey
								)
									return;
								event.preventDefault();
								setGallery({ index: 0, poster: campPoster });
							}}
							aria-label="Открыть афишу сборов"
						>
							<picture>
								<source
									media={desktopPosterMedia}
									srcSet={imageUrl(desktopPoster)}
									width={1600}
									height={900}
								/>
								<img
									src={imageUrl(mobilePoster)}
									alt="Афиша сборов «кАллигрАфия телА»"
									width={900}
									height={1600}
									loading="lazy"
								/>
							</picture>
						</a>
						<AppText component="figcaption" kind="compact" tone="muted">
							Актуальный состав — в разделе <a href="#trainers">«Тренеры»</a>.
						</AppText>
					</figure>
				</section>

				<section id="trainers" className="section section-tinted">
					<div className="wrap">
						<SectionTitle
							title="Ваши проводники в танце"
							description="Для танцоров без участия в сборах или с групповым пакетом на один день доплата за урок составляет 800 ₽ у сибирских и 1 200 ₽ у приглашённых специалистов. При записи эти заявки идут во вторую очередь."
						/>
						<SegmentedControl
							className="category-tabs roster-tabs"
							aria-label="Направление тренеров"
							value={rosterCategory}
							onChange={(value) => setRosterCategory(value as Category)}
							data={categories.map((value) => ({ value, label: value }))}
						/>
						<div className="trainer-grid" aria-live="polite">
							{trainerGroups[rosterCategory].map((trainer) => (
								<article key={trainer.name} className="trainer-card">
									{trainer.image ? (
										<img
											className="trainer-avatar"
											src={imageUrl(trainer.image)}
											alt=""
											width="82"
											height="82"
											loading="lazy"
										/>
									) : (
										<IconUser
											className="trainer-avatar"
											size={82}
											aria-hidden="true"
										/>
									)}
									<AppHeading level={3} kind="card">
										{trainer.name}
									</AppHeading>
									{trainer.details && (
										<AppText kind="compact" tone="muted">
											{trainer.details}
										</AppText>
									)}
									<dl className="trainer-prices">
										<AppText component="dt" kind="compact" tone="muted">
											Индивидуальный урок · 45 мин
										</AppText>
										<AppText component="dd" kind="label">
											{typeof trainer.price === "number" ? (
												rubles(trainer.price)
											) : (
												<>
													<span>{rubles(trainer.price[0])} — соло</span>
													<span>{rubles(trainer.price[1])} — пара</span>
													<span>{rubles(trainer.price[2])} — мини-группа</span>
												</>
											)}
										</AppText>
									</dl>
									<AppButton
										component="a"
										href={campContacts.administrator.href}
										intent="quiet"
										fullWidth
										aria-label={`Записаться: ${trainer.name}`}
									>
										Записаться
									</AppButton>
								</article>
							))}
						</div>
					</div>
				</section>

				<section id="experience" className="section experience-section">
					<div className="wrap">
						<SectionTitle title="Музыка, фото и магазины" />
						<div className="live-event">
							<a
								className="music-poster"
								href={imageUrl("live-music.webp")}
								onClick={(event) => {
									if (
										event.metaKey ||
										event.ctrlKey ||
										event.shiftKey ||
										event.altKey
									)
										return;
									event.preventDefault();
									setGallery({ index: 0, poster: "live-music.webp" });
								}}
								aria-label="Открыть постер вечера живого звука"
							>
								<img
									src={imageUrl("live-music.webp")}
									alt="Постер «кАллигрАфия телА»: вечер живого звука 7 января"
									width="1080"
									height="1080"
									loading="lazy"
								/>
							</a>
							<div>
								<AppText kind="overline" tone="accent">
									7 января
								</AppText>
								<AppHeading level={3} kind="subsection">
									Вечер живого звука
								</AppHeading>
								<AppText tone="muted">
									Танцевальный вечер с живым вокалом
									<br />в МЦ «Содружество».
								</AppText>
							</div>
						</div>
						<div className="service-grid">
							{services.map((service) => (
								<a
									className="service-card"
									href={`https://glamdance.ru/s/${service.slug}`}
									target="_blank"
									rel="noreferrer"
									key={service.slug}
								>
									<div className="service-top">
										<img
											className="service-avatar"
											src={imageUrl(service.avatar)}
											width="56"
											height="56"
											alt={service.name}
											loading="lazy"
										/>
										<IconArrowUpRight size={19} />
									</div>
									<AppHeading level={3} kind="card">
										{service.name}
									</AppHeading>
									<AppText kind="compact" tone="muted">
										{service.category}
									</AppText>
								</a>
							))}
						</div>
					</div>
				</section>

				<section id="stories" className="section wrap">
					<SectionTitle title="Как это было" />
					<div className="story-grid">
						{storyPhotos.map((photo, index) => (
							<a
								className={`story ${index === 0 ? "story-large" : ""} ${index === 5 ? "story-group" : ""}`}
								href={imageUrl(photo.image)}
								key={photo.image}
								aria-label={`Открыть фото: ${photo.caption}`}
								onClick={(event) => {
									if (
										event.metaKey ||
										event.ctrlKey ||
										event.shiftKey ||
										event.altKey
									)
										return;
									event.preventDefault();
									setGallery({ index });
								}}
							>
								<img
									src={imageUrl(photo.image)}
									width={photo.width}
									height={photo.height}
									alt={photo.alt}
									loading="lazy"
								/>
								<div className="story-caption">
									<AppHeading level={3} kind="card" tone="inverse">
										{photo.caption}
									</AppHeading>
								</div>
							</a>
						))}
					</div>
				</section>

				<section id="contacts" className="section wrap contact-section">
					<div className="contact-panel">
						<div>
							<AppHeading level={2}>Запись на сборы</AppHeading>
							<dl className="camp-contacts">
								{Object.values(campContacts).map((contact) => (
									<div key={contact.href}>
										<dt>
											<AppText component="span" kind="label">
												{contact.name}
											</AppText>
											<AppText kind="compact" tone="muted">
												{contact.role}
											</AppText>
										</dt>
										<dd>
											<a className="text-link" href={contact.href}>
												{contact.number}
											</a>
										</dd>
									</div>
								))}
							</dl>
						</div>
						<div className="contact-information">
							<AppText kind="compact" tone="muted">
								<IconCalendar size={16} />
								5–7 января 2027
							</AppText>
							<AppText kind="compact" tone="muted">
								<IconMapPin size={16} />
								МЦ «Содружество»
								<br />
								Новосибирск, ул. Кропоткина, 119/3
							</AppText>
							<a
								className="text-link"
								href="https://2gis.ru/novosibirsk/search/Кропоткина%20119%2F3"
								target="_blank"
								rel="noreferrer"
							>
								Посмотреть на карте <IconArrowUpRight size={16} />
							</a>
						</div>
					</div>
				</section>

				<section
					id="reviews"
					className="section wrap reviews-section"
					aria-labelledby="reviews-title"
				>
					<AppHeading level={2} id="reviews-title">
						Отзывы участников
					</AppHeading>
					<div className="reviews-grid">
						{participantReviews.map((review) => (
							<figure className="review-card" key={review.subject}>
								<AppText kind="label" tone="accent">
									{review.subject}
								</AppText>
								<blockquote>
									<AppText>«{review.text}»</AppText>
								</blockquote>
								<figcaption>
									<AppText kind="label">{review.author}</AppText>
								</figcaption>
							</figure>
						))}
					</div>
				</section>

				<section id="merch" className="section wrap merch-section">
					<SectionTitle title="Мерч сборов" />
					<div className="merch-grid">
						{merch.map((product) => (
							<article className="merch-card" key={product.image}>
								<img
									src={imageUrl(product.image)}
									alt={`${product.name} «кАллигрАфия телА»`}
									width="900"
									height="683"
									loading="lazy"
								/>
								<div className="merch-info">
									<AppHeading level={3} kind="card">
										{product.name}
									</AppHeading>
									<AppText kind="lead" tone="accent">
										{rubles(product.price)}
									</AppText>
									<AppButton
										component="a"
										href={campContacts.organizer.href}
										intent="secondary"
										fullWidth
										aria-label={`Заказать: ${product.name}`}
									>
										Заказать
									</AppButton>
								</div>
							</article>
						))}
					</div>
				</section>
			</main>
			<footer className="wrap site-footer">
				<a className="brand" href="https://glamdance.ru/">
					Glamdance
					<IconArrowUpRight size={16} />
				</a>
				<AppText kind="compact" tone="muted">
					кАллигрАфия телА · Зима 2027
				</AppText>
				<a
					className="back-top"
					href="#main"
					aria-label="Вернуться к началу страницы"
				>
					<IconArrowRight size={20} />
				</a>
			</footer>
			{gallery && (
				<Suspense fallback={null}>
					<MediaLightbox
						open
						close={() => setGallery(null)}
						single={Boolean(gallery.poster)}
						index={gallery.index}
						slides={
							gallery.poster
								? [
										{
											src: imageUrl(gallery.poster),
											alt:
												gallery.poster === "live-music.webp"
													? "Постер вечера живого звука"
													: "Афиша сборов «кАллигрАфия телА»",
										},
									]
								: storyPhotos.map((photo) => ({
										src: imageUrl(photo.image),
										alt: photo.alt,
										width: photo.width,
										height: photo.height,
									}))
						}
					/>
				</Suspense>
			)}
		</>
	);
}
