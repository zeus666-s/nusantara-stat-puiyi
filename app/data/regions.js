// Provincial & Island-Corridor indicators (BPS Regional Accounts, Susenas & IPM 2024).

export const ISLAND_CORRIDORS = [
  { island: 'Java', shareGdp: 57.02, popM: 156.9, growth: 4.92 },
  { island: 'Sumatra', shareGdp: 22.14, popM: 61.5, growth: 4.45 },
  { island: 'Kalimantan', shareGdp: 8.21, popM: 17.5, growth: 5.52 },
  { island: 'Sulawesi', shareGdp: 7.12, popM: 20.8, growth: 6.18 },
  { island: 'Bali & Nusa Tenggara', shareGdp: 2.79, popM: 15.8, growth: 5.04 },
  { island: 'Maluku & Papua', shareGdp: 2.72, popM: 9.1, growth: 7.81 },
];

export const PROVINCES = [
  { code: 'AC', name: 'Aceh', island: 'Sumatra', x: 0, y: 0, popM: 5.55, grdpPerCap: 43.9, poverty: 12.64, hdi: 75.03, growth: 4.66 },
  { code: 'SU', name: 'North Sumatra', island: 'Sumatra', x: 1, y: 0, popM: 15.58, grdpPerCap: 73.6, poverty: 7.19, hdi: 75.76, growth: 5.03 },
  { code: 'RI', name: 'Riau', island: 'Sumatra', x: 2, y: 0, popM: 6.73, grdpPerCap: 165.4, poverty: 6.36, hdi: 75.67, growth: 4.42 },
  { code: 'KR', name: 'Riau Islands', island: 'Sumatra', x: 3, y: 0, popM: 2.18, grdpPerCap: 160.8, poverty: 4.78, hdi: 79.89, growth: 5.02 },
  { code: 'SB', name: 'West Sumatra', island: 'Sumatra', x: 1, y: 1, popM: 5.84, grdpPerCap: 56.9, poverty: 5.42, hdi: 76.43, growth: 4.36 },
  { code: 'SS', name: 'South Sumatra', island: 'Sumatra', x: 2, y: 1, popM: 8.84, grdpPerCap: 75.2, poverty: 10.51, hdi: 73.84, growth: 5.03 },
  { code: 'LA', name: 'Lampung', island: 'Sumatra', x: 2, y: 2, popM: 9.42, grdpPerCap: 51.3, poverty: 10.62, hdi: 73.13, growth: 4.57 },
  { code: 'JK', name: 'DKI Jakarta', island: 'Java', x: 3, y: 2, popM: 10.68, grdpPerCap: 344.3, poverty: 4.14, hdi: 84.15, growth: 4.90 },
  { code: 'BT', name: 'Banten', island: 'Java', x: 2, y: 3, popM: 12.43, grdpPerCap: 70.3, poverty: 5.70, hdi: 76.35, growth: 4.79 },
  { code: 'JB', name: 'West Java', island: 'Java', x: 3, y: 3, popM: 50.34, grdpPerCap: 56.1, poverty: 7.08, hdi: 74.92, growth: 4.95 },
  { code: 'JT', name: 'Central Java', island: 'Java', x: 4, y: 3, popM: 37.89, grdpPerCap: 47.9, poverty: 9.58, hdi: 73.87, growth: 4.95 },
  { code: 'YO', name: 'DI Yogyakarta', island: 'Java', x: 5, y: 3, popM: 3.76, grdpPerCap: 51.2, poverty: 10.40, hdi: 81.62, growth: 5.03 },
  { code: 'JI', name: 'East Java', island: 'Java', x: 6, y: 3, popM: 41.81, grdpPerCap: 75.7, poverty: 9.56, hdi: 75.35, growth: 4.93 },
  { code: 'BA', name: 'Bali', island: 'Bali & East', x: 7, y: 3, popM: 4.43, grdpPerCap: 67.3, poverty: 3.80, hdi: 78.63, growth: 5.48 },
  { code: 'NB', name: 'West Nusa Tenggara', island: 'Bali & East', x: 8, y: 3, popM: 5.65, grdpPerCap: 32.3, poverty: 11.91, hdi: 73.10, growth: 5.30 },
  { code: 'NT', name: 'East Nusa Tenggara', island: 'Bali & East', x: 9, y: 3, popM: 5.66, grdpPerCap: 24.3, poverty: 19.02, hdi: 69.14, growth: 3.72 },
  { code: 'KB', name: 'West Kalimantan', island: 'Kalimantan', x: 4, y: 0, popM: 5.69, grdpPerCap: 52.8, poverty: 6.25, hdi: 71.19, growth: 4.91 },
  { code: 'KT', name: 'Central Kalimantan', island: 'Kalimantan', x: 5, y: 0, popM: 2.81, grdpPerCap: 79.1, poverty: 5.26, hdi: 74.28, growth: 4.46 },
  { code: 'KS', name: 'South Kalimantan', island: 'Kalimantan', x: 5, y: 1, popM: 4.27, grdpPerCap: 66.8, poverty: 4.02, hdi: 75.19, growth: 5.05 },
  { code: 'KI', name: 'East Kalimantan', island: 'Kalimantan', x: 6, y: 0, popM: 4.05, grdpPerCap: 212.2, poverty: 5.51, hdi: 78.79, growth: 6.17 },
  { code: 'SA', name: 'North Sulawesi', island: 'Sulawesi', x: 8, y: 0, popM: 2.70, grdpPerCap: 68.8, poverty: 6.70, hdi: 75.68, growth: 5.39 },
  { code: 'ST', name: 'Central Sulawesi', island: 'Sulawesi', x: 7, y: 1, popM: 3.12, grdpPerCap: 120.4, poverty: 11.04, hdi: 72.24, growth: 9.89 },
  { code: 'SN', name: 'South Sulawesi', island: 'Sulawesi', x: 7, y: 2, popM: 9.46, grdpPerCap: 73.6, poverty: 7.77, hdi: 74.60, growth: 5.02 },
  { code: 'MU', name: 'North Maluku', island: 'Bali & East', x: 9, y: 0, popM: 1.36, grdpPerCap: 70.6, poverty: 6.03, hdi: 71.84, growth: 13.73 },
  { code: 'PA', name: 'Papua', island: 'Bali & East', x: 10, y: 1, popM: 1.06, grdpPerCap: 79.2, poverty: 18.09, hdi: 73.83, growth: 4.74 },
];
