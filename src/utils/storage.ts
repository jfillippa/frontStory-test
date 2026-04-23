import type { Campaign } from '../types/campaign';

const KEY = 'campaigns';

export function loadCampaigns(): Campaign[] | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Campaign[]) : null;
  } catch {
    return null;
  }
}

export function saveCampaigns(campaigns: Campaign[]): void {
  localStorage.setItem(KEY, JSON.stringify(campaigns));
}
