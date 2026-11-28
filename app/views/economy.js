import { esc, fmt, drawVerticalBarsSvg, drawHorizontalBarsSvg, downloadCsv } from '../components/charts.js';
import { QUARTERLY_GDP, GDP_SECTORS, FISCAL_SERIES, MACRO_INDICATORS } from '../data/economy.js';

export function renderEconomy(root) {
  let chartMetric = 'yoy';
  let catFilter = 'All';
  let query = '';

  const categories = ['All', 'National Accounts', 'Prices & Monetary', 'Fiscal & Debt'];

  const paint = () => {
    const filtered = MACRO_INDICATORS.filter((r) => {
      const catOk = catFilter === 'All' || r.category === catFilter;
      const qOk = !query || r.name.toLowerCase().includes(query) || r.source.toLowerCase().includes(query);
      return catOk && qOk;
    });

    const chartItems = QUARTERLY_GDP.map((d) => ({
      label: d.q,
      value: chartMetric === 'yoy' ? d.yoy : d.idrT,
    }));

    const catPills = categories
      .map(
        (c) => `<button type="button" class="pill ${catFilter === c ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`,
      )
      .join('');

    const fiscalRows = FISCAL_SERIES.map(
      (f) => `<tr>
        <td><strong>${f.year}</strong></td>
        <td class="num">${fmt(f.revIdrT, 1)}</td>
        <td class="num">${fmt(f.expIdrT, 1)}</td>
        <td class="num"><span class="badge ${f.deficitPct > -3 ? 'badge-up' : 'badge-down'}">${fmt(f.deficitPct, 2)}%</span></td>
        <td class="num">${fmt(f.debtPct, 1)}%</td>
        <td>${esc(f.source)} (${f.year})</td>
      </tr>`,
    ).join('');

    const indRows = filtered
      .map(
        (r) => `<tr>
          <td><strong>${esc(r.name)}</strong></td>
          <td><span class="badge badge-light">${esc(r.category)}</span></td>
          <td class="num"><strong>${esc(r.value)}</strong></td>
          <td>${esc(r.source)}</td>
          <td class="num">${r.year}</td>
        </tr>`,
      )
      .join('');

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Economy, Sectors &amp; Public Finance</h1>
          <p>Quarterly GDP expansion, sectoral structure, price stability, and central government APBN accounts.</p>
        </div>
        <button type="button" id="btn-export-econ" class="btn">Download Economy CSV</button>
      </div>

      <section class="grid-even">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Quarterly Real &amp; Nominal GDP (2020–2024)</h2>
              <span class="source-note">Source: BPS National Accounts Quarterly Release (2020–2024)</span>
            </div>
            <div class="controls">
              <button type="button" class="pill ${chartMetric === 'yoy' ? 'active' : ''}" data-qm="yoy">YoY Growth %</button>
              <button type="button" class="pill ${chartMetric === 'idrT' ? 'active' : ''}" data-qm="idrT">Nominal IDR T</button>
            </div>
          </div>
          <div class="chart-wrap">${drawVerticalBarsSvg(chartItems, { unit: chartMetric === 'yoy' ? '%' : 'T', height: 224 })}</div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>GDP Share by Sector (% of Nominal GDP, 2024)</h2>
              <span class="source-note">Source: BPS Production Accounts (2024) · Top 8 industries shown</span>
            </div>
          </div>
          <div class="chart-wrap">${drawHorizontalBarsSvg(GDP_SECTORS, { unit: '%' })}</div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2>Central Government Budget Realization (APBN 2020–2024)</h2>
            <span class="source-note">Source: Ministry of Finance RI, Audited APBN Realization (2020–2024) · Statutory deficit cap 3.0% GDP</span>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Year</th><th class="num">Revenue (IDR T)</th><th class="num">Expenditure (IDR T)</th><th class="num">Fiscal Balance (% GDP)</th><th class="num">Debt / GDP</th><th>Source &amp; Year</th></tr>
            </thead>
            <tbody>${fiscalRows}</tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2>Macroeconomic &amp; Monetary Indicator Explorer (${filtered.length})</h2>
            <span class="source-note">Filter by domain or search indicator name</span>
          </div>
          <div class="controls">
            ${catPills}
            <input id="econ-filter" class="filter-input" type="search" value="${esc(query)}" placeholder="Filter indicators...">
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Indicator</th><th>Domain</th><th class="num">Latest Figure</th><th>Source</th><th class="num">Year</th></tr></thead>
            <tbody>${indRows || '<tr><td colspan="5">No matching indicators.</td></tr>'}</tbody>
          </table>
        </div>
      </section>`;

    root.querySelectorAll('[data-qm]').forEach((b) =>
      b.addEventListener('click', () => {
        chartMetric = b.dataset.qm;
        paint();
      }),
    );
    root.querySelectorAll('[data-cat]').forEach((b) =>
      b.addEventListener('click', () => {
        catFilter = b.dataset.cat;
        paint();
      }),
    );
    const inp = document.getElementById('econ-filter');
    inp.addEventListener('input', () => {
      query = inp.value.trim().toLowerCase();
      paint();
      const el = document.getElementById('econ-filter');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
    document.getElementById('btn-export-econ').addEventListener('click', () => {
      downloadCsv(
        'indonesia-economy-2024.csv',
        ['Indicator', 'Domain', 'Value', 'Source', 'Year'],
        filtered.map((r) => [r.name, r.category, r.value, r.source, r.year]),
      );
    });
  };

  paint();
}
