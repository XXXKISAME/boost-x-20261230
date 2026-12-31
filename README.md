# Boost X daily — 2026-12-30 round

[![make.fun](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/XXXKISAME/boost-x-20261230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/XXXKISAME/boost-x-20261230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)


Entry for make.fun bounty `boost-x-daily-20261230-2000` ($100 / 50 places,
free): up to four quote posts by @XXXGGGGod, each quoting a different
@makefunai pool post, each carrying make.fun, @makefunai and the round's
play code, with the quoted posts liked from the same account. `POSTS.json`
lists the four posted URLs (filled in after posting, before submission).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Validates the post URLs in `POSTS.json`, copies it to `out/POSTS.json`, and
exits 0 (Node 22+, standard library only, no network).

## License

MIT — see `LICENSE`.
