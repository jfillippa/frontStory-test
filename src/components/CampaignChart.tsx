import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { Campaign } from '../types/campaign';
import { formatCurrency } from '../utils/format';
import { getProfit } from '../utils/metrics';

interface Props {
  campaigns: Campaign[];
}

function truncate(str: string, max = 12) {
  return str.length > max ? str.slice(0, max) + '…' : str;
}

export function CampaignChart({ campaigns }: Props) {
  if (campaigns.length === 0) return null;

  const data = campaigns.map((c) => {
    const profit = +getProfit(c).toFixed(2);
    return {
      name: truncate(c.name),
      profit,
      fill: profit >= 0 ? '#16a34a' : '#dc2626',
    };
  });

  return (
    <div className="chart-card">
      <h2 className="chart-title">Profit by Campaign</h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={(v) => `$${v}`} tick={{ fontSize: 12 }} width={72} />
          <Tooltip formatter={(value) => formatCurrency(Number(value))} />
          <ReferenceLine y={0} stroke="#e2e8f0" />
          <Bar dataKey="profit" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
