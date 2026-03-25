import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getAnalytics } from '../../services/api';

const StatCard = ({ icon, label, value, sub, color = '#1a5c38' }) => (
  <div className="card">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ color: '#555', fontSize: '0.8rem', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'Syne', fontWeight: 600 }}>{label}</p>
        <p style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.75rem', lineHeight: 1 }}>{value}</p>
        {sub && <p style={{ color, fontSize: '0.75rem', marginTop: '0.3rem', fontWeight: 600 }}>{sub}</p>}
      </div>
      <div style={{ fontSize: '1.75rem' }}>{icon}</div>
    </div>
  </div>
);

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const COLORS = ['#1a5c38', '#3ddc84', '#c9a84c', '#e8c96a', '#0d3d24'];

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnalytics().then(r => { setData(r.data.analytics); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!data) return <p>Failed to load analytics.</p>;

  const growthChartData = (data.monthlyGrowth || []).map(g => ({
    name: MONTHS[g._id.month - 1],
    users: g.count,
  }));

  const charityPieData = (data.charityStats || []).map(c => ({ name: c.name, value: c.count }));

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>📊 Admin Dashboard</h1>
        <p style={{ color: '#555' }}>Platform overview and key metrics.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard icon="👥" label="Total Users" value={data.totalUsers} />
        <StatCard icon="✅" label="Active Subscribers" value={data.activeSubscribers} sub={`${data.monthlyPlans} monthly · ${data.yearlyPlans} yearly`} />
        <StatCard icon="💰" label="Total Revenue" value={`£${data.totalRevenue?.toFixed(0) || 0}`} color="#c9a84c" />
        <StatCard icon="💚" label="Charity Contributions" value={`£${data.totalCharityContributions?.toFixed(0) || 0}`} color="#1a5c38" />
        <StatCard icon="🏆" label="Prizes Awarded" value={`£${data.totalPrizesAwarded?.toFixed(0) || 0}`} color="#c9a84c" />
        <StatCard icon="🎰" label="Total Draws" value={data.totalDraws || 0} />
        <StatCard icon="🎯" label="Total Winners" value={data.totalWinners || 0} />
        <StatCard icon="📈" label="Win Rate" value={data.totalUsers > 0 ? `${((data.totalWinners / data.totalUsers) * 100).toFixed(1)}%` : '0%'} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        {/* Growth chart */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1.5rem', fontSize: '1rem' }}>📈 Monthly User Growth</h3>
          {growthChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={growthChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#555' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#555' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0a0a0a', border: 'none', borderRadius: '10px', color: '#fafafa', fontSize: '0.85rem' }} cursor={{ fill: 'rgba(26,92,56,0.08)' }} />
                <Bar dataKey="users" fill="#1a5c38" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p style={{ color: '#555', textAlign: 'center', padding: '2rem' }}>No data yet</p>}
        </div>

        {/* Charity pie */}
        <div className="card">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '1.5rem', fontSize: '1rem' }}>💚 Charity Distribution</h3>
          {charityPieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={charityPieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={3}>
                    {charityPieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#0a0a0a', border: 'none', borderRadius: '10px', color: '#fafafa', fontSize: '0.85rem' }} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.5rem' }}>
                {charityPieData.map((c, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                      <span style={{ color: '#555' }}>{c.name}</span>
                    </div>
                    <span style={{ fontWeight: 600 }}>{c.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : <p style={{ color: '#555', textAlign: 'center', padding: '2rem' }}>No data yet</p>}
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        {[
          { to: '/admin/users', icon: '👥', label: 'Manage Users', desc: 'View all subscribers' },
          { to: '/admin/draws', icon: '🎰', label: 'Run Draw', desc: 'Create & publish draws' },
          { to: '/admin/charities', icon: '💚', label: 'Charities', desc: 'Add/edit charities' },
          { to: '/admin/winners', icon: '🏆', label: 'Winners', desc: 'Verify & pay winners' },
        ].map(({ to, icon, label, desc }) => (
          <Link key={to} to={to} className="card" style={{ textDecoration: 'none', textAlign: 'center' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{icon}</div>
            <p style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{label}</p>
            <p style={{ color: '#555', fontSize: '0.775rem' }}>{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
