import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getCharities, updateProfile } from '../../services/api';

export default function MyCharityPage() {
  const { user, refreshUser } = useAuth();
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(user?.selectedCharity?._id || user?.selectedCharity || '');
  const [percentage, setPercentage] = useState(user?.charityPercentage || 10);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getCharities().then(r => { setCharities(r.data.charities); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ selectedCharity: selected || null, charityPercentage: percentage });
      await refreshUser();
      toast.success('Charity preferences saved!');
    } catch (e) { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  const filtered = charities.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  const monthlyContribution = () => {
    const base = user?.subscription?.plan === 'yearly' ? 135 / 12 : 15;
    return (base * percentage / 100).toFixed(2);
  };

  return (
    <DashboardLayout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>💚 My Charity</h1>
        <p style={{ color: '#555' }}>Choose the charity your subscription supports and set your contribution percentage.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'start' }}>
        {/* Charity selection */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem' }}>Select a Charity</h3>
            <input type="text" className="form-input" style={{ maxWidth: 200, marginBottom: 0 }}
              placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.85rem' }}>
              {filtered.map(c => {
                const isSelected = selected === c._id;
                return (
                  <div key={c._id} onClick={() => setSelected(c._id)} style={{
                    padding: '1rem', borderRadius: '12px', cursor: 'pointer',
                    border: `2px solid ${isSelected ? '#1a5c38' : '#e8e8e8'}`,
                    background: isSelected ? '#f0faf4' : '#fafafa',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                      <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>💚</div>
                      <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.875rem' }}>{c.name}</span>
                    </div>
                    <p style={{ fontSize: '0.775rem', color: '#555', lineHeight: 1.5 }}>{c.shortDescription || c.description.slice(0, 80)}...</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.6rem' }}>
                      <span className="badge badge-green" style={{ fontSize: '0.65rem', textTransform: 'capitalize' }}>{c.category}</span>
                      {isSelected && <span style={{ color: '#1a5c38', fontSize: '0.75rem', fontWeight: 700 }}>✓ Selected</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <button onClick={() => setSelected('')} style={{ marginTop: '1rem', background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: '0.825rem', textDecoration: 'underline' }}>
            Clear selection
          </button>
        </div>

        {/* Settings panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="card">
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.25rem' }}>Contribution Settings</h3>

            <div className="form-group">
              <label className="form-label">Charity Percentage</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input type="range" min={10} max={100} step={5} value={percentage} onChange={e => setPercentage(Number(e.target.value))}
                  style={{ flex: 1, accentColor: '#1a5c38' }} />
                <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.25rem', minWidth: 50 }}>{percentage}%</span>
              </div>
              <p style={{ fontSize: '0.775rem', color: '#555', marginTop: '0.35rem' }}>Minimum is 10% of your subscription fee</p>
            </div>

            <div style={{ background: '#f0faf4', borderRadius: '12px', padding: '1rem', marginTop: '0.5rem' }}>
              <p style={{ fontSize: '0.8rem', color: '#555', marginBottom: '0.25rem' }}>Your monthly contribution</p>
              <p style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.5rem', color: '#1a5c38' }}>£{monthlyContribution()}</p>
              {selected && <p style={{ fontSize: '0.775rem', color: '#555', marginTop: '0.25rem' }}>
                to {charities.find(c => c._id === selected)?.name || 'selected charity'}
              </p>}
            </div>

            <button onClick={handleSave} disabled={saving} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.25rem' }}>
              {saving ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>

          {selected && (
            <div className="card" style={{ background: '#0a0a0a', color: '#fafafa' }}>
              <h4 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.75rem', color: '#3ddc84' }}>Your Impact</h4>
              {(() => { const c = charities.find(ch => ch._id === selected); return c ? (
                <>
                  <p style={{ fontFamily: 'Syne', fontWeight: 700 }}>{c.name}</p>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.825rem', marginTop: '0.4rem', lineHeight: 1.6 }}>{c.shortDescription}</p>
                </>
              ) : null; })()}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
