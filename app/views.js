// Page renderers for Indonesia in Numbers. Each route renders real
// figures from data.js and draws its charts with charts.js. All controls
// (year selector, island filter, table sorting) work and re-render.
import {
  META, HEADLINE, YEARS, SERIES, SECTORS, AGE_GROUPS, DEMOGRAPHICS,
  PROVINCES, ISLANDS, SOURCES, NOTES,
} from './data.js';
import { lineChart, barChart, groupedBars, hbarChart, pyramid, RED, TEAL, AMBER, BLUE, GREEN } from './charts.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function kpiCards() {
  return `<div class="kpis">${HEADLINE.map((h) => `
    <div class="kpi"><div class="kpi-label">${esc(h.label)}</div>
    <div class="kpi-value">${esc(h.value)}</div>
    <div class="kpi-sub">${esc(h.sub)}</div>
    <div class="kpi-src">Source: ${esc(h.source)}</div></div>`).join('')}
  </div>`;
}

function yearTableRow(key, yearIdx) {
  const s = SERIES[key];
  return `<tr><td>${esc(s.label)}</td><td class="num">${fmtVal(s.values[yearIdx], key)}</td><td>${esc(s.unit)}</td><td>${esc(s.source)}</td></tr>`;
}

function fmtVal(v, key) {
  if (key === 'exchangeRate') return Math.round(v).toLocaleString('en-US');
  if (key === 'gdpCapita') return Math.round(v).toLocaleString('en-US');
  return v.toFixed(2).replace(/\.?0+$/, '');
}

