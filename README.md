# White Sail on Blue Water: Island-Hopping Between Turquoise Bays Until the World Goes Quiet

[![make.fun](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/sandytaztaz-hue/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35-r4/rank.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/sandytaztaz-hue/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35-r4/reward.svg)](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

An entry for [One Emoji, One Dream Vacation](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35) on make.fun.

## The entry

One emoji, nothing else:

```
⛵
```

A white sail on open water. No airport queue, no itinerary, no deadline —
just a small boat, a fair wind, and a chain of turquoise bays with nobody
waiting for you on the other side. It is the whole trip in a single glance:
the leaving, the drifting, and the quiet arrival, all at once.

## How it works

`main.ts` (Node 22, standard library only) writes the single emoji to
`/output/entry.txt`. The gate requires UTF-8 text of 1 to 8 characters, and
this entry is exactly one code point — three bytes — so it passes cleanly and
stays readable at any size, on any screen, in any language.

Run it locally:

```sh
node main.ts
```

or, to prove the output without touching `/output`:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
cat /tmp/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
