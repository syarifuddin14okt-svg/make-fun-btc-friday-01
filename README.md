[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c) [![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/syarifuddin14okt-svg/make-fun-btc-friday-01/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/syarifuddin14okt-svg/make-fun-btc-friday-01/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

# Bitcoin Next Friday: One Number, One Reason

> $49,180 on Friday 18 Dec: $10B of Q4 long liquidations washed positioning clean, so triple-witching dealer hedging squeezes shorts toward $50k into thin holiday liquidity.

## Why it works

Anchor checked 13 Dec 2026: BTC traded near $47,625 (Binance BTC/USDT via Finnhub, 2026-12-13 00:05 UTC; other snapshots $47,527–$48,026), recovering from a 10 Dec flush toward ~$46,700 after a long red streak, with Q4 long liquidations reported above $10B. That is a washed-out tape, not a crowded long. Friday 18 Dec is triple witching, a dated catalyst: dealer delta-hedging into expiry can mechanically lift a thin, pre-holiday book, and shorts leaning on the downtrend are the fuel. The call stops at $49,180 — just shy of the $50k magnet where offers should thicken — so it is one checkable number with one concrete positioning/liquidity mechanism, not a range or a vibe.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-btc-friday node main.ts
cat /tmp/out-btc-friday/entry.txt
```

Node 22, standard library only. Writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`) after validating length (≤199 chars), single-line form, and the presence of an exact USD number.

## License

MIT — see [LICENSE](LICENSE).
