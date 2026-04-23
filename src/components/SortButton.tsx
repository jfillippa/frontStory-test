import type { SortField, SortState } from '../types/campaign';

interface Props {
  field: SortField;
  label: string;
  sort: SortState;
  onSort: (field: SortField) => void;
}

export function SortButton({ field, label, sort, onSort }: Props) {
  const active = sort.field === field;
  const arrow = active ? (sort.dir === 'asc' ? ' ▲' : ' ▼') : '';

  return (
    <button
      className={`sort-btn${active ? ' sort-btn--active' : ''}`}
      onClick={() => onSort(field)}
    >
      {label}{arrow}
    </button>
  );
}
