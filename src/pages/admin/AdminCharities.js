import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getCharities, createCharity, updateCharity, deleteCharity } from '../../services/api';

const empty = { name: '', description: '', shortDescription: '', category: 'other', website: '', isActive: true, isFeatured: false };

export default function AdminCharities() {
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'create' | 'edit'
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetch = () => {
    getCharities().then(r => { setCharities(r.data.charities); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetch(); }, []);

  const openCreate = () => { setForm(empty); setEditId(null); setModal('create'); };
  const openEdit = (c) => { setForm({ name: c.name, description: c.description, shortDescription: c.shortDescription || '', category: c.category, website: c.website || '', isActive: c.isActive, isFeatured: c.isFeatured }); setEditId(c._id); setModal('edit'); };

  const handleSave = async () => {
    if (!form.name || !form.description) { toast.error('Name and description required'); return; }
    setSaving(true);
    try {
      if (modal === 'create') { await createCharity(form); toast.success('Charity created!'); }
      else { await updateCharity(editId, form); toast.success('Charity updated!'); }
      setModal(null);
      fetch();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this charity?')) return;
    try { await deleteCharity(id); toast.success('Deleted'); fetch(); }
    catch { toast.error('Delete failed'); }
  };

  const CATEGORIES = ['health', 'education', 'environment', 'sports', 'community', 'children', 'other'];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>💚 Charities</h1>
          <p style={{ color: '#555' }}>Manage the charity listings on the platform.</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ Add Charity</button>
      </div>

      {loading ? <div className="page-loader"><div className="spinner" /></div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
          {charities.map(c => (
            <div key={c._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {c.isFeatured && <span className="badge badge-gold">⭐ Featured</span>}
                  {!c.isActive && <span className="badge badge-red">Inactive</span>}
                  <span className="badge badge-green" style={{ textTransform: 'capitalize' }}>{c.category}</span>
                </div>
              </div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', marginBottom: '0.4rem' }}>{c.name}</h3>
              <p style={{ color: '#555', fontSize: '0.825rem', lineHeight: 1.6, marginBottom: '1rem' }}>{c.shortDescription || c.description.slice(0, 100)}...</p>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <button className="btn btn-outline btn-sm" onClick={() => openEdit(c)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ maxWidth: 520, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700 }}>{modal === 'create' ? 'Add Charity' : 'Edit Charity'}</h3>
              <button onClick={() => setModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            {[
              { key: 'name', label: 'Charity Name', type: 'text', required: true },
              { key: 'shortDescription', label: 'Short Description (max 200 chars)', type: 'text' },
              { key: 'website', label: 'Website URL', type: 'text' },
            ].map(({ key, label, type }) => (
              <div className="form-group" key={key}>
                <label className="form-label">{label}</label>
                <input type={type} className="form-input" value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })} />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Full Description</label>
              <textarea className="form-input" rows={4} style={{ resize: 'vertical' }} value={form.description || ''} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map(c => <option key={c} value={c} style={{ textTransform: 'capitalize' }}>{c}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
              {[['isActive', 'Active'], ['isFeatured', 'Featured']].map(([key, label]) => (
                <label key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                  <input type="checkbox" checked={form[key]} onChange={e => setForm({ ...form, [key]: e.target.checked })} style={{ accentColor: '#1a5c38', width: 16, height: 16 }} />
                  {label}
                </label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Charity'}</button>
              <button className="btn btn-sm" style={{ background: '#f0f0f0', color: '#555' }} onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
