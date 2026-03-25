import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getUpcomingDraw, getMyWinnings } from '../../services/api';

const StatCard = ({ icon, label, value, sub, color }) => (
  <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
    <div style={{ width: 52, height: 52, borderRadius: '14px', background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>{icon}</div>
    <div>
      <div style={{ fontFamily: 'Syne', fontSize: '1.5rem', fontWeight: 800, lineHeight: 1 }}>{value}</div>
      <div style={{ color: '#555', fontSize: '0.8rem', marginTop: '0.25rem' }}>{label}</div>
      {sub && <div style={{ color, fontSize: '0.75rem', fontWeight: 600, marginTop: '0.15rem' }}>{sub}</div>}
    </div>
  </div>
);

export default function DashboardPage() {
  const { user, refreshUser } = useAuth();
  const [upcomingDraw, setUpcomingDraw] = useState(null);
  const [winnings, setWinnings] = useState([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('subscription') === 'success') {
      toast.success('🎉 Subscription activated! Welcome to GolfGives!');
      refreshUser();
    }
    getUpcomingDraw().then(r => setUpcomingDraw(r.data.draw)).catch(() => {});
    if (user?.subscription?.status === 'active') {
      getMyWinnings().then(r => setWinnings(r.data.winnings)).catch(() => {});
    }
  }, []);

  const sub = user?.subscription;
  const isActive = sub?.status === 'active';
  const scores = user?.scores || [];
  const sortedScores = [...scores].sort((a, b) => new Date(b.date) - new Date(a.date));

  const renewalDate = sub?.currentPeriodEnd
    ? new Date(sub.currentPeriodEnd).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;

  return (
    <DashboardLayout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
          Hello, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color: '#555', fontSize: '0.95rem' }}>
          {isActive ? 'Your subscription is active. Good luck in the next draw!' : 'Subscribe to enter monthly draws and support your charity.'}
        </p>
      </div>

      {/* Subscription Alert */}
      {!isActive && (
        <div style={{ background: 'linear-gradient(135deg, #0d3d24, #1a5c38)', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'Syne', color: '#fafafa', fontWeight: 700, marginBottom: '0.25rem' }}>Activate Your Subscription</p>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem' }}>Subscribe to enter draws, track scores, and support charity.</p>
          </div>
          <Link to="/subscribe" className="btn btn-gold">Subscribe Now →</Link>
        </div>
      )}

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard icon="🎯" label="Draws Entered" value={user?.drawsEntered || 0} color="#1a5c38" />
        <StatCard icon="🏆" label="Total Won" value={`£${(user?.totalWon || 0).toFixed(2)}`} color="#c9a84c" />
        <StatCard icon="⛳" label="Scores Logged" value={scores.length} sub={`${5 - scores.length} slots remaining`} color="#3ddc84" />
        <StatCard icon="💚" label="Charity %" value={`${user?.charityPercentage || 10}%`} sub="of subscription" color="#1a5c38" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {/* Subscription Card */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            💳 Subscription
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <span style={{ color: '#555' }}>Status</span>
              <span className={`badge badge-${isActive ? 'green' : 'gray'}`} style={{ textTransform: 'capitalize' }}>{sub?.status || 'inactive'}</span>
            </div>
            {sub?.plan && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: '#555' }}>Plan</span>
                <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{sub.plan}</span>
              </div>
            )}
            {renewalDate && (
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: '#555' }}>Renews</span>
                <span style={{ fontWeight: 600 }}>{renewalDate}</span>
              </div>
            )}
          </div>
          {!isActive && <Link to="/subscribe" className="btn btn-primary btn-sm" style={{ marginTop: '1.25rem', display: 'inline-flex' }}>Activate →</Link>}
        </div>

        {/* Scores Card */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700 }}>⛳ My Scores</h3>
            <Link to="/dashboard/scores" style={{ color: '#1a5c38', fontSize: '0.8rem', fontWeight: 600 }}>Manage →</Link>
          </div>
          {sortedScores.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '1.5rem', color: '#555' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⛳</p>
              <p style={{ fontSize: '0.875rem' }}>No scores yet. <Link to="/dashboard/scores" style={{ color: '#1a5c38', fontWeight: 600 }}>Add your first score</Link></p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {sortedScores.map((s, i) => (
                <div key={s._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', background: i === 0 ? '#f0faf4' : '#f9f9f9', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#0a0a0a', color: '#3ddc84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Syne', fontWeight: 800, fontSize: '0.8rem' }}>{s.score}</div>
                    <span style={{ fontSize: '0.8rem', color: '#555' }}>{new Date(s.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                  </div>
                  {i === 0 && <span style={{ fontSize: '0.7rem', color: '#1a5c38', fontWeight: 600 }}>Latest</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Draw */}
        {upcomingDraw && (
          <div className="card" style={{ background: '#0a0a0a', color: '#fafafa' }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1.25rem', color: '#3ddc84' }}>🎰 Upcoming Draw</h3>
            <p style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1rem' }}>{upcomingDraw.title}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
              {[['5 Match Pool', `£${upcomingDraw.prizePool?.fiveMatch?.toFixed(0)}`],
                ['4 Match Pool', `£${upcomingDraw.prizePool?.fourMatch?.toFixed(0)}`],
                ['3 Match Pool', `£${upcomingDraw.prizePool?.threeMatch?.toFixed(0)}`]].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'rgba(255,255,255,0.55)' }}>{l}</span>
                  <span style={{ fontFamily: 'Syne', fontWeight: 700, color: '#c9a84c' }}>{v}</span>
                </div>
              ))}
            </div>
            {!isActive && <Link to="/subscribe" className="btn btn-gold btn-sm">Subscribe to Enter →</Link>}
            {isActive && scores.length === 0 && <Link to="/dashboard/scores" className="btn btn-primary btn-sm">Add Scores to Enter →</Link>}
            {isActive && scores.length > 0 && <div style={{ color: '#3ddc84', fontSize: '0.875rem', fontWeight: 600 }}>✓ You are entered in this draw</div>}
          </div>
        )}

        {/* Charity */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700 }}>💚 My Charity</h3>
            <Link to="/dashboard/charity" style={{ color: '#1a5c38', fontSize: '0.8rem', fontWeight: 600 }}>Change →</Link>
          </div>
          {user?.selectedCharity ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>💚</div>
                <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.95rem' }}>{user.selectedCharity.name || user.selectedCharity}</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#555' }}>Contributing <strong style={{ color: '#1a5c38' }}>{user.charityPercentage}%</strong> of your subscription</p>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem', color: '#555' }}>
              <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem' }}>No charity selected yet</p>
              <Link to="/dashboard/charity" className="btn btn-outline btn-sm">Choose Charity →</Link>
            </div>
          )}
        </div>

        {/* Recent Winnings */}
        {winnings.length > 0 && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700 }}>🏆 Recent Winnings</h3>
              <Link to="/dashboard/winnings" style={{ color: '#1a5c38', fontSize: '0.8rem', fontWeight: 600 }}>View All →</Link>
            </div>
            {winnings.slice(0, 3).map(w => (
              <div key={w.drawId} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid #f0f0f0', fontSize: '0.875rem' }}>
                <span style={{ color: '#555' }}>{w.title}</span>
                <span style={{ fontFamily: 'Syne', fontWeight: 700, color: '#c9a84c' }}>£{w.prizeAmount?.toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
