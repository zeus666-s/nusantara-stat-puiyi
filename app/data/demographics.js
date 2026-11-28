// Population age structure, labor force (Sakernas), education, and human development (BPS 2024).

export const DEMO_KPIS = [
  { label: 'Median Age', value: '30.1 yrs', note: 'Demographic dividend window active', source: 'BPS Population Projection', year: 2024 },
  { label: 'Dependency Ratio', value: '46.4%', note: '46.4 dependents per 100 working-age', source: 'BPS Population Projection', year: 2024 },
  { label: 'Labor Force (Aug)', value: '152.11M', note: 'Participation rate 70.63% (TPAK)', source: 'BPS Sakernas', year: 2024 },
  { label: 'Human Dev. Index', value: '75.02', note: '+0.85% vs 2023 (High HDI tier)', source: 'BPS IPM / HDI Release', year: 2024 },
];

export const AGE_COHORTS = [
  { age: '0-4', male: 11.18, female: 10.67 },
  { age: '5-9', male: 11.42, female: 10.92 },
  { age: '10-14', male: 11.35, female: 10.84 },
  { age: '15-19', male: 11.31, female: 10.79 },
  { age: '20-24', male: 11.39, female: 10.91 },
  { age: '25-29', male: 11.24, female: 10.88 },
  { age: '30-34', male: 10.96, female: 10.74 },
  { age: '35-39', male: 10.72, female: 10.58 },
  { age: '40-44', male: 10.34, female: 10.22 },
  { age: '45-49', male: 9.52, female: 9.48 },
  { age: '50-54', male: 8.46, female: 8.49 },
  { age: '55-59', male: 7.05, female: 7.19 },
  { age: '60-64', male: 5.56, female: 5.79 },
  { age: '65-69', male: 4.18, female: 4.49 },
  { age: '70-74', male: 2.74, female: 3.11 },
  { age: '75+', male: 2.28, female: 2.80 },
];

export const LABOR_SECTORS = [
  { label: 'Agriculture, Forestry & Fishing', value: 28.18, color: '#0b726b' },
  { label: 'Wholesale & Retail Trade', value: 18.89, color: '#0f3557' },
  { label: 'Manufacturing Industry', value: 13.84, color: '#2b6796' },
  { label: 'Accommodation & Food Services', value: 7.45, color: '#b85d19' },
  { label: 'Construction', value: 6.38, color: '#536f85' },
  { label: 'Education & Health Services', value: 6.24, color: '#1e8c7f' },
];

export const SOCIAL_TABLE = [
  { metric: 'Total Employment', value: '144.64M workers (+4.79M YoY)', source: 'BPS Sakernas Aug', year: 2024 },
  { metric: 'Open Unemployment Rate (TPT)', value: '4.91% (7.47M persons)', source: 'BPS Sakernas Aug', year: 2024 },
  { metric: 'Formal vs Informal Employment', value: '42.05% formal / 57.95% informal', source: 'BPS Sakernas Aug', year: 2024 },
  { metric: 'Adult Literacy Rate (15+)', value: '96.44%', source: 'BPS Susenas', year: 2024 },
  { metric: 'Mean Years of Schooling', value: '8.85 years (Expected: 13.21 yrs)', source: 'BPS HDI Release', year: 2024 },
  { metric: 'Life Expectancy at Birth', value: '74.15 years', source: 'BPS HDI Release', year: 2024 },
  { metric: 'Income Inequality (Gini Ratio)', value: '0.381 (Sep 2024)', source: 'BPS Susenas', year: 2024 },
  { metric: 'Urban Population Share', value: '59.1% living in urban areas', source: 'BPS Population Projection', year: 2024 },
];
