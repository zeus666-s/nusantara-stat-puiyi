import { routeView } from './router.js';
import { SEARCH_INDEX } from './data/overview.js';
import { esc } from './components/charts.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('#site-nav a')];
const searchForm = document.getElementById('global-search');
const searchInput = document.getElementById('search-input');
const searchDrawer = document.getElementById('search-results');

function updateSearchDrawer(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchDrawer.hidden = true;
    searchDrawer.innerHTML = '';
    return;
  }
  const hits = SEARCH_INDEX.filter(
    (item) => item.label.toLowerCase().includes(q) || item.domain.toLowerCase().includes(q),
  );
  const items = hits.length
    ? hits
        .map(
          (h) => `<li><a href="${h.route}"><span>${esc(h.label)}</span><span class="badge badge-light">${esc(h.domain)} · ${h.year}</span></a></li>`,
        )
        .join('')
    : '<li><span>No matching indicator found. Try "GDP", "Java", "poverty", or "exports".</span></li>';
  searchDrawer.hidden = false;
  searchDrawer.innerHTML = `<div class="panel-head"><strong>Quick Indicator Search (${hits.length})</strong><button type="button" id="close-search" class="btn btn-ghost">Close</button></div><ul class="search-list">${items}</ul>`;
  document.getElementById('close-search').addEventListener('click', () => {
    searchInput.value = '';
    updateSearchDrawer('');
  });
}

async function render() {
  window.__shotReady = false;
  const info = await routeView(location.hash, app);
  document.title = info.title;
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === info.route));
  searchDrawer.hidden = true;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

searchInput.addEventListener('input', () => updateSearchDrawer(searchInput.value));
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  updateSearchDrawer(searchInput.value);
  const firstLink = searchDrawer.querySelector('a');
  if (firstLink) location.hash = firstLink.getAttribute('href');
});

window.addEventListener('hashchange', render);
render();
