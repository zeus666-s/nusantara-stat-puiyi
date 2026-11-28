import { esc, fmt, drawSparklineSvg, drawDualTrendSvg } from '../components/charts.js';
import { NATIONAL_PROFILE, HEADLINE_KPIS, ANNUAL_MACRO, RELEASES } from '../data/overview.js';

export function renderOverview(root) {
  let mode = 'both';
  let activeYear = 2024;

  const paint = () => {
    const sel = ANNUAL_MACRO.find((r) => r.year === activeYear) || ANNUAL_MACRO[ANNUAL_MACRO.length - 1];
    const kpiHtml = HEADLINE_KPIS.map((k) => {
      const toneCls = k.tone === 'up' ? 'badge-up' : k.tone === 'down' ? 'badge-down' : 'badge-neutral';
      return `<a class="kpi-card" href="${k.route}">
        <div class="kpi-top">
          <span class="kpi-label">${esc(k.label)}</span>
          <span class="badge ${toneCls}">${esc(k.delta)}</span>
        </div>
        <div class="kpi-val">${esc(k.value)}</div>
        <div class="kpi-sub">${esc(k.sub)}</div>
        ${drawSparklineSvg(k.spark, k.color)}
        <div class="kpi-foot"><span>${esc(k.source)}</span><strong>${k.year}</strong></div>
      </a>`;
    }).join('');

    const yearBtns = ANNUAL_MACRO.map(
      (r) => `<button type="button" class="year-btn ${r.year === activeYear ? 'active' : ''}" data-year="${r.year}">${r.year}</button>`,
    ).join('');

    const releasesHtml = RELEASES.map(
      (r) => `<li>
        <strong><a href="${r.route}">${esc(r.title)}</a></strong>
        <div>${esc(r.note)}</div>
        <small>${esc(r.agency)} · ${esc(r.id)} · Reference: ${esc(r.period)}</small>
      </li>`,
    ).join('');

    root.innerHTML = `
      <section class="hero-strip">
        <div>
          <h1>${esc(NATIONAL_PROFILE.country)} — National Statistical Overview</h1>
          <p>Verified macroeconomic, demographic, regional, and external trade indicators across ${NATIONAL_PROFILE.provinces} provinces. Every figure cites its issuing agency and reference year.</p>
        </div>
        <div class="hero-meta">
          <span class="badge">ISO ${esc(NATIONAL_PROFILE.iso3)}</span>
          <span class="badge">${esc(NATIONAL_PROFILE.cycle)}</span>
          <span class="badge">Base GDP 2010 · CPI 2022</span>
        </div>
      </section>

      <section class="kpi-grid" aria-label="Headline national indicators">${kpiHtml}</section>

      <section class="domain-grid" aria-label="Statistical domains">
        <a class="domain-tile" href="#/economy"><strong>Economy &amp; Fiscal &rarr;</strong><span>Quarterly GDP, 9 sectors, APBN budget &amp; CSV</span></a>
        <a class="domain-tile" href="#/demographics"><strong>Demographics &amp; Labor &rarr;</strong><span>Population pyramid, Sakernas jobs &amp; HDI</span></a>
        <a class="domain-tile" href="#/regions"><strong>Regional Atlas &rarr;</strong><span>Interactive tile map &amp; 25 major provinces</span></a>
        <a class="domain-tile" href="#/trade"><strong>Trade &amp; Energy &rarr;</strong><span>$264.7B exports, partners, FX &amp; renewables</span></a>
        <a class="domain-tile" href="#/methodology"><strong>Sources &amp; Open Data &rarr;</strong><span>Agency notes, definitions &amp; full CSV export</span></a>
      </section>

      <section class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>10-Year Macroeconomic Trajectory (2015–2024)</h2>
              <span class="source-note">Source: BPS Statistics Indonesia, National Accounts &amp; CPI Releases (2015–2024)</span>
            </div>
            <div class="controls">
              <button type="button" class="pill ${mode === 'both' ? 'active' : ''}" data-mode="both">Both</button>
              <button type="button" class="pill ${mode === 'gdp' ? 'active' : ''}" data-mode="gdp">GDP Growth</button>
              <button type="button" class="pill ${mode === 'cpi' ? 'active' : ''}" data-mode="cpi">CPI Inflation</button>
            </div>
          </div>
          <div class="chart-wrap">${drawDualTrendSvg(ANNUAL_MACRO, mode, activeYear)}</div>
          <div class="year-strip">
            <div class="year-buttons">${yearBtns}</div>
            <div class="year-detail">${sel.year}: Real GDP <strong>${sel.gdpGrowth > 0 ? '+' : ''}${fmt(sel.gdpGrowth, 2)}%</strong> · CPI <strong>${fmt(sel.cpi, 2)}%</strong> · Nominal <strong>IDR ${sel.gdpIdrT.toLocaleString('en-US')}T</strong> ($${sel.perCapUsd.toLocaleString('en-US')}/cap)</div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Latest Statistical Releases</h2>
              <span class="source-note">Official publications indexed in this compendium</span>
            </div>
          </div>
          <ul class="callout-list">${releasesHtml}</ul>
        </div>
      </section>`;

    root.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        paint();
      });
    });
    root.querySelectorAll('[data-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeYear = Number(btn.dataset.year);
        paint();
      });
    });
  };

  paint();
}
