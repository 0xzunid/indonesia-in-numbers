# indonesia-in-numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/0xzunid/indonesia-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/0xzunid/indonesia-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Indonesia in Numbers.** A complete, original national statistics site for Indonesia that runs offline in a web browser from static files: five linked sections (Overview, Population & Demographics, Economy, Regions, Data & Sources) with real published figures everywhere — 283.5 million people, US$1.40 trillion GDP, 5.03% growth, 38 provinces — drawn as canvas charts with no libraries and no network requests. Every control works: a year selector (2020–2024), an island-group filter, and sortable province tables. Responsive on desktop and phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop or phone browser. Or open `app/index.html` directly — no build step.

## The sections

- **Overview** — headline indicators (population, GDP, GDP per capita, growth, inflation, unemployment, poverty, HDI), population and growth charts, most populous provinces, at-a-glance table.
- **Population & Demographics** — population trend 2020–2024, age-structure pyramid, age-group table, demographic indicators (life expectancy, fertility, urban share, labour force).
- **Economy** — year selector updating the key-indicators table (GDP, growth, GDP per capita, inflation, unemployment, poverty, trade, exchange rate), GDP chart, inflation vs unemployment, GDP by sector, exports vs imports.
- **Regions** — all 38 provinces in a sortable table (population, area, density) with an island-group filter, plus a most-populous-provinces chart.
- **Data & Sources** — the complete 2020–2024 indicator table, the source list (BPS, World Bank WDI, IMF WEO, UNDP, Bank Indonesia, Destatis) and methodology notes.

## Figures

All figures are real published statistics, checked against their sources on 26 November 2026. See the Data & Sources page in the site for the full source list and notes — including where BPS and World Bank population totals differ slightly and why the site uses each where it does.

## Files

- `app/` — the site: `index.html` + `style.css` + ES modules (`main.js` router, `views.js` pages, `charts.js` canvas charts, `data.js` figures)
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders of the site: overview, economy, regions, phone overview
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=1q7g6m7h&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
