import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { type Photo, WIDTHS } from "../src/lib/photos";

const MANIFEST = "src/data/gallery.json";

const r2 = new Bun.S3Client({
	endpoint: process.env.R2_ENDPOINT,
	bucket: process.env.R2_BUCKET,
	accessKeyId: process.env.R2_ACCESS_KEY_ID,
	secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
});

const [command, ...args] = process.argv.slice(2);
const photos: Photo[] = JSON.parse(readFileSync(MANIFEST, "utf8"));

const commands: Record<string, () => Promise<unknown>> = {
	/** Uploads a photo at every gallery width and puts it first in the manifest, keeping the details it already has. */
	add: async () => {
		const [file, slug] = args;
		let size = { width: 0, height: 0 };
		for (const width of WIDTHS) {
			const { data, info } = await sharp(file)
				.rotate()
				.resize({ width, withoutEnlargement: true })
				.webp({ quality: 82 })
				.toBuffer({ resolveWithObject: true });
			await r2.write(`gallery/${slug}-${width}.webp`, data, {
				type: "image/webp",
			});
			size = { width: info.width, height: info.height };
		}
		const tiny = await sharp(file)
			.rotate()
			.resize(16, 16, { fit: "inside" })
			.webp({ quality: 40 })
			.toBuffer();
		const blur = `data:image/webp;base64,${tiny.toString("base64")}`;
		const known = photos.find((photo) => photo.slug === slug);
		const photo = {
			slug,
			title: "",
			place: "",
			date: "",
			tags: [],
			...known,
			...size,
			blur,
		};
		writeFileSync(
			MANIFEST,
			`${JSON.stringify([photo, ...photos.filter((p) => p !== known)], null, "\t")}\n`,
		);
		console.log(`gallery/${slug} ${size.width}x${size.height}`);
	},
	/** Deletes a photo's files from R2 and takes it out of the manifest. */
	remove: async () => {
		const [slug] = args;
		for (const size of WIDTHS) {
			await r2.delete(`gallery/${slug}-${size}.webp`);
		}
		writeFileSync(
			MANIFEST,
			`${JSON.stringify(
				photos.filter((photo) => photo.slug !== slug),
				null,
				"\t",
			)}\n`,
		);
		console.log(`removed ${slug}`);
	},
};

if (!commands[command]) {
	console.error("bun scripts/photos.ts add PHOTO SLUG | remove SLUG");
	process.exit(1);
}
await commands[command]();
