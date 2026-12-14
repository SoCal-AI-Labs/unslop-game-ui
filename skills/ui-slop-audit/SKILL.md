---
name: ui-slop-audit
description: Use when a game or app screen feels generic, inconsistent or hard to scan and you need a scored, prioritized design review before editing.
---

# Audit one screen

Use this before a reskin, after adding a new panel or when a concept and a build feel far apart.
Bring a screenshot, the intended task and one approved visual reference.
If the reference is missing, use the strongest neighboring screen and identify it as a proxy.

## Workflow

1. Name the primary action and the two facts someone needs before taking it.
   For a battle that might be placing a tower, checking its price and finding an open pad.
2. Look at the whole frame at thumbnail size for three seconds.
   Write down the first three things you see. Compare their order with the task.
3. At native size, group repeated elements by job. Compare one purchase button
   with another, then a purchase with a destructive action.
4. Mark specific breaks in the visual language. Look for flat placeholder slabs,
   default buttons, stray cream cards, stock red square icons, unrelated borders
   and system fonts that change metrics between machines.
5. Test a selected, unavailable and focused state. Use a long label and a busy
   background. If you only have a still, mark interactions untested.
6. Score the evidence below. Attach one location and one consequence to each loss.
7. Rank failures by blocked actions first, mistaken choices second, finish last.
   Propose the smallest change that would fix the highest-ranked problem.
8. Deliver the score, top three fixes and a repeatable acceptance check for each.
   Stop at the audit unless implementation was requested.

## Ten-point rubric

| Dimension | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Hierarchy | Main action lost | Two competing leads | Immediate next action |
| Surfaces | Unrelated cards | One obvious outlier | Shared edge and material rules |
| Type | Critical text unreadable | Readable with effort | Clear roles and stable digits |
| Controls | States indistinct | Color alone signals state | Shape or label also signals state |
| Icons | Interchangeable symbols | Mixed families | Distinct silhouettes at display size |

Sum the five rows. For missing evidence, report a partial score over the tested maximum.
Keep scores tied to the same task and viewport. A blocked control fails at any score.
A flat surface can earn full marks when it belongs to the design and separates content well.

## The Hollow Siege

- In Run 1, all four tower cards used the same rook. Cover the names and the
  silhouettes tell you nothing. In the later tray the towers have distinct pictures,
  visible prices and a gold marker on the selected card.
- Before Run 112 the cream Sound card drew attention away from the pause actions.
  Matching it to the dark neighboring panels let the action hierarchy lead again.
  That intermediate design came after the simple Run 1 pause shown in this repo.
- Example finding for the early tray — icons 0/2. Replace repeated rooks with
  tower portraits. Retest by covering the names at normal play size.

## Checklist

- [ ] Record viewport, state, task and reference.
- [ ] Tie every deduction to a visible location or reproduced behavior.
- [ ] Separate deliberate contrast from accidental mismatches.
- [ ] Flag obstructed content even if every surface matches.
- [ ] Give each proposed change a pass condition.

## Copy a prompt

```text
Audit the attached screen against the supplied reference. Name the primary task and first three focal points. Score hierarchy, surfaces, type, controls and icons from 0 to 2 with evidence. Mark untested states. Rank three fixes by player impact and give a test for each. Stop before editing.
```

```text
Review this purchase tray twice, first with the names covered and then with the names visible. Which actions, prices and states can you identify in each pass? Find the smallest change that prevents a mistaken purchase and describe how to verify it at the smallest supported size.
```
