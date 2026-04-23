import type { Campaign, SortField, SortState } from '../types/campaign';
import { sortCampaigns } from '../hooks/useCampaigns';
import { formatCurrency, formatDate } from '../utils/format';
import { getCampaignStatus } from '../utils/status';
import { getProfit, getRoi } from '../utils/metrics';
import { SortButton } from './SortButton';

interface Props {
  campaigns: Campaign[];
  sort: SortState;
  onSort: (field: SortField) => void;
  onEdit: (campaign: Campaign) => void;
  onDelete: (campaign: Campaign) => void;
}

export function CampaignTable({ campaigns, sort, onSort, onDelete, onEdit }: Props) {
  const sorted = sortCampaigns(campaigns, sort);

  if (sorted.length === 0) {
    return <p className="empty-state">No campaigns match. Try a different search.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="campaign-table">
        <thead>
          <tr>
            <th><SortButton field="name" label="Name" sort={sort} onSort={onSort} /></th>
            <th>Status</th>
            <th><SortButton field="startDate" label="Start Date" sort={sort} onSort={onSort} /></th>
            <th>End Date</th>
            <th>Clicks</th>
            <th>Cost</th>
            <th>Revenue</th>
            <th><SortButton field="profit" label="Profit" sort={sort} onSort={onSort} /></th>
            <th>ROI</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((c) => {
            const profit = getProfit(c);
            const roi = getRoi(c);
            const status = getCampaignStatus(c);

            return (
              <tr key={c.id}>
                <td className="col-name">{c.name}</td>
                <td>
                  <span className={`badge badge--${status.toLowerCase()}`}>{status}</span>
                </td>
                <td>{formatDate(c.startDate)}</td>
                <td>{formatDate(c.endDate)}</td>
                <td>{c.clicks.toLocaleString()}</td>
                <td>{formatCurrency(c.cost)}</td>
                <td>{formatCurrency(c.revenue)}</td>
                <td className={status === 'Scheduled' ? 'col-muted' : profit >= 0 ? 'profit-pos' : 'profit-neg'}>
                  {status === 'Scheduled' ? '—' : formatCurrency(profit)}
                </td>
                <td className={status === 'Scheduled' ? 'col-muted' : roi >= 0 ? 'profit-pos' : 'profit-neg'}>
                  {status === 'Scheduled' ? '—' : `${roi.toFixed(1)}%`}
                </td>
                <td className="col-actions">
                  <button className="btn-edit" onClick={() => onEdit(c)}>Edit</button>
                  <button className="btn-delete" onClick={() => onDelete(c)}
                    aria-label={`Delete ${c.name}`}>Delete</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
