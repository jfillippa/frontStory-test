import type { Campaign } from '../types/campaign';
import { formatCurrency } from '../utils/format';
import { getCampaignStatus } from '../utils/status';
import { getProfit } from '../utils/metrics';

interface Props {
  campaigns: Campaign[];
}

export function SummaryBar({ campaigns }: Props) {
  const active = campaigns.filter((c) => getCampaignStatus(c) !== 'Scheduled');
  const scheduled = campaigns.filter((c) => getCampaignStatus(c) === 'Scheduled');

  const clicks = active.reduce((s, c) => s + c.clicks, 0);
  const cost = active.reduce((s, c) => s + c.cost, 0);
  const revenue = active.reduce((s, c) => s + c.revenue, 0);
  const profit = active.reduce((s, c) => s + getProfit(c), 0);
  const roi = cost > 0 ? (profit / cost) * 100 : 0;
  const committed = scheduled.reduce((s, c) => s + c.cost, 0);

  const stats = [
    { label: 'Campaigns', value: campaigns.length.toString() },
    { label: 'Total Clicks', value: clicks.toLocaleString() },
    { label: 'Total Cost', value: formatCurrency(cost) },
    { label: 'Total Revenue', value: formatCurrency(revenue) },
    { label: 'Net Profit', value: formatCurrency(profit), highlight: profit >= 0 ? 'pos' : 'neg' },
    { label: 'ROI', value: `${roi.toFixed(1)}%`, highlight: roi >= 0 ? 'pos' : 'neg' },
    ...(committed > 0
      ? [{ label: 'Committed Budget', value: formatCurrency(committed) }]
      : []),
  ];

  return (
    <div className="summary-bar">
      {stats.map((s) => (
        <div key={s.label} className="summary-card">
          <span className="summary-label">{s.label}</span>
          <span className={`summary-value${s.highlight ? ` summary-value--${s.highlight}` : ''}`}>
            {s.value}
          </span>
        </div>
      ))}
    </div>
  );
}
