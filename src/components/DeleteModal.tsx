import type { Campaign } from '../types/campaign';

interface Props {
  campaign: Campaign;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteModal({ campaign, onConfirm, onCancel }: Props) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content modal-content--sm" onClick={(e) => e.stopPropagation()}>
        <div className="delete-modal">
          <h2 className="delete-modal__title">Delete Campaign</h2>
          <p className="delete-modal__body">
            Are you sure you want to delete <strong>{campaign.name}</strong>? This action cannot be undone.
          </p>
          <div className="delete-modal__actions">
            <button className="btn-danger" onClick={onConfirm}>Delete</button>
            <button className="btn-secondary" onClick={onCancel}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
