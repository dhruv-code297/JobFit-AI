import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Bell, Lock, Trash2, HelpCircle } from 'lucide-react';
import { Button } from '../components/UI';
import { useToast } from '../hooks/useCustom';

export default function SettingsPage() {
  const { showToast } = useToast();
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState({
    analysisComplete: true,
    jobMatches: true,
    weeklyStats: false,
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
    showToast(
      `Switched to ${!darkMode ? 'dark' : 'light'} mode`,
      'success'
    );
  };

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast('Notification settings updated', 'success');
  };

  const handleDeleteAccount = async () => {
    showToast('Account deletion requires confirmation', 'warning');
    setShowDeleteConfirm(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const SettingItem = ({ icon: Icon, label, description, control }) => (
    <motion.div
      variants={itemVariants}
      className="rounded-lg border border-white/10 bg-white/5 p-5 hover:bg-white/8 transition-colors flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
          <Icon className="h-5 w-5 text-cyan-300" />
        </div>
        <div>
          <p className="font-medium text-slate-100">{label}</p>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
      {control}
    </motion.div>
  );

  const Toggle = ({ checked, onChange }) => (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onChange}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        checked ? 'bg-emerald-500/20 border border-emerald-500/50' : 'bg-slate-700/30 border border-slate-600/30'
      }`}
    >
      <motion.div
        animate={{ x: checked ? 20 : 2 }}
        className="absolute top-1 h-4 w-4 rounded-full bg-current"
      />
    </motion.button>
  );

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 pb-32 pt-8 px-6 md:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-3xl space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2">Settings</h1>
            <p className="text-slate-400">Manage your account preferences and app behavior</p>
          </div>
        </motion.div>

        {/* Appearance Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <div className="h-1 w-1 rounded-full bg-cyan-400" />
            Appearance
          </h2>
          <div className="space-y-3">
            <SettingItem
              icon={darkMode ? Moon : Sun}
              label="Dark Mode"
              description="Use dark theme for reduced eye strain"
              control={
                <Toggle
                  checked={darkMode}
                  onChange={handleThemeToggle}
                />
              }
            />
          </div>
        </motion.div>

        {/* Notifications Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <div className="h-1 w-1 rounded-full bg-emerald-400" />
            Notifications
          </h2>
          <div className="space-y-3">
            <SettingItem
              icon={Bell}
              label="Analysis Complete"
              description="Notify when resume analysis finishes"
              control={
                <Toggle
                  checked={notifications.analysisComplete}
                  onChange={() => handleNotificationToggle('analysisComplete')}
                />
              }
            />
            <SettingItem
              icon={Bell}
              label="Job Matches"
              description="Alert when new matching jobs are found"
              control={
                <Toggle
                  checked={notifications.jobMatches}
                  onChange={() => handleNotificationToggle('jobMatches')}
                />
              }
            />
            <SettingItem
              icon={Bell}
              label="Weekly Stats"
              description="Receive weekly career progress summaries"
              control={
                <Toggle
                  checked={notifications.weeklyStats}
                  onChange={() => handleNotificationToggle('weeklyStats')}
                />
              }
            />
          </div>
        </motion.div>

        {/* Security Section */}
        <motion.div variants={itemVariants}>
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <div className="h-1 w-1 rounded-full bg-sky-400" />
            Security
          </h2>
          <div className="space-y-3">
            <Button
              variant="secondary"
              size="md"
              className="w-full justify-start gap-3"
            >
              <Lock className="h-5 w-5" />
              Change Password
            </Button>
            <div className="rounded-lg border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3 mb-2">
                <HelpCircle className="h-5 w-5 text-cyan-300" />
                <p className="font-medium text-slate-100">Two-Factor Authentication</p>
              </div>
              <p className="text-sm text-slate-400 mb-3">
                Add an extra layer of security to your account
              </p>
              <Button variant="secondary" size="sm">
                Enable 2FA
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div variants={itemVariants}>
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <div className="h-1 w-1 rounded-full bg-red-400" />
            Danger Zone
          </h2>
          <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Trash2 className="h-5 w-5 text-red-400 mt-0.5" />
                <div>
                  <p className="font-medium text-slate-100">Delete Account</p>
                  <p className="text-sm text-slate-400">
                    Permanently delete your account and all associated data
                  </p>
                </div>
              </div>
            </div>

            {!showDeleteConfirm ? (
              <motion.div className="mt-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  Delete Account
                </Button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/30"
              >
                <p className="text-sm text-yellow-200 mb-3">
                  ⚠️ This action cannot be undone. All your data will be permanently deleted.
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleDeleteAccount}
                    className="bg-red-500 hover:bg-red-600 text-white"
                  >
                    Confirm Delete
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Info Footer */}
        <motion.div
          variants={itemVariants}
          className="rounded-lg border border-white/10 bg-white/5 p-4 text-center"
        >
          <p className="text-xs text-slate-500">
            JobFit AI • Product v1.0 • Questions?{' '}
            <a href="mailto:support@jobfitai.com" className="text-cyan-400 hover:text-cyan-300">
              Contact Support
            </a>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
