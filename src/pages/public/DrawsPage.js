import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { getDraws, getUpcomingDraw } from '../../services/api';

const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function DrawsPage() {
  const [draws, setDraws] = useState([]);
  const [upcoming, setUpcoming] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDraws(), getUpcomingDraw()])
      .then(([d, u]) => { setDraws(d.data.draws); setUpcoming(u.data.draw); })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <div style={{ background: '#0a0a0a', paddingTop: '7rem', paddingBottom: '4rem' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: '#fafafa', marginBottom: '0.75rem' }}>Monthly Draws</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500 }}>Every month, 5 winning numbers are drawn. Match 3, 4 or 5 of your scores to win your share of the prize pool.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {loading ? <div className="page-loader"><div className="spinner" /></div> : (
            <>
              {/* Upcoming Draw */}
              {upcoming && (
                <div style={{ background: 'linear-gradient(135deg, #0d3d24, #1a5c38)', borderRadius: '24px', padding: '2.5rem', color: '#fafafa', marginBottom: '3rem', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'rgba(61,220,132,0.08)', borderRadius: '50%' }} />
                  <span style={{ background: 'rgba(61,220,132,0.15)', color: '#3ddc84', fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: '100px', display: 'inline-block', marginBottom: '1rem' }}>⚡ UPCOMING DRAW</span>
                  <h2 style={{ fontFamily: 'Syne', fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>{upcoming.title}</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                    {[['💰', '5-Match Pool', `£${upcoming.prizePool?.fiveMatch?.toFixed(0) || '?'}`],
                      ['🥈', '4-Match Pool', `£${upcoming.prizePool?.fourMatch?.toFixed(0) || '?'}`],
                      ['🥉', '3-Match Pool', `£${upcoming.prizePool?.threeMatch?.toFixed(0) || '?'}`],
                      ['👥', 'Subscribers', upcoming.activeSubscriberCount]].map(([icon, label, val]) => (
                      <div key={label} style={{ background: 'rgba(255,255,255,0.07)', borderRadius: '12px', padding: '1rem', textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{icon}</div>
                        <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', color: '#3ddc84' }}>{val}</div>
                        <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.75rem' }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  {!localStorage.getItem('token') && (
                    <Link to="/subscribe" className="btn btn-gold" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>Enter This Draw →</Link>
                  )}
                </div>
              )}

              {/* Past draws */}
              <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.4rem', marginBottom: '1.5rem' }}>Past Draw Results</h2>
              {draws.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#555' }}>
                  <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</p>
                  <p>No draws published yet. Check back soon!</p>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                  {draws.map(d => (
                    <div key={d._id} className="card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                        <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem' }}>{d.title}</h3>
                        <span className="badge badge-green">{d.status}</span>
                      </div>
                      {d.winningNumbers?.length > 0 && (
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                          {d.winningNumbers.map(n => (
                            <div key={n} style={{ width: 36, height: 36, borderRadius: '50%', background: '#0a0a0a', color: '#3ddc84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, fontSize: '0.85rem' }}>{n}</div>
                          ))}
                        </div>
                      )}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.85rem' }}>
                        <div style={{ color: '#555' }}>Winners: <strong>{d.winners?.length || 0}</strong></div>
                        <div style={{ color: '#555' }}>Pool: <strong>£{d.prizePool?.total?.toFixed(0) || 0}</strong></div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
