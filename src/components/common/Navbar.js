import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      transition: 'all 0.3s ease',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '1.1rem' }}>⛳</span>
          </div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#fafafa', letterSpacing: '-0.02em' }}>
            Golf<span style={{ color: '#3ddc84' }}>Gives</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', '@media(max-width:768px)': { display: 'none' } }} className="desktop-nav">
          {[['/', 'Home'], ['/charities', 'Charities'], ['/draws', 'Draws'], ['/how-it-works', 'How It Works']].map(([path, label]) => (
            <Link key={path} to={path} style={{
              padding: '0.5rem 0.85rem', borderRadius: '8px',
              color: isActive(path) ? '#3ddc84' : 'rgba(255,255,255,0.75)',
              fontWeight: 500, fontSize: '0.9rem', transition: 'all 0.2s',
              background: isActive(path) ? 'rgba(61,220,132,0.1)' : 'transparent',
            }}>{label}</Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'}
                style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.08)', borderRadius: '8px', color: '#fafafa', fontSize: '0.9rem', fontWeight: 500 }}>
                {user.role === 'admin' ? '⚙️ Admin' : '📊 Dashboard'}
              </Link>
              <button onClick={handleLogout} className="btn btn-outline-white btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', fontWeight: 500 }}>Login</Link>
              <Link to="/subscribe" className="btn btn-gold btn-sm">Subscribe</Link>
            </>
          )}

          {/* Mobile hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', background: 'none', color: '#fafafa', fontSize: '1.4rem', padding: '0.25rem' }} className="hamburger">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(10,10,10,0.98)', borderTop: '1px solid rgba(255,255,255,0.08)', padding: '1rem 1.5rem 1.5rem' }}>
          {[['/', 'Home'], ['/charities', 'Charities'], ['/draws', 'Draws'], ['/how-it-works', 'How It Works']].map(([path, label]) => (
            <Link key={path} to={path} style={{ display: 'block', padding: '0.75rem 0', color: 'rgba(255,255,255,0.8)', fontSize: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{label}</Link>
          ))}
          {!user && <Link to="/subscribe" style={{ display: 'block', marginTop: '1rem', padding: '0.75rem 1.25rem', background: '#c9a84c', color: '#0a0a0a', borderRadius: '10px', fontWeight: 700, textAlign: 'center' }}>Subscribe Now</Link>}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
