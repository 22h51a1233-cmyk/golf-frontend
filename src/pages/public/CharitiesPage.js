import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { getCharities } from '../../services/api';

const CATEGORIES = ['all', 'health', 'education', 'environment', 'sports', 'community', 'children', 'other'];

export default function CharitiesPage() {
  const [charities, setCharities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== 'all') params.category = category;
    if (search) params.search = search;
    getCharities(params).then(r => { setCharities(r.data.charities); setLoading(false); }).catch(() => setLoading(false));
  }, [category, search]);

  return (
    <div>
      <Navbar />
      <div style={{ background: '#0a0a0a', paddingTop: '7rem', paddingBottom: '4rem' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: '#fafafa', marginBottom: '0.75rem' }}>Our Charities</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', maxWidth: 520 }}>
            Choose the cause your subscription supports. Every month, your contribution makes a real difference.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center' }}>
            <input type="text" placeholder="Search charities..." value={search} onChange={e => setSearch(e.target.value)}
              className="form-input" style={{ maxWidth: 280, marginBottom: 0 }} />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)} style={{
                  padding: '0.4rem 0.85rem', borderRadius: '100px', border: '1.5px solid',
                  borderColor: category === cat ? '#1a5c38' : '#e8e8e8',
                  background: category === cat ? '#1a5c38' : 'transparent',
                  color: category === cat ? '#fff' : '#555',
                  fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize',
                }}>{cat}</button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="page-loader"><div className="spinner" /></div>
          ) : charities.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', color: '#555' }}>
              <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>💚</p>
              <p>No charities found. Try a different filter.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {charities.map(c => (
                <Link key={c._id} to={`/charities/${c._id}`} className="card" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}>
                  {c.isFeatured && (
                    <div style={{ marginBottom: '0.75rem' }}>
                      <span style={{ background: '#fef3c7', color: '#92400e', fontSize: '0.7rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '100px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>⭐ Featured</span>
                    </div>
                  )}
                  <div style={{ width: 52, height: 52, borderRadius: '14px', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', marginBottom: '1rem' }}>
                    {c.category === 'health' ? '❤️' : c.category === 'education' ? '📚' : c.category === 'environment' ? '🌿' : c.category === 'sports' ? '⚽' : c.category === 'children' ? '🌟' : '💚'}
                  </div>
                  <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem', fontSize: '1.05rem' }}>{c.name}</h3>
                  <p style={{ color: '#555', fontSize: '0.875rem', lineHeight: 1.6, flex: 1 }}>{c.shortDescription || c.description.slice(0, 120)}...</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.25rem' }}>
                    <span className="badge badge-green" style={{ textTransform: 'capitalize' }}>{c.category}</span>
                    <span style={{ color: '#1a5c38', fontSize: '0.875rem', fontWeight: 600 }}>View →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
