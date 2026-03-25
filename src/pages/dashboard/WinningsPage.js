import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getMyWinnings } from '../../services/api';

const matchLabels = { five_match: '5 Match 🏆', four_match: '4 Match 🥈', three_match: '3 Match 🥉' };
const matchColors = { five_match: '#c9a84c', four_match: '#9ca3af', three_match: '#cd7c54' };

export default function WinningsPage() {
  const { user } = useAuth();
  const [winnings, setWinnings] = useState([]);
  const [loading, setLoading] = useState(true);
  const isActive = user?.subscription?.status === 'active';

  useEffect(() => {
    if (isActive) {
      getMyWinnings().then(r => { setWinnings(r.data.winnings); setLoading(false); }).catch(() => setLoading(false));
    } else setLoading(false);
  }, [isActive]);

  const totalWon = winnings.reduce((s, w) => s + (w.prizeAmount || 0), 0);

  return (
    <DashboardLayout>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>🏆 My Winnings</h1>
        <p style={{ color: '#555' }}>Your prize history across all monthly draws.</p>
      </div>

      {!isActive ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</p>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem' }}>Subscription Required</h3>
          <p style={{ color: '#555', marginBottom: '1.5rem' }}>Subscribe to enter draws and track winnings.</p>
          <a href="/subscribe" className="btn btn-primary">Subscribe Now</a>
        </div>
      ) : loading ? (
        <div className="page-loader"><div className="spinner" /></div>
      ) : (
        <>
          {/* Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {[
              { icon: '🏆', label: 'Total Won', value: `£${totalWon.toFixed(2)}`, color: '#c9a84c' },
              { icon: '🎰', label: 'Draws Entered', value: user?.drawsEntered || 0, color: '#1a5c38' },
              { icon: '🎯', label: 'Times Won', value: winnings.length, color: '#1a5c38' },
            ].map(({ icon, label, value, color }) => (
              <div key={label} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{icon}</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.5rem', color }}>{value}</div>
                <div style={{ color: '#555', fontSize: '0.8rem', marginTop: '0.2rem' }}>{label}</div>
              </div>
            ))}
          </div>

          {winnings.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</p>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem' }}>No winnings yet</h3>
              <p style={{ color: '#555' }}>Keep entering scores — your big win could be next month!</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Draw</th>
                    <th>Match</th>
                    <th>Prize</th>
                    <th>Verification</th>
                    <th>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {winnings.map((w, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600, fontFamily: 'Syne' }}>{w.title || `${w.year} Draw`}</td>
                      <td>
                        <span style={{ color: matchColors[w.matchType], fontWeight: 700, fontSize: '0.875rem' }}>
                          {matchLabels[w.matchType]}
                        </span>
                      </td>
                      <td style={{ fontFamily: 'Syne', fontWeight: 700, color: '#c9a84c' }}>£{w.prizeAmount?.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${w.verificationStatus === 'approved' ? 'badge-green' : w.verificationStatus === 'rejected' ? 'badge-red' : 'badge-gold'}`} style={{ textTransform: 'capitalize' }}>
                          {w.verificationStatus}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${w.paymentStatus === 'paid' ? 'badge-green' : 'badge-gray'}`} style={{ textTransform: 'capitalize' }}>
                          {w.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </DashboardLayout>
  );
}
