import type { Campaign } from '../types/campaign';
import { CampaignForm } from './CampaignForm';

interface Props {
  campaign: Campaign;
  onSubmit: (c: Campaign) => void;
  onCancel: () => void;
}

export function EditModal({ campaign, onSubmit, onCancel }: Props) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <CampaignForm initial={campaign} onSubmit={onSubmit} onCancel={onCancel} />
      </div>
    </div>
  );
}
