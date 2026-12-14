---
name: code-driven-fills
description: Use when progress bars, health meters, prices, counters or labels must stay accurate inside static artwork as values, languages and screen sizes change.
---

# Keep the art static and the values live

Use for any readout whose content comes from application state.
Start with a frame, an inner rectangle, a data source and a known update event.

## Workflow

1. Write down the source, unit, legal range and precision for each field.
   Distinguish a current value, a target and a delayed visual reward.
   Read the same authoritative state used to authorize actions.
2. Split the component into backing, clipped fill, decorative rim and foreground.
   Put text, focus rings and interaction targets above the art.
   Exclude the rim and end caps from the usable width.
3. Convert the inner rectangle into local layout coordinates once per resize.
   Derive the clip, text anchor and pointer mapping from this same rectangle.
4. For finite values with `max > min`, compute
   `fraction = clamp((value - min) / (max - min), 0, 1)`.
   Show an unknown or indeterminate state for missing data or invalid bounds.
   Never pass an invalid number into a drawing operation.
5. Set `visibleWidth = round(innerWidth * fraction)`. Reveal a fixed texture
   with a mask so highlights stay put. Hide the end cap at zero.
   For a right-to-left meter, pin the right edge and move the left clip.
6. Format values independently. Reserve space for a realistic maximum, separators,
   a minus sign and translated units. Right-align counters or use tabular figures.
   Keep button names and values available to assistive technology where supported.
7. Update on state changes. Animate the displayed fraction only if it aids reading.
   Retarget from the current display on a second change. Snap on load or reset.
   Keep the value used for purchases independent of any reward animation.
8. For sliders, convert pointer position back through the same bounds.
   Round to a supported step, clamp, then update the track, number and saved value.
   Check keyboard steps and disabled behavior as well as dragging.

## A small test fixture

A 320 px frame has 12 px caps on each end, leaving 296 px of usable track.

| Input | Expected result |
| --- | --- |
| 0 of 80 | Empty, no colored stub |
| 20 of 80 | 74 px of fill |
| 80 of 80 | All 296 px, rim still visible |
| 90 of 80 | Fill stays at 296 px, apply the product's overflow rule to the label |
| Unknown maximum | Distinct unknown state |

## The Hollow Siege

- Run 45 moved resource and wave information into framed HUD groups.
  Tower orders paired painted portraits with live stats, costs and affordability.
- Run 112 added Master above Music, SFX and Voice. A shared gain could change
  without rewriting three channel settings. Each slider showed its own value.
- Run 116 used an empty crimson ribbon for changing wave numbers. Run 118
  put a gold-trimmed violet loading bar below the painted logo and exposed
  numeric progress separately. One image could serve every progress value.

## Checklist

- [ ] Test empty, partial, full, overflow, unknown and reset.
- [ ] Verify cap clearance and label alignment at two scales.
- [ ] Check a fast reversal, a late event and reduced motion.
- [ ] Verify pointer, keyboard and accessible values agree.
- [ ] Deliver a screenshot and a value-to-pixel test.

## Copy a prompt

```text
Wire the supplied empty meter to the application's existing value and range. Measure the interior, keep the border fixed, clip the fill and render the number separately. Define the unknown state. Show the expected widths at zero, one quarter and full, then verify them after a resize and a rapid reversal.
```

```text
Landscape 3:2, 1536x1024 pixels. Paint one long horizontal health meter frame centered on a pure #000000 background. Its outer silhouette is about 1344 by 160 pixels. Straight brass rails, dark iron caps, restrained engraving, even light. Leave a wide rectangular empty #000000 opening between the rails for a live fill. No colored fill, glow, numbers, ticks, text, icons or cast shadow.
```
