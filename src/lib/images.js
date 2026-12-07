/**
 * ============================================================================
 * CENTRALIZED IMAGE MANAGEMENT SYSTEM
 * ============================================================================
 *
 * This module automatically discovers supported image files inside the
 * `/main/` and `/work/` directories at the project root using Vite's
 * `import.meta.glob` (eager URL imports).
 *
 * WORKFLOW:
 *   1. Drop new personal photographs into /main/
 *   2. Drop new client / makeup work photographs into /work/
 *   3. Rebuild & redeploy (`npm run build` then redeploy).
 *   4. All new photographs are automatically available on the website.
 *
 * SUPPORTED FORMATS: jpg, jpeg, png, webp, avif
 *
 * CATEGORISATION:
 *   Categories are NOT guessed from filenames or image content.
 *   To categorise a work image, add an entry to `workImageMeta` below using
 *   the image's filename (case-insensitive) as the key.
 *
 *   Available categories: 'bridal' | 'engagement' | 'reception' |
 *                         'party' | 'glam' | 'natural'
 *
 *   Uncategorised images still appear under "All Work".
 *
 * FEATURED / ORDERING:
 *   - Set `featured: true` to mark an image as featured.
 *   - Set `order: <number>` to control sort order (lower = earlier).
 *   - Set `caption: '...'` for an editorial caption shown in the lightbox.
 *
 * This is a static build-time discovery system. Adding files to /main/ or
 * /work/ requires a rebuild before they appear on a deployed site.
 * ============================================================================
 */

// ---------- Category metadata for /work/ images ----------
// Edit this map to categorise, feature, caption and order your work images.
// Key = exact filename (case-insensitive, including extension).
// Example:
//   'bridal-001.jpg': { category: 'bridal', featured: true, caption: 'Ivory lace & rose-gold glow' },
//   'party-summer.png': { category: 'party', order: 2, caption: 'Midnight champagne shimmer' },
export const workImageMeta = {
  // ── Add your image metadata here ──────────────────────────────────────
  // The website works perfectly with this map empty — every discovered
  // image simply appears under "All Work" until you categorise it.
  //
  // Example:
  //   'bridal-001.jpg': { category: 'bridal', featured: true, caption: 'Ivory lace & rose-gold glow' },
  //   'party-summer.png': { category: 'party', order: 2, caption: 'Midnight champagne shimmer' },
}

// ---------- Featured / caption metadata for /main/ images ----------
// Personal portraits. Use this to pick a hero portrait, about portrait, etc.
// Key = exact filename (case-insensitive).
// Example:
//   'portrait-studio-01.jpg': { role: 'hero', caption: 'In the studio' },
//   'portrait-natural-02.png': { role: 'about', caption: 'Behind the brush' },
export const mainImageMeta = {
  // ── Add your image metadata here ──────────────────────────────────────
  // The website uses the first image in /main/ as the hero portrait by
  // default. To choose a specific one, assign role: 'hero'.
  // To choose the about-section portrait, assign role: 'about'.
  //
  // Example:
  //   '1.jpg': { role: 'hero', caption: 'In the studio' },
  //   '2.jpg': { role: 'about', caption: 'Behind the brush' },
}

// ---------- Curated selection for "DEFINED BY DETAILS" section ----------
// List specific filenames (from /main/ OR /work/) to display in the
// "Defined by Details" editorial section. This lets you hand-pick the
// strongest images regardless of which folder they're in.
//
// Leave the array EMPTY to auto-select (featured work images, or first
// 6 work images). Add filenames to take full control.
//
// Example:
//   export const curatedEditorial = [
//     { file: '1.jpg', caption: 'The artist' },
//     { file: 'ig_tamannnah_xxx_001.jpg', caption: 'Soft morning light' },
//     { file: 'bridal-01.jpg', caption: 'Ivory lace & rose-gold glow' },
//   ]
export const curatedEditorial = [
  // ── Add your curated image filenames here ─────────────────────────────
  // { file: '1.jpg', caption: 'The artist' },
  // { file: '2.jpg', caption: 'Behind the brush' },
]

// ---------- Category registry (only configured categories are shown) ----------
export const CATEGORY_LABELS = {
  bridal: 'Bridal',
  engagement: 'Engagement',
  reception: 'Reception',
  party: 'Party',
  glam: 'Glam',
  natural: 'Natural Beauty',
}

// ============================================================================
//  Static discovery — do not edit below unless you know what you are doing
// ============================================================================