export function overview() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <section class="hero">
    <div>
      <p class="eyebrow">National statistics · Official figures</p>
      <h1>Indonesia in Numbers</h1>
      <p class="lede">${esc(META.tagline)}</p>
      <p class="facts">Capital <strong>${esc(META.capital)}</strong> · Land area <strong>${META.landAreaKm2.toLocaleString('en-US')} km²</strong> · <strong>${META.islands.toLocaleString('en-US')} islands</strong> · <strong>${META.provinces} provinces</strong> · <strong>${META.regenciesCities} regencies &amp; cities</strong></p>
      <p class="facts-note">${esc(META.capitalNote)}</p>
    </div>
    <div class="hero-side">
      <div class="big-stat"><span>Population 2024</span><strong>283.5m</strong></div>
      <div class="big-stat"><span>GDP 2024</span><strong>US$1.40tn</strong></div>
      <div class="big-stat"><span>GDP growth 2024</span><strong>5.03%</strong></div>
    </div>
  </section>
  ${kpiCards()}
  <div class="grid2">
    <section class="card">
      <h2>Population, 2020–2024</h2>
      <p class="card-sub">Million people, mid-year · World Bank WDI</p>
      <canvas id="ch-pop" data-chart="pop"></canvas>
    </section>
    <section class="card">
      <h2>Real GDP growth, 2020–2024</h2>
      <p class="card-sub">% change on previous year · BPS</p>
      <canvas id="ch-growth" data-chart="growth"></canvas>
    </section>
  </div>
  <div class="grid2">
    <section class="card">
      <h2>Most populous provinces, 2024</h2>
      <p class="card-sub">Million people · BPS mid-year estimates</p>
      <canvas id="ch-topprov" data-chart="topprov"></canvas>
      <p class="more"><a href="#/regions">See all 38 provinces →</a></p>
    </section>
    <section class="card">
      <h2>At a glance</h2>
      <table class="tbl">
        <tr><th>Indicator</th><th>Value</th><th>Year</th></tr>
        <tr><td>Life expectancy</td><td class="num">71.3 years</td><td>2023</td></tr>
        <tr><td>Fertility rate</td><td class="num">2.13</td><td>2023</td></tr>
        <tr><td>Urban population</td><td class="num">58.8%</td><td>2024</td></tr>
        <tr><td>Exports</td><td class="num">US$264.7bn</td><td>2024</td></tr>
        <tr><td>Imports</td><td class="num">US$233.7bn</td><td>2024</td></tr>
        <tr><td>Foreign exchange reserves</td><td class="num">US$155.7bn</td><td>2024</td></tr>
        <tr><td>Human Development Index</td><td class="num">0.728</td><td>2023</td></tr>
      </table>
      <p class="more"><a href="#/data">Sources &amp; methodology →</a></p>
    </section>
  </div>
  <p class="updated">Figures as published by BPS, the World Bank, the IMF, UNDP and Bank Indonesia. Last updated ${esc(META.updated)}.</p>`;
}

export function population() {
  return `
  <h1>Population &amp; Demographics</h1>
  <p class="lede">Indonesia is the world's 4th most populous country. 283.5 million people live across more than 17,000 islands — 58.8% of them in towns and cities.</p>
  ${kpiCards()}
  <div class="grid2">
    <section class="card">
      <h2>Population growth, 2020–2024</h2>
      <p class="card-sub">Million people · World Bank WDI</p>
      <canvas id="ch-pop2" data-chart="pop"></canvas>
    </section>
    <section class="card">
      <h2>Age structure, 2024</h2>
      <p class="card-sub">Share of population by age group · World Bank WDI / BPS</p>
      <canvas id="ch-pyramid" data-chart="pyramid"></canvas>
    </section>
  </div>
  <section class="card">
    <h2>Age groups, 2024</h2>
    <p class="card-sub">A young population: 24.6% are under 15, 7.3% are 65 or older.</p>
    <table class="tbl">
      <tr><th>Age group</th><th class="num">Share of population</th><th class="num">People (approx.)</th></tr>
      ${AGE_GROUPS.map((g) => `<tr><td>${g.group}</td><td class="num">${g.share.toFixed(1)}%</td><td class="num">${(283.5 * g.share / 100).toFixed(1)} million</td></tr>`).join('')}
    </table>
  </section>
  <section class="card">
    <h2>Demographic indicators</h2>
    <table class="tbl">
      <tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr>
      ${DEMOGRAPHICS.map((d) => `<tr><td>${esc(d.label)}</td><td class="num">${esc(d.value)}</td><td>${esc(d.year)}</td><td>${esc(d.source)}</td></tr>`).join('')}
    </table>
  </section>`;
}

export function economy(yearIdx = 4) {
  const y = YEARS[yearIdx];
  return `
  <h1>Economy</h1>
  <p class="lede">A US$1.40 trillion economy that grew 5.03% in 2024 — the 16th largest in the world, and the largest in Southeast Asia.</p>
  <div class="controls">
    <label for="yearSel">Year:</label>
    <select id="yearSel">${YEARS.map((yy, i) => `<option value="${i}"${i === yearIdx ? ' selected' : ''}>${yy}</option>`).join('')}</select>
    <span class="control-note">Change the year to update the table below.</span>
  </div>
  <section class="card">
    <h2>Key indicators, <span id="yearTitle">${y}</span></h2>
    <table class="tbl" id="yearTable">
      <tr><th>Indicator</th><th class="num">Value</th><th>Unit</th><th>Source</th></tr>
      ${['gdpT', 'gdpGrowth', 'gdpCapita', 'inflation', 'unemployment', 'poverty', 'exports', 'imports', 'exchangeRate'].map((k) => yearTableRow(k, yearIdx)).join('')}
    </table>
  </section>
  <div class="grid2">
    <section class="card">
      <h2>GDP, nominal, 2020–2024</h2>
      <p class="card-sub">US$ trillion · World Bank WDI</p>
      <canvas id="ch-gdp" data-chart="gdp"></canvas>
    </section>
    <section class="card">
      <h2>Inflation &amp; unemployment, 2020–2024</h2>
      <p class="card-sub">% · BPS (CPI Dec yoy; open unemployment, Aug)</p>
      <canvas id="ch-inf" data-chart="inf"></canvas>
    </section>
  </div>
  <div class="grid2">
    <section class="card">
      <h2>GDP by sector, 2024</h2>
      <p class="card-sub">Share of GDP at current prices · BPS</p>
      <canvas id="ch-sectors" data-chart="sectors"></canvas>
    </section>
    <section class="card">
      <h2>Trade, 2020–2024</h2>
      <p class="card-sub">US$ billion · BPS. Indonesia has run a goods trade surplus every year since 2020.</p>
      <canvas id="ch-trade" data-chart="trade"></canvas>
    </section>
  </div>`;
}

export function regions() {
  return `
  <h1>Regions — 38 Provinces</h1>
  <p class="lede">Java holds more than half of all Indonesians on 7% of the land. Jakarta, the capital, packs 10.56 million people into 664 km² — about 15,900 per km².</p>
  <div class="controls">
    <label for="islandSel">Island group:</label>
    <select id="islandSel">${ISLANDS.map((i) => `<option>${i}</option>`).join('')}</select>
    <span class="control-note" id="provCount"></span>
  </div>
  <section class="card">
    <h2>Most populous provinces, 2024</h2>
    <p class="card-sub">Million people · BPS mid-year estimates</p>
    <canvas id="ch-topprov2" data-chart="topprov"></canvas>
  </section>
  <section class="card">
    <h2>All provinces <span class="card-sub">— click a column heading to sort</span></h2>
    <table class="tbl sortable" id="provTable">
      <thead><tr>
        <th data-sort="name">Province</th><th data-sort="capital">Capital</th><th data-sort="island">Island group</th>
        <th data-sort="pop" class="num">Population (m)</th><th data-sort="area" class="num">Area (km²)</th><th data-sort="density" class="num">Density (/km²)</th>
      </tr></thead>
      <tbody id="provBody"></tbody>
    </table>
    <p class="card-sub">Population: 2024 mid-year estimates (BPS). Density computed from population and land area.</p>
  </section>`;
}

export function dataPage() {
  const rows = Object.keys(SERIES).map((k) => {
    const s = SERIES[k];
    return `<tr><td>${esc(s.label)}</td>${s.values.map((v) => `<td class="num">${fmtVal(v, k)}</td>`).join('')}<td>${esc(s.source)}</td></tr>`;
  }).join('');
  return `
  <h1>Data, Sources &amp; Methodology</h1>
  <p class="lede">Every figure on this site comes from a published official source. Nothing here is estimated by the site itself, except densities and the "Other services" residual in the sector split.</p>
  <section class="card">
    <h2>Complete indicator table, 2020–2024</h2>
    <table class="tbl">
      <tr><th>Indicator</th>${YEARS.map((y) => `<th class="num">${y}</th>`).join('')}<th>Source</th></tr>
      ${rows}
    </table>
  </section>
  <section class="card">
    <h2>Sources</h2>
    <table class="tbl">
      <tr><th>Source</th><th>What it supplied</th><th>Site</th></tr>
      ${SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.what)}</td><td>${esc(s.url)}</td></tr>`).join('')}
    </table>
  </section>
  <section class="card">
    <h2>Methodology &amp; notes</h2>
    <ol class="notes">${NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}</ol>
    <p class="card-sub">This site runs entirely from static files with no network requests: all figures are embedded in its own data file, and all charts are drawn in the browser with canvas. Figures were last checked against their sources on 26 November 2026.</p>
  </section>`;
}

