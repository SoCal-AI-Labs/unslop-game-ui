---
name: screenshot-compare-loop
description: Use when comparing a running screen to concept art or an earlier build and you need repeatable before and after captures, a focused edit and visual regression checks.
---

# Compare one screen per pass

Use before changing layout, readability or art direction. Pick one screen, one
state and a single question the screenshots can answer. Keep the original captures.

## 1. Define the shot

1. Choose an approved reference and identify which elements are binding.
   A concept can guide material and composition even if its text is placeholder.
2. Record build revision, device, viewport, pixel ratio, quality, language,
   input method, save state and route into the screen.
3. Choose a repeatable event. Examples include the first moment a target takes
   damage, the third item selected or a settings panel with a specific option active.
4. Define the pass condition before editing. For a purchase tray, require each
   price to remain visible while a message is present and while focus moves.
5. Use a fresh profile or a documented fixture. Keep first visits separate from
   returning-user views. Disclose seeded progress and any staged gameplay.

## 2. Capture the baseline

1. Prefer a production build with the same renderer and fonts as the release.
   Check for missing assets and errors. Wait for images, fonts and transitions.
2. Drive real controls. Move the pointer off interactive elements unless the
   hover state itself is the subject. Hide development overlays.
3. Capture a sequence around the event. Inspect every candidate for blocked
   controls, half-open panels, blank canvases, loader remnants and clipped edges.
4. Save a full-resolution lossless original. Give it a stable name like
   `before-hud.png`. Keep timestamps and the selection rationale in notes.
5. For browser projects, see `tools/capture.mjs` and `tools/README.md` in
   the unslop-game-ui repository. Replace the navigation and readiness checks for
   your app. For native builds use the platform capture facility at the same scale.

## 3. Compare, change and retest

1. Put the baseline and concept at equal scale. Compare silhouettes, reading
   order and occupied space first. Then inspect contrast, strokes and spacing.
2. Record a specific mismatch, its effect and a proposed fix. Example —
   the panel covers the road at the exit, so anchor it beside the tray.
3. Change one group of related elements. Preserve input and data behavior.
   Repeat the route, save an `after` image and compare at 100% and thumbnail size.
4. Check a second resolution and an extreme state such as a long label, a full
   roster or an unavailable action. Recheck navigation and dismissal.
5. Keep both originals. Label composites clearly and identify any crops.
   If the scene or data changed too, list those differences with the pair.
6. Report the result against the original pass condition and the next unresolved
   issue. Keep unrelated improvements for a separate pass.

## The Hollow Siege

- Run 45 used a supplied HUD prototype as a visual target. The treasury, wave
  call and tower orders moved to the edges to leave the field open.
- Run 112 checked the rebuilt pause controls across five desktop sizes and
  checked scrolling on narrow screens. A good desktop still alone would have
  missed whether the last action could be reached.
- Run 121 tested the moved roster strips against the actual road on three maps.
  The desktop Amber March check recorded 217 px of clearance at 1920 × 1080.
  That measurement belongs to that scene and camera.

## Checklist

- [ ] Same route, state, scale and renderer, or differences documented.
- [ ] Both full frames saved and opened before creating a crop.
- [ ] One measurable improvement verified against the reference.
- [ ] Secondary layout and input path checked.
- [ ] Reproduction steps and outstanding gaps recorded.

## Copy a prompt

```text
Compare this screen with the supplied concept at the same scale. Pick the most consequential mismatch, state one pass condition and capture the current build before making changes. Edit only this screen. Repeat the interaction and provide matched full frames, the exact route and an honest pass or fail.
```

```text
Review these candidate captures for a fair comparison. Check the viewport, state, save progress, action, camera, loaded assets and overlays. Select a matched pair, explain the choice, label any crops and list differences that prevent attributing the entire change to UI styling.
```
