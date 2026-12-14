# Capture and compare

`capture.mjs` is a Playwright driver for the two [documented builds](../media/COMMITS.md) of The Hollow Siege. Game source and builds are separate. To use another project, adapt `capture()` to its ready signals, actions, map coordinates and states. The `compare` command can use existing PNGs.

## Setup

Use a recent Node.js release. From the repository root install the browser driver.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

Alternatively set `PLAYWRIGHT_ROOT` to a directory containing `node_modules/playwright`. If using a custom browser cache, set `PLAYWRIGHT_BROWSERS_PATH` consistently during installation and capture.

## Capture

Start both production previews. Pass their base URLs through the environment or as arguments. The following shell examples assume `BEFORE_URL` and `AFTER_URL` are set. Use a fresh output directory to avoid overwriting selected shots.

```sh
node tools/capture.mjs before .work/shots "$BEFORE_URL"
node tools/capture.mjs after .work/shots "$AFTER_URL"
node tools/capture.mjs compare .work/shots
```

Each visit uses a fresh 1920 × 1080 Chromium page at 1×. It saves the menu, calls wave one with two towers built, samples the HUD, then pauses. Watch for browser errors and review every frame. Timing depends on rendering speed.

## Choose from a sequence

Pass increasing delays in milliseconds from the start of sampling, after the wave call and any narration dismissal. These were the review sequences for the published pair.

```sh
node tools/capture.mjs before .work/review "$BEFORE_URL" 7800 8700 9400 10100 11000
node tools/capture.mjs after .work/review "$AFTER_URL" 7800 9080 10000 10800 11500 12100 12800 13200 13700 14200
```

Multiple delays produce numbered HUD files. Copy the best pair to `before-hud.png` and `after-hud.png` in the same directory. Our selections were frame 3 and frame 6 respectively. Run `node tools/capture.mjs compare .work/review` to render the two full-width comparisons and the cropped hero. The compositor expects 16:9 inputs named `before-menu.png`, `after-menu.png`, `before-hud.png` and `after-hud.png`. Adjust the hero crop if important controls sit on the right.
