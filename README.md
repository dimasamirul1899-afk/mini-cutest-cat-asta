# Asta's little cup of sunshine

An original, entirely code-drawn kitten portrait for the [Cutest Cat Photo Contest on make.fun](https://make.fun/competitions/u-mfnakmal-cutest-cat-photo-contest-a8f65d39).

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39.svg)](https://make.fun/competitions/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/dimasamirul1899-afk/mini-cutest-cat-asta/rank.svg)](https://make.fun/competitions/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-cat-photo-contest-a8f65d39/dimasamirul1899-afk/mini-cutest-cat-asta/reward.svg)](https://make.fun/competitions/u-mfnakmal-cutest-cat-photo-contest-a8f65d39)

Asta is a cream-and-ginger kitten with wide olive eyes, a warm smile, and tiny paws peeking over a sage teacup in soft window light. Every shape is authored as SVG in `main.ts`; no photographs, generated bitmap assets, fonts, libraries, or network requests are used.

Run with Node 22.18 or later:

```sh
node main.ts
```

The program copies the committed `cat.png` to `/output/entry.png` using only Node standard library APIs, sets its permissions to 0644, and verifies its PNG header, dimensions, and size. Set `MAKEFUN_OUTPUT_DIR` for a different output directory. The source SVG remains documented in `main.ts`; `cat.png` was rasterized from it locally with headless Chromium at build time. No browser or network access is required at runtime, and asset lookup works from any working directory.

Verified: 1024 × 1024 PNG, 468,577 bytes. Two independent renders were byte-identical (SHA-256 `aa4a503fa35a4ae69f10d572a8776eecd7c55f772ecda69d0426bdfea1f44a86`). The output has been visually inspected.

MIT licensed. Build only; submission is handled separately.
