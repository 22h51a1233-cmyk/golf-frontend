import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0a', color: 'rgba(255,255,255,0.6)', padding: '4rem 0 2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '1.1rem' }}>⛳</span>
              </div>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem', color: '#fafafa' }}>Golf<span style={{ color: '#3ddc84' }}>Gives</span></span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, maxWidth: 240 }}>Play golf. Win prizes. Change lives. A subscription platform where sport meets purpose.</p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'Syne, sans-serif', color: '#fafafa', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Platform</h4>
            {[['/', 'Home'], ['/charities', 'Charities'], ['/draws', 'Monthly Draws'], ['/how-it-works', 'How It Works'], ['/subscribe', 'Subscribe']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#3ddc84'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Syne, sans-serif', color: '#fafafa', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Account</h4>
            {[['/login', 'Login'], ['/register', 'Create Account'], ['/dashboard', 'My Dashboard'], ['/dashboard/scores', 'My Scores']].map(([to, label]) => (
              <Link key={to} to={to} style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#3ddc84'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4 style={{ fontFamily: 'Syne, sans-serif', color: '#fafafa', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Prize Pool</h4>
            <div style={{ fontSize: '0.875rem', lineHeight: 2 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>5 Match (Jackpot)</span><span style={{ color: '#c9a84c' }}>40%</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>4 Match</span><span style={{ color: '#c9a84c' }}>35%</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>3 Match</span><span style={{ color: '#c9a84c' }}>25%</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}><span>Charity</span><span style={{ color: '#3ddc84' }}>10%+</span></div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8rem' }}>© {new Date().getFullYear()} GolfGives. All rights reserved.</p>
          <p style={{ fontSize: '0.8rem' }}>Built with ❤️ for charity</p>
        </div>
      </div>
    </footer>
  );
}
