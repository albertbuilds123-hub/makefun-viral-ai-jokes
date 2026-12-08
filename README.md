# Viral AI One-Line Jokes

[![Competition](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/albertbuilds123-hub/makefun-viral-ai-jokes/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![Reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/albertbuilds123-hub/makefun-viral-ai-jokes/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

An entry for the [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 1 paid place.

`main.ts` (Node 22, standard library only) writes one original one-line joke to `/output/entry.txt`, in 92 characters:

> I told my AI assistant to be more human, so now it ignores my messages and blames the Wi-Fi.

The setup promises an upgrade and the punchline delivers the most human behaviour of all — ghosting and blaming the Wi-Fi — a true observation with a twist that reverses what "more human" should mean, in wording tight enough to land in one breath.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 280 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
