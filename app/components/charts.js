// Reusable inline SVG chart renderers and HTML/CSV formatting helpers.

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const fmt = (n, d = 1) =>
  Number(n).toLocaleString('en-US', {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });

export function drawSparklineSvg(values, stroke = '#0b726b') {
  const w = 240;
  const h = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = ((i / (values.length - 1 || 1)) * (w - 10) + 5).toFixed(1);
      const y = (h - 5 - ((v - min) / span) * (h - 10)).toFixed(1);
      return `${x},${y}`;
    })
    .join(' ');
  const last = pts.split(' ').pop().split(',');
  return `<svg class="kpi-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <polyline fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="3" fill="${stroke}"/>
  </svg>`;
}

export function drawDualTrendSvg(rows, mode = 'both', activeYear = 2024) {
  const w = 640;
  const h = 248;
  const pad = { t: 22, r: 22, b: 30, l: 40 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const minY = -3;
  const maxY = 7;
  const yPos = (v) => pad.t + ((maxY - v) / (maxY - minY)) * ph;
  const xPos = (i) => pad.l + (i / (rows.length - 1 || 1)) * pw;

  const gridVals = [-2, 0, 2, 4, 6];
  const grid = gridVals
    .map((v) => {
      const y = yPos(v).toFixed(1);
      const dash = v === 0 ? '' : 'stroke-dasharray="3,3"';
      const stroke = v === 0 ? '#9ab' : '#e3e8ee';
      return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="${stroke}" ${dash}/>
        <text x="${pad.l - 7}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="#5a6c7d">${v}%</text>`;
    })
    .join('');

  const cpiBars =
    mode === 'gdp'
      ? ''
      : rows
          .map((r, i) => {
            const x = xPos(i) - 11;
            const y0 = yPos(0);
            const y1 = yPos(r.cpi);
            const barH = Math.abs(y0 - y1);
            const fill = r.year === activeYear ? '#d97724' : '#e6a873';
            return `<rect x="${x.toFixed(1)}" y="${Math.min(y0, y1).toFixed(1)}" width="22" height="${barH.toFixed(1)}" rx="2" fill="${fill}" opacity="0.72"/>`;
          })
          .join('');

  const gdpLine =
    mode === 'cpi'
      ? ''
      : (() => {
          const pts = rows.map((r, i) => `${xPos(i).toFixed(1)},${yPos(r.gdpGrowth).toFixed(1)}`).join(' ');
          const dots = rows
            .map((r, i) => {
              const cx = xPos(i).toFixed(1);
              const cy = yPos(r.gdpGrowth).toFixed(1);
              const rad = r.year === activeYear ? 5 : 3.4;
              const fill = r.year === activeYear ? '#0f3557' : '#0b726b';
              return `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${fill}" stroke="#fff" stroke-width="1.5"/>
                <text x="${cx}" y="${(Number(cy) - 8).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f3557">${r.gdpGrowth.toFixed(1)}</text>`;
            })
            .join('');
          return `<polyline fill="none" stroke="#0b726b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/>${dots}`;
        })();

  const xLabels = rows
    .map(
      (r, i) =>
        `<text x="${xPos(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" font-weight="${r.year === activeYear ? 700 : 400}" fill="${r.year === activeYear ? '#0f3557' : '#5a6c7d'}">${r.year}</text>`,
    )
    .join('');

  const legend = `<g font-size="11.5" fill="#33475b">
    ${mode !== 'cpi' ? `<circle cx="${pad.l + 6}" cy="10" r="4" fill="#0b726b"/><text x="${pad.l + 15}" y="14">Real GDP Growth (%)</text>` : ''}
    ${mode !== 'gdp' ? `<rect x="${pad.l + 152}" y="5" width="10" height="10" rx="2" fill="#d97724" opacity="0.8"/><text x="${pad.l + 167}" y="14">CPI Inflation (% YoY)</text>` : ''}
  </g>`;

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Indonesia GDP Growth and CPI Inflation 2015 to 2024">
    ${legend}${grid}${cpiBars}${gdpLine}${xLabels}
  </svg>`;
}

export function drawVerticalBarsSvg(items, { valueKey = 'value', labelKey = 'label', unit = '%', height = 220 } = {}) {
  const w = 640;
  const h = height;
  const pad = { t: 24, r: 16, b: 36, l: 44 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const vals = items.map((d) => d[valueKey]);
  const rawMin = Math.min(0, ...vals);
  const rawMax = Math.max(0, ...vals);
  const stepUnit = rawMax > 100 ? 1500 : 4;
  const min = rawMin < 0 ? Math.floor(rawMin / stepUnit) * stepUnit : 0;
  const max = Math.ceil(rawMax / stepUnit) * stepUnit || stepUnit;
  const span = max - min || 1;
  const yPos = (v) => pad.t + ((max - v) / span) * ph;
  const zeroY = yPos(0);
  const step = pw / items.length;
  const bw = Math.max(8, Math.min(28, step * 0.66));

  const ticks = [];
  for (let t = min; t <= max; t += stepUnit) ticks.push(t);
  if (!ticks.includes(0)) ticks.push(0);
  const grid = [...new Set(ticks)]
    .map((v) => {
      const y = yPos(v).toFixed(1);
      const lbl = rawMax > 100 ? `${Math.round(v / 1000)}k` : `${v}${unit}`;
      return `<line x1="${pad.l}" y1="${y}" x2="${w - pad.r}" y2="${y}" stroke="${v === 0 ? '#789' : '#e6ebf0'}"/>
        <text x="${pad.l - 6}" y="${Number(y) + 4}" text-anchor="end" font-size="10.5" fill="#5a6c7d">${lbl}</text>`;
    })
    .join('');

  const bars = items
    .map((d, i) => {
      const v = d[valueKey];
      const x = pad.l + i * step + (step - bw) / 2;
      const y = v >= 0 ? yPos(v) : zeroY;
      const bh = Math.max(2, Math.abs(yPos(v) - zeroY));
      const fill = v < 0 ? '#b4342d' : i >= items.length - 4 ? '#0b726b' : '#1b4f7a';
      const showLbl = items.length <= 12 || i % 4 === 0 || i === items.length - 1;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}"/>
        ${showLbl ? `<text x="${(x + bw / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="10" fill="#4b5d6e">${esc(d[labelKey])}</text>` : ''}`;
    })
    .join('');

  const legend = `<g font-size="10.5" fill="#4b5d6e">
    <rect x="${pad.l}" y="6" width="9" height="9" rx="2" fill="#1b4f7a"/><text x="${pad.l + 13}" y="14">Prior periods</text>
    <rect x="${pad.l + 94}" y="6" width="9" height="9" rx="2" fill="#0b726b"/><text x="${pad.l + 107}" y="14">Latest 4 periods</text>
    ${rawMin < 0 ? `<rect x="${pad.l + 204}" y="6" width="9" height="9" rx="2" fill="#b4342d"/><text x="${pad.l + 217}" y="14">Contraction</text>` : ''}
  </g>`;

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Statistical bar chart">${legend}${grid}${bars}</svg>`;
}

