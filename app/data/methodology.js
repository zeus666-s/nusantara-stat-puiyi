// Issuing statistical agencies, survey standards, and definitions.

export const AGENCIES = [
  { abbr: 'BPS', name: 'Badan Pusat Statistik (BPS Statistics Indonesia)', mandate: 'National accounts (GDP/GRDP), CPI inflation, Population Census/Projection, Sakernas labor survey, Susenas poverty & Gini, Foreign Trade.' },
  { abbr: 'BI', name: 'Bank Indonesia', mandate: 'BI-Rate monetary policy, Balance of Payments, Foreign Exchange Reserves, Broad Money (M2), and JISDOR FX rates.' },
  { abbr: 'MoF RI', name: 'Ministry of Finance (Kemenkeu)', mandate: 'Central government APBN revenue/expenditure realization, fiscal deficit (capped at 3% GDP by Law 17/2003), and sovereign debt statistics.' },
  { abbr: 'MEMR', name: 'Ministry of Energy & Mineral Resources (ESDM)', mandate: 'Installed generation capacity, renewable electricity share, coal/mineral production, and electrification ratio.' },
  { abbr: 'BKPM', name: 'Ministry of Investment / BKPM', mandate: 'Quarterly & annual Foreign Direct Investment (PMA) and Domestic Direct Investment (PMDN) realization.' },
];

export const METHODS = [
  { term: 'GDP Base Year (2010 = 100)', detail: 'Constant-price real GDP and quarterly YoY growth follow SNA 2008 chained volume indexes rebased to 2010 prices across 17 ISIC sectors.' },
  { term: 'CPI Base Year (2022 = 100)', detail: 'Starting January 2024, BPS updated the Cost of Living Survey (SBH 2022) basket covering 150 regencies/cities and 11 expenditure groups.' },
  { term: 'Poverty Line (Susenas)', detail: 'Measured twice yearly (March & September) using a basic-needs food (2,100 kcal/day) plus non-food minimum basket (IDR 595,242/cap/month in Sep 2024).' },
  { term: 'Labor Force (Sakernas)', detail: 'Semi-annual household survey (Feb & Aug) covering population aged 15+ under ILO 19th ICLS definitions for employment and open unemployment (TPT).' },
  { term: 'Provinces Coverage (38)', detail: 'Following 2022 Papua administrative expansion, Indonesia comprises 38 provinces. Regional tables highlight 25 largest/representative provinces plus all 6 island corridors.' },
];
