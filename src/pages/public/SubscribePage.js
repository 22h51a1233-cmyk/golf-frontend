import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { useAuth } from '../../contexts/AuthContext';
import { createCheckout } from '../../services/api';

export default function SubscribePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(null);

  const handleSubscribe = async (plan) => {
    if (!user) { navigate('/register'); return; }
    if (user.subscription?.status === 'active') { toast.success('Already subscribed!'); navigate('/dashboard'); return; }
    setLoading(plan);
    try {
      const { data } = await createCheckout(plan);
      window.location.href = data.url;
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to start checkout');
      setLoading(null);
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ background: '#0a0a0a', paddingTop: '7rem', paddingBottom: '5rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: '100px', padding: '0.4rem 1rem', marginBottom: '1.5rem' }}>
            <span style={{ color: '#c9a84c', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>⭐ Simple Pricing</span>
          </div>
          <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fafafa', marginBottom: '1rem' }}>Choose Your Plan</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', maxWidth: 500, margin: '0 auto' }}>
            One subscription. Monthly draws. Charity support. Golf tracked.
          </p>
        </div>
      </div>

      <section className="section" style={{ background: '#f4f4f4', marginTop: '-2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: 800, margin: '0 auto' }}>
            {/* Monthly */}
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
              <span className="badge badge-gray" style={{ marginBottom: '1.25rem' }}>Monthly</span>
              <div style={{ fontFamily: 'Syne', fontSize: '3rem', fontWeight: 800, marginBottom: '0.25rem' }}>
                £15<span style={{ fontSize: '1rem', color: '#555', fontWeight: 400 }}>/mo</span>
              </div>
              <p style={{ color: '#555', marginBottom: '2rem', fontSize: '0.9rem' }}>Billed monthly, cancel anytime</p>
              <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Monthly prize draw entry', 'Score tracking (5 scores)', 'Charity contribution (10%+)', 'Winner verification system', 'Full dashboard access', 'Cancel anytime'].map(f => (
                  <li key={f} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem' }}>
                    <span style={{ color: '#1a5c38', fontWeight: 700 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => handleSubscribe('monthly')} disabled={loading === 'monthly'} className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                {loading === 'monthly' ? 'Loading...' : 'Start Monthly'}
              </button>
            </div>

            {/* Yearly */}
            <div className="card" style={{ textAlign: 'center', padding: '2.5rem', background: '#0a0a0a', border: '2px solid #3ddc84', position: 'relative' }}>
              <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: '#c9a84c', color: '#0a0a0a', padding: '0.25rem 1rem', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Syne', whiteSpace: 'nowrap' }}>
                🏆 BEST VALUE — SAVE 25%
              </div>
              <span className="badge" style={{ background: 'rgba(61,220,132,0.15)', color: '#3ddc84', marginBottom: '1.25rem', marginTop: '0.5rem' }}>Yearly</span>
              <div style={{ fontFamily: 'Syne', fontSize: '3rem', fontWeight: 800, color: '#fafafa', marginBottom: '0.25rem' }}>
                £135<span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}>/yr</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2rem', fontSize: '0.9rem' }}>That's £11.25/mo — save £45/year</p>
              <ul style={{ listStyle: 'none', textAlign: 'left', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {['Everything in Monthly', '12 draw entries guaranteed', 'Priority winner verification', 'Exclusive yearly member badge', 'Increased charity impact', 'Best value per draw'].map(f => (
                  <li key={f} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>
                    <span style={{ color: '#3ddc84', fontWeight: 700 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => handleSubscribe('yearly')} disabled={loading === 'yearly'} className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                {loading === 'yearly' ? 'Loading...' : 'Start Yearly — Best Value'}
              </button>
            </div>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }}>
            {['🔒 Stripe Secured', '✓ Cancel Anytime', '💚 Charity Verified', '📊 Transparent Draws'].map(b => (
              <span key={b} style={{ color: '#555', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
