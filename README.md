# AO Tech Solutions website

Static site, no build step, no frameworks. Open `index.html` directly or host the folder as is.

## Files
- `index.html`: markup. Most text is injected from `data.js` via `data-k="key"` attributes; lists (services, capabilities, portfolio) are rendered by `app.js`.
- `style.css`: all styles. Brand tokens in `:root`.
- `app.js`: language switch, rendering, hash-routed project pages (`#work/<id>`), scroll story, scroll reveals, hero pointer effects, contact form (FormSubmit AJAX to the company email).
- `data.js`: ALL content. Every text is `["English","العربية"]`. Portfolio items are in `PR`.
- `assets/logo.png` (transparent PNG), `assets/ao-cafe-poster.jpg`, `videos/ao-cafe-restaurant.mp4`.

## Rules to keep
- Bilingual: English (LTR) and Modern Standard Arabic (RTL), toggled live. Use logical CSS properties (`margin-inline`, `inset-inline-start`), never hard-code left/right for layout. Do not use letter-spacing (breaks Arabic joining).
- New copy must be added to `data.js` in both languages.
- Respect `prefers-reduced-motion`.
- Single font family: Readex Pro (supports Arabic and Latin).
- Hosting limits: max 25 MiB per file on Cloudflare Pages, so keep videos compressed (H.264 MP4) or use `yt:"ID"`.
- Keep it dependency-free (plain HTML/CSS/JS).

## Brand
Colors from the logo: deep `#4f0a21`, wine `#7b1433`, crimson `#a31f45`, paper `#fbf8f7`. Motif: the rising arrow (hero trace line, story chart).

## Page order
Hero, marquee, scroll-driven product story (sticky, 4 steps), About, Services, Odoo explainer, AO POS band, Who we serve, Work (portfolio), Contact (info + form).

## Ideas to improve
- Replace the illustrated panes in the product story with real AO POS screenshots.
- Add a real hero product shot, client logos and testimonials when available.
- More portfolio items with their own videos (copy a block in `PR`).
