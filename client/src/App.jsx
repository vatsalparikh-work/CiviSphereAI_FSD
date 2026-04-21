import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/shared/ProtectedRoute';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

// Pages
import Landing         from './pages/Landing';
import Login           from './pages/Login';
import Register        from './pages/Register';
import Dashboard       from './pages/dashboard/Dashboard';
import DonateItems     from './pages/resources/DonateItems';
import RequestItems    from './pages/resources/RequestItems';
import SmartMap        from './pages/maps/SmartMap';
import AnalyticsDashboard from './pages/analytics/AnalyticsDashboard';
import DisasterRelief  from './pages/disaster/DisasterRelief';
import AIChatbot       from './pages/ai/AIChatbot';
import Gamification    from './pages/gamification/Gamification';
import AdminPanel      from './pages/admin/AdminPanel';
import Receipts        from './pages/receipts/Receipts';
import Settings        from './pages/settings/Settings';

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="lg:ml-[268px]">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="p-4 lg:p-6 max-w-[1400px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route path="/"         element={isAuthenticated ? <Navigate to="/dashboard" /> : <Landing />} />
      <Route path="/login"    element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />} />

      {/* Protected — Main Layout */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        <Route path="/dashboard"          element={<Dashboard />} />
        <Route path="/resources/donate"   element={<DonateItems />} />
        <Route path="/resources/request"  element={<RequestItems />} />
        <Route path="/map"                element={<SmartMap />} />
        <Route path="/analytics"          element={<AnalyticsDashboard />} />
        <Route path="/disaster"           element={<DisasterRelief />} />
        <Route path="/chatbot"            element={<AIChatbot />} />
        <Route path="/gamification"       element={<Gamification />} />
        <Route path="/receipts"           element={<Receipts />} />
        <Route path="/settings"           element={<Settings />} />

        {/* Admin */}
        <Route path="/admin/users" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminPanel view="users" /></ProtectedRoute>} />
        <Route path="/admin/fraud" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminPanel view="fraud" /></ProtectedRoute>} />
        <Route path="/admin/audit" element={<ProtectedRoute roles={['admin', 'superadmin']}><AdminPanel view="audit" /></ProtectedRoute>} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(19, 22, 29, 0.96)',
                color: '#eef0f5',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                borderRadius: '14px',
                backdropFilter: 'blur(24px)',
                fontSize: '13px',
                fontWeight: 500,
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                padding: '12px 16px',
              },
              success: { iconTheme: { primary: '#00e5b0', secondary: '#080a0e' } },
              error:   { iconTheme: { primary: '#ff5f6e', secondary: '#080a0e' } },
            }}
          />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
