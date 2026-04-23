import { useState, useCallback } from 'react';
import type { Campaign, SortState } from '../types/campaign';
import { loadCampaigns, saveCampaigns } from '../utils/storage';
import { SEED_CAMPAIGNS } from '../utils/seedData';

function getInitial(): Campaign[] {
  return loadCampaigns() ?? SEED_CAMPAIGNS;
}

export function useCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(getInitial);

  const update = useCallback((fn: (prev: Campaign[]) => Campaign[]) => {
    setCampaigns((prev) => {
      const next = fn(prev);
      saveCampaigns(next);
      return next;
    });
  }, []);

  const addCampaign = useCallback(
    (campaign: Campaign) => update((prev) => [...prev, campaign]),
    [update]
  );

  const editCampaign = useCallback(
    (updated: Campaign) => update((prev) => prev.map((c) => (c.id === updated.id ? updated : c))),
    [update]
  );

  const deleteCampaign = useCallback(
    (id: string) => update((prev) => prev.filter((c) => c.id !== id)),
    [update]
  );

  return { campaigns, addCampaign, editCampaign, deleteCampaign };
}

export function sortCampaigns(campaigns: Campaign[], sort: SortState): Campaign[] {
  return [...campaigns].sort((a, b) => {
    let cmp = 0;
    if (sort.field === 'name') {
      cmp = a.name.localeCompare(b.name);
    } else if (sort.field === 'startDate') {
      cmp = a.startDate.localeCompare(b.startDate);
    } else if (sort.field === 'profit') {
      cmp = a.revenue - a.cost - (b.revenue - b.cost);
    }
    return sort.dir === 'asc' ? cmp : -cmp;
  });
}
