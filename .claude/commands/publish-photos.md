---
description: Put my edited photos from the edit list on the gallery, with the title and place I give for each
---

# Publish photos

Put the photos I edited with the `edit-photo` skill on the gallery page. The edit list and its tool live in the island vault: `bun scripts/photo-edits.ts`, run from `~/personal/island/.app`.

## Steps

1. Run `bun scripts/photo-edits.ts list`. Its `toPublish` lists the edited photos not on the site yet, each with its `edited` R2 key and look. If it is empty, say so and stop.
2. For each photo, one at a time:
   - Download it with `bun scripts/photo-edits.ts download EDITED_KEY ~/.cache/edit-photo/publish` and Read it, so you know what you are asking about.
   - Ask me for the **title**, the **place**, the **trip** and the **date** (month and year is enough). I give these. Never invent them. Also suggest 1-2 tags from the fixed set `nature`, `urban`, `abstract`, `mountains`, `misc` and let me confirm.
   - Upload it to the gallery: `bun scripts/photos.ts add IN.jpg SLUG`, run from this repo. SLUG is the title in kebab-case, with `-2` if it is taken. It makes webp copies 640, 1280 and 2560 px wide in the public `portfolio` R2 bucket and puts the photo first in `src/data/gallery.json` with its size.
   - Fill in its entry in `src/data/gallery.json`: `title`, `place`, `trip` (like `amsterdam nov 2026`), `date` (like `november 2026`) and `tags` from the fixed set. Everything lowercase.
   - Mark it on the edit list: `bun scripts/photo-edits.ts published ORIGINAL_KEY SLUG`.
3. Run `bun run build` and check it passes.
4. Show a summary: slug, title, place, trip, date.
5. Ask whether to commit and push. Do neither without my yes.

## Rules

- All text on the site is lowercase, titles and places too.
- The place becomes a filter button on the gallery, so spell the same place the same way every time. Look at the places already in `gallery.json`.
- The full-size final stays in the private `photos` bucket. The site only gets the webp copies.
- `.env` in this repo holds the `portfolio` bucket's R2 keys (`R2_ENDPOINT`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`). Never commit it.
