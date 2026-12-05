import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import {
	categories,
	groupPackages,
	groupPricePeriods,
	merch,
	participantReviews,
	services,
	storyPhotos,
	trainerGroups,
} from "./data";

describe("данные лендинга", () => {
	test("риск пропуска или дублирования файлов галереи: шесть разных доступных фотографий", () => {
		expect(storyPhotos).toHaveLength(6);
		expect(new Set(storyPhotos.map((photo) => photo.image)).size).toBe(6);
		for (const photo of storyPhotos)
			expect(
				existsSync(new URL(`../public/images/${photo.image}`, import.meta.url)),
			).toBe(true);
	});
	test("риск пропуска или дублирования педагога: 33 уникальные карточки, категории и существующие портреты", () => {
		const trainers = categories.flatMap((category) => trainerGroups[category]);
		expect(trainers).toHaveLength(33);
		expect(new Set(trainers.map((trainer) => trainer.name)).size).toBe(33);
		expect(
			categories.map((category) => trainerGroups[category].length),
		).toEqual([9, 9, 1, 10, 4]);
		for (const trainer of trainers) {
			if (trainer.image)
				expect(
					existsSync(
						new URL(`../public/images/${trainer.image}`, import.meta.url),
					),
				).toBe(true);
		}
	});

	test("риск раздельных аватарок на карточках участников одной пары", () => {
		for (const [category, names, file] of [
			[
				"Стандарт",
				["Егор Романюк", "Анастасия Пташинская"],
				"trainer-ptashinskaya-romanyuk.webp",
			],
			[
				"Латина",
				["Андрей Боровский", "Илья Боровский"],
				"trainer-borovskie.webp",
			],
		] as const) {
			expect(
				names.map(
					(name) =>
						trainerGroups[category].find((trainer) => trainer.name === name)
							?.image,
				),
			).toEqual([file, file]);
		}
	});

	test("риск перестановки цен в таблицах и потери отдельных тарифов хореографии", () => {
		const december = groupPricePeriods.indexOf("До 31.12.2026");
		expect(groupPackages.map((program) => program.prices[december])).toEqual([
			[13900, 10900, 5900],
			[11900, 8900, 5000],
		]);
		expect(
			trainerGroups.Латина.find(({ name }) => name === "Андрей Боровский")
				?.price,
		).toBe(8500);
		expect(
			trainerGroups.Латина.find(({ name }) => name === "Илья Боровский")?.price,
		).toBe(6800);
		expect(
			trainerGroups.Сибирские.find(({ name }) => name === "Ирина Дробышева")
				?.price,
		).toEqual([2200, 2600, 4000]);
	});

	test("риск неверной подписи или фамилии в подписях отзывов", () => {
		expect(participantReviews.map(({ author }) => author)).toEqual([
			"Наталья",
			"Елена",
			"Олеся",
			"Юлия",
			"Александр",
			"Лора",
		]);
		expect(
			participantReviews.find(({ author }) => author === "Лора")?.paragraphs,
		).toHaveLength(3);
	});
	test("риск неполных карточек сервисов и мерча", () => {
		expect(new Set(services.map((service) => service.slug)).size).toBe(5);
		for (const service of services)
			expect(
				existsSync(
					new URL(`../public/images/${service.avatar}`, import.meta.url),
				),
			).toBe(true);
		expect(merch.map((product) => product.name)).toEqual([
			"Шопер",
			"Спортивная сумка",
			"Рюкзак",
		]);
		for (const product of merch)
			expect(
				existsSync(
					new URL(`../public/images/${product.image}`, import.meta.url),
				),
			).toBe(true);
	});
});
