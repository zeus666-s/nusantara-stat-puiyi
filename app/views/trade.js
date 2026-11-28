import { esc, fmt, drawVerticalBarsSvg, drawHorizontalBarsSvg } from '../components/charts.js';
import { TRADE_ANNUAL, EXPORT_PARTNERS, EXPORT_COMMODITIES, EXTERNAL_ENERGY } from '../data/trade.js';

export function renderTrade(root) {
  let tradeView = 'partners';
  let tradeMetric = 'balance';

  const paint = () => {
    const barItems = TRADE_ANNUAL.map((t) => ({
      label: String(t.year),
      value: t[tradeMetric],
    }));

    const rankItems = tradeView === 'partners' ? EXPORT_PARTNERS : EXPORT_COMMODITIES;

    const annualRows = TRADE_ANNUAL.map(
      (t) => `<tr>
        <td><strong>${t.year}</strong></td>
        <td class="num">$${fmt(t.exports, 1)}B</td>
        <td class="num">$${fmt(t.imports, 1)}B</td>
        <td class="num"><span class="badge ${t.balance >= 0 ? 'badge-up' : 'badge-down'}">${t.balance >= 0 ? '+' : ''}$${fmt(t.balance, 1)}B</span></td>
        <td>BPS Foreign Trade Statistics (${t.year})</td>
      </tr>`,
    ).join('');

    const extRows = EXTERNAL_ENERGY.map(
      (r) => `<tr><td><strong>${esc(r.metric)}</strong></td><td>${esc(r.value)}</td><td>${esc(r.source)}</td><td class="num">${r.year}</td></tr>`,
    ).join('');

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1>External Trade, Reserves &amp; Energy Transition</h1>
          <p>56 consecutive months of merchandise trade surplus through 2024, downstream metal exports, and grid mix.</p>
        </div>
      </div>

      <section class="grid-even">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Merchandise Trade Performance (2018–2024)</h2>
              <span class="source-note">Source: BPS Foreign Trade Statistics (USD Billions, 2018–2024)</span>
            </div>
            <div class="controls">
              <button type="button" class="pill ${tradeMetric === 'balance' ? 'active' : ''}" data-tm="balance">Trade Balance</button>
              <button type="button" class="pill ${tradeMetric === 'exports' ? 'active' : ''}" data-tm="exports">Exports</button>
              <button type="button" class="pill ${tradeMetric === 'imports' ? 'active' : ''}" data-tm="imports">Imports</button>
            </div>
          </div>
          <div class="chart-wrap">${drawVerticalBarsSvg(barItems, { unit: 'B', height: 224 })}</div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>${tradeView === 'partners' ? 'Top Export Destinations (2024, USD B)' : 'Top Export Commodities (2024, USD B)'}</h2>
              <span class="source-note">Source: BPS Non-Oil &amp; Total Export Tabulations (2024)</span>
            </div>
            <div class="controls">
              <button type="button" class="pill ${tradeView === 'partners' ? 'active' : ''}" data-tv="partners">By Partner</button>
              <button type="button" class="pill ${tradeView === 'commodities' ? 'active' : ''}" data-tv="commodities">By Commodity</button>
            </div>
          </div>
          <div class="chart-wrap">${drawHorizontalBarsSvg(rankItems, { unit: 'B' })}</div>
        </div>
      </section>

      <section class="grid-even">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Annual Trade Balance Ledger (USD Billions)</h2>
              <span class="source-note">5-year surplus streak driven by processed metals &amp; commodities</span>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th><th>Source</th></tr></thead>
              <tbody>${annualRows}</tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div>
              <h2>Balance of Payments &amp; Energy Mix</h2>
              <span class="source-note">Source: Bank Indonesia, BKPM &amp; Ministry of Energy and Mineral Resources (2024)</span>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Indicator</th><th>Value</th><th>Source</th><th class="num">Year</th></tr></thead>
              <tbody>${extRows}</tbody>
            </table>
          </div>
        </div>
      </section>`;

    root.querySelectorAll('[data-tm]').forEach((b) =>
      b.addEventListener('click', () => {
        tradeMetric = b.dataset.tm;
        paint();
      }),
    );
    root.querySelectorAll('[data-tv]').forEach((b) =>
      b.addEventListener('click', () => {
        tradeView = b.dataset.tv;
        paint();
      }),
    );
  };

  paint();
}
