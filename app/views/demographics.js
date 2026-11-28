import { esc, fmt, drawPyramidSvg, drawHorizontalBarsSvg } from '../components/charts.js';
import { DEMO_KPIS, AGE_COHORTS, LABOR_SECTORS, SOCIAL_TABLE } from '../data/demographics.js';

export function renderDemographics(root) {
  let mode = 'millions';
  let selectedAge = '25-29';

  const totalPop = AGE_COHORTS.reduce((s, c) => s + c.male + c.female, 0);

  const paint = () => {
    const kpis = DEMO_KPIS.map(
      (k) => `<div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">${esc(k.label)}</span><span class="badge badge-light">${k.year}</span></div>
        <div class="kpi-val">${esc(k.value)}</div>
        <div class="kpi-sub">${esc(k.note)}</div>
        <div class="kpi-foot"><span>${esc(k.source)}</span></div>
      </div>`,
    ).join('');

    const cohort = AGE_COHORTS.find((c) => c.age === selectedAge) || AGE_COHORTS[5];
    const cTotal = cohort.male + cohort.female;
    const cPct = (cTotal / totalPop) * 100;

    const socialRows = SOCIAL_TABLE.map(
      (r) => `<tr><td><strong>${esc(r.metric)}</strong></td><td>${esc(r.value)}</td><td>${esc(r.source)}</td><td class="num">${r.year}</td></tr>`,
    ).join('');

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Demographics, Labor &amp; Human Capital</h1>
          <p>Age-sex structure (281.60M baseline 2024), Sakernas employment distribution, and human development indicators.</p>
        </div>
      </div>

      <section class="kpi-grid kpi-grid-4">${kpis}</section>

      <section class="grid-even">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Population Pyramid (2024, 281.60M)</h2>
              <span class="source-note">Source: BPS Population Projection · Tap cohort</span>
            </div>
            <div class="controls">
              <button type="button" class="pill ${mode === 'millions' ? 'active' : ''}" data-pm="millions">Millions</button>
              <button type="button" class="pill ${mode === 'pct' ? 'active' : ''}" data-pm="pct">% Share</button>
            </div>
          </div>
          <div class="chart-wrap">${drawPyramidSvg(AGE_COHORTS, mode, selectedAge)}</div>
          <div class="spotlight">
            <h3>Age Group ${esc(cohort.age)} yrs</h3>
            <div class="spotlight-metrics">
              <div><strong>${fmt(cohort.male, 2)}M</strong><span>Male</span></div>
              <div><strong>${fmt(cohort.female, 2)}M</strong><span>Female</span></div>
              <div><strong>${fmt(cTotal, 2)}M</strong><span>Combined</span></div>
              <div><strong>${fmt(cPct, 1)}%</strong><span>Share of Total</span></div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Employment Share by Major Sector (Aug 2024)</h2>
              <span class="source-note">Source: BPS National Labor Force Survey / Sakernas (2024)</span>
            </div>
          </div>
          <div class="chart-wrap">${drawHorizontalBarsSvg(LABOR_SECTORS, { unit: '%' })}</div>
          <h3 style="margin:14px 0 8px;font-size:15px;">Human Capital &amp; Inequality Benchmarks</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Indicator</th><th>Value</th><th>Source</th><th class="num">Year</th></tr></thead>
              <tbody>${socialRows}</tbody>
            </table>
          </div>
        </div>
      </section>`;

    root.querySelectorAll('[data-pm]').forEach((b) =>
      b.addEventListener('click', () => {
        mode = b.dataset.pm;
        paint();
      }),
    );
    root.querySelectorAll('[data-age]').forEach((g) =>
      g.addEventListener('click', () => {
        selectedAge = g.dataset.age;
        paint();
      }),
    );
  };

  paint();
}
