import { esc, fmt, downloadCsv } from '../components/charts.js';
import { ISLAND_CORRIDORS, PROVINCES } from '../data/regions.js';

const METRICS = {
  grdpPerCap: { label: 'GRDP / Capita (IDR M)', unit: 'M', lowerBetter: false },
  poverty: { label: 'Poverty Rate (%)', unit: '%', lowerBetter: true },
  hdi: { label: 'Human Dev. Index', unit: '', lowerBetter: false },
  growth: { label: 'Real Growth (%)', unit: '%', lowerBetter: false },
};

function colorFor(val, min, max, lowerBetter) {
  const tRaw = (val - min) / (max - min || 1);
  const t = lowerBetter ? 1 - tRaw : tRaw;
  if (t > 0.72) return '#0b726b';
  if (t > 0.45) return '#2b6796';
  if (t > 0.22) return '#6793b2';
  return '#c76d3b';
}

export function renderRegions(root) {
  let metric = 'grdpPerCap';
  let island = 'All';
  let sortCol = 'grdpPerCap';
  let sortDir = -1;
  let selectedCode = 'JK';

  const islands = ['All', 'Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Bali & East'];

  const paint = () => {
    const meta = METRICS[metric];
    const vals = PROVINCES.map((p) => p[metric]);
    const min = Math.min(...vals);
    const max = Math.max(...vals);

    const rows = PROVINCES.filter((p) => island === 'All' || p.island === island).sort((a, b) =>
      typeof a[sortCol] === 'string'
        ? a[sortCol].localeCompare(b[sortCol]) * sortDir
        : (a[sortCol] - b[sortCol]) * sortDir,
    );

    const sel = PROVINCES.find((p) => p.code === selectedCode) || PROVINCES[0];

    const tileSvg = (() => {
      const cw = 58;
      const ch = 44;
      const pad = 4;
      const w = 11 * cw + pad * 2;
      const h = 4 * ch + pad * 2 + 22;
      const tiles = PROVINCES.map((p) => {
        const rx = pad + p.x * cw;
        const ry = pad + p.y * ch;
        const dim = island !== 'All' && p.island !== island;
        const fill = dim ? '#d7dfe6' : colorFor(p[metric], min, max, meta.lowerBetter);
        const textCol = dim ? '#5a6c7d' : '#ffffff';
        const isSel = p.code === selectedCode;
        return `<g class="map-tile" data-code="${p.code}">
          <rect x="${rx + 2}" y="${ry + 2}" width="${cw - 4}" height="${ch - 4}" rx="6" fill="${fill}" stroke="${isSel ? '#102437' : '#fff'}" stroke-width="${isSel ? 3 : 1}"/>
          <text x="${rx + cw / 2}" y="${ry + 19}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${textCol}">${p.code}</text>
          <text x="${rx + cw / 2}" y="${ry + 33}" text-anchor="middle" font-size="9.5" fill="${textCol}">${fmt(p[metric], metric === 'hdi' || metric === 'poverty' ? 1 : 0)}${meta.unit}</text>
        </g>`;
      }).join('');
      const ly = h - 10;
      return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Indonesian provinces cartogram tile map">
        ${tiles}
        <g font-size="10.5" fill="#4b5d6e">
          <rect x="6" y="${ly - 9}" width="10" height="10" rx="2" fill="#0b726b"/><text x="20" y="${ly}">Top tier</text>
          <rect x="82" y="${ly - 9}" width="10" height="10" rx="2" fill="#2b6796"/><text x="96" y="${ly}">Upper-mid</text>
          <rect x="166" y="${ly - 9}" width="10" height="10" rx="2" fill="#6793b2"/><text x="180" y="${ly}">Lower-mid</text>
          <rect x="252" y="${ly - 9}" width="10" height="10" rx="2" fill="#c76d3b"/><text x="266" y="${ly}">Priority gap · Tap tile</text>
        </g>
      </svg>`;
    })();

    const corridorCards = ISLAND_CORRIDORS.map(
      (c) => `<li>
        <div class="kpi-top"><strong>${esc(c.island)}</strong><span>${fmt(c.shareGdp, 2)}% GDP · +${fmt(c.growth, 2)}% YoY</span></div>
        <small>Population: ${fmt(c.popM, 1)}M · BPS Regional Accounts 2024</small>
      </li>`,
    ).join('');

    const tableRows = rows
      .map((p) => {
        const barPct = Math.min(100, Math.max(6, ((p[metric] - min) / (max - min || 1)) * 100));
        return `<tr class="row-clickable ${p.code === selectedCode ? 'row-selected' : ''}" data-code="${p.code}">
          <td><strong>${esc(p.name)}</strong> (${p.code})</td>
          <td>${esc(p.island)}</td>
          <td class="num">${fmt(p.popM, 2)}M</td>
          <td class="num">${fmt(p.grdpPerCap, 1)}M</td>
          <td class="num">${fmt(p.poverty, 2)}%</td>
          <td class="num">${fmt(p.hdi, 2)}</td>
          <td class="num">
            <div class="bar-cell">
              <span>${fmt(p.growth, 2)}%</span>
              <span class="bar-track"><span class="bar-fill" style="width:${barPct.toFixed(0)}%"></span></span>
            </div>
          </td>
        </tr>`;
      })
      .join('');

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Regional &amp; Provincial Atlas</h1>
          <p>Compare island corridors and 25 major provinces across GRDP per capita, poverty, HDI, and real output growth.</p>
        </div>
        <button type="button" id="btn-export-reg" class="btn">Download Regional CSV</button>
      </div>

      <section class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Archipelago Tile Map — ${esc(meta.label)}</h2>
              <span class="source-note">Source: BPS Regional Accounts, Susenas &amp; IPM Releases (2024)</span>
            </div>
            <div class="controls">
              ${Object.entries(METRICS)
                .map(([k, m]) => `<button type="button" class="pill ${metric === k ? 'active' : ''}" data-metric="${k}">${esc(m.label.split(' (')[0])}</button>`)
                .join('')}
            </div>
          </div>
          <div class="chart-wrap">${tileSvg}</div>
          <div class="spotlight">
            <h3>Selected Province: ${esc(sel.name)} (${esc(sel.island)}) — Source: BPS 2024</h3>
            <div class="spotlight-metrics">
              <div><strong>${fmt(sel.popM, 2)}M</strong><span>Population</span></div>
              <div><strong>IDR ${fmt(sel.grdpPerCap, 1)}M</strong><span>GRDP / Capita</span></div>
              <div><strong>${fmt(sel.poverty, 2)}%</strong><span>Poverty Rate</span></div>
              <div><strong>${fmt(sel.hdi, 2)} · +${fmt(sel.growth, 2)}%</strong><span>HDI &amp; Real Growth</span></div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Island Corridor GDP Share (2024)</h2>
              <span class="source-note">Java 57.0% of GDP · Maluku &amp; Papua +7.8% YoY</span>
            </div>
          </div>
          <ul class="callout-list">${corridorCards}</ul>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2>Provincial Comparison Table (${rows.length} provinces)</h2>
            <span class="source-note">Click column headers to sort or click a row to inspect above</span>
          </div>
          <div class="controls">
            ${islands.map((is) => `<button type="button" class="pill ${island === is ? 'active' : ''}" data-island="${esc(is)}">${esc(is)}</button>`).join('')}
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th><button type="button" class="sort-btn" data-sort="name">Province</button></th>
                <th>Island</th>
                <th class="num"><button type="button" class="sort-btn" data-sort="popM">Pop</button></th>
                <th class="num"><button type="button" class="sort-btn" data-sort="grdpPerCap">GRDP/Cap (IDR)</button></th>
                <th class="num"><button type="button" class="sort-btn" data-sort="poverty">Poverty</button></th>
                <th class="num"><button type="button" class="sort-btn" data-sort="hdi">HDI</button></th>
                <th class="num"><button type="button" class="sort-btn" data-sort="growth">Growth</button></th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </section>`;

    root.querySelectorAll('[data-metric]').forEach((b) =>
      b.addEventListener('click', () => {
        metric = b.dataset.metric;
        paint();
      }),
    );
    root.querySelectorAll('[data-island]').forEach((b) =>
      b.addEventListener('click', () => {
        island = b.dataset.island;
        paint();
      }),
    );
    root.querySelectorAll('[data-code]').forEach((el) =>
      el.addEventListener('click', () => {
        selectedCode = el.dataset.code;
        paint();
      }),
    );
    root.querySelectorAll('[data-sort]').forEach((b) =>
      b.addEventListener('click', () => {
        const col = b.dataset.sort;
        sortDir = sortCol === col ? -sortDir : -1;
        sortCol = col;
        paint();
      }),
    );
    document.getElementById('btn-export-reg').addEventListener('click', () => {
      downloadCsv(
        'indonesia-provinces-2024.csv',
        ['Code', 'Province', 'Island', 'Population_M', 'GRDP_Per_Capita_IDR_M', 'Poverty_Pct', 'HDI', 'Growth_Pct', 'Source_Year'],
        rows.map((p) => [p.code, p.name, p.island, p.popM, p.grdpPerCap, p.poverty, p.hdi, p.growth, 'BPS 2024']),
      );
    });
  };

  paint();
}
