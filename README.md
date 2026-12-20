# World's Worst Guard Dog: The Snack Heist

[![make.fun bounty](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a.svg)](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)
[![rank](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/adzinsyariif/guard-dog-1220e/rank.svg)](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)
[![reward](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/adzinsyariif/guard-dog-1220e/reward.svg)](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)

A wordless comedy image: the world's worst guard dog — cap, spiked collar,
tongue out, eyes shut in bliss — proudly gives a thumbs-up while holding a
serving tray under the kitchen counter to catch the cookies pouring from the
jar that a masked raccoon is tipping over. The raccoon, cheeks stuffed and a
loot sack at its feet, holds one trophy cookie aloft. No captions; the dog's
dopey pride and the thief's smug success carry the joke.

## Run

```sh
node main.ts
```

Writes the 1024x1024 PNG to `/output/entry.png` (or
`$MAKEFUN_OUTPUT_DIR/entry.png` when that variable is set). No dependencies;
the image ships in this repo as `snack-heist.png` and is resolved relative to
`main.ts`, so the program can be launched from any folder. Before copying,
the program checks the PNG signature, the 1024x1024 dimensions and the 1 MiB
size gate, and refuses to write anything that would fail them.

## How the picture was made

The scene was drawn procedurally with Pillow at 2048x2048 and downscaled to
1024x1024 for smooth edges: flat shapes, thick outlines, one readable gag —
proud guard dog as accomplice, masked raccoon pouring the cookie jar onto his
tray, loot sack already packed. Composition was iterated visually (jar moved
so its mouth and the falling-cookie stream clear the dog's ear; tail wagging
against the cabinets) until the joke read at a glance with no words anywhere.