// --- chart wiring: called after a route renders ---
export function drawCharts() {
  const get = (id) => document.getElementById(id);
  const pop = get('ch-pop') || get('ch-pop2');
  if (pop) lineChart(pop, { labels: YEARS, values: SERIES.populationM.values, color: TEAL, yLabel: 'million people', format: (v) => v.toFixed(1) });
  const growth = get('ch-growth');
  if (growth) barChart(growth, { labels: YEARS, values: SERIES.gdpGrowth.values, color: RED, yLabel: '% yoy', format: (v) => v.toFixed(2) + '%' });
  const top = get('ch-topprov') || get('ch-topprov2');
  if (top) {
    const t = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
    hbarChart(top, { labels: t.map((p) => p.name), values: t.map((p) => p.pop), color: TEAL, height: 260, format: (v) => v.toFixed(1) + 'm' });
  }
  const pyr = get('ch-pyramid');
  if (pyr) pyramid(pyr, { groups: AGE_GROUPS, height: 340 });
  const gdp = get('ch-gdp');
  if (gdp) barChart(gdp, { labels: YEARS, values: SERIES.gdpT.values, color: BLUE, yLabel: 'US$ trillion', format: (v) => '$' + v.toFixed(2) + 'tn' });
  const inf = get('ch-inf');
  if (inf) {
    // Two-line chart: draw inflation and unemployment as grouped bars instead
    groupedBars(inf, {
      labels: YEARS,
      series: [
        { name: 'Inflation (CPI Dec yoy)', color: AMBER, values: SERIES.inflation.values },
        { name: 'Unemployment (Aug)', color: RED, values: SERIES.unemployment.values },
      ],
      yLabel: '%',
      format: (v) => v.toFixed(2) + '%',
    });
  }
  const sec = get('ch-sectors');
  if (sec) hbarChart(sec, { labels: SECTORS.map((s) => s.name), values: SECTORS.map((s) => s.share), color: GREEN, height: 320, format: (v) => v.toFixed(2) + '%' });
  const trade = get('ch-trade');
  if (trade) groupedBars(trade, {
    labels: YEARS,
    series: [
      { name: 'Exports', color: TEAL, values: SERIES.exports.values },
      { name: 'Imports', color: BLUE, values: SERIES.imports.values },
    ],
    yLabel: 'US$ billion',
    format: (v) => '$' + Math.round(v) + 'bn',
  });
}

