---
name: art-frame-pipeline
description: Use when a hand-painted HUD frame, menu border or resizable panel needs an empty center for live content and a clean path from generated art to runtime.
---

# Build an empty frame

Use for an ornate surround, a portrait window or a panel that will hold changing content.
Start with a measured layout and approved material reference. Keep an editable master.

## 1. Specify the opening

1. Measure the outer rectangle and the inner area required by the largest content.
   Record both in source pixels and list the intended display sizes.
2. Separate the decoration from the content. Put the atlas, portrait or track
   behind the opening. Reserve a layer above the frame for labels and controls.
3. Decide whether the frame ever changes proportions. Use a fixed image when
   a unique crest or asymmetric flourish would distort across sizes.
4. For a flexible border, keep details inside corners. Request straight runs
   with repeatable texture and no highlights that cross a planned seam.

## 2. Generate and prepare

1. Give Nano Banana 3 or GPT Image one material reference and one prompt below.
   Include aspect ratio, pixel dimensions, safe margin and a front view.
2. Inspect the actual output dimensions. Reject perspective, clipped corners,
   fake writing, stray glows and any ornament intruding into the opening.
3. For a cutout, select the outside black matte from the perimeter and the inner
   matte from a separate seed inside the opening. Protect dark metal and shadows.
4. Turn those selections into alpha. Inspect the edge over white, mid-gray and
   saturated color. Remove dark fringe without eating the thin gold trim.
5. Export a lossless runtime image with alpha. Use normal alpha compositing.
   A dark painted inset should stay opaque when it serves as the panel surface.

## 3. Make a nine-slice when sizes vary

1. Find cuts just beyond the last ornate pixel of each corner.
   Store left, top, right and bottom inset distances from the trimmed image edges.
2. Keep corners at one scale. Stretch or tile top and bottom horizontally,
   sides vertically. Leave the middle transparent or tile a separate backing.
3. For example, a 900 × 300 frame with 48 px left and right caps and 36 px
   top and bottom caps has an 804 × 228 center. At 600 × 180 it becomes 504 × 108.
4. Refuse sizes below the sum of the caps plus the minimum usable interior.
   Reflow content or choose a compact variant. Keep text padding independent.
5. Snap shared boundaries once to avoid one-pixel gaps. Test atlas filtering
   with neighboring sprites present. Extrude edge pixels into atlas gutters if needed.
6. Mount decoration behind input targets or disable hit testing on the art.
   Return the sprite, cut distances, content insets and tested size range.

## The Hollow Siege

Run 115 put a keyed ornate frame around an atlas crop on the saved campaign card.
Three painted pennants replaced plain Roman numerals. Difficulty, status and the
Open campaign action stayed live. The card appears only with saved progress.
The game sized that frame as a single background. Nine-slicing is an adaptation
for layouts that must grow. The same separation works for an empty meter housing.

## Checklist

- [ ] Opening clears the widest content and leaves space for focus outlines.
- [ ] Corner shapes survive the minimum and maximum sizes.
- [ ] Light and dark backdrops show no black box, seams or missing ironwork.
- [ ] Text and values can change without editing the image.
- [ ] Decoration never absorbs a click.

## Copy a prompt

```text
Landscape 3:2, 1536x1024 pixels. Paint a single wide campaign window frame straight on, centered on pure #000000 black. Dark hammered iron, warm brass hairlines, four small engraved leaf corners. Leave 64 pixels of clear black around the entire silhouette. Leave the central opening completely empty, solid #000000 black. Keep the four rails straight with quiet repeatable texture. No map, text, numbers, icons, lighting spill, perspective or shadow on the matte.
```

```text
Portrait 2:3, 1024x1536 pixels. Produce one front-facing inventory panel surround on pure #000000 black, with an empty pure #000000 central opening. Preserve a 64 pixel outer margin. Keep brass knots inside the four corner blocks and use plain slate rails of uniform thickness between them. Soft light from upper left on the metal only. No central crest, slots, labels, letters, values or other objects.
```
