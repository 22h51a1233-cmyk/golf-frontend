// CharityDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { getCharity } from '../../services/api';

export default function CharityDetailPage() {
  const { id } = useParams();
  const [charity, setCharity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCharity(id).then(r => { setCharity(r.data.charity); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div><Navbar /><div className="page-loader"><div className="spinner" /></div></div>;
  if (!charity) return <div><Navbar /><div className="container" style={{ paddingTop: '8rem' }}><p>Charity not found.</p></div></div>;

  return (
    <div>
      <Navbar />
      <div style={{ background: '#0a0a0a', paddingTop: '7rem', paddingBottom: '4rem' }}>
        <div className="container">
          <Link to="/charities" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>← Back to Charities</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ width: 72, height: 72, borderRadius: '18px', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>💚</div>
            <div>
              {charity.isFeatured && <span style={{ background: '#fef3c7', color: '#92400e', fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '100px', display: 'inline-block', marginBottom: '0.5rem' }}>⭐ FEATURED</span>}
              <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 800, color: '#fafafa', marginBottom: '0.35rem' }}>{charity.name}</h1>
              <span className="badge badge-green" style={{ textTransform: 'capitalize' }}>{charity.category}</span>
            </div>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1rem', fontSize: '1.3rem' }}>About {charity.name}</h2>
              <p style={{ color: '#555', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '2rem' }}>{charity.description}</p>
              {charity.upcomingEvents?.length > 0 && (
                <div>
                  <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1rem', fontSize: '1.1rem' }}>Upcoming Events</h3>
                  {charity.upcomingEvents.map((ev, i) => (
                    <div key={i} className="card" style={{ marginBottom: '1rem' }}>
                      <h4 style={{ fontFamily: 'Syne', fontWeight: 600, marginBottom: '0.25rem' }}>{ev.title}</h4>
                      <p style={{ color: '#555', fontSize: '0.875rem' }}>{ev.description}</p>
                      {ev.location && <p style={{ color: '#555', fontSize: '0.8rem', marginTop: '0.5rem' }}>📍 {ev.location}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <div className="card" style={{ background: '#0a0a0a', color: '#fafafa', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💚</div>
                <h3 style={{ fontFamily: 'Syne', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Support This Charity</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>Subscribe to GolfGives and choose this charity as your beneficiary.</p>
                <Link to="/subscribe" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center', display: 'flex' }}>Subscribe Now</Link>
                {charity.website && (
                  <a href={charity.website} target="_blank" rel="noopener noreferrer" style={{ display: 'block', marginTop: '1rem', color: '#3ddc84', fontSize: '0.875rem' }}>Visit Website →</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
