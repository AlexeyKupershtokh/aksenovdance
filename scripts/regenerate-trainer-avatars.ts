import assert from "node:assert/strict";
import { mkdtempSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { trainerGroups } from "../src/data";

const images = fileURLToPath(new URL("../public/images/", import.meta.url));
const source = join(images, "poster.webp");
const crops = [
	["trainer-0-0.webp", 109, 817, 100],
	["trainer-0-1.webp", 233, 818, 100],
	["trainer-0-5.webp", 722, 817, 100],
	["trainer-0-6.webp", 844, 817, 100],
	["trainer-0-7.webp", 966, 818, 100],
	["trainer-ptashinskaya-romanyuk.webp", 478, 817, 100],
	["trainer-daria-zhukova.webp", 580, 809, 44],
	["trainer-ilya-kornev.webp", 615, 803, 46],
	["trainer-1-0.webp", 109, 1068, 100],
	["trainer-1-1.webp", 232, 1069, 100],
	["trainer-1-2.webp", 356, 1067, 100],
	["trainer-borovskie.webp", 478, 1068, 100],
	["trainer-1-4.webp", 600, 1068, 100],
	["trainer-1-5.webp", 722, 1069, 100],
	["trainer-1-6.webp", 844, 1068, 100],
	["trainer-1-7.webp", 966, 1069, 100],
	["trainer-2-0.webp", 172, 1311, 100],
	["trainer-2-1.webp", 295, 1311, 100],
	["trainer-2-2.webp", 417, 1311, 100],
	["trainer-2-3.webp", 539, 1311, 100],
	["trainer-2-4.webp", 663, 1311, 100],
	["trainer-2-5.webp", 784, 1311, 100],
	["trainer-2-6.webp", 906, 1311, 100],
] as const;

const magick = Bun.which("magick");
assert.ok(magick, "Для перегенерации нужен ImageMagick (команда magick).");

const runMagick = (...args: string[]) => {
	const result = Bun.spawnSync([magick, ...args]);
	assert.ok(result.success, result.stderr.toString());
	return result.stdout.toString();
};

const avatars = [
	...new Set(
		Object.values(trainerGroups)
			.flat()
			.flatMap(({ image }) => (image ? [image] : [])),
	),
].sort();
assert.deepEqual(crops.map(([file]) => file).sort(), avatars);
assert.equal(runMagick("identify", "-format", "%wx%h", source), "1080x1920");

const prepared = mkdtempSync(
	fileURLToPath(new URL("../.trainer-avatars-", import.meta.url)),
);
try {
	for (const [file, x, y, diameter] of crops) {
		const radius = diameter / 2;
		const size = `${diameter}x${diameter}`;
		const output = join(prepared, file);
		// Маска проходит внутри золотой обводки и делает углы прозрачными.
		runMagick(
			source,
			"-crop",
			`${size}+${x - radius}+${y - radius}`,
			"+repage",
			"(",
			"-size",
			size,
			"xc:black",
			"-fill",
			"white",
			"-draw",
			`circle ${radius},${radius} ${radius},0`,
			")",
			"-alpha",
			"off",
			"-compose",
			"CopyOpacity",
			"-composite",
			"-resize",
			"160x160",
			"-strip",
			"-quality",
			"91",
			output,
		);
		assert.equal(
			runMagick(
				output,
				"-format",
				"%wx%h %[fx:p{0,0}.a] %[fx:p{80,80}.a]",
				"info:",
			),
			"160x160 0 1",
			file,
		);
	}
	for (const [file] of crops)
		renameSync(join(prepared, file), join(images, file));
} finally {
	rmSync(prepared, { recursive: true, force: true });
}

console.log(`Пересобрано портретов: ${crops.length}`);
