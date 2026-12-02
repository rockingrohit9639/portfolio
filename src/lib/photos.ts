export interface Photo {
	slug: string;
	title: string;
	place: string;
	trip: string;
	date: string;
	tags: string[];
	width: number;
	height: number;
}

export const PHOTOS_URL = "https://photos.imrohitsaini.com";
export const WIDTHS = [640, 1280, 2560];

/** The address of a gallery photo at one of its widths. */
export const photoUrl = (slug: string, width: number) =>
	`${PHOTOS_URL}/gallery/${slug}-${width}.webp`;

/** Every width of a gallery photo, for an img srcset. */
export const srcset = (slug: string) =>
	WIDTHS.map((width) => `${photoUrl(slug, width)} ${width}w`).join(", ");
