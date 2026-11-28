# nusantara-stat-puiyi

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zeus666-s/nusantara-stat-puiyi/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zeus666-s/nusantara-stat-puiyi/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusantaraStat is an offline-first Republic of Indonesia national statistical compendium covering macroeconomic accounts, central budget realization, population pyramid & Sakernas labor force, 25-province tile cartogram, external trade, and CSV open data exports with zero external dependencies.

## Features

- **Overview & 10-Year Trajectory (`#/`)**: 6 headline KPI cards with sparklines, interactive dual-series GDP/CPI chart (2015–2024), year inspector, global indicator search, and statistical release calendar.
- **Economy & Fiscal (`#/economy`)**: Quarterly GDP chart (`YoY %` vs `Nominal IDR T`), top-8 sectoral share bars, APBN fiscal ledger (2020–2024), filterable indicator explorer, and CSV export.
- **Demographics & Labor (`#/demographics`)**: Interactive 16-cohort male/female population pyramid (`Millions` vs `% Share`), Sakernas sectoral employment bars, and human capital benchmarks.
- **Regional Atlas (`#/regions`)**: Interactive archipelago tile cartogram across 25 provinces colored by GRDP/capita, poverty rate, HDI, or growth, island corridor shares, sortable table, and CSV export.
- **Trade & Energy (`#/trade`)**: Merchandise trade performance (2018–2024), top export partners vs commodities toggle, balance of payments, and renewable power metrics.
- **Methodology & Open Data (`#/methodology`)**: Issuing agency directory, rebasing/survey standards, and macro CSV download.

## Run it

```sh
node serve.ts
# Open http://localhost:8080
```

To build `/output/dossier.json` locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=91ahv2q4&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
