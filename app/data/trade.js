// External sector, merchandise trade, reserves, and energy transition (BPS, Bank Indonesia, MEMR 2024).

export const TRADE_ANNUAL = [
  { year: 2018, exports: 180.0, imports: 188.7, balance: -8.7 },
  { year: 2019, exports: 167.7, imports: 171.3, balance: -3.6 },
  { year: 2020, exports: 163.2, imports: 141.6, balance: 21.6 },
  { year: 2021, exports: 231.6, imports: 196.2, balance: 35.4 },
  { year: 2022, exports: 291.9, imports: 237.4, balance: 54.5 },
  { year: 2023, exports: 258.8, imports: 221.9, balance: 36.9 },
  { year: 2024, exports: 264.7, imports: 233.7, balance: 31.0 },
];

export const EXPORT_PARTNERS = [
  { label: 'China', value: 62.4, color: '#0f3557' },
  { label: 'United States', value: 26.3, color: '#0b726b' },
  { label: 'India', value: 20.3, color: '#2b6796' },
  { label: 'Japan', value: 19.7, color: '#1e8c7f' },
  { label: 'Malaysia', value: 12.1, color: '#536f85' },
  { label: 'Philippines', value: 11.1, color: '#b85d19' },
  { label: 'Singapore', value: 10.6, color: '#397d9e' },
  { label: 'South Korea', value: 9.8, color: '#6793b2' },
];

export const EXPORT_COMMODITIES = [
  { label: 'Mineral Fuels (Coal & Gas)', value: 55.2, color: '#0f3557' },
  { label: 'Nickel, Iron & Steel (HS72/75)', value: 33.8, color: '#0b726b' },
  { label: 'Palm & Vegetable Oils (HS15)', value: 26.7, color: '#1e8c7f' },
  { label: 'Electrical Machinery (HS85)', value: 15.6, color: '#2b6796' },
  { label: 'Vehicles & Parts (HS87)', value: 11.4, color: '#b85d19' },
  { label: 'Footwear & Apparel (HS61/64)', value: 11.9, color: '#536f85' },
  { label: 'Precious Metals & Jewelry', value: 9.1, color: '#397d9e' },
  { label: 'Organic Chemicals (HS29)', value: 7.5, color: '#6793b2' },
];

export const EXTERNAL_ENERGY = [
  { metric: 'Foreign Exchange Reserves (Dec)', value: '$155.7B (6.7 mos imports)', source: 'Bank Indonesia', year: 2024 },
  { metric: 'Current Account Balance', value: '-0.6% of GDP (narrow deficit)', source: 'Bank Indonesia BoP', year: 2024 },
  { metric: 'Foreign Direct Investment (Net)', value: 'IDR 900.2T (+20.8% YoY)', source: 'Ministry of Investment / BKPM', year: 2024 },
  { metric: 'Installed Power Capacity', value: '91.2 GW (National Grid)', source: 'MEMR Energy Handbook', year: 2024 },
  { metric: 'Renewable Energy Share (Power)', value: '14.1% (Hydro, Geothermal, Solar)', source: 'MEMR Energy Handbook', year: 2024 },
  { metric: 'National Electrification Ratio', value: '99.79% of households', source: 'MEMR Electricity Report', year: 2024 },
];
