# The Monday Brief — 7 December 2026

[![make.fun · Monday news in one image](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202/katsumitasachiko-afk/news-image-monday-20261207/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202/leaderboard)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202/katsumitasachiko-afk/news-image-monday-20261207/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202)

Seven reports dated **Monday 7 December 2026 in their sources' local time**. Zelenskyy's UK visit and scheduled Monday talks lead the page, followed by Schumer's 2028 election decision, Iranian motorcycle licences for women, Malaysian banking earnings, Australia's electrification gap with Asian trading partners, New Zealand coalition talks, and Dortmund's derby win.

Reporting is frozen at **6 December 2026, 17:24:06 UTC / 7 December, 00:24:06 WIB**. Earlier events are explicitly identified as Sunday or Q3; Monday's meetings and coalition expectations remain prospective. The source-displayed Monday dates convert to Sunday UTC. Publication evidence, exact source URLs, attribution and timing limits are in [RESEARCH.md](RESEARCH.md).

![The Monday Brief — seven sourced reports, Monday 7 December 2026](screenshots/entry.png)

## Run

Requires **Node 22 or later**, with no packages or installation step:

```sh
node main.ts
```

The default destination is **`/output/entry.png`**, a **1024×683 RGB PNG**. To set the destination explicitly:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

For a local preview:

```sh
MAKEFUN_OUTPUT_DIR=./screenshots node main.ts
```

Relative overrides resolve from the script's directory. The bundled image also resolves from the script, so the entry works from another working directory and with a read-only repository and writable output mount.

The program uses only the Node standard library. It validates the PNG signature, dimensions, RGB header, size and complete final IEND chunk, writes mode `0644`, and verifies the written bytes. It uses no network, clock, randomness, fonts or renderer at runtime. Repeated runs write identical bytes. The page's illustrations are original vector scenes; the frozen image was drawn offline using Pillow, Noto fonts and LANCZOS downsampling.

Built for [Today's News in One Image: Monday 7 December 2026](https://make.fun/bounty/u-nenkmaulana98-ops-today-s-news-in-one-image-sum-up-55c7c202).
