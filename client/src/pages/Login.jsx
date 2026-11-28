import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Package, Lock, Mail, AlertCircle, Sparkles, ShieldCheck, 
  User, KeyRound, ArrowRight, ShieldAlert 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Login = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'admin' ? 'admin' : 'member';

  const [activeTab, setActiveTab] = useState(initialTab); // 'member' | 'admin'

  // Member form state
  const [memberEmail, setMemberEmail] = useState('');
  const [memberPassword, setMemberPassword] = useState('');

  // Admin form state
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();

  // Sync tab with URL parameter
  useEffect(() => {
    if (searchParams.get('tab') === 'admin') {
      setActiveTab('admin');
    }
  }, [searchParams]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setError('');
    setSearchParams(tab === 'admin' ? { tab: 'admin' } : {});
  };

  // Member Login Submission
  const handleMemberSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await login(memberEmail, memberPassword);
      if (res.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  // Admin Login Submission (strictly requires credentials)
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await login(adminEmail, adminPassword);
      if (res.user.role !== 'admin') {
        setError('Access Denied: This account does not possess Administrative privileges.');
        return;
      }
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Invalid administrator username or password.');
    } finally {
      setLoading(false);
    }
  };

  // Quick fill for Member Demo (Borrower / Owner)
  const handleMemberDemo = async (role) => {
    setDemoLoading(true);
    setError('');
    try {
      await demoLogin(role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Demo login failed.');
    } finally {
      setDemoLoading(false);
    }
  };

  // Pre-fill Admin Credentials for easy viva testing
  const handleFillAdminCredentials = () => {
    setAdminEmail('admin@borrowbox.com');
    setAdminPassword('admin123');
    setError('');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden">
        
        {/* Top Tab Switcher to clearly separate roles */}
        <div className="grid grid-cols-2 p-1.5 bg-slate-100 border-b border-slate-200 text-xs font-bold">
          <button
            type="button"
            onClick={() => switchTab('member')}
            className={`py-2.5 px-3 rounded-2xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'member'
                ? 'bg-white text-emerald-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4 text-emerald-600" />
            <span>Community Member</span>
          </button>

          <button
            type="button"
            onClick={() => switchTab('admin')}
            className={`py-2.5 px-3 rounded-2xl flex items-center justify-center gap-2 transition-all ${
              activeTab === 'admin'
                ? 'bg-slate-900 text-amber-300 shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            <span>Admin Portal</span>
          </button>
        </div>

        <div className="p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-1">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md ${
              activeTab === 'admin'
                ? 'bg-gradient-to-br from-slate-900 to-amber-950 text-amber-400 shadow-amber-500/20'
                : 'bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-emerald-500/20'
            }`}>
              {activeTab === 'admin' ? (
                <ShieldCheck className="w-6 h-6" />
              ) : (
                <Package className="w-6 h-6" />
              )}
            </div>

            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {activeTab === 'admin' ? 'Administrator Portal' : 'Sign In to BorrowBox'}
            </h1>
            <p className="text-xs text-slate-500">
              {activeTab === 'admin'
                ? 'Restricted access for verification, disputes, and platform moderation'
                : 'Access your borrowings, listings, and community trust score'}
            </p>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* TAB 1: COMMUNITY MEMBER LOGIN */}
          {activeTab === 'member' && (
            <div className="space-y-6">
              {/* Member Quick Demo Box (Strictly for Borrower & Owner) */}
              <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-900">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Quick Community Demo Accounts</span>
                  </span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">Viva</span>
                </div>
                <p className="text-[11px] text-emerald-800 leading-tight">
                  One-click test access for student borrowers and item lenders:
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={demoLoading}
                    onClick={() => handleMemberDemo('borrower')}
                    className="py-2 px-2 bg-white rounded-xl border border-emerald-200 text-emerald-800 hover:bg-emerald-100 font-semibold text-xs transition-colors shadow-sm text-left flex flex-col"
                  >
                    <span className="font-bold">Rahul Verma</span>
                    <span className="text-[10px] text-slate-500 font-normal">Active Borrower / Student</span>
                  </button>

                  <button
                    type="button"
                    disabled={demoLoading}
                    onClick={() => handleMemberDemo('owner')}
                    className="py-2 px-2 bg-white rounded-xl border border-teal-200 text-teal-800 hover:bg-teal-100 font-semibold text-xs transition-colors shadow-sm text-left flex flex-col"
                  >
                    <span className="font-bold">Priya Sharma</span>
                    <span className="text-[10px] text-slate-500 font-normal">Verified Item Owner / Lender</span>
                  </button>
                </div>
              </div>

              {/* Standard Member Form */}
              <form onSubmit={handleMemberSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={memberEmail}
                      onChange={(e) => setMemberEmail(e.target.value)}
                      placeholder="e.g. rahul@example.com"
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={memberPassword}
                      onChange={(e) => setMemberPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200 disabled:opacity-50"
                >
                  {loading ? 'Signing in...' : 'Sign In as Member'}
                </button>
              </form>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>New to BorrowBox?</span>
                <Link to="/register" className="text-emerald-600 font-bold hover:underline">
                  Create an Account
                </Link>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                <span className="text-[11px] text-slate-500 block mb-1">Are you a platform administrator?</span>
                <button
                  type="button"
                  onClick={() => switchTab('admin')}
                  className="text-xs font-bold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
                >
                  <span>Go to Admin Portal Login</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: ADMIN PORTAL LOGIN (Strictly Credentials Based) */}
          {activeTab === 'admin' && (
            <div className="space-y-6">
              {/* Admin Notice & Credentials Box */}
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <ShieldAlert className="w-4 h-4 text-amber-600" />
                  <span>Administrative Credentials Required</span>
                </div>
                <p className="text-[11px] text-amber-800 leading-tight">
                  Admin access is protected and requires authenticating with the System Administrator username/password:
                </p>

                <div className="bg-white/80 p-2.5 rounded-xl border border-amber-200/80 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Username/Email:</span>
                    <strong className="font-mono text-slate-800">admin@borrowbox.com</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Password:</span>
                    <strong className="font-mono text-slate-800">admin123</strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleFillAdminCredentials}
                  className="w-full py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold text-[11px] rounded-lg transition-colors border border-amber-300"
                >
                  ⚡ Auto-fill Admin Credentials into Form
                </button>
              </div>

              {/* Admin Credential Form */}
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Administrator Username / Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@borrowbox.com"
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Administrator Password
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl bg-slate-900 text-amber-300 text-xs font-bold hover:bg-black transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{loading ? 'Verifying Credentials...' : 'Authenticate & Enter Admin Panel'}</span>
                </button>
              </form>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => switchTab('member')}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                >
                  &larr; Return to Community Member Sign In
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
