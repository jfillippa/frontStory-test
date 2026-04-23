export interface Campaign {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  clicks: number;
  cost: number;
  revenue: number;
}

export type SortField = 'name' | 'startDate' | 'profit';
export type SortDir = 'asc' | 'desc';

export interface SortState {
  field: SortField;
  dir: SortDir;
}
