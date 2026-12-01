# ✨ Living ASCII Studio

Turn any image into **living, animated, colourful ASCII art** — right in your browser.
No install, no build step, no dependencies, and your images never leave your device.

**Live demo:** https://nanabytz.github.io/living-ascii-studio/ *(available once you enable GitHub Pages, see below)*

## Features

- Upload an image or drag and drop it onto the canvas
- 6 motion styles: Wave, Ripple, Swirl, Glitch, Digital rain, Shimmer
- 5 colour modes: Original (boosted), Rainbow flow, Neon pulse, Matrix green, Mono
- 5 character sets: Classic, Code, Blocks, Dots, Binary
- Interactive: move your cursor or finger over the art to disturb it
- Sliders for detail, speed, motion strength and contrast, plus Invert
- Save the current frame as a PNG, or copy it as plain-text ASCII
- Respects `prefers-reduced-motion` (starts paused)
- Works offline: plain HTML, CSS and JavaScript

## Run it locally

```bash
git clone https://github.com/nanabytz/living-ascii-studio.git
cd living-ascii-studio
```

Then either open `index.html` in your browser, or serve it:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deploy for everyone (GitHub Pages)

1. Push the repo to GitHub (steps below).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then pick `main` and `/ (root)`, and save.
4. After a minute your site is live at `https://<your-username>.github.io/living-ascii-studio/`.

## Push to GitHub

Create an empty repository named `living-ascii-studio` on GitHub (no README or licence), then:

```bash
git init
git add .
git commit -m "Initial commit: Living ASCII Studio"
git branch -M main
git remote add origin https://github.com/nanabytz/living-ascii-studio.git
git push -u origin main
```

## Project structure

```
living-ascii-studio/
├── index.html     # page markup and controls
├── css/style.css  # layout and light/dark theme
├── js/app.js      # image sampling, animation and rendering
├── LICENSE        # MIT
└── README.md
```

## How it works

1. The image is shrunk to a grid of `cols × rows` cells (one cell per character).
2. Each frame, every cell samples a pixel, shifted by the active motion mode.
3. Brightness picks the character from the chosen set; the pixel colour (or a time-based palette) colours it.
4. Everything is drawn on a `<canvas>` at about 30 fps.

## Customise

- **New character set:** add an entry to `RAMPS` in `js/app.js` (dark to light) and a matching `<option>` in `index.html`.
- **New motion mode:** add a branch in the `draw()` loop that changes `sx`/`sy` (sample position), `m` (brightness multiplier) or `bo` (brightness boost), then add it to the Motion `<select>`.
- **New colour mode:** add a branch where the fill colour `f` is chosen.

## Contributing

Issues and pull requests are welcome. Ideas: webcam input, GIF/video export, more motion modes, colour palettes, keyboard shortcuts.

## License

[MIT](LICENSE)
