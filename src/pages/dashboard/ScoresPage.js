import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { getScores, addScore, updateScore, deleteScore } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

export default function ScoresPage() {
  const { user } = useAuth();
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ score: '', date: new Date().toISOString().split('T')[0] });
  const [submitting, setSubmitting] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const isActive = user?.subscription?.status === 'active';

  useEffect(() => {
    if (isActive) {
      getScores().then(r => { setScores(r.data.scores); setLoading(false); }).catch(() => setLoading(false));
    } else { setLoading(false); }
  }, [isActive]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.score || form.score < 1 || form.score > 45) { toast.error('Score must be 1–45 (Stableford)'); return; }
    setSubmitting(true);
    try {
      const { data } = await addScore({ score: Number(form.score), date: form.date });
      setScores(data.scores);
      setForm({ score: '', date: new Date().toISOString().split('T')[0] });
      toast.success('Score added!');
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setSubmitting(false); }
  };

  const handleUpdate = async (id) => {
    try {
      const { data } = await updateScore(id, editForm);
      setScores(data.scores);
      setEditId(null);
      toast.success('Score updated!');
    } catch (e) { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this score?')) return;
    try {
      const { data } = await deleteScore(id);
      setScores(data.scores);
      toast.success('Score deleted');
    } catch (e) { toast.error('Delete failed'); }
  };

  return (
    <DashboardLayout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>⛳ My Scores</h1>
        <p style={{ color: '#555' }}>Track your last 5 Stableford scores. Adding a 6th automatically removes the oldest.</p>
      </div>

      {!isActive ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</p>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem' }}>Subscription Required</h3>
          <p style={{ color: '#555', marginBottom: '1.5rem' }}>Subscribe to start tracking your scores and entering draws.</p>
          <a href="/subscribe" className="btn btn-primary">Subscribe Now</a>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem', alignItems: 'start' }}>
          {/* Add score form */}
          <div className="card">
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1.5rem', fontSize: '1.05rem' }}>Add New Score</h3>
            <form onSubmit={handleAdd}>
              <div className="form-group">
                <label className="form-label">Stableford Score (1–45)</label>
                <input type="number" className="form-input" min={1} max={45}
                  value={form.score} onChange={e => setForm({ ...form, score: e.target.value })}
                  placeholder="e.g. 32" required />
              </div>
              <div className="form-group">
                <label className="form-label">Date Played</label>
                <input type="date" className="form-input"
                  value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                  max={new Date().toISOString().split('T')[0]} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={submitting}>
                {submitting ? 'Adding...' : '+ Add Score'}
              </button>
            </form>

            <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f9f9f9', borderRadius: '12px', fontSize: '0.825rem', color: '#555' }}>
              <strong style={{ color: '#222' }}>📌 How scores work:</strong>
              <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem', lineHeight: 2 }}>
                <li>Only your last 5 scores are kept</li>
                <li>Adding a 6th drops the oldest automatically</li>
                <li>Scores are sorted by date, newest first</li>
                <li>Your current scores enter you in the next draw</li>
              </ul>
            </div>
          </div>

          {/* Scores list */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem' }}>Your Scores</h3>
              <span style={{ fontSize: '0.8rem', color: '#555' }}>{scores.length}/5 slots used</span>
            </div>

            {/* Progress bar */}
            <div style={{ height: 6, background: '#f0f0f0', borderRadius: 3, marginBottom: '1.5rem' }}>
              <div style={{ height: '100%', background: 'linear-gradient(90deg, #1a5c38, #3ddc84)', borderRadius: 3, width: `${(scores.length / 5) * 100}%`, transition: 'width 0.4s ease' }} />
            </div>

            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}><div className="spinner" /></div>
            ) : scores.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#555' }}>
                <p style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⛳</p>
                <p>No scores yet. Add your first score to get started.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {scores.map((s, i) => (
                  <div key={s._id} style={{ padding: '0.9rem 1rem', background: i === 0 ? '#f0faf4' : '#f9f9f9', borderRadius: '12px', border: i === 0 ? '1.5px solid #c6f0d7' : '1.5px solid #f0f0f0' }}>
                    {editId === s._id ? (
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <input type="number" min={1} max={45} className="form-input" style={{ width: 80, marginBottom: 0 }}
                          value={editForm.score} onChange={e => setEditForm({ ...editForm, score: e.target.value })} />
                        <input type="date" className="form-input" style={{ flex: 1, marginBottom: 0 }}
                          value={editForm.date} onChange={e => setEditForm({ ...editForm, date: e.target.value })} />
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button className="btn btn-primary btn-sm" onClick={() => handleUpdate(s._id)}>Save</button>
                          <button className="btn btn-sm" style={{ background: '#f0f0f0', color: '#555' }} onClick={() => setEditId(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                          <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#0a0a0a', color: '#3ddc84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, fontSize: '1rem' }}>{s.score}</div>
                          <div>
                            <div style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: '0.875rem' }}>
                              {new Date(s.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#555' }}>Stableford points</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          {i === 0 && <span style={{ fontSize: '0.7rem', background: '#d1fae5', color: '#065f46', padding: '0.15rem 0.5rem', borderRadius: '100px', fontWeight: 700 }}>LATEST</span>}
                          <button onClick={() => { setEditId(s._id); setEditForm({ score: s.score, date: s.date?.split('T')[0] }); }}
                            style={{ background: 'none', border: 'none', color: '#1a5c38', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>Edit</button>
                          <button onClick={() => handleDelete(s._id)}
                            style={{ background: 'none', border: 'none', color: '#e53e3e', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>Delete</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
