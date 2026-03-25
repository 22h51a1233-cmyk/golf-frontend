import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getAllWinners, verifyWinner, markPaid } from '../../services/api';

const matchLabels = { five_match: '5 Match 🏆', four_match: '4 Match 🥈', three_match: '3 Match 🥉' };
const verifyColors = { pending: '#9a9a9a', submitted: '#c9a84c', approved: '#1a5c38', rejected: '#e53e3e' };

export default function AdminWinners() {
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetch = () => {
    getAllWinners().then(r => { setWinners(r.data.winners); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { fetch(); }, []);

  const handleVerify = async (drawId, winnerId, status) => {
    try {
      await verifyWinner(drawId, winnerId, status);
      toast.success(`Winner ${status}`);
      fetch();
    } catch { toast.error('Action failed'); }
  };

  const handleMarkPaid = async (drawId, winnerId) => {
    if (!window.confirm('Mark as paid?')) return;
    try {
      await markPaid(drawId, winnerId);
      toast.success('Marked as paid!');
      fetch();
    } catch { toast.error('Failed'); }
  };

  const filtered = filter === 'all' ? winners : winners.filter(w => {
    if (filter === 'pending_verification') return w.verificationStatus === 'pending' || w.verificationStatus === 'submitted';
    if (filter === 'pending_payment') return w.verificationStatus === 'approved' && w.paymentStatus === 'pending';
    if (filter === 'paid') return w.paymentStatus === 'paid';
    return true;
  });

  const pendingVer = winners.filter(w => w.verificationStatus === 'pending' || w.verificationStatus === 'submitted').length;
  const pendingPay = winners.filter(w => w.verificationStatus === 'approved' && w.paymentStatus === 'pending').length;

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>🏆 Winners</h1>
        <p style={{ color: '#555' }}>Verify winner submissions and manage prize payouts.</p>
      </div>

      {/* Alert badges */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {pendingVer > 0 && <div style={{ padding: '0.6rem 1rem', background: '#fef3c7', borderRadius: '10px', fontSize: '0.875rem', color: '#92400e', fontWeight: 600 }}>⚠️ {pendingVer} pending verification</div>}
        {pendingPay > 0 && <div style={{ padding: '0.6rem 1rem', background: '#d1fae5', borderRadius: '10px', fontSize: '0.875rem', color: '#065f46', fontWeight: 600 }}>💰 {pendingPay} approved, awaiting payment</div>}
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {[['all', 'All'], ['pending_verification', 'Needs Verification'], ['pending_payment', 'Needs Payment'], ['paid', 'Paid']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)} style={{
            padding: '0.4rem 0.85rem', borderRadius: '100px', border: '1.5px solid',
            borderColor: filter === val ? '#1a5c38' : '#e8e8e8',
            background: filter === val ? '#1a5c38' : 'transparent',
            color: filter === val ? '#fff' : '#555', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
          }}>{label}</button>
        ))}
      </div>

      {loading ? (
        <div className="page-loader"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏆</p>
          <p style={{ color: '#555' }}>No winners found for this filter.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Draw</th>
                <th>Match</th>
                <th>Prize</th>
                <th>Verification</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((w, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{w.user?.name || 'Unknown'}</div>
                    <div style={{ color: '#555', fontSize: '0.775rem' }}>{w.user?.email}</div>
                  </td>
                  <td style={{ fontSize: '0.825rem', fontWeight: 600 }}>{w.drawTitle}</td>
                  <td><span style={{ color: '#c9a84c', fontWeight: 700, fontSize: '0.825rem' }}>{matchLabels[w.matchType]}</span></td>
                  <td><span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#1a5c38' }}>£{w.prizeAmount?.toFixed(2)}</span></td>
                  <td>
                    <span className="badge" style={{ background: `${verifyColors[w.verificationStatus]}20`, color: verifyColors[w.verificationStatus], textTransform: 'capitalize' }}>
                      {w.verificationStatus}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${w.paymentStatus === 'paid' ? 'badge-green' : 'badge-gray'}`} style={{ textTransform: 'capitalize' }}>{w.paymentStatus}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {(w.verificationStatus === 'pending' || w.verificationStatus === 'submitted') && (
                        <>
                          <button className="btn btn-sm" style={{ background: '#d1fae5', color: '#065f46', border: 'none' }} onClick={() => handleVerify(w.drawId, w.winnerId, 'approved')}>✓ Approve</button>
                          <button className="btn btn-sm" style={{ background: '#fee2e2', color: '#991b1b', border: 'none' }} onClick={() => handleVerify(w.drawId, w.winnerId, 'rejected')}>✗ Reject</button>
                        </>
                      )}
                      {w.verificationStatus === 'approved' && w.paymentStatus === 'pending' && (
                        <button className="btn btn-sm btn-primary" onClick={() => handleMarkPaid(w.drawId, w.winnerId)}>💰 Mark Paid</button>
                      )}
                      {w.verificationStatus === 'approved' && w.paymentStatus === 'paid' && (
                        <span style={{ color: '#1a5c38', fontSize: '0.8rem', fontWeight: 600 }}>✓ Complete</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