export function drawHorizontalBarsSvg(items, { unit = '%', color = '#0b726b' } = {}) {
  const w = 520;
  const rowH = 27;
  const h = items.length * rowH + 10;
  const max = Math.max(...items.map((i) => i.value)) || 1;
  const labelW = 164;
  const barMaxW = w - labelW - 74;
  const rows = items
    .map((item, idx) => {
      const y = idx * rowH + 8;
      const bw = Math.max(4, (item.value / max) * barMaxW);
      const fill = item.color || color;
      return `<text x="0" y="${y + 13}" font-size="12" fill="#102437">${esc(item.label)}</text>
        <rect x="${labelW}" y="${y + 2}" width="${barMaxW}" height="14" rx="3" fill="#edf1f5"/>
        <rect x="${labelW}" y="${y + 2}" width="${bw.toFixed(1)}" height="14" rx="3" fill="${fill}"/>
        <text x="${labelW + barMaxW + 8}" y="${y + 13}" font-size="12" font-weight="600" fill="#102437">${fmt(item.value, item.decimals ?? 1)}${esc(unit)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Horizontal comparison chart">${rows}</svg>`;
}

export function drawPyramidSvg(cohorts, mode = 'millions', selectedAge = '25-29') {
  const w = 540;
  const rowH = 19;
  const top = 26;
  const h = cohorts.length * rowH + top + 20;
  const cx = w / 2;
  const gap = 26;
  const maxArm = cx - gap - 44;
  const total = cohorts.reduce((s, c) => s + c.male + c.female, 0);
  const valOf = (v) => (mode === 'pct' ? (v / total) * 100 : v);
  const maxV = Math.max(...cohorts.map((c) => Math.max(valOf(c.male), valOf(c.female)))) || 1;

  const rows = cohorts
    .map((c, idx) => {
      const y = top + (cohorts.length - 1 - idx) * rowH;
      const mv = valOf(c.male);
      const fv = valOf(c.female);
      const mw = (mv / maxV) * maxArm;
      const fw = (fv / maxV) * maxArm;
      const isSel = c.age === selectedAge;
      const bg = isSel ? `<rect x="4" y="${y - 1}" width="${w - 8}" height="${rowH - 1}" rx="3" fill="#edf5f4"/>` : '';
      return `<g class="map-tile" data-age="${esc(c.age)}">${bg}
        <rect x="${(cx - gap - mw).toFixed(1)}" y="${y + 2}" width="${mw.toFixed(1)}" height="12" rx="2" fill="${isSel ? '#0a2540' : '#1b4f7a'}"/>
        <rect x="${(cx + gap).toFixed(1)}" y="${y + 2}" width="${fw.toFixed(1)}" height="12" rx="2" fill="${isSel ? '#085852' : '#0b726b'}"/>
        <text x="${cx}" y="${y + 12}" text-anchor="middle" font-size="10.5" font-weight="${isSel ? 700 : 500}" fill="#102437">${esc(c.age)}</text>
        <text x="${(cx - gap - mw - 5).toFixed(1)}" y="${y + 12}" text-anchor="end" font-size="9.5" fill="#4b5d6e">${fmt(mv, mode === 'pct' ? 1 : 2)}</text>
        <text x="${(cx + gap + fw + 5).toFixed(1)}" y="${y + 12}" text-anchor="start" font-size="9.5" fill="#4b5d6e">${fmt(fv, mode === 'pct' ? 1 : 2)}</text>
      </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Indonesia Population Pyramid by 5-year age group">
    <text x="${cx - gap}" y="15" text-anchor="end" font-size="11.5" font-weight="700" fill="#1b4f7a">Male (${mode === 'pct' ? '%' : 'M'})</text>
    <text x="${cx}" y="15" text-anchor="middle" font-size="11" fill="#5a6c7d">Age</text>
    <text x="${cx + gap}" y="15" text-anchor="start" font-size="11.5" font-weight="700" fill="#0b726b">Female (${mode === 'pct' ? '%' : 'M'})</text>
    ${rows}
  </svg>`;
}

export function downloadCsv(filename, headers, rows) {
  const escapeCsv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(escapeCsv).join(','), ...rows.map((r) => r.map(escapeCsv).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
