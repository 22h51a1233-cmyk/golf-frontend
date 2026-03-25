import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import { getCharities } from '../../services/api';

const StatCard = ({ number, label, delay }) => (
  <div style={{ textAlign: 'center', animation: `fadeUp 0.6s ease ${delay}s both` }}>
    <div style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#3ddc84', lineHeight: 1 }}>{number}</div>
    <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem', marginTop: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
  </div>
);

const FeatureCard = ({ icon, title, desc, accent }) => (
  <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2rem', transition: 'all 0.3s' }}
    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.transform = 'none'; }}>
    <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>
    <h3 style={{ fontFamily: 'Syne', color: '#fafafa', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.7 }}>{desc}</p>
    {accent && <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: accent.color, fontWeight: 600 }}>{accent.text}</div>}
  </div>
);

const StepItem = ({ num, title, desc }) => (
  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
    <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, color: '#0a0a0a', fontSize: '1rem', flexShrink: 0 }}>{num}</div>
    <div>
      <h4 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.3rem', fontSize: '1rem' }}>{title}</h4>
      <p style={{ color: '#555', fontSize: '0.875rem', lineHeight: 1.6 }}>{desc}</p>
    </div>
  </div>
);

export default function HomePage() {
  const [charities, setCharities] = useState([]);

  useEffect(() => {
    getCharities({ featured: true }).then(r => setCharities(r.data.charities.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section style={{ background: '#0a0a0a', minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* BG elements */}
        <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(26,92,56,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(201,168,76,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '40px 40px', pointerEvents: 'none' }} />

        <div className="container" style={{ paddingTop: '6rem', paddingBottom: '4rem', position: 'relative' }}>
          <div style={{ maxWidth: 780 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(61,220,132,0.1)', border: '1px solid rgba(61,220,132,0.25)', borderRadius: '100px', padding: '0.4rem 1rem', marginBottom: '1.5rem', animation: 'fadeUp 0.5s ease 0.1s both' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#3ddc84', display: 'inline-block' }} />
              <span style={{ color: '#3ddc84', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Monthly Prize Draws Active</span>
            </div>

            <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 800, color: '#fafafa', lineHeight: 1.05, marginBottom: '1.25rem', animation: 'fadeUp 0.5s ease 0.2s both' }}>
              Golf with<br />
              <span style={{ background: 'linear-gradient(90deg, #3ddc84, #c9a84c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Purpose.</span>
            </h1>

            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 'clamp(1rem, 2vw, 1.2rem)', lineHeight: 1.75, maxWidth: 560, marginBottom: '2rem', animation: 'fadeUp 0.5s ease 0.3s both' }}>
              Enter your Stableford scores, win monthly prize draws, and support the charity you care about — all in one subscription.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.5s ease 0.4s both' }}>
              <Link to="/subscribe" className="btn btn-gold btn-lg">Start Playing →</Link>
              <Link to="/how-it-works" className="btn btn-outline-white btn-lg">How It Works</Link>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '2rem', marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.08)', animation: 'fadeUp 0.5s ease 0.5s both' }}>
              <StatCard number="£40K+" label="Prize Pool" delay={0.6} />
              <StatCard number="2,000+" label="Members" delay={0.7} />
              <StatCard number="15+" label="Charities" delay={0.8} />
              <StatCard number="100%" label="Transparent" delay={0.9} />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: '#fafafa' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '0.75rem' }}>Simple. Rewarding. Meaningful.</h2>
            <p style={{ color: '#555', maxWidth: 480, margin: '0 auto', fontSize: '1rem' }}>Everything you need in four easy steps.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <StepItem num="1" title="Subscribe" desc="Choose monthly or yearly. Instant access to all platform features." />
              <StepItem num="2" title="Enter Your Scores" desc="Log your latest 5 Stableford scores after each round. Takes 30 seconds." />
              <StepItem num="3" title="Win Monthly Draws" desc="5 winning numbers drawn each month. Match 3, 4 or all 5 to win your share." />
              <StepItem num="4" title="Support Charity" desc="10% or more of your subscription goes directly to your chosen charity." />
            </div>

            <div style={{ background: '#0a0a0a', borderRadius: '24px', padding: '2.5rem', color: '#fafafa' }}>
              <h3 style={{ fontFamily: 'Syne', fontSize: '1.3rem', marginBottom: '1.5rem', color: '#3ddc84' }}>Prize Pool Breakdown</h3>
              {[['🏆', '5 Match', '40% of pool', 'Jackpot rollover if unclaimed'], ['🥈', '4 Match', '35% of pool', 'Split equally among winners'], ['🥉', '3 Match', '25% of pool', 'Split equally among winners']].map(([icon, label, pct, note]) => (
                <div key={label} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                  <span style={{ fontSize: '1.5rem' }}>{icon}</span>
                  <div>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'Syne', fontWeight: 700 }}>{label}</span>
                      <span style={{ color: '#c9a84c', fontWeight: 700, fontSize: '0.9rem' }}>{pct}</span>
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: '0.2rem' }}>{note}</p>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(61,220,132,0.1)', borderRadius: '12px', border: '1px solid rgba(61,220,132,0.2)' }}>
                <p style={{ color: '#3ddc84', fontSize: '0.875rem', fontWeight: 600 }}>💚 Charity Contribution</p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginTop: '0.25rem' }}>Minimum 10% of your subscription goes to your chosen charity. You can increase this anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: '#0a0a0a' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, color: '#fafafa', marginBottom: '0.75rem' }}>Everything in one place</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: 460, margin: '0 auto' }}>A full platform built for golfers who want more from their game.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <FeatureCard icon="📊" title="Score Tracking" desc="Enter your last 5 Stableford scores. Rolling system always keeps your most recent rounds." accent={{ color: '#3ddc84', text: '→ Automated rolling history' }} />
            <FeatureCard icon="🎰" title="Monthly Draws" desc="Random or algorithmically weighted draws. Maximum fairness, maximum excitement." accent={{ color: '#c9a84c', text: '→ Jackpot rolls over monthly' }} />
            <FeatureCard icon="💚" title="Charity Choice" desc="Pick from 15+ verified charities. Increase your contribution anytime. 100% transparent." accent={{ color: '#3ddc84', text: '→ Your impact, your choice' }} />
            <FeatureCard icon="🔒" title="Secure Payments" desc="Stripe-powered subscriptions. Cancel anytime. PCI compliant and fully encrypted." accent={{ color: 'rgba(255,255,255,0.4)', text: '→ Protected by Stripe' }} />
          </div>
        </div>
      </section>

      {/* Featured Charities */}
      {charities.length > 0 && (
        <section className="section" style={{ background: '#f4f4f4' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800 }}>Featured Charities</h2>
                <p style={{ color: '#555', marginTop: '0.35rem' }}>Your subscription supports causes that matter.</p>
              </div>
              <Link to="/charities" className="btn btn-outline btn-sm">View All →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {charities.map(c => (
                <Link key={c._id} to={`/charities/${c._id}`} className="card" style={{ textDecoration: 'none' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '12px', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', marginBottom: '1rem' }}>💚</div>
                  <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem', fontSize: '1.05rem' }}>{c.name}</h3>
                  <p style={{ color: '#555', fontSize: '0.875rem', lineHeight: 1.6 }}>{c.shortDescription || c.description.slice(0, 100)}...</p>
                  <span className="badge badge-green" style={{ marginTop: '1rem' }}>{c.category}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, #0d3d24, #1a5c38)', padding: '6rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fafafa', marginBottom: '1rem' }}>
            Ready to play with<br /><span style={{ color: '#3ddc84' }}>purpose?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: 480, margin: '0 auto 2.5rem' }}>
            Join thousands of golfers making a difference with every round they play.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/subscribe" className="btn btn-gold btn-lg">Get Started Today</Link>
            <Link to="/charities" className="btn btn-outline-white btn-lg">Explore Charities</Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
