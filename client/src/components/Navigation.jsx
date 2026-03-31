import { motion } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../hooks/useCustom';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 border-b border-slate-700/30">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
              <span className="text-lg font-bold text-white">📄</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">Resume Analyzer</h1>
              <p className="text-xs text-slate-400">AI-Powered Analysis</p>
            </div>
          </motion.div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-400" />
              )}
            </motion.button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg"
            >
              {isOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 pt-4 border-t border-slate-700/30 md:hidden"
          >
            <a href="/" className="block px-4 py-2 text-slate-100 hover:text-blue-400">
              Home
            </a>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export const GradientHero = ({ title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center mb-12"
  >
    <h1 className="text-5xl font-bold text-gradient mb-4">{title}</h1>
    <p className="text-lg text-slate-400">{subtitle}</p>
  </motion.div>
);

export const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute top-20 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-20 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
  </div>
);
