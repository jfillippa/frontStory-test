import type { Campaign } from '../types/campaign';

export type CampaignStatus = 'Active' | 'Scheduled' | 'Ended';

export function getCampaignStatus(c: Campaign): CampaignStatus {
  const today = new Date().toISOString().slice(0, 10);
  if (today < c.startDate) return 'Scheduled';
  if (today > c.endDate) return 'Ended';
  return 'Active';
}
