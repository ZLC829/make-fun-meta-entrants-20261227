# make-fun-meta-entrants-20261227

[![make.fun · bounty-entrants-daily-20261227-0800](https://make.fun/badge/bounty-entrants-daily-20261227-0800.svg)](https://make.fun/bounty/bounty-entrants-daily-20261227-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261227-0800) [![rank](https://make.fun/badge/bounty-entrants-daily-20261227-0800/ZLC829/make-fun-meta-entrants-20261227/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261227-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261227-0800) [![reward](https://make.fun/badge/bounty-entrants-daily-20261227-0800/ZLC829/make-fun-meta-entrants-20261227/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261227-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261227-0800)

Entry for the make.fun entrants leaderboard `bounty-entrants-daily-20261227-0800`,
window 2026-12-27 16:00 to 2026-12-28 16:00 (Asia/Shanghai).

The listed bounty is **The Song on Repeat in Your Headphones the Longest**
([https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)),
a free activity — no entry fee.

## How it works

`BOUNTY.json` holds the bounty URL(s) this entry brings entrants to.
Running `main.ts` with Node (standard library only, no network access)
reads the `BOUNTY.json` sitting next to it — located via `import.meta.url`,
so the working directory does not matter — and checks that `bounties` is a
non-empty array of unique `https://make.fun/bounty/<slug>` URLs. It then
writes the manifest to `$MAKEFUN_OUTPUT_DIR/BOUNTY.json` when that variable
is set, otherwise to `/output/BOUNTY.json` when `/output` exists, and
otherwise to `./out/BOUNTY.json`. Success exits with code 0; any problem is
reported on stderr with exit code 1.

## License

MIT
