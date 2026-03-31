import { motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { BarChart3, Briefcase, Home, Upload, User } from 'lucide-react';

/**
 * Mobile Capsule Navigation
 * Premium floating nav bar for responsive experience
 * Only visible on md screens and below, positioned at bottom
 */

export const MobileNavCapsule = () => {
  const location = useLocation();
  const isProtected = !['/login', '/signup', '/'].includes(location.pathname);

  if (!isProtected) return null;

  const navItems = [
    { to: '/dashboard', icon: Home, label: 'Home', exact: true },
    { to: '/upload', icon: Upload, label: 'Upload', exact: true },
    { to: '/jobs', icon: Briefcase, label: 'Jobs', exact: false },
    { to: '/skill-gap', icon: BarChart3, label: 'Skills', exact: true },
    { to: '/profile', icon: User, label: 'Profile', exact: true },
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden"
    >
      <div className="mx-auto mb-4 w-[calc(100%-2rem)] rounded-full border border-white/15 bg-ink-900/95 backdrop-blur-2xl shadow-2xl">
        <nav className="flex items-center justify-around px-2 py-3">
          {navItems.map((item) => {
            const isActive =
              item.exact
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive: navIsActive }) =>
                  `relative flex flex-col items-center gap-1 rounded-lg px-3.5 py-2 transition-all ${
                    navIsActive
                      ? 'text-cyan-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`
                }
              >
                {({ isActive: navIsActive }) => (
                  <>
                    {navIsActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 rounded-lg bg-cyan-500/10 border border-cyan-500/30"
                        transition={{ duration: 0.2 }}
                      />
                    )}
                    <item.icon className="relative z-10 h-5 w-5" />
                    <span className="relative z-10 text-[10px] font-medium">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </motion.div>
  );
};
