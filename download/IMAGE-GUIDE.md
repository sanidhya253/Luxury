# IMAGE MANAGEMENT GUIDE — Maison Beauté

This guide shows you exactly how to control which photos appear where on your website.

---

## THE 3 THINGS YOU NEED TO EDIT

You only ever edit ONE file to manage all your images:

### `src/lib/images.js`

That's it. Everything else is automatic.

---

## YOUR FOLDERS

```
main/    ← Personal photos of the artist (portraits, branding)
work/    ← Makeup work photos (bridal, party, editorial, etc.)
```

Drop your photos into these folders. The website finds them automatically.

**You don't need to use ALL your photos.** You can have 100 photos in a folder and only show 5 on the website. This guide shows you how.

---

## 1. CHOOSE YOUR HERO PORTRAIT (Homepage)

The hero is the large portrait on the homepage next to "Beauty, in its most beautiful form."

Open `src/lib/images.js` and find `mainImageMeta`. Add the filename of the photo you want:

```js
export const mainImageMeta = {
  '1.jpg': { role: 'hero', caption: 'The artist' },
}
```

- `'1.jpg'` = the filename of your chosen photo in the `main/` folder
- `role: 'hero'` = this photo shows on the homepage
- `caption` = shown as a small label (optional)

**If you don't set this**, the first photo alphabetically is used.

---

## 2. CHOOSE YOUR ABOUT PORTRAIT

The About section shows a second portrait next to "The art behind the beauty."

```js
export const mainImageMeta = {
  '1.jpg': { role: 'hero', caption: 'The artist' },
  '2.jpg': { role: 'about', caption: 'Behind the brush' },
}
```

- `role: 'about'` = this photo shows in the About section

**If you don't set this**, the second photo alphabetically is used (or the hero photo if you only have one).

---

## 3. CHOOSE PHOTOS FOR "DEFINED BY DETAILS"

This is the editorial section between Services and Booking. You can use photos from **both** `main/` and `work/` folders here.

Find `curatedEditorial` in `src/lib/images.js`:

```js
export const curatedEditorial = [
  { file: '1.jpg', caption: 'The artist in studio' },
  { file: 'ig_tamannnah_xxx_001.jpg', caption: 'Soft morning light' },
  { file: 'bridal-01.jpg', caption: 'Ivory lace & rose-gold glow' },
]
```

- `file` = the exact filename (from either `main/` or `work/`)
- `caption` = the editorial caption shown below the image

**If you leave this empty**, the section auto-fills with your first work photos.

---

## 4. CATEGORIZE YOUR WORK PHOTOS (Portfolio Gallery)

The portfolio gallery has filters: All Work, Bridal, Engagement, Reception, Party, Glam, Natural.

Find `workImageMeta` in `src/lib/images.js`:

```js
export const workImageMeta = {
  'bridal-001.jpg': { category: 'bridal', featured: true, caption: 'Ivory lace & rose-gold glow' },
  'party-01.jpg': { category: 'party', caption: 'Midnight champagne shimmer' },
  'glam-01.jpg': { category: 'glam', caption: 'Bold & sculpted' },
}
```

### Available categories:
| Key          | Filter label       |
|--------------|-------------------|
| `bridal`     | Bridal            |
| `engagement` | Engagement        |
| `reception`  | Reception         |
| `party`      | Party             |
| `glam`       | Glam              |
| `natural`    | Natural Beauty    |

### Per-photo options:
- `category` — one of the keys above
- `featured: true` — shows a "Featured" badge, sorts first
- `order: 1` — lower numbers appear earlier (optional)
- `caption` — editorial caption in lightbox + hover

**Photos with no category** still appear under "All Work."

---

## 5. CONTROL WHICH PHOTOS APPEAR IN THE PORTFOLIO

If you have 50 photos in `work/` but only want to show 10 on the website, you have two options:

### Option A: Only keep the ones you want in the folder
Delete the others from `work/`. Simple.

### Option B: Keep all photos, but only categorize the good ones
Leave the ones you don't want uncategorized. They'll still show under "All Work," but if you only categorize your best 10, the category filters will only show those.

**For the cleanest result, use Option A** — only keep your best work in the `work/` folder.

---

## COMPLETE EXAMPLE

Here's a fully configured `src/lib/images.js` for reference:

```js
export const workImageMeta = {
  'bridal-01.jpg': { category: 'bridal', featured: true, caption: 'Ivory lace & rose-gold glow' },
  'bridal-02.jpg': { category: 'bridal', caption: 'Soft luminous bridal finish' },
  'engagement-01.jpg': { category: 'engagement', caption: 'Romantic radiance' },
  'party-01.jpg': { category: 'party', caption: 'Midnight champagne shimmer' },
  'glam-01.jpg': { category: 'glam', featured: true, caption: 'Bold & sculpted' },
  'natural-01.jpg': { category: 'natural', caption: 'Effortless & refined' },
}

export const mainImageMeta = {
  '1.jpg': { role: 'hero', caption: 'The artist' },
  '2.jpg': { role: 'about', caption: 'Behind the brush' },
}

export const curatedEditorial = [
  { file: '1.jpg', caption: 'The artist in studio' },
  { file: '2.jpg', caption: 'A quiet moment' },
  { file: 'bridal-01.jpg', caption: 'Ivory lace & rose-gold glow' },
]
```

---

## QUICK START CHECKLIST

1. ✅ Pick 1 photo for the hero → set `role: 'hero'` in `mainImageMeta`
2. ✅ Pick 1 photo for about → set `role: 'about'` in `mainImageMeta`
3. ✅ Pick 3 photos for "Defined by details" → list them in `curatedEditorial`
4. ✅ Categorize your work photos → add entries to `workImageMeta`
5. ✅ Run `npm run dev` to preview
6. ✅ Run `npm run build` when ready to deploy

---

## TROUBLESHOOTING

**"My image isn't showing"**
- Check the filename matches EXACTLY (including extension, case-insensitive)
- Make sure the file is in the right folder (`main/` or `work/`)
- Restart the dev server: `Ctrl+C` then `npm run dev`

**"Too many photos showing"**
- Remove unwanted photos from the folder, OR
- Only categorize the ones you want (uncategorized ones still show under "All Work")

**"The website has gaps"**
- Make sure you have at least 1 photo in `main/` (for hero + about)
- Make sure you have at least 3 photos in `work/` (for the portfolio to look full)
- Add 3 entries to `curatedEditorial` (for the "Defined by details" section)

**"I want to change which photo shows where"**
- Just edit `src/lib/images.js` — the changes take effect immediately in dev mode
