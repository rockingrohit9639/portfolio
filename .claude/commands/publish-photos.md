---
description: Put my edited photos from the edit list on the gallery, tagged and titled by Claude, with the place I give
---

# Publish photos

Put the photos I edited with the `edit-photo` skill on the gallery page. The edit list and its tool live in the island vault: `bun scripts/photo-edits.ts`, run from `~/personal/island/.app`.

## Steps

1. Run `bun scripts/photo-edits.ts list`. Its `toPublish` lists the edited photos not on the site yet, each with its `edited` R2 key and look. If it is empty, say so and stop.
2. Ask me once where the photos were taken. The R2 folder (like `amsterdam/…`) is a good first guess, so ask me to confirm it. I give the place, never invent it.
3. For each photo, download it with `bun scripts/photo-edits.ts download EDITED_KEY ~/.cache/edit-photo/publish` and Read it. Then pick its **tags** yourself (1-2 per photo, reusing the tags already in `gallery.json` wherever they fit, a new tag only when nothing fits) and write a short plain **title** for what is in the photo, like `canal in autumn light`.
4. Show me a table of every photo: file, title, place, tags. Upload nothing yet. I may change any of it.
5. Only after I say to upload, for each photo:
   - `bun scripts/photos.ts add IN.jpg SLUG`, run from this repo. SLUG is the title in kebab-case, with `-2` if it is taken. It makes webp copies 640, 1280 and 2560 px wide in the public `portfolio` R2 bucket and puts the photo first in `src/data/gallery.json` with its size and a tiny blurred preview.
   - Fill in its entry in `src/data/gallery.json`: `title`, `place` and `tags`. Everything lowercase.
   - Mark it on the edit list: `bun scripts/photo-edits.ts published ORIGINAL_KEY SLUG`.
6. Run `bun run build` and check it passes.
7. Ask whether to commit and push. Do neither without my yes.

## Rules

- All text on the site is lowercase, titles and places too.
- The place becomes a filter button on the gallery, so spell the same place the same way every time. Look at the places already in `gallery.json`.
- The full-size final stays in the private `photos` bucket. The site only gets the webp copies.
- `.env` in this repo holds the `portfolio` bucket's R2 keys (`R2_ENDPOINT`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`). Never commit it.
