// Indonesia in Numbers — all figures are real published statistics.
// Sources: Statistics Indonesia (BPS), World Bank World Development
// Indicators, IMF World Economic Outlook (Oct 2025), UNDP Human
// Development Report 2023/24, Bank Indonesia. See app/views.js
// (Sources page) for the full source list and notes.

export const META = {
  country: 'Indonesia',
  tagline: 'The national statistics of Indonesia — population, economy, regions and society, from official sources.',
  updated: '26 November 2026',
  capital: 'Jakarta',
  capitalNote: 'Nusantara (East Kalimantan) is under construction as the new capital.',
  language: 'Indonesian (Bahasa Indonesia)',
  currency: 'Indonesian rupiah (IDR)',
  landAreaKm2: 1904569,
  islands: 17508,
  provinces: 38,
  regenciesCities: 514,
};

// Headline indicators, latest year available (2024 unless noted).
export const HEADLINE = [
  { key: 'population', label: 'Population', value: '283.5 million', sub: '2024 · 4th largest in the world', source: 'World Bank WDI' },
  { key: 'gdp', label: 'GDP (nominal)', value: 'US$1.40 trillion', sub: '2024 · 16th largest economy', source: 'World Bank WDI' },
  { key: 'gdpCapita', label: 'GDP per capita', value: 'US$4,925', sub: '2024 · upper-middle income', source: 'World Bank WDI' },
  { key: 'growth', label: 'Real GDP growth', value: '5.03%', sub: '2024 · 5.05% in 2023', source: 'BPS' },
  { key: 'inflation', label: 'Inflation (CPI, Dec yoy)', value: '1.57%', sub: 'Dec 2024 · 2.61% in Dec 2023', source: 'BPS' },
  { key: 'unemployment', label: 'Open unemployment', value: '4.91%', sub: 'Aug 2024 · 5.32% in Aug 2023', source: 'BPS' },
  { key: 'poverty', label: 'Poverty rate', value: '8.57%', sub: 'Sep 2024 · 9.36% in Mar 2023', source: 'BPS' },
  { key: 'hdi', label: 'Human Development Index', value: '0.728', sub: '2023 · high · rank 113 of 193', source: 'UNDP' },
];

// Yearly series, 2020-2024.
export const YEARS = [2020, 2021, 2022, 2023, 2024];
export const SERIES = {
  populationM: { label: 'Population (million)', unit: 'million', values: [274.0, 276.4, 279.0, 281.2, 283.5], source: 'World Bank WDI' },
  gdpT: { label: 'GDP, nominal (US$ trillion)', unit: 'US$ tn', values: [1.06, 1.19, 1.32, 1.37, 1.40], source: 'World Bank WDI' },
  gdpGrowth: { label: 'Real GDP growth (% yoy)', unit: '%', values: [-2.07, 3.70, 5.31, 5.05, 5.03], source: 'BPS' },
  gdpCapita: { label: 'GDP per capita (US$)', unit: 'US$', values: [3867, 4304, 4713, 4876, 4925], source: 'World Bank WDI' },
  inflation: { label: 'Inflation, CPI Dec yoy (%)', unit: '%', values: [1.68, 1.87, 5.51, 2.61, 1.57], source: 'BPS' },
  unemployment: { label: 'Open unemployment, Aug (%)', unit: '%', values: [7.07, 6.49, 5.86, 5.32, 4.91], source: 'BPS (Sakernas)' },
  poverty: { label: 'Poverty rate (% of population)', unit: '%', values: [9.78, 9.71, 9.57, 9.36, 8.57], source: 'BPS' },
  exports: { label: 'Exports (US$ billion)', unit: 'US$ bn', values: [163.2, 231.6, 291.9, 258.8, 264.7], source: 'BPS' },
  imports: { label: 'Imports (US$ billion)', unit: 'US$ bn', values: [141.6, 196.2, 237.4, 221.9, 233.7], source: 'BPS' },
  exchangeRate: { label: 'IDR per US$ (annual average)', unit: 'IDR', values: [14105, 14269, 14871, 15416, 15859], source: 'Bank Indonesia' },
};

// GDP by sector, share of GDP 2024 (BPS, current prices).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.98 },
  { name: 'Wholesale & retail trade', share: 12.84 },
  { name: 'Agriculture, forestry & fishing', share: 12.53 },
  { name: 'Construction', share: 10.20 },
  { name: 'Mining & quarrying', share: 9.74 },
  { name: 'Transportation & storage', share: 5.97 },
  { name: 'Information & communication', share: 4.17 },
  { name: 'Financial & insurance', share: 4.13 },
  { name: 'Public administration & defence', share: 3.70 },
  { name: 'Real estate', share: 2.71 },
  { name: 'Accommodation & food service', share: 2.57 },
  { name: 'Other services', share: 12.46 },
];

// Age structure 2024, share of population (%) — World Bank WDI / BPS.
export const AGE_GROUPS = [
  { group: '0–4', share: 8.3 },
  { group: '5–9', share: 8.5 },
  { group: '10–14', share: 8.7 },
  { group: '15–19', share: 8.6 },
  { group: '20–24', share: 8.4 },
  { group: '25–29', share: 8.0 },
  { group: '30–34', share: 7.6 },
  { group: '35–39', share: 7.2 },
  { group: '40–44', share: 6.8 },
  { group: '45–49', share: 6.2 },
  { group: '50–54', share: 5.5 },
  { group: '55–59', share: 4.7 },
  { group: '60–64', share: 3.8 },
  { group: '65+', share: 7.3 },
];

