// Router for Indonesia in Numbers. Hash routes: #/ (overview),
// #/population, #/economy, #/regions, #/data. ?shot=<route> stages a
// deterministic view for screenshots and sets window.__shotReady.
import { overview, population, economy, regions, dataPage, drawCharts, wireRegions, wireEconomy } from './views.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

const ROUTES = [
  { path: '/', label: 'Overview', render: overview },
  { path: '/population', label: 'Population', render: population },
  { path: '/economy', label: 'Economy', render: economy },
  { path: '/regions', label: 'Regions', render: regions },
  { path: '/data', label: 'Data & Sources', render: dataPage },
];

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES.find((r) => r.path === hash) || ROUTES[0];
}

function render() {
  const route = currentRoute();
  app.innerHTML = route.render();
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route.path);
  });
  drawCharts();
  if (route.path === '/regions') wireRegions();
  if (route.path === '/economy') wireEconomy();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => drawCharts());

// Screenshot staging: ?shot=economy etc. jumps straight to that route.
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  const target = { overview: '/', population: '/population', economy: '/economy', regions: '/regions', data: '/data' }[shot];
  if (target && location.hash.replace(/^#/, '') !== target) {
    history.replaceState(null, '', '#' + target);
  }
}
render();
requestAnimationFrame(() => { window.__shotReady = true; });
