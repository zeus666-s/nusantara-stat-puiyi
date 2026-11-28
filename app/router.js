// Hash router: overview renders synchronously; specialized views load on demand via literal import().

import { renderOverview } from './views/overview.js';

export async function routeView(hash, root) {
  const path = (hash || '#/').replace(/^#/, '').split('?')[0] || '/';
  if (path === '/economy') {
    const mod = await import('./views/economy.js');
    mod.renderEconomy(root);
    return { route: '/economy', title: 'Economy & Fiscal | NusantaraStat' };
  }
  if (path === '/demographics') {
    const mod = await import('./views/demographics.js');
    mod.renderDemographics(root);
    return { route: '/demographics', title: 'Demographics & Labor | NusantaraStat' };
  }
  if (path === '/regions') {
    const mod = await import('./views/regions.js');
    mod.renderRegions(root);
    return { route: '/regions', title: 'Regional & Provincial Atlas | NusantaraStat' };
  }
  if (path === '/trade') {
    const mod = await import('./views/trade.js');
    mod.renderTrade(root);
    return { route: '/trade', title: 'Trade, External & Energy | NusantaraStat' };
  }
  if (path === '/methodology') {
    const mod = await import('./views/methodology.js');
    mod.renderMethodology(root);
    return { route: '/methodology', title: 'Methodology & Sources | NusantaraStat' };
  }
  renderOverview(root);
  return { route: '/', title: 'NusantaraStat — Indonesia National Statistics' };
}
