---
name: cohesive-panel-style
description: Use when settings, menus, cards or overlays look assembled from different products and need a shared palette, border family, typography and interaction states.
---

# Give related panels one visual language

Use when a new panel looks out of place next to an approved screen.
Choose one good reference from the product. Preserve the current actions and data.

## Workflow

1. Inventory the visible surfaces. Group them by responsibility, such as shell,
   section, readout, primary action and destructive action.
   Compare copy, proportions, edges, shadows and icon sizes side by side.
2. Extract a small palette from the reference. Assign colors by job.
   For gilded dark slate, try these starting values and test them against real art.

   | Role | Example | Use |
   | --- | --- | --- |
   | Backing | `#101820` | Dimming layer or deep inset |
   | Slate | `#20303A` | Sibling panel faces |
   | Brass | `#C39A56` | Fine rules and slider hardware |
   | Parchment | `#F5E6C7` | Primary text on slate |
   | Highlight | `#F1CB80` | Selected face with dark text |

3. Define one border family. At baseline scale, try a one-pixel warm rule,
   a dark inset and a corner detail on the outer shell. Use one rule for sections.
   Preserve a quiet interior. Align section headings on a common baseline.
4. Choose one display face for titles and one readable face for controls and data.
   Verify licenses and glyph coverage. Package fonts when possible.
   Test fallback metrics, the widest percentage and the longest translated label.
5. Draw icons on one grid with matching stroke, optical weight and light direction.
   Compare silhouettes at actual size. Pair ambiguous symbols with words.
   Keep red for danger only where it has that meaning across the product.
6. Show a clear default, focus, hover, pressed, selected and disabled state.
   Use an inset, mark or explicit label in addition to color.
   Give short exclusive choices direct buttons with the active choice visible.
7. Reuse the same component for equivalent settings on each screen.
   Bind old handlers and preferences. Verify a saved value, restart and restore.
8. At narrow widths, stack panels in task order. Keep the primary action reachable
   and scroll focus into view. Check that ornaments stay outside hit areas.

## The Hollow Siege

- Run 6 introduced a shared local-font kit with wood, iron and gilt details.
  Run 45 used the supplied HUD prototype to organize treasury, lives and waves
  at the edges and gave selected tower details a parchment treatment.
- The intermediate pause menu mixed a cream Sound card, dark panels, pill
  switches and red square icons. Run 112 aligned Command, Sound and Battlefield
  on dark slate with brass rules, fine corners, gold glyphs and matching sliders.
- Quality went from a cycling control to Low, Med and High choices. On and Off
  became directly selectable. Title Settings reused those controls.
  The intentional parchment tower detail still had a distinct job in battle.

## Checklist

- [ ] Compare all sibling panels in one screenshot.
- [ ] Check type hierarchy, digit widths, icons and focus visibility at play size.
- [ ] Confirm the selected state survives grayscale and a reload.
- [ ] Exercise keyboard navigation and any supported touch or controller actions.
- [ ] List shared styles, justified exceptions and remaining mismatches.

## Copy a prompt

```text
Use the approved panel as the style reference for this settings screen. Inventory the surface roles and define one palette, border family, type scale and icon grid. Apply them across sibling panels. Preserve every shortcut and saved value. Verify selected, focused and disabled states and show the narrowest usable layout.
```

```text
Square 1:1, 1024x1024 pixels. Paint a two-by-two grid of four independent brass line glyphs on flat pure #000000 black, one centered per 512 pixel cell. Use a tower, musical note, shield and open book in reading order. Match stroke weight, visual size and warm edge lighting. Keep a 72 pixel clear margin in each cell. No tiles, frames, shadows, words, numerals or glow.
```
