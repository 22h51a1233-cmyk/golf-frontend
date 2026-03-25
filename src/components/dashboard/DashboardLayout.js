import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const navItems = [
  { path: '/dashboard', icon: '📊', label: 'Overview' },
  { path: '/dashboard/scores', icon: '⛳', label: 'My Scores' },
  { path: '/dashboard/charity', icon: '💚', label: 'My Charity' },
  { path: '/dashboard/winnings', icon: '🏆', label: 'Winnings' },
  { path: '/dashboard/profile', icon: '👤', label: 'Profile' },
];

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (path) => location.pathname === path;

  const subStatus = user?.subscription?.status;
  const statusColors = { active: '#3ddc84', inactive: '#9a9a9a', cancelled: '#e53e3e', lapsed: '#c9a84c' };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f4f4f4' }}>
      {/* Sidebar */}
      <aside style={{
        width: 260, background: '#0a0a0a', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, left: sidebarOpen ? 0 : '-260px', height: '100vh', zIndex: 200,
        transition: 'left 0.3s ease', boxShadow: sidebarOpen ? '4px 0 24px rgba(0,0,0,0.3)' : 'none',
      }} className="sidebar">
        {/* Logo */}
        <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1rem' }}>⛳</span>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fafafa', fontSize: '1rem' }}>Golf<span style={{ color: '#3ddc84' }}>Gives</span></span>
          </Link>
        </div>

        {/* User info */}
        <div style={{ padding: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 700, color: '#0a0a0a', fontSize: '1rem' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ color: '#fafafa', fontWeight: 600, fontSize: '0.875rem', fontFamily: 'Syne' }}>{user?.name}</p>
              <span style={{ fontSize: '0.72rem', padding: '0.1rem 0.5rem', borderRadius: '100px', background: `${statusColors[subStatus]}20`, color: statusColors[subStatus], fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {subStatus || 'inactive'}
              </span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '0.75rem 0.75rem' }}>
          {navItems.map(({ path, icon, label }) => (
            <Link key={path} to={path} onClick={() => setSidebarOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.7rem 1rem', borderRadius: '10px', marginBottom: '0.2rem',
              background: isActive(path) ? 'rgba(61,220,132,0.12)' : 'transparent',
              color: isActive(path) ? '#3ddc84' : 'rgba(255,255,255,0.65)',
              fontSize: '0.9rem', fontWeight: isActive(path) ? 600 : 400,
              transition: 'all 0.2s',
              borderLeft: isActive(path) ? '3px solid #3ddc84' : '3px solid transparent',
            }}>
              <span style={{ fontSize: '1rem' }}>{icon}</span>
              {label}
            </Link>
          ))}
        </nav>

        {/* Subscription CTA if not active */}
        {subStatus !== 'active' && (
          <div style={{ margin: '0 0.75rem 0.75rem', padding: '1rem', background: 'linear-gradient(135deg, #1a5c38, #0d3d24)', borderRadius: '12px' }}>
            <p style={{ color: '#fafafa', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>Activate Subscription</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', marginBottom: '0.75rem' }}>Access all features and enter monthly draws</p>
            <Link to="/subscribe" style={{ display: 'block', background: '#c9a84c', color: '#0a0a0a', padding: '0.5rem', borderRadius: '8px', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
              Subscribe Now
            </Link>
          </div>
        )}

        {/* Logout */}
        <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button onClick={handleLogout} style={{ width: '100%', padding: '0.7rem', background: 'rgba(229,62,62,0.1)', color: '#fc8181', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Desktop permanent sidebar */}
      <aside style={{ width: 260, background: '#0a0a0a', display: 'flex', flexDirection: 'column', flexShrink: 0 }} className="sidebar-desktop">
        <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: 34, height: 34, background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1rem' }}>⛳</span>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fafafa', fontSize: '1rem' }}>Golf<span style={{ color: '#3ddc84' }}>Gives</span></span>
          </Link>
        </div>
        <div style={{ padding: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 700, color: '#0a0a0a', fontSize: '1rem' }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p style={{ color: '#fafafa', fontWeight: 600, fontSize: '0.875rem', fontFamily: 'Syne' }}>{user?.name}</p>
              <span style={{ fontSize: '0.72rem', padding: '0.1rem 0.5rem', borderRadius: '100px', background: `${statusColors[subStatus]}20`, color: statusColors[subStatus], fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {subStatus || 'inactive'}
              </span>
            </div>
          </div>
        </div>
        <nav style={{ flex: 1, padding: '0.75rem' }}>
          {navItems.map(({ path, icon, label }) => (
            <Link key={path} to={path} style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.7rem 1rem', borderRadius: '10px', marginBottom: '0.2rem',
              background: isActive(path) ? 'rgba(61,220,132,0.12)' : 'transparent',
              color: isActive(path) ? '#3ddc84' : 'rgba(255,255,255,0.65)',
              fontSize: '0.9rem', fontWeight: isActive(path) ? 600 : 400,
              transition: 'all 0.2s',
              borderLeft: isActive(path) ? '3px solid #3ddc84' : '3px solid transparent',
            }}>
              <span>{icon}</span>{label}
            </Link>
          ))}
        </nav>
        {subStatus !== 'active' && (
          <div style={{ margin: '0 0.75rem 0.75rem', padding: '1rem', background: 'linear-gradient(135deg, #1a5c38, #0d3d24)', borderRadius: '12px' }}>
            <p style={{ color: '#fafafa', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>Activate Subscription</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', marginBottom: '0.75rem' }}>Access all features and enter monthly draws</p>
            <Link to="/subscribe" style={{ display: 'block', background: '#c9a84c', color: '#0a0a0a', padding: '0.5rem', borderRadius: '8px', textAlign: 'center', fontSize: '0.8rem', fontWeight: 700 }}>Subscribe Now</Link>
          </div>
        )}
        <div style={{ padding: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <button onClick={handleLogout} style={{ width: '100%', padding: '0.7rem', background: 'rgba(229,62,62,0.1)', color: '#fc8181', border: 'none', borderRadius: '10px', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, minHeight: '100vh', overflow: 'auto' }}>
        {/* Mobile header */}
        <div style={{ background: '#0a0a0a', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }} className="mobile-header">
          <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fafafa', fontSize: '1rem' }}>Golf<span style={{ color: '#3ddc84' }}>Gives</span></span>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fafafa', fontSize: '1.2rem', padding: '0.4rem 0.7rem', borderRadius: '8px', cursor: 'pointer' }}>☰</button>
        </div>
        <div style={{ padding: '2rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
          {children}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 150 }} />}

      <style>{`
        @media (min-width: 769px) {
          .sidebar { display: none !important; }
          .mobile-header { display: none !important; }
        }
        @media (max-width: 768px) {
          .sidebar-desktop { display: none !important; }
        }
      `}</style>
    </div>
  );
}
