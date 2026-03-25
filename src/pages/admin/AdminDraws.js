import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { adminGetDraws, createDraw, simulateDraw, publishDraw } from '../../services/api';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const statusColors = { upcoming: '#9a9a9a', simulated: '#c9a84c', published: '#3ddc84', completed: '#1a5c38' };

export default function AdminDraws() {
  const [draws, setDraws] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [simResult, setSimResult] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);
  const now = new Date();
  const [form, setForm] = useState({ month: now.getMonth() + 1, year: now.getFullYear(), drawType: 'random' });

  const fetch = () => {
    setLoading(true);
    adminGetDraws().then(r => { setDraws(r.data.draws); setLoading(false); }).catch(() => setLoading(false));
  };

  useEffect(() => { fetch(); }, []);

  const handleCreate = async () => {
    try {
      await createDraw(form);
      toast.success('Draw created!');
      setShowCreate(false);
      fetch();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
  };

  const handleSimulate = async (id) => {
    setActionLoading(id + '_sim');
    try {
      const { data } = await simulateDraw(id);
      setSimResult(data);
      toast.success('Simulation complete!');
      fetch();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setActionLoading(null); }
  };

  const handlePublish = async (id) => {
    if (!window.confirm('Publish this draw? This cannot be undone.')) return;
    setActionLoading(id + '_pub');
    try {
      await publishDraw(id);
      toast.success('🎉 Draw published!');
      fetch();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setActionLoading(null); }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>🎰 Draws</h1>
          <p style={{ color: '#555' }}>Create, simulate and publish monthly prize draws.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>+ Create Draw</button>
      </div>

      {/* Create Draw Modal */}
      {showCreate && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ maxWidth: 400, width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700 }}>Create New Draw</h3>
              <button onClick={() => setShowCreate(false)} style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Month</label>
              <select className="form-input" value={form.month} onChange={e => setForm({ ...form, month: Number(e.target.value) })}>
                {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Year</label>
              <input type="number" className="form-input" value={form.year} onChange={e => setForm({ ...form, year: Number(e.target.value) })} min={2024} max={2030} />
            </div>
            <div className="form-group">
              <label className="form-label">Draw Type</label>
              <select className="form-input" value={form.drawType} onChange={e => setForm({ ...form, drawType: e.target.value })}>
                <option value="random">Random (Standard lottery)</option>
                <option value="algorithmic">Algorithmic (Weighted by score frequency)</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button className="btn btn-primary" onClick={handleCreate}>Create Draw</button>
              <button className="btn btn-sm" style={{ background: '#f0f0f0', color: '#555' }} onClick={() => setShowCreate(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Sim result modal */}
      {simResult && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ maxWidth: 480, width: '100%', maxHeight: '85vh', overflowY: 'auto' }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1rem', color: '#1a5c38' }}>Simulation Results</h3>
            <div style={{ marginBottom: '1.25rem' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.875rem' }}>Winning Numbers:</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {simResult.draw?.winningNumbers?.map(n => (
                  <div key={n} style={{ width: 40, height: 40, borderRadius: '50%', background: '#0a0a0a', color: '#3ddc84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, fontSize: '0.9rem' }}>{n}</div>
                ))}
              </div>
            </div>
            {simResult.stats && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }}>
                {[['5 Match Winners', simResult.stats.fiveMatchCount], ['4 Match Winners', simResult.stats.fourMatchCount], ['3 Match Winners', simResult.stats.threeMatchCount], ['Total Participants', simResult.stats.totalParticipants]].map(([l, v]) => (
                  <div key={l} style={{ padding: '0.75rem', background: '#f9f9f9', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.25rem' }}>{v}</div>
                    <div style={{ color: '#555', fontSize: '0.75rem' }}>{l}</div>
                  </div>
                ))}
              </div>
            )}
            {simResult.draw?.jackpotRolledOver && (
              <div style={{ padding: '0.75rem 1rem', background: '#fef3c7', borderRadius: '10px', marginBottom: '1rem', fontSize: '0.875rem', color: '#92400e' }}>
                ⚠️ No 5-match winner — jackpot of £{simResult.draw.rolledOverAmount?.toFixed(2)} rolls to next month
              </div>
            )}
            <button className="btn btn-primary" onClick={() => setSimResult(null)}>Close</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="page-loader"><div className="spinner" /></div>
      ) : draws.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎰</p>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem' }}>No draws yet</h3>
          <p style={{ color: '#555', marginBottom: '1.5rem' }}>Create your first monthly draw to get started.</p>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}>Create First Draw</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {draws.map(d => (
            <div key={d._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem' }}>{d.title}</h3>
                    <span className="badge" style={{ background: `${statusColors[d.status]}20`, color: statusColors[d.status], textTransform: 'capitalize' }}>{d.status}</span>
                    <span className="badge badge-gray" style={{ textTransform: 'capitalize' }}>{d.drawType}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.825rem', color: '#555', flexWrap: 'wrap' }}>
                    <span>Pool: <strong>£{d.prizePool?.total?.toFixed(0) || 0}</strong></span>
                    <span>Subscribers: <strong>{d.activeSubscriberCount || 0}</strong></span>
                    <span>Winners: <strong>{d.winners?.length || 0}</strong></span>
                    {d.jackpotRolledOver && <span style={{ color: '#c9a84c', fontWeight: 600 }}>⚠️ Jackpot rolled over</span>}
                  </div>
                  {d.winningNumbers?.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.35rem', marginTop: '0.75rem' }}>
                      {d.winningNumbers.map(n => (
                        <div key={n} style={{ width: 30, height: 30, borderRadius: '50%', background: '#0a0a0a', color: '#3ddc84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, fontSize: '0.75rem' }}>{n}</div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {d.status === 'upcoming' && (
                    <button className="btn btn-outline btn-sm" disabled={actionLoading === d._id + '_sim'} onClick={() => handleSimulate(d._id)}>
                      {actionLoading === d._id + '_sim' ? 'Simulating...' : '▶ Simulate'}
                    </button>
                  )}
                  {(d.status === 'upcoming' || d.status === 'simulated') && (
                    <button className="btn btn-primary btn-sm" disabled={actionLoading === d._id + '_pub'} onClick={() => handlePublish(d._id)}>
                      {actionLoading === d._id + '_pub' ? 'Publishing...' : '🚀 Publish'}
                    </button>
                  )}
                  {d.status === 'simulated' && (
                    <button className="btn btn-outline btn-sm" onClick={() => handleSimulate(d._id)}>Re-simulate</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
