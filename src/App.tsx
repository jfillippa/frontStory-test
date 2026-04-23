import { useState } from 'react';
import { useCampaigns } from './hooks/useCampaigns';
import { CampaignForm } from './components/CampaignForm';
import { CampaignTable } from './components/CampaignTable';
import { SummaryBar } from './components/SummaryBar';
import { CampaignChart } from './components/CampaignChart';
import { EditModal } from './components/EditModal';
import { DeleteModal } from './components/DeleteModal';
import type { Campaign, SortField, SortState } from './types/campaign';

type Tab = 'campaigns' | 'overview';

export default function App() {
  const { campaigns, addCampaign, editCampaign, deleteCampaign } = useCampaigns();
  const [tab, setTab] = useState<Tab>('campaigns');
  const [sort, setSort] = useState<SortState>({ field: 'name', dir: 'asc' });
  const [search, setSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [deletingCampaign, setDeletingCampaign] = useState<Campaign | null>(null);

  const filtered = campaigns.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleSort(field: SortField) {
    setSort((prev) =>
      prev.field === field
        ? { field, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
        : { field, dir: 'asc' }
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <h1>Campaign Dashboard</h1>
          <span className="header-count">
            {campaigns.length} campaign{campaigns.length !== 1 ? 's' : ''}
          </span>
        </div>
      </header>

      <main className="app-main">
        <div className="tabs">
          <button
            className={`tab-btn${tab === 'campaigns' ? ' tab-btn--active' : ''}`}
            onClick={() => setTab('campaigns')}
          >
            Campaigns
          </button>
          <button
            className={`tab-btn${tab === 'overview' ? ' tab-btn--active' : ''}`}
            onClick={() => setTab('overview')}
          >
            Overview
          </button>
        </div>

        {tab === 'campaigns' && (
          <>
            <div className="toolbar">
              <input
                className="search-input"
                type="search"
                placeholder="Search campaigns..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="toolbar-actions">
                <button className="btn-primary" onClick={() => setShowAddForm((v) => !v)}>
                  {showAddForm ? 'Cancel' : '+ New Campaign'}
                </button>
              </div>
            </div>

            {showAddForm && (
              <CampaignForm
                onSubmit={(c) => { addCampaign(c); setShowAddForm(false); }}
                onCancel={() => setShowAddForm(false)}
              />
            )}

            <CampaignTable
              campaigns={filtered}
              sort={sort}
              onSort={handleSort}
              onEdit={setEditingCampaign}
              onDelete={setDeletingCampaign}
            />
          </>
        )}

        {tab === 'overview' && (
          <>
            <SummaryBar campaigns={campaigns} />
            <CampaignChart campaigns={campaigns} />
          </>
        )}
      </main>

      {editingCampaign && (
        <EditModal
          campaign={editingCampaign}
          onSubmit={(c) => { editCampaign(c); setEditingCampaign(null); }}
          onCancel={() => setEditingCampaign(null)}
        />
      )}

      {deletingCampaign && (
        <DeleteModal
          campaign={deletingCampaign}
          onConfirm={() => { deleteCampaign(deletingCampaign.id); setDeletingCampaign(null); }}
          onCancel={() => setDeletingCampaign(null)}
        />
      )}
    </div>
  );
}
