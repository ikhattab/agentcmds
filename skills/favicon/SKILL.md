---
name: favicon
description: "Generate a complete favicon set and web manifest from one source image."
disable-model-invocation: true
metadata:
  title: "Generate Favicons"
  category: upkeep
  safety: broad
---

# Generate Favicons

Generate a complete favicon set, web manifest, and `<head>` tags from one source image.

Source image: `$ARGUMENTS`. If that is empty or still reads `$ARGUMENTS`, use the path the user typed after the command; if there is none, ask for it before proceeding. `[SRC]` below means this path. Best results come from a square SVG or a PNG of at least 512×512.

## Steps

1. **Check prerequisites**: run `which magick` to verify ImageMagick v7+ is installed. If missing: `brew install imagemagick` (macOS) or `sudo apt install imagemagick` (Linux).

2. **Validate**: confirm `[SRC]` exists and is PNG/JPG/SVG/WEBP/GIF. Warn if a raster source is smaller than 512×512 or not square. Note if SVG (copy as `favicon.svg` later).

3. **Find static dir**: check for existing favicon files first. Otherwise detect the frontend JS/TS framework:
   - Next.js, Astro, Vite, CRA, Vue CLI, Nuxt, Angular 17+ → `public/`
   - Gatsby, SvelteKit → `static/`
   - Older Angular → `src/assets/`
   - Static HTML → same dir as `index.html`

4. **Get app name**: from existing `site.webmanifest`, `package.json`, or directory name. Title-case it.

5. **Plan and confirm**: present static dir, app name, and file list (including any overwrites). Reply **go** to proceed, or tell me what to change.

6. **Generate files** (replace `[DIR]` with the static dir and `[SRC]` with the source image). `-background none` must come **before** the input so SVG and transparent sources keep their transparency; `-density` keeps SVG rasterization sharp:

```bash
magick -background none -density 384 "[SRC]" \( -clone 0 -resize 16x16 \) \( -clone 0 -resize 32x32 \) \( -clone 0 -resize 48x48 \) -delete 0 [DIR]/favicon.ico
magick -background none -density 384 "[SRC]" -resize 96x96 [DIR]/favicon-96x96.png
magick -background none -density 384 "[SRC]" -resize 180x180 [DIR]/apple-touch-icon.png
magick -background none -density 384 "[SRC]" -resize 192x192 [DIR]/web-app-manifest-192x192.png
magick -background none -density 384 "[SRC]" -resize 512x512 [DIR]/web-app-manifest-512x512.png
```

If source is SVG: `cp "[SRC]" [DIR]/favicon.svg`. Suggest (don't add unasked) a dark-mode variant inside the SVG: `<style>@media (prefers-color-scheme: dark) { path { fill: #fff } }</style>`.

7. **Create/update `site.webmanifest`** with app name and icon paths. Preserve existing `theme_color`/`background_color`/`display` if updating. Set `"purpose": "maskable"` on the 512 icon only if the artwork has ~10% padding on every side; otherwise leave `purpose` unset so Android doesn't crop the logo.

8. **Update HTML `<head>`** (omit svg line if source wasn't SVG):

```html
<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="shortcut icon" href="/favicon.ico" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<meta name="apple-mobile-web-app-title" content="[APP_NAME]" />
<link rel="manifest" href="/site.webmanifest" />
```

For Next.js App Router, update `metadata.icons` in the root layout instead.

## Safety

- Before generating: report static directory, app name, and **files that would be created or overwritten** (existing favicons, `site.webmanifest`, HTML head / layout).
- **Wait for explicit approval** before overwriting existing favicon assets or manifest files.
- Never run `git commit` or `git push` unless the user explicitly asks.

## Output

Project type, static dir, files generated, app name used, and files overwritten.
