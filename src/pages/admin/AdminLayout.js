import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { path: '/admin', icon: '📊', label: 'Dashboard' },
  { path: '/admin/users', icon: '👥', label: 'Users' },
  { path: '/admin/draws', icon: '🎰', label: 'Draws' },
  { path: '/admin/charities', icon: '💚', label: 'Charities' },
  { path: '/admin/winners', icon: '🏆', label: 'Winners' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const isActive = (p) => location.pathname === p;
  const handleLogout = () => { logout(); navigate('/'); };

  const Sidebar = () => (
    <div style={{ width: 240, background: '#0a0a0a', display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.9rem' }}>⛳</div>
          <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fafafa', fontSize: '1rem' }}>Golf<span style={{ color: '#3ddc84' }}>Gives</span></span>
        </Link>
        <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', background: 'rgba(201,168,76,0.2)', color: '#c9a84c', borderRadius: '100px', fontWeight: 700 }}>ADMIN PANEL</span>
      </div>
      <div style={{ padding: '0.75rem 0.75rem', flex: 1 }}>
        {navItems.map(({ path, icon, label }) => (
          <Link key={path} to={path} onClick={() => setOpen(false)} style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 1rem',
            borderRadius: '10px', marginBottom: '0.2rem', fontSize: '0.875rem',
            background: isActive(path) ? 'rgba(61,220,132,0.12)' : 'transparent',
            color: isActive(path) ? '#3ddc84' : 'rgba(255,255,255,0.65)',
            fontWeight: isActive(path) ? 600 : 400,
            borderLeft: isActive(path) ? '3px solid #3ddc84' : '3px solid transparent',
          }}>
            <span>{icon}</span>{label}
          </Link>
        ))}
      </div>
      <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ padding: '0.75rem 1rem', marginBottom: '0.5rem' }}>
          <p style={{ color: '#fafafa', fontSize: '0.8rem', fontWeight: 600 }}>{user?.name}</p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem' }}>{user?.email}</p>
        </div>
        <button onClick={handleLogout} style={{ width: '100%', padding: '0.6rem', background: 'rgba(229,62,62,0.1)', color: '#fc8181', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
          🚪 Logout
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f4f4f4' }}>
      {/* Desktop sidebar */}
      <div className="admin-sidebar-desktop"><Sidebar /></div>

      {/* Mobile sidebar */}
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 150 }} />
          <div style={{ position: 'fixed', top: 0, left: 0, zIndex: 200, height: '100vh' }}><Sidebar /></div>
        </>
      )}

      <main style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ background: '#0a0a0a', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="admin-mobile-header">
          <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fafafa', fontSize: '1rem' }}>Admin<span style={{ color: '#c9a84c' }}>Panel</span></span>
          <button onClick={() => setOpen(true)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fafafa', padding: '0.4rem 0.7rem', borderRadius: '8px', cursor: 'pointer' }}>☰</button>
        </div>
        <div style={{ padding: '2rem 1.5rem', maxWidth: 1200, margin: '0 auto' }}>
          <Outlet />
        </div>
      </main>

      <style>{`
        @media (max-width: 768px) {
          .admin-sidebar-desktop { display: none !important; }
        }
        @media (min-width: 769px) {
          .admin-mobile-header { display: none !important; }
        }
      `}</style>
    </div>
  );
}
