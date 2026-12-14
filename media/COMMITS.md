# Screenshot sources

| Build | Commit | Date with UTC offset | Subject |
| --- | --- | --- | --- |
| Before | `2d5936987517855300a0ac09841c44042c71cdf4` | 2026-12-04T21:36:43-08:00 | Run 1: playable siege simulation, progression, and greybox battlefields |
| After | `74c9b4356ec154d0e0158dc0a9b48f20c481d5fb` | 2026-12-13T20:24:51-08:00 | codex run 2026-12-13 20:24 |

The first two commits contained setup materials and a brief. Run 1 was the first playable build with a title, a battle HUD and pause. It built successfully. The other endpoint was the game repository's HEAD at capture time.

## Matching the shots

Both production previews ran in fresh Chromium sessions at 1920 × 1080 with device scale factor 1. Both used Normal difficulty on The Amber March, the first map. The route, painted scenery, enemies, balance and available actions evolved along with the UI.

| View | Before | After |
| --- | --- | --- |
| Title on first visit | [Menu](before-menu.png) | [Menu](after-menu.png) |
| Wave 1, Cannon selected | [HUD](before-hud.png) | [HUD](after-hud.png) |
| Paused during the same wave | [Pause](before-pause.png) | [Pause](after-pause.png) |

The early build required choosing Normal and the first map. The late build's first-vigil action opened that map on Normal. We skipped the tutorial and dismissed narration using the visible controls. Neither session used a saved campaign, debug mode or simulated currency.

Both battles used one Archer and one Cannon, followed by Call Wave. The selected moments show combat around the first bend, roughly 9.4 seconds after the call in the early build and 12.1 seconds after clearing the narration in the later one. The pause captures follow the final samples in each sequence. Timing and unit positions vary across machines.

[Menu comparison](compare-menu.png) and [HUD comparison](compare-hud.png) preserve both complete frames. The [hero](before-after.png) crops the left side of each HUD to show the road and tray at equal scale, giving the wider later tray more space. See the [capture instructions](../tools/README.md) for the sampling commands.
