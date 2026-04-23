import { useState, useEffect, type FormEvent } from 'react';
import type { Campaign } from '../types/campaign';

interface FormData {
  name: string;
  startDate: string;
  endDate: string;
  clicks: string;
  cost: string;
  revenue: string;
}

function toFormData(c?: Campaign): FormData {
  if (!c) return { name: '', startDate: '', endDate: '', clicks: '', cost: '', revenue: '' };
  return {
    name: c.name,
    startDate: c.startDate,
    endDate: c.endDate,
    clicks: String(c.clicks),
    cost: String(c.cost),
    revenue: String(c.revenue),
  };
}

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

interface Props {
  initial?: Campaign;
  onSubmit: (campaign: Campaign) => void;
  onCancel: () => void;
}

export function CampaignForm({ initial, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<FormData>(() => toFormData(initial));
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const isEdit = !!initial;
  const isScheduled = !!form.startDate && form.startDate > getToday();

  useEffect(() => {
    if (isScheduled) {
      setForm((prev) => ({ ...prev, clicks: '0', revenue: '0' }));
      setErrors((prev) => ({ ...prev, clicks: undefined, revenue: undefined }));
    }
  }, [isScheduled]);

  function validate(): boolean {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.startDate) e.startDate = 'Start date is required.';
    if (!form.endDate) e.endDate = 'End date is required.';
    if (form.startDate && form.endDate && form.endDate < form.startDate)
      e.endDate = 'End date must be after start date.';
    const clicks = Number(form.clicks);
    if (!isScheduled && (!form.clicks || isNaN(clicks) || clicks < 0 || !Number.isInteger(clicks)))
      e.clicks = 'Must be a non-negative integer.';
    const cost = Number(form.cost);
    if (!form.cost || isNaN(cost) || cost < 0) e.cost = 'Must be a non-negative number.';
    if (!isScheduled) {
      const revenue = Number(form.revenue);
      if (!form.revenue || isNaN(revenue) || revenue < 0) e.revenue = 'Must be a non-negative number.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      id: initial?.id ?? crypto.randomUUID(),
      name: form.name.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      clicks: isScheduled ? 0 : Number(form.clicks),
      cost: Number(form.cost),
      revenue: isScheduled ? 0 : Number(form.revenue),
    });
  }

  function handleChange(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <form className="campaign-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">{isEdit ? 'Edit Campaign' : 'New Campaign'}</h2>

      {isScheduled && (
        <p className="form-notice">
          Scheduled campaign — clicks and revenue will be available once it starts.
        </p>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" value={form.name}
            onChange={(e) => handleChange('name', e.target.value)} placeholder="Campaign name" />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="startDate">Start Date</label>
          <input id="startDate" type="date" value={form.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)} />
          {errors.startDate && <span className="field-error">{errors.startDate}</span>}
        </div>

        <div className="field">
          <label htmlFor="endDate">End Date</label>
          <input id="endDate" type="date" value={form.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)} />
          {errors.endDate && <span className="field-error">{errors.endDate}</span>}
        </div>

        <div className="field">
          <label htmlFor="clicks">Clicks</label>
          <input id="clicks" type="number" min="0" step="1" value={form.clicks}
            onChange={(e) => handleChange('clicks', e.target.value)}
            placeholder="0" disabled={isScheduled} />
          {errors.clicks && <span className="field-error">{errors.clicks}</span>}
        </div>

        <div className="field">
          <label htmlFor="cost">Cost ($)</label>
          <input id="cost" type="number" min="0" step="0.01" value={form.cost}
            onChange={(e) => handleChange('cost', e.target.value)} placeholder="0.00" />
          {errors.cost && <span className="field-error">{errors.cost}</span>}
        </div>

        <div className="field">
          <label htmlFor="revenue">Revenue ($)</label>
          <input id="revenue" type="number" min="0" step="0.01" value={form.revenue}
            onChange={(e) => handleChange('revenue', e.target.value)}
            placeholder="0.00" disabled={isScheduled} />
          {errors.revenue && <span className="field-error">{errors.revenue}</span>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {isEdit ? 'Save Changes' : 'Add Campaign'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
