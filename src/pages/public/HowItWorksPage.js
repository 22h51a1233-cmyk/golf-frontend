import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

export default function HowItWorksPage() {
  return (
    <div>
      <Navbar />
      <div style={{ background: '#0a0a0a', paddingTop: '7rem', paddingBottom: '4rem' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: '#fafafa', marginBottom: '0.75rem' }}>How It Works</h1>
          <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 520, fontSize: '1.05rem' }}>Everything you need to know about subscribing, playing, winning, and giving.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            {[
              { num: '01', icon: '📋', title: 'Subscribe to GolfGives', body: 'Choose monthly (£15/mo) or yearly (£135/yr — save 25%). You get instant access to the full platform: score entry, draw participation, charity selection, and your personal dashboard.' },
              { num: '02', icon: '⛳', title: 'Enter Your Golf Scores', body: 'After each round, log your Stableford score (1–45) in your dashboard. We keep your latest 5 scores. When you add a new one, the oldest automatically drops off. Scores need a date so the draw engine knows which ones are current.' },
              { num: '03', icon: '🎰', title: 'Monthly Draw — 5 Numbers', body: 'Every month, 5 unique winning numbers between 1 and 45 are drawn. The draw can be fully random, or algorithmically weighted by least-frequent scores across all members for extra fairness. Your 5 current scores are compared against the 5 drawn numbers.' },
              { num: '04', icon: '🏆', title: 'Win Based on Matches', body: '5-match: 40% of prize pool (jackpot — rolls over to next month if unclaimed). 4-match: 35% of pool. 3-match: 25% of pool. Multiple winners in the same tier split the prize equally. Prizes are calculated automatically based on active subscriber count.' },
              { num: '05', icon: '✅', title: 'Winner Verification', body: 'If you win, you\'ll be asked to upload a screenshot of your golf scores from your course\'s official app or website as proof. Our admin team reviews and approves within 48 hours. Payment is then processed and marked as complete in your dashboard.' },
              { num: '06', icon: '💚', title: 'Charity Contribution', body: 'At least 10% of your subscription goes directly to your chosen charity each month. You can increase this percentage anytime from your dashboard, or make standalone donations. You can also change your charity selection whenever you like.' },
            ].map(({ num, icon, title, body }) => (
              <div key={num} style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: '1.5rem', marginBottom: '3rem', alignItems: 'start' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'Syne', fontSize: '2.5rem', fontWeight: 800, color: '#e8e8e8', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: '1.5rem', marginTop: '0.25rem' }}>{icon}</div>
                </div>
                <div style={{ paddingTop: '0.25rem' }}>
                  <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.6rem' }}>{title}</h3>
                  <p style={{ color: '#555', lineHeight: 1.75, fontSize: '0.95rem' }}>{body}</p>
                </div>
              </div>
            ))}

            <div style={{ background: 'linear-gradient(135deg, #0d3d24, #1a5c38)', borderRadius: '20px', padding: '2.5rem', textAlign: 'center', marginTop: '2rem' }}>
              <h3 style={{ fontFamily: 'Syne', color: '#fafafa', fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.75rem' }}>Ready to join?</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '1.5rem' }}>Start playing with purpose today.</p>
              <Link to="/subscribe" className="btn btn-gold btn-lg">Subscribe Now</Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
