import React, { useState } from 'react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { updateProfile, changePassword, createPortalSession } from '../../services/api';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [profileForm, setProfileForm] = useState({ name: user?.name || '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPw, setSavingPw] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile({ name: profileForm.name });
      await refreshUser();
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
    finally { setSavingProfile(false); }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirm) { toast.error('Passwords do not match'); return; }
    if (pwForm.newPassword.length < 6) { toast.error('Min 6 characters'); return; }
    setSavingPw(true);
    try {
      await changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password updated!');
      setPwForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (e) { toast.error(e.response?.data?.message || 'Failed'); }
    finally { setSavingPw(false); }
  };

  const handlePortal = async () => {
    setPortalLoading(true);
    try {
      const { data } = await createPortalSession();
      window.location.href = data.url;
    } catch { toast.error('Could not open billing portal'); setPortalLoading(false); }
  };

  const sub = user?.subscription;
  const statusColors = { active: '#3ddc84', inactive: '#9a9a9a', cancelled: '#e53e3e', lapsed: '#c9a84c' };

  return (
    <DashboardLayout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>👤 Profile</h1>
        <p style={{ color: '#555' }}>Manage your account details, password and billing.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {/* Profile info */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.5rem' }}>Personal Information</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, fontSize: '1.5rem', color: '#0a0a0a' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem' }}>{user?.name}</p>
              <p style={{ color: '#555', fontSize: '0.875rem' }}>{user?.email}</p>
              <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.5rem', borderRadius: '100px', background: `${statusColors[sub?.status]}20`, color: statusColors[sub?.status], fontWeight: 700 }}>
                {sub?.status || 'inactive'}
              </span>
            </div>
          </div>
          <form onSubmit={handleProfileSave}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" value={profileForm.name} onChange={e => setProfileForm({ name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input type="email" className="form-input" value={user?.email} disabled style={{ background: '#f4f4f4', color: '#555', cursor: 'not-allowed' }} />
            </div>
            <button type="submit" className="btn btn-primary btn-sm" disabled={savingProfile}>
              {savingProfile ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Password */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.5rem' }}>Change Password</h3>
          <form onSubmit={handlePasswordChange}>
            {[
              { key: 'currentPassword', label: 'Current Password' },
              { key: 'newPassword', label: 'New Password' },
              { key: 'confirm', label: 'Confirm New Password' },
            ].map(({ key, label }) => (
              <div className="form-group" key={key}>
                <label className="form-label">{label}</label>
                <input type="password" className="form-input" value={pwForm[key]} onChange={e => setPwForm({ ...pwForm, [key]: e.target.value })} required />
              </div>
            ))}
            <button type="submit" className="btn btn-primary btn-sm" disabled={savingPw}>
              {savingPw ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Subscription */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.5rem' }}>Subscription & Billing</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {[
              ['Status', <span className={`badge badge-${sub?.status === 'active' ? 'green' : 'gray'}`} style={{ textTransform: 'capitalize' }}>{sub?.status || 'Inactive'}</span>],
              ['Plan', sub?.plan ? <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>{sub.plan}</span> : <span style={{ color: '#555' }}>—</span>],
              ['Renews', sub?.currentPeriodEnd ? <span style={{ fontWeight: 600 }}>{new Date(sub.currentPeriodEnd).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span> : <span style={{ color: '#555' }}>—</span>],
            ].map(([label, val]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', padding: '0.5rem 0', borderBottom: '1px solid #f0f0f0' }}>
                <span style={{ color: '#555' }}>{label}</span>{val}
              </div>
            ))}
          </div>
          {sub?.status === 'active' && (
            <button onClick={handlePortal} disabled={portalLoading} className="btn btn-outline btn-sm">
              {portalLoading ? 'Opening...' : '🔗 Manage Billing (Stripe Portal)'}
            </button>
          )}
          {sub?.status !== 'active' && (
            <a href="/subscribe" className="btn btn-primary btn-sm">Subscribe Now</a>
          )}
        </div>

        {/* Account stats */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.5rem' }}>Account Stats</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              ['Member Since', new Date(user?.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })],
              ['Draws Entered', user?.drawsEntered || 0],
              ['Total Won', `£${(user?.totalWon || 0).toFixed(2)}`],
              ['Scores Logged', user?.scores?.length || 0],
              ['Charity %', `${user?.charityPercentage || 10}%`],
            ].map(([label, value]) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', padding: '0.5rem 0', borderBottom: '1px solid #f0f0f0' }}>
                <span style={{ color: '#555' }}>{label}</span>
                <span style={{ fontWeight: 600, fontFamily: 'Syne' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