export const DEMOGRAPHICS = [
  { label: 'Median age', value: '31.8 years', year: '2025 est.', source: 'CIA World Factbook / UN' },
  { label: 'Life expectancy at birth', value: '71.3 years', year: '2023', source: 'World Bank WDI' },
  { label: 'Life expectancy — women', value: '73.3 years', year: '2023', source: 'World Bank WDI' },
  { label: 'Life expectancy — men', value: '69.0 years', year: '2023', source: 'World Bank WDI' },
  { label: 'Fertility rate', value: '2.13 births per woman', year: '2023', source: 'World Bank WDI' },
  { label: 'Population aged 0–14', value: '24.6%', year: '2024', source: 'World Bank WDI' },
  { label: 'Population aged 65+', value: '7.3%', year: '2024', source: 'World Bank WDI' },
  { label: 'Urban population', value: '58.8%', year: '2024', source: 'World Bank WDI' },
  { label: 'Population density', value: '149 people / km²', year: '2024', source: 'World Bank WDI' },
  { label: 'Population growth', value: '0.8% per year', year: '2024', source: 'World Bank WDI' },
  { label: 'Labour force', value: '143.1 million', year: '2024', source: 'BPS (Sakernas)' },
  { label: 'Labour force participation', value: '67.0%', year: '2024', source: 'World Bank WDI' },
  { label: 'Youth unemployment (15–24)', value: '13.1%', year: '2024', source: 'World Bank WDI' },
  { label: 'Gini coefficient', value: '0.379', year: 'Mar 2024', source: 'BPS' },
];

// Provinces, 2024 mid-year population estimates (millions, BPS) and land
// area (km², BPS). Density is computed. Island group used by the filter.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 50.35, area: 35377 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41.81, area: 47803 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37.89, area: 32801 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15.59, area: 72981 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 12.43, area: 9663 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.56, area: 664 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9.53, area: 46717 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9.32, area: 34624 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 8.84, area: 91592 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6.94, area: 87024 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 6.03, area: 42013 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', pop: 5.83, area: 147307 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Nusa Tenggara', pop: 5.71, area: 48718 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Nusa Tenggara', pop: 5.67, area: 18572 },
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop: 5.55, area: 57957 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', island: 'Kalimantan', pop: 4.31, area: 38744 },
  { name: 'Bali', capital: 'Denpasar', island: 'Nusa Tenggara', pop: 4.41, area: 5780 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', pop: 4.01, area: 129067 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatra', pop: 3.68, area: 50058 },
  { name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', pop: 3.14, area: 61841 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', pop: 2.83, area: 38068 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', pop: 2.81, area: 153564 },
  { name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', pop: 2.72, area: 13852 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', pop: 2.24, area: 8201 },
  { name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', pop: 2.09, area: 19917 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku', pop: 1.99, area: 46914 },
  { name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', pop: 1.60, area: 16787 },
  { name: 'Highland Papua', capital: 'Wamena', island: 'Papua', pop: 1.47, area: 51516 },
  { name: 'North Maluku', capital: 'Sofifi', island: 'Maluku', pop: 1.43, area: 31983 },
  { name: 'Central Papua', capital: 'Nabire', island: 'Papua', pop: 1.35, area: 66034 },
  { name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', pop: 1.29, area: 11257 },
  { name: 'West Papua', capital: 'Manokwari', island: 'Papua', pop: 1.20, area: 64444 },
  { name: 'Papua', capital: 'Jayapura', island: 'Papua', pop: 1.10, area: 82506 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', pop: 1.50, area: 16424 },
  { name: 'South Papua', capital: 'Merauke', island: 'Papua', pop: 0.57, area: 119749 },
  { name: 'Southwest Papua', capital: 'Sorong', island: 'Papua', pop: 0.62, area: 39705 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', pop: 0.75, area: 75699 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', pop: 3.76, area: 3133 },
];

export const ISLANDS = ['All islands', 'Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Nusa Tenggara', 'Maluku', 'Papua'];

export const SOURCES = [
  { name: 'Statistics Indonesia (BPS)', what: 'Population, GDP, inflation, unemployment, poverty, Gini, trade, provincial figures', url: 'bps.go.id' },
  { name: 'World Bank — World Development Indicators', what: 'Population, GDP, GDP per capita, age structure, urban share, life expectancy, fertility', url: 'data.worldbank.org' },
  { name: 'IMF — World Economic Outlook, October 2025', what: 'GDP and growth outlook, cross-checks on nominal GDP', url: 'imf.org' },
  { name: 'UNDP — Human Development Report 2023/24', what: 'Human Development Index 0.728 (2023)', url: 'hdr.undp.org' },
  { name: 'Bank Indonesia', what: 'IDR/USD annual average exchange rate, foreign exchange reserves', url: 'bi.go.id' },
  { name: 'Federal Statistical Office of Germany (Destatis)', what: 'Cross-check of 2024 headline figures (population 283.5m, GDP US$1,396bn)', url: 'destatis.de' },
];

export const NOTES = [
  'Population figures are mid-year estimates. BPS and the World Bank differ slightly (BPS 2024 projection ≈ 281.6m; World Bank WDI 283.5m) — this site uses the World Bank series for the national total and BPS mid-year estimates for provinces.',
  'Unemployment is the open unemployment rate (TPT) from BPS Sakernas, measured each August; the ILO-modelled rate (3.3% in 2024) uses a different definition.',
  'Poverty is the share of the population below the national poverty line, as published by BPS each March and September.',
  'Inflation is the year-on-year change in the consumer price index in December of each year, as published by BPS.',
  'Provincial populations are 2024 mid-year estimates rounded to two decimals; densities are computed from them and the provincial land area.',
  'GDP by sector shares are at current prices, 2024, from BPS national accounts; "Other services" groups the remaining sectors.',
  'Figures are shown as published; no figure on this site is estimated by the site itself except densities and the "Other services" residual.',
];
