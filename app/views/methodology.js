import { esc, downloadCsv } from '../components/charts.js';
import { AGENCIES, METHODS } from '../data/methodology.js';
import { ANNUAL_MACRO } from '../data/overview.js';

export function renderMethodology(root) {
  const agencyRows = AGENCIES.map(
    (a) => `<tr><td><strong>${esc(a.abbr)}</strong></td><td>${esc(a.name)}</td><td>${esc(a.mandate)}</td></tr>`,
  ).join('');

  const methodCards = METHODS.map(
    (m) => `<li><strong>${esc(m.term)}</strong><div>${esc(m.detail)}</div></li>`,
  ).join('');

  root.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Methodology, Sources &amp; Open Data</h1>
        <p>Statistical standards, survey cycles, issuing agencies, and machine-readable CSV export.</p>
      </div>
      <button type="button" id="btn-export-all" class="btn">Export Macro Series CSV</button>
    </div>

    <section class="grid-even">
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>Survey &amp; Rebasing Standards</h2>
            <span class="source-note">Harmonized to SNA 2008, ILO 19th ICLS, and IMF SDDS</span>
          </div>
        </div>
        <ul class="callout-list">${methodCards}</ul>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h2>Official Issuing Agencies</h2>
            <span class="source-note">Primary authoritative releases indexed across all pages</span>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Code</th><th>Agency</th><th>Statistical Mandate</th></tr></thead>
            <tbody>${agencyRows}</tbody>
          </table>
        </div>
      </div>
    </section>`;

  document.getElementById('btn-export-all').addEventListener('click', () => {
    downloadCsv(
      'indonesia-annual-macro-2015-2024.csv',
      ['Year', 'Real_GDP_Growth_Pct', 'CPI_Inflation_Dec_Pct', 'Nominal_GDP_IDR_T', 'GDP_Per_Capita_USD', 'Source'],
      ANNUAL_MACRO.map((r) => [r.year, r.gdpGrowth, r.cpi, r.gdpIdrT, r.perCapUsd, 'BPS Statistics Indonesia']),
    );
  });
}
