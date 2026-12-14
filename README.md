# unslop-game-ui

Six engine-agnostic skills for improving AI-generated game and app interfaces. Start with a screenshot, find the controls that look interchangeable, and give them a visual language that fits your project. Each skill includes a workflow, a checklist and prompts you can copy.

![before/after](media/before-after.png)

## Try it on one screen

Copy the folders inside `skills/` into the directory for your agent. Keep each skill in its own folder with its `SKILL.md` file.

| Agent | Destination |
| --- | --- |
| Codex | `~/.codex/skills/` |
| Claude Code | `~/.claude/skills/` |
| Cursor | `.cursor/skills/` in your project |

In Codex or Claude Code, attach a screenshot and ask **“use the ui-slop-audit skill on this screen”**. Include a screen you like from the same project and tell the agent what the player needs to do first.

## The skills

| Skill | What it does |
| --- | --- |
| [ui-slop-audit](skills/ui-slop-audit/SKILL.md) | Score a screen out of ten and rank fixes by what gets in the user's way. |
| [art-frame-pipeline](skills/art-frame-pipeline/SKILL.md) | Prompt empty frames, clean the matte and slice borders that need to resize. |
| [code-driven-fills](skills/code-driven-fills/SKILL.md) | Keep bars, counters and prices live inside static artwork. |
| [cohesive-panel-style](skills/cohesive-panel-style/SKILL.md) | Give panels, icons and controls a shared palette, type scale and border family. |
| [vfx-additive-art](skills/vfx-additive-art/SKILL.md) | Prepare pure-black effects for ADD or SCREEN and catch halos in motion. |
| [screenshot-compare-loop](skills/screenshot-compare-loop/SKILL.md) | Match a build to a reference, change one screen and check the result. |

## One game, about 125 agent runs

[The Hollow Siege](https://opengame.io/g/6dzgwtky5u) is a tower defense game built with Phaser, TypeScript and Vite. Across roughly 125 Codex runs, @cryptowolf directed the design, made and selected art with Nano Banana 3 and GPT Image, and tested the results in play. These skills were distilled from that work afterward.

The left side shows Run 1, the first playable greybox. The right side shows the later game. Both use the same viewport, map and difficulty. The scenery, enemy art, route and game systems changed too. The hero crops into the action. The comparisons below show the full frames.

### Main menu

![The early centered title and the later painted castle menu](media/compare-menu.png)

The castle takes up the right side. On the darker left, the painted title leads down to one prominent action. The campaign atlas and difficulty controls sit a step below it.

[Early menu](media/before-menu.png) · [Later menu](media/after-menu.png)

### Battle HUD

![The Amber March during wave one with an Archer and Cannon built](media/compare-hud.png)

In the early tray, four different towers share one rook symbol. In the later tray, each has a portrait and a price. Select the Cannon and its stats, upgrade and targeting choices sit beside the battlefield.

[Early HUD](media/before-hud.png) · [Later HUD](media/after-hud.png)

### Pause

| Run 1 | Later build |
| --- | --- |
| [![Four early pause actions](media/before-pause.png)](media/before-pause.png) | [![Matching Command, Sound and Battlefield panels](media/after-pause.png)](media/after-pause.png) |

Run 1 had four buttons. A later iteration mixed a cream Sound card, red square icons and pill switches. Run 112 brought the three columns together with dark slate, brass rules and gold glyphs. You can see which quality setting is active and select another directly.

[Commit and capture notes](media/COMMITS.md) · [Playwright capture tool](tools/README.md) · [MIT license](LICENSE)

by @cryptowolf (CryptoWolfAI)
