import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Mail, User, Calendar, Copy, LogOut } from 'lucide-react';
import { Button } from '../components/UI';
import { useToast } from '../hooks/useCustom';
import api from '../services/api';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [resumes, setResumes] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        setLoading(true);
        const resumesRes = await api.getUserResumes();
        const items = resumesRes?.data || [];

        setResumes(items);

        const analyzed = items.filter((item) => item?.analysis);
        const avgAtsScore = analyzed.length
          ? analyzed.reduce((sum, item) => sum + (item.analysis?.ats_score || 0), 0) / analyzed.length
          : 0;
        const topMatchPercentage = analyzed.length
          ? Math.max(...analyzed.map((item) => item?.job_matches?.[0]?.match_percentage || 0))
          : 0;

        setStats({
          totalAnalyses: analyzed.length,
          avgAtsScore,
          topMatchPercentage,
        });
      } catch (error) {
        showToast('Failed to load profile data', 'error');
      } finally {
        setLoading(false);
      }
    };

    if (user) loadProfileData();
  }, [user, showToast]);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(user?.email);
    showToast('Email copied to clipboard', 'success');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 pb-32 pt-8 px-6 md:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-4xl space-y-8"
      >
        {/* Profile Header */}
        <motion.div variants={itemVariants}>
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 border border-cyan-400/30 flex items-center justify-center">
                    <User className="h-12 w-12 text-cyan-300" />
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-emerald-400 border-2 border-ink-900"
                  />
                </div>

                <div>
                  <h1 className="text-3xl font-bold text-slate-100 mb-2">
                    {user?.email?.split('@')[0] || 'User'}
                  </h1>
                  <p className="text-slate-400 flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {user?.email}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'today'}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="gap-2"
                >
                  <Copy className="h-4 w-4" />
                  Copy Email
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="gap-2 hover:text-red-300"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-bold text-slate-100 mb-4">Career Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                label: 'Total Analyses',
                value: stats?.totalAnalyses || 0,
                icon: '📊',
              },
              {
                label: 'Avg ATS Score',
                value: stats?.avgAtsScore ? Math.round(stats.avgAtsScore) : '—',
                icon: '⚡',
              },
              {
                label: 'Top Match %',
                value: stats?.topMatchPercentage ? `${Math.round(stats.topMatchPercentage)}%` : '—',
                icon: '🎯',
              },
              {
                label: 'Resumes Saved',
                value: resumes.length || 0,
                icon: '📄',
              },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/8 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-100">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Resumes Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-bold text-slate-100 mb-4">Resume Library</h2>
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="animate-spin">⏳</div>
            </div>
          ) : resumes.length > 0 ? (
            <div className="grid gap-3">
              {resumes.map((resume, idx) => (
                <motion.div
                  key={resume._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-lg border border-white/10 bg-white/5 p-4 hover:bg-white/8 transition-colors flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium text-slate-100">{resume.fileName}</p>
                    <p className="text-xs text-slate-400">
                      {new Date(resume.createdAt).toLocaleDateString()} 
                      {resume.analysis && ` • ATS: ${resume.analysis.ats_score || '—'}`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {resume.analysis && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-300">
                        Analyzed
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-white/10 bg-white/5 p-8 text-center">
              <p className="text-slate-400">No resumes yet. Start by uploading one.</p>
            </div>
          )}
        </motion.div>

      </motion.div>
    </div>
  );
}
