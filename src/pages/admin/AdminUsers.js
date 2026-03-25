import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { adminGetUsers, adminUpdateUser, adminDeleteUser } from '../../services/api';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({});
  const limit = 15;

  const fetchUsers = () => {
    setLoading(true);
    adminGetUsers({ search, status: statusFilter, page, limit })
      .then(r => { setUsers(r.data.users); setTotal(r.data.total); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, [search, statusFilter, page]);

  const handleUpdate = async () => {
    try {
      await adminUpdateUser(editUser._id, editForm);
      toast.success('User updated');
      setEditUser(null);
      fetchUsers();
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this user?')) return;
    try {
      await adminDeleteUser(id);
      toast.success('User deleted');
      fetchUsers();
    } catch { toast.error('Delete failed'); }
  };

  const pages = Math.ceil(total / limit);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>👥 Users</h1>
        <p style={{ color: '#555' }}>Manage subscriber accounts, scores, and subscription status.</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input type="text" className="form-input" style={{ maxWidth: 280 }} placeholder="Search name or email..."
          value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        <select className="form-input" style={{ maxWidth: 180 }} value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="cancelled">Cancelled</option>
          <option value="lapsed">Lapsed</option>
        </select>
        <span style={{ color: '#555', fontSize: '0.875rem', alignSelf: 'center' }}>{total} users</span>
      </div>

      {loading ? (
        <div className="page-loader"><div className="spinner" /></div>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Subscription</th>
                  <th>Plan</th>
                  <th>Scores</th>
                  <th>Charity %</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem', color: '#0a0a0a', flexShrink: 0 }}>
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{u.name}</div>
                          <div style={{ color: '#555', fontSize: '0.775rem' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${u.subscription?.status === 'active' ? 'green' : u.subscription?.status === 'cancelled' ? 'red' : 'gray'}`} style={{ textTransform: 'capitalize' }}>
                        {u.subscription?.status || 'inactive'}
                      </span>
                    </td>
                    <td style={{ textTransform: 'capitalize', fontSize: '0.875rem' }}>{u.subscription?.plan || '—'}</td>
                    <td style={{ fontSize: '0.875rem' }}>{u.scores?.length || 0}/5</td>
                    <td style={{ fontSize: '0.875rem' }}>{u.charityPercentage || 10}%</td>
                    <td style={{ fontSize: '0.775rem', color: '#555' }}>{new Date(u.createdAt).toLocaleDateString('en-GB')}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-sm btn-outline" onClick={() => { setEditUser(u); setEditForm({ name: u.name, subscriptionStatus: u.subscription?.status, charityPercentage: u.charityPercentage }); }}>Edit</button>
                        <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u._id)}>Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pages > 1 && (
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', justifyContent: 'center' }}>
              <button className="btn btn-sm btn-outline" disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Prev</button>
              <span style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', color: '#555' }}>Page {page} of {pages}</span>
              <button className="btn btn-sm btn-outline" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next →</button>
            </div>
          )}
        </>
      )}

      {/* Edit Modal */}
      {editUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: 440, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700 }}>Edit User</h3>
              <button onClick={() => setEditUser(null)} style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input type="text" className="form-input" value={editForm.name || ''} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Subscription Status</label>
              <select className="form-input" value={editForm.subscriptionStatus || ''} onChange={e => setEditForm({ ...editForm, subscriptionStatus: e.target.value })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="cancelled">Cancelled</option>
                <option value="lapsed">Lapsed</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Charity Percentage</label>
              <input type="number" className="form-input" min={10} max={100} value={editForm.charityPercentage || 10} onChange={e => setEditForm({ ...editForm, charityPercentage: Number(e.target.value) })} />
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button className="btn btn-primary" onClick={handleUpdate}>Save Changes</button>
              <button className="btn btn-sm" style={{ background: '#f0f0f0', color: '#555' }} onClick={() => setEditUser(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
