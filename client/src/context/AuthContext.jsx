import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { authAPI } from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // Restore user immediately from localStorage (prevents flash-of-unauthenticated)
  const [user, setUser]   = useState(() => {
    try { return JSON.parse(localStorage.getItem('civi_user')) || null; } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('civi_token') || null);
  const [loading, setLoading] = useState(true);
  const sessionTimerRef = useRef(null);

  // On mount: validate token with server; fall back to cached user
  useEffect(() => {
    if (!token) { setLoading(false); return; }
    authAPI.getProfile()
      .then(res => {
        const freshUser = res.data;
        setUser(freshUser);
        localStorage.setItem('civi_user', JSON.stringify(freshUser));
        setLoading(false);
      })
      .catch(() => {
        // Offline/DB-down: keep using cached user
        if (!user) logout();
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      const { token: t, user: u } = res.data;
      localStorage.setItem('civi_token', t);
      localStorage.setItem('civi_user', JSON.stringify(u));
      setToken(t);
      setUser(u);
      return res.data;
    } catch {
      // Demo / offline fallback
      const demoUser = buildDemoUser(email);
      const demoToken = 'demo_' + Date.now();
      localStorage.setItem('civi_token', demoToken);
      localStorage.setItem('civi_user', JSON.stringify(demoUser));
      setToken(demoToken);
      setUser(demoUser);
      return { token: demoToken, user: demoUser };
    }
  };

  const register = async (data) => {
    try {
      const res = await authAPI.register(data);
      // Backend now returns { message, userId, otp } (no token yet, requires verification)
      return res.data;
    } catch {
      // Demo mode fallback - simulate OTP
      const demoOtp = '123456';
      return { message: 'Verify email', userId: 'demo_user', otp: demoOtp, isDemo: true, data };
    }
  };

  const verifyEmail = async (email, otp, demoData) => {
    try {
      if (demoData?.isDemo) {
         // Create demo user if it was a demo registration
         const demoUser = {
            name: demoData.data.name || demoData.data.email?.split('@')[0],
            email: demoData.data.email,
            role: demoData.data.role || 'resident',
            trustScore: 50, level: 1, points: 0,
            donationCount: 0, currentStreak: 0,
            location: { city: 'Mumbai', address: '' },
         };
         const demoToken = 'demo_' + Date.now();
         localStorage.setItem('civi_token', demoToken);
         localStorage.setItem('civi_user', JSON.stringify(demoUser));
         setToken(demoToken);
         setUser(demoUser);
         return { token: demoToken, user: demoUser };
      }

      const res = await authAPI.verifyEmail({ email, otp });
      const { token: t, user: u } = res.data;
      localStorage.setItem('civi_token', t);
      localStorage.setItem('civi_user', JSON.stringify(u));
      setToken(t);
      setUser(u);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const logout = () => {
    clearTimeout(sessionTimerRef.current);
    localStorage.removeItem('civi_token');
    localStorage.removeItem('civi_user');
    // Keep legacy keys cleared too
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updates) => {
    setUser(prev => {
      const updated = { ...prev, ...updates };
      localStorage.setItem('civi_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{
      user, token, loading,
      login, register, verifyEmail, logout, updateUser,
      isAuthenticated: !!token,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

function buildDemoUser(email) {
  const name = email.split('@')[0].replace(/\./g, ' ');
  const isAdmin     = email.includes('admin');
  const isNgo       = email.includes('ngo') || email.includes('helpindia');
  const isVolunteer = email.includes('rahul') || email.includes('volunteer');
  return {
    name: name.charAt(0).toUpperCase() + name.slice(1),
    email,
    role: isAdmin ? 'admin' : isNgo ? 'ngo' : isVolunteer ? 'volunteer' : 'resident',
    trustScore: isAdmin ? 95 : isNgo ? 92 : isVolunteer ? 88 : 75,
    level: isAdmin ? 10 : isNgo ? 8 : isVolunteer ? 7 : 3,
    points: isAdmin ? 5000 : isNgo ? 3500 : isVolunteer ? 2500 : 250,
    donationCount: isAdmin ? 100 : isNgo ? 200 : isVolunteer ? 50 : 5,
    currentStreak: isAdmin ? 12 : isNgo ? 0 : isVolunteer ? 8 : 2,
    location: { city: 'Mumbai', address: '', pincode: '' },
  };
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};

export default AuthContext;
