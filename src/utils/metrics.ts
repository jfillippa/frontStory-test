import type { Campaign } from '../types/campaign';

export function getProfit(c: Campaign): number {
  return c.revenue - c.cost;
}

export function getRoi(c: Campaign): number {
  return c.cost > 0 ? (getProfit(c) / c.cost) * 100 : 0;
}
