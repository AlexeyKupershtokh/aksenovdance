# кАллигрАфия телА

Лендинг зимних танцевальных сборов 5–7 января 2027 года в Новосибирске. Vite 8, React 19, Mantine 9. Оформление, локальные шрифты и semantic UI-компоненты перенесены из Glamdance.

Сайт: https://alexeykupershtokh.github.io/aksenovdance/

## Запуск

Требуется Bun 1.4.3 или новее.

```sh
bun install
bun run dev
```

Открыть http://127.0.0.1:4173/aksenovdance/.

## Проверки

```sh
bun run lint
bun run validate
bun run test:unit
bun --bun node_modules/@playwright/test/cli.js install chromium
bun run test:e2e
```

Полный E2E запускает Chromium на 1440, 390 и 360 px. Риски и причина выбора E2E описаны в `e2e/landing.spec.ts`: реальные клики, загрузка изображений и шрифтов, геометрия и липкая навигация не проверяются только unit-тестами.

## Данные и публикация

- `src/data.ts` — состав тренеров, цены и ссылки на документы сборов, аватары и ссылки сервисов, тексты отзывов, товары мерча.
- `public/images/` — локальные фотографии, горизонтальная и вертикальная афиши сборов, постер живого звука и фотографии мерча.
- Аватары взяты из опубликованных профилей Glamdance через Imagor и сохранены локально в WebP.
- Сайт статический. Телефоны записи на индивидуальные уроки и заказа мерча указаны на сайте.
- `.github/workflows/pages.yml` проверяет код и Chromium перед публикацией. Base: `/aksenovdance/`.
- Метаданные, robots.txt и sitemap.xml настроены для публичной индексации.

Сервисы: [Алексей Куперштох](https://glamdance.ru/s/akupershtokh), [svetlana_fotolifes](https://glamdance.ru/s/svetlana_fotolifes), [Dance ICON](https://glamdance.ru/s/danceicon_dw), [Танцевальный Бутик](https://glamdance.ru/s/dance_boutique), [Ольга Устинова-Занкина](https://glamdance.ru/s/olga_ustinova_zankina).

## Портреты тренеров

Для повторной генерации нужны Bun и ImageMagick 7 (команда `magick`).

```sh
bun scripts/regenerate-trainer-avatars.ts
```

Скрипт берёт более крупные портреты из исходника `public/images/poster.webp` (1080 × 1920), вырезает область внутри обводки и сохраняет WebP 160 × 160. Для другой афиши обновите координаты кропов в скрипте и имена файлов в `src/data.ts`.
