// Macroeconomic, sectoral, fiscal, and price indicators (BPS, Bank Indonesia, Ministry of Finance RI).

export const QUARTERLY_GDP = [
  { q: '20Q1', yoy: 2.97, idrT: 3922 },
  { q: '20Q2', yoy: -5.32, idrT: 3688 },
  { q: '20Q3', yoy: -3.49, idrT: 3895 },
  { q: '20Q4', yoy: -2.19, idrT: 3938 },
  { q: '21Q1', yoy: -0.70, idrT: 3970 },
  { q: '21Q2', yoy: 7.07, idrT: 4176 },
  { q: '21Q3', yoy: 3.51, idrT: 4326 },
  { q: '21Q4', yoy: 5.02, idrT: 4505 },
  { q: '22Q1', yoy: 5.02, idrT: 4513 },
  { q: '22Q2', yoy: 5.45, idrT: 4920 },
  { q: '22Q3', yoy: 5.73, idrT: 5091 },
  { q: '22Q4', yoy: 5.01, idrT: 5064 },
  { q: '23Q1', yoy: 5.04, idrT: 5072 },
  { q: '23Q2', yoy: 5.17, idrT: 5227 },
  { q: '23Q3', yoy: 4.94, idrT: 5296 },
  { q: '23Q4', yoy: 5.04, idrT: 5297 },
  { q: '24Q1', yoy: 5.11, idrT: 5288 },
  { q: '24Q2', yoy: 5.05, idrT: 5536 },
  { q: '24Q3', yoy: 4.95, idrT: 5638 },
  { q: '24Q4', yoy: 5.02, idrT: 5677 },
];

export const GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.98, growth: 4.43, color: '#0f3557' },
  { label: 'Wholesale & Retail Trade', value: 13.07, growth: 4.86, color: '#0b726b' },
  { label: 'Agriculture & Forestry', value: 12.61, growth: 0.67, color: '#1e8c7f' },
  { label: 'Construction', value: 10.09, growth: 7.02, color: '#2b6796' },
  { label: 'Mining & Quarrying', value: 9.15, growth: 4.90, color: '#b85d19' },
  { label: 'Transport & Storage', value: 6.17, growth: 8.69, color: '#0f3557' },
  { label: 'Information & Telecom', value: 4.34, growth: 7.56, color: '#397d9e' },
  { label: 'Financial & Insurance', value: 4.18, growth: 4.65, color: '#536f85' },
];

export const FISCAL_SERIES = [
  { year: 2020, revIdrT: 1647.8, expIdrT: 2595.5, deficitPct: -6.14, debtPct: 39.4, source: 'MoF RI APBN Realization' },
  { year: 2021, revIdrT: 2011.3, expIdrT: 2786.4, deficitPct: -4.57, debtPct: 40.7, source: 'MoF RI APBN Realization' },
  { year: 2022, revIdrT: 2635.8, expIdrT: 3096.3, deficitPct: -2.35, debtPct: 39.7, source: 'MoF RI APBN Realization' },
  { year: 2023, revIdrT: 2783.9, expIdrT: 3121.2, deficitPct: -1.61, debtPct: 39.0, source: 'MoF RI APBN Realization' },
  { year: 2024, revIdrT: 2842.5, expIdrT: 3350.3, deficitPct: -2.29, debtPct: 39.4, source: 'MoF RI APBN Realization' },
];

export const MACRO_INDICATORS = [
  { name: 'Nominal GDP', category: 'National Accounts', value: 'IDR 22,139T ($1.41T)', year: 2024, source: 'BPS National Accounts' },
  { name: 'Real GDP Growth', category: 'National Accounts', value: '5.03% YoY', year: 2024, source: 'BPS National Accounts' },
  { name: 'Household Consumption Share', category: 'National Accounts', value: '54.04% of GDP', year: 2024, source: 'BPS Expenditure Accounts' },
  { name: 'Gross Fixed Capital Formation', category: 'National Accounts', value: '29.15% of GDP (+4.61%)', year: 2024, source: 'BPS Expenditure Accounts' },
  { name: 'GDP per Capita (Nominal)', category: 'National Accounts', value: 'IDR 78.6M ($4,960)', year: 2024, source: 'BPS National Accounts' },
  { name: 'Headline CPI Inflation (Dec YoY)', category: 'Prices & Monetary', value: '1.57%', year: 2024, source: 'BPS CPI Release' },
  { name: 'Core CPI Inflation (Dec YoY)', category: 'Prices & Monetary', value: '2.26%', year: 2024, source: 'BPS CPI Release' },
  { name: 'Bank Indonesia Policy Rate', category: 'Prices & Monetary', value: '6.00%', year: 2024, source: 'Bank Indonesia' },
  { name: 'Broad Money (M2) Growth', category: 'Prices & Monetary', value: '+7.6% YoY (IDR 9,210T)', year: 2024, source: 'Bank Indonesia' },
  { name: 'USD/IDR Period Average', category: 'Prices & Monetary', value: 'IDR 15,853 / USD', year: 2024, source: 'Bank Indonesia JISDOR' },
  { name: 'State Revenue Realization', category: 'Fiscal & Debt', value: 'IDR 2,842.5T', year: 2024, source: 'Ministry of Finance RI' },
  { name: 'State Expenditure Realization', category: 'Fiscal & Debt', value: 'IDR 3,350.3T', year: 2024, source: 'Ministry of Finance RI' },
  { name: 'Fiscal Deficit (% of GDP)', category: 'Fiscal & Debt', value: '-2.29% (below 3% cap)', year: 2024, source: 'Ministry of Finance RI' },
  { name: 'Central Government Debt Ratio', category: 'Fiscal & Debt', value: '39.4% of GDP', year: 2024, source: 'Ministry of Finance DJPPR' },
];