// --- regions table: filter + sort, all client-side ---
let provSort = { key: 'pop', dir: -1 };
let provIsland = 'All islands';

export function renderProvTable() {
  const body = $('#provBody');
  const count = $('#provCount');
  if (!body) return;
  let rows = PROVINCES.filter((p) => provIsland === 'All islands' || p.island === provIsland);
  rows = rows.map((p) => ({ ...p, density: (p.pop * 1e6) / p.area }));
  const k = provSort.key;
  rows.sort((a, b) => {
    const av = a[k];
    const bv = b[k];
    const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
    return cmp * provSort.dir;
  });
  body.innerHTML = rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td>
    <td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toLocaleString('en-US')}</td>
    <td class="num">${Math.round(p.density).toLocaleString('en-US')}</td></tr>`).join('');
  if (count) count.textContent = `Showing ${rows.length} of ${PROVINCES.length} provinces.`;
  document.querySelectorAll('#provTable th[data-sort]').forEach((th) => {
    th.textContent = th.textContent.replace(/ [▲▼]$/, '');
    if (th.dataset.sort === k) th.textContent += provSort.dir === 1 ? ' ▲' : ' ▼';
  });
}

export function wireRegions() {
  const sel = $('#islandSel');
  if (sel) sel.addEventListener('change', () => { provIsland = sel.value; renderProvTable(); });
  document.querySelectorAll('#provTable th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.sort;
      if (provSort.key === k) provSort.dir *= -1;
      else provSort = { key: k, dir: k === 'name' || k === 'capital' || k === 'island' ? 1 : -1 };
      renderProvTable();
    });
  });
  renderProvTable();
}

export function wireEconomy() {
  const sel = $('#yearSel');
  if (!sel) return;
  sel.addEventListener('change', () => {
    const i = Number(sel.value);
    $('#yearTitle').textContent = YEARS[i];
    $('#yearTable').innerHTML = `<tr><th>Indicator</th><th class="num">Value</th><th>Unit</th><th>Source</th></tr>` +
      ['gdpT', 'gdpGrowth', 'gdpCapita', 'inflation', 'unemployment', 'poverty', 'exports', 'imports', 'exchangeRate']
        .map((k) => yearTableRow(k, i)).join('');
  });
}