// Vite resolves these globs at build time. Eager URL imports give us a
// ready-to-use URL string per file. Files are looked up relative to this
// module's location (src/lib/), so `../../main/` reaches the project root.
// NOTE: import.meta.glob requires literal string patterns (no interpolation).
// Supported formats: jpg, jpeg, png, webp, avif.
const mainModules = import.meta.glob('../../main/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const workModules = import.meta.glob('../../work/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Also support nested folders one level deep (e.g. /work/bridal/...).
const workNestedModules = import.meta.glob('../../work/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const mainNestedModules = import.meta.glob('../../main/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** Normalise a glob key like '/main/hero.jpg' -> 'hero.jpg' */
function filenameFromGlobKey(key) {
  const clean = key.replace(/^\/+/, '').replace(/^\.\.?\//, '')
  const parts = clean.split('/')
  return parts[parts.length - 1]
}

/** Case-insensitive lookup in a meta map */
function findMeta(metaMap, filename) {
  if (!filename) return undefined
  const lower = filename.toLowerCase()
  for (const key of Object.keys(metaMap)) {
    if (key.toLowerCase() === lower) return metaMap[key]
  }
  return undefined
}

/**
 * Build a sorted image list from a glob module map + meta map.
 * Returns: [{ src, filename, category, featured, order, caption }]
 */
function buildImageList(modules, metaMap, defaultCategory) {
  const list = Object.entries(modules).map(([key, url]) => {
    const filename = filenameFromGlobKey(key)
    const meta = findMeta(metaMap, filename) || {}
    return {
      src: url,
      filename,
      category: meta.category || defaultCategory || null,
      featured: Boolean(meta.featured),
      order: typeof meta.order === 'number' ? meta.order : 9999,
      caption: meta.caption || '',
      role: meta.role || null,
    }
  })

  // Stable sort: featured first, then by explicit order, then by filename
  list.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    if (a.order !== b.order) return a.order - b.order
    return a.filename.localeCompare(b.filename, undefined, { numeric: true })
  })

  return list
}

// Merge flat + nested globs
const allMainModules = { ...mainModules, ...mainNestedModules }
const allWorkModules = { ...workModules, ...workNestedModules }

export const mainImages = buildImageList(allMainModules, mainImageMeta, null)
export const workImages = buildImageList(allWorkModules, workImageMeta, null)

// Work images grouped by category (only categories that have ≥1 image)
export const workCategories = Object.keys(CATEGORY_LABELS).filter((cat) =>
  workImages.some((img) => img.category === cat)
)

// Featured work images (or all if none flagged featured)
export const featuredWorkImages = workImages.filter((i) => i.featured)
export const showcaseWorkImages =
  featuredWorkImages.length >= 3 ? featuredWorkImages : workImages.slice(0, 6)

// Convenience: pick a hero portrait from /main/, or null
export const heroPortrait = mainImages.find((i) => i.role === 'hero') || mainImages[0] || null
export const aboutPortrait =
  mainImages.find((i) => i.role === 'about') || mainImages[1] || mainImages[0] || null

// ---------- Resolve curated editorial selection for "DEFINED BY DETAILS" ----------
// Looks up each filename in both mainImages and workImages (case-insensitive).
// Falls back to featured work images / first work images if the list is empty
// or if no filenames match.
function resolveCuratedEditorial() {
  if (!curatedEditorial || curatedEditorial.length === 0) {
    // Auto-select: featured work images, or first 6 work images
    return showcaseWorkImages
  }
  const allImages = [...mainImages, ...workImages]
  const resolved = []
  curatedEditorial.forEach((entry) => {
    const lower = entry.file.toLowerCase()
    const found = allImages.find((img) => img.filename.toLowerCase() === lower)
    if (found) {
      resolved.push({
        ...found,
        caption: entry.caption || found.caption || '',
      })
    }
  })
  // If nothing matched, fall back to auto-select
  return resolved.length > 0 ? resolved : showcaseWorkImages
}

export const editorialSelection = resolveCuratedEditorial()

// Total counts (for debugging / display)
export const imageCounts = {
  main: mainImages.length,
  work: workImages.length,
}

export const hasAnyImages = mainImages.length > 0 || workImages.length > 0
export const hasMainImages = mainImages.length > 0
export const hasWorkImages = workImages.length > 0
export const hasEditorialImages = editorialSelection.length > 0
