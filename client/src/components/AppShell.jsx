import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Upload,
  User,
  Home,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useCustom';
import { LogoText } from './Logo';

const navItems = [
  { to: '/dashboard', label: 'Home', icon: Home },
  { to: '/upload', label: 'Upload', icon: Upload },
  { to: '/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/skill-gap', label: 'Skill Gap', icon: BarChart3 },
  { to: '/profile', label: 'Profile', icon: User },
];

export const AppShell = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();

  const title = useMemo(() => {
    if (location.pathname.startsWith('/dashboard')) return 'Analysis Dashboard';
    if (location.pathname.startsWith('/jobs/')) return 'Job Details';
    const hit = navItems.find((item) => location.pathname.startsWith(item.to));
    return hit?.label || 'JobFit AI';
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
  };

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <aside
        className={`fixed left-0 top-0 z-40 hidden h-screen border-r border-white/10 bg-ink-900/80 backdrop-blur-xl transition-all md:block ${
          collapsed ? 'w-20' : 'w-72'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Link to="/" className="flex items-center gap-3 overflow-hidden min-w-0">
            {!collapsed ? (
              <LogoText className="flex-shrink-0" />
            ) : (
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-ink-900 font-bold text-sm">
                J
              </div>
            )}
          </Link>
          <button
            className="rounded-md p-1.5 hover:bg-white/10 flex-shrink-0"
            onClick={() => setCollapsed((prev) => !prev)}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        <nav className="mt-4 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${
                    isActive ? 'bg-white/15 text-white' : 'text-slate-300 hover:bg-white/10'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className={`transition-all ${collapsed ? 'md:ml-20' : 'md:ml-72'}`}>
        <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-950/80 px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <Link to="/" className="md:hidden">
                <LogoText className="w-fit" />
              </Link>
              <div className="hidden md:block">
                <h1 className="font-heading text-2xl">{title}</h1>
                <p className="text-sm text-slate-400">Product-grade resume intelligence suite</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setOpenProfile((v) => !v)}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-900 px-3 py-2 hover:bg-ink-800"
                >
                  <div className="rounded-full bg-cyan-400/20 p-1">
                    <User className="h-4 w-4 text-cyan-300" />
                  </div>
                  <span className="hidden text-sm md:block">{user?.name || 'Account'}</span>
                </button>

                {openProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-52 rounded-xl border border-white/10 bg-ink-900 p-2 shadow-xl"
                  >
                    <p className="px-3 py-2 text-xs text-slate-400">{user?.email}</p>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-300 hover:bg-rose-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
