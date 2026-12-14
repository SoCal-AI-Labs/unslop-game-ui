---
name: vfx-additive-art
description: Use for luminous effects such as sparks, magic or impact flashes on pure black, especially when a sprite sheet shows rectangular haze, edge seams or overly bright overlaps.
---

# Composite light effects on pure black

Use for effects that should brighten the scene. Keep opaque icons, cloth, smoke
that darkens the ground and painted shadows on separate alpha-composited layers.

## 1. Choose a blend and a sheet

1. Decide how bright the effect may become on grass, sky and a dark corridor.
   For normalized color channels at full opacity, ADD gives `min(1, base + light)`
   on a clamped target. SCREEN gives `1 - (1 - base) * (1 - light)`.
   Black contributes zero in either case. SCREEN softens bright overlaps.
2. Confirm the renderer supports the blend on the actual target and backend.
   Check how source alpha and color space affect the result.
3. Specify one effect, start and end poses, grid, shared pivot and clear borders.
   Request flat pure `#000000` between all frames. Avoid checkerboards.
4. Confirm the delivered dimensions before slicing. A 1536 × 1024 sheet in a
   4 × 2 grid yields 384 × 512 cells. Pad to square if needed, preserving shape.

## 2. Inspect decoded pixels

1. Decode the delivered file and sample each cell separately. Record the largest
   red, green or blue channel in its outer four pixels. Require zero for black mattes.
2. Confirm visible interior pixels in every intended frame. Play the cells in
   order on a fixed crosshair to spot jumps, duplicate frames and clipped sparks.
3. If compression lifted black, sample known empty patches to estimate the floor.
   Map the floor to zero and smoothly ramp to full strength above it.
   Preview the faintest trailing sparks before committing a threshold.
4. Export losslessly. Repeat the perimeter and content tests after packing,
   resizing and the production build. Add atlas gutters if filtering crosses cells.

## 3. Verify in motion

1. Set the blend after binding the texture and frame. Recheck after changing
   animation, reusing a pooled sprite or switching graphics backend.
2. Compare the same background with the effect off and on. Outside the spark
   footprint the background must stay unchanged. A brighter rectangle suggests
   lifted black. An opaque black tile suggests the wrong blend or render pass.
3. Stack several hits on a pale surface. Reduce peak opacity or attenuate nearby
   repeats if targets vanish. Keep essential readouts above the effect.
4. If the blend is unreliable, prepare an alpha version. Match the renderer's
   straight or premultiplied alpha convention to avoid dimming the glow twice.
5. Deliver the sheet layout, pivot, playback timing, blend, pixel checks and a
   capture of the first and a reused instance.

## The Hollow Siege

Run 108 cleaned two JPEG sheets for artillery and arcane bursts. Each became
eight 224 px square cells in a lossless 896 × 448 sheet. The measured cleanup
zeroed maximum RGB values up to 14 and ramped to full strength at 34 on an
8-bit scale. All four-pixel perimeters tested black. Recalibrate for new art.

Run 115 addressed an opaque poison sheet by converting its matte to alpha and
reapplying ADD after texture and frame changes. The painted ability icon stayed
opaque. Run 112 had already reduced the strength of closely overlapping blasts.

## Checklist

- [ ] Inspect every frame, including its border after export.
- [ ] Test a dim scene, a bright scene and overlapping hits.
- [ ] Verify the last frame disappears and a reused sprite keeps its blend.
- [ ] Check readability with reduced motion or lower quality enabled.

## Copy a prompt

```text
Landscape 3:2, 1536x1024 pixels. Paint an eight-frame amber impact flash on uniform pure #000000 black. Use four columns and two rows of 384x512 pixel cells in reading order. A tiny spark opens into a bright ring and fades to scattered embers. Lock every center to its cell midpoint and keep the effect within a 320 pixel diameter. Leave all margins pure black. No grid lines, labels, scenery, smoke layer or ambient haze.
```

```text
Square 1:1, 1024x1024 pixels. One luminous cyan casting ring viewed straight on, centered on exact #000000 black. Use a broken fine inner ring and outward blue-white sparks. Keep a clear 96 pixel pure black perimeter. All light falls to black before the perimeter. No ground plane, lettering, frame, fog, shadow or checkerboard.
```
