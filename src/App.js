import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Public pages
import HomePage from './pages/public/HomePage';
import CharitiesPage from './pages/public/CharitiesPage';
import CharityDetailPage from './pages/public/CharityDetailPage';
import DrawsPage from './pages/public/DrawsPage';
import HowItWorksPage from './pages/public/HowItWorksPage';
import SubscribePage from './pages/public/SubscribePage';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Dashboard pages
import DashboardPage from './pages/dashboard/DashboardPage';
import ScoresPage from './pages/dashboard/ScoresPage';
import MyCharityPage from './pages/dashboard/MyCharityPage';
import WinningsPage from './pages/dashboard/WinningsPage';
import ProfilePage from './pages/dashboard/ProfilePage';

// Admin pages
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminDraws from './pages/admin/AdminDraws';
import AdminCharities from './pages/admin/AdminCharities';
import AdminWinners from './pages/admin/AdminWinners';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
};

const GuestRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner" /></div>;
  if (user) return <Navigate to={user.role === 'admin' ? '/admin' : '/dashboard'} replace />;
  return children;
};

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/" element={<HomePage />} />
    <Route path="/charities" element={<CharitiesPage />} />
    <Route path="/charities/:id" element={<CharityDetailPage />} />
    <Route path="/draws" element={<DrawsPage />} />
    <Route path="/how-it-works" element={<HowItWorksPage />} />
    <Route path="/subscribe" element={<SubscribePage />} />

    {/* Auth */}
    <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
    <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />

    {/* Dashboard */}
    <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
    <Route path="/dashboard/scores" element={<ProtectedRoute><ScoresPage /></ProtectedRoute>} />
    <Route path="/dashboard/charity" element={<ProtectedRoute><MyCharityPage /></ProtectedRoute>} />
    <Route path="/dashboard/winnings" element={<ProtectedRoute><WinningsPage /></ProtectedRoute>} />
    <Route path="/dashboard/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

    {/* Admin */}
    <Route path="/admin" element={<ProtectedRoute adminOnly><AdminLayout /></ProtectedRoute>}>
      <Route index element={<AdminDashboard />} />
      <Route path="users" element={<AdminUsers />} />
      <Route path="draws" element={<AdminDraws />} />
      <Route path="charities" element={<AdminCharities />} />
      <Route path="winners" element={<AdminWinners />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="top-right" toastOptions={{ duration: 3500, style: { fontFamily: "'DM Sans', sans-serif", borderRadius: '12px', background: '#0a0a0a', color: '#fafafa' } }} />
      </BrowserRouter>
    </AuthProvider>
  );
}
