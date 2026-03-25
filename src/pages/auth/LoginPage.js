// LoginPage.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #1a5c38, #3ddc84)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>⛳</div>
          <span style={{ fontFamily: 'Syne', fontWeight: 800, color: '#fafafa', fontSize: '1.2rem' }}>Golf<span style={{ color: '#3ddc84' }}>Gives</span></span>
        </Link>
        <div style={{ background: '#111', border: '1.5px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '2.5rem' }}>
          <h2 style={{ fontFamily: 'Syne', color: '#fafafa', fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.5rem' }}>Welcome back</h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', marginBottom: '2rem' }}>Sign in to your GolfGives account</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" style={{ color: 'rgba(255,255,255,0.6)' }}>Email</label>
              <input type="email" className="form-input" style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: '#fafafa' }}
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" required />
            </div>
            <div className="form-group">
              <label className="form-label" style={{ color: 'rgba(255,255,255,0.6)' }}>Password</label>
              <input type="password" className="form-input" style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(255,255,255,0.1)', color: '#fafafa' }}
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
            Don't have an account? <Link to="/register" style={{ color: '#3ddc84', fontWeight: 600 }}>Register</Link>
          </p>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '10px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
            <strong style={{ color: 'rgba(255,255,255,0.6)' }}>Demo:</strong><br />
            Admin: admin@golfcharity.com / Admin@123456<br />
            User: test@golfcharity.com / Test@123456
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
