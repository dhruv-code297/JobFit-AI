import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/UI';
import { LogoTextLarge } from '../components/Logo';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Rocket,
  Zap,
  BarChart3,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Powered by Google Gemini + Groq for intelligent resume parsing and insights',
    },
    {
      icon: BarChart3,
      title: 'ATS Optimization',
      description: 'Get an accurate ATS score with deterministic + AI scoring for reliability',
    },
    {
      icon: Rocket,
      title: 'Smart Job Matching',
      description: 'Find matching jobs based on your skills with alias-aware intelligence',
    },
  ];

  const stats = [
    { label: 'Resumes Analyzed', value: '10,000+' },
    { label: 'Avg ATS Improvement', value: '+23 pts' },
    { label: 'Users Employed', value: '2,400+' },
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload Resume',
      description: 'Drop your PDF and let our AI extract every detail in seconds',
    },
    {
      number: '02',
      title: 'Analyze & Score',
      description:
        'Get ATS intelligence, skill extraction, and strengths/weaknesses breakdown',
    },
    {
      number: '03',
      title: 'Match & Improve',
      description:
        'Find matching roles, see skill gaps, get AI-enhanced resume improvements',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* Animated background blobs */}
      <motion.div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{
            x: [0, 50, -50, 0],
            y: [0, 30, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -left-20 top-8 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -60, 60, 0],
            y: [0, -40, 40, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, delay: 5 }}
          className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
        />
      </motion.div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-30 border-b border-white/10 bg-ink-950/80 backdrop-blur-xl"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="hover:opacity-80 transition-opacity"
          >
            <LogoTextLarge />
          </button>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/login')}
            >
              Login
            </Button>
            <Button size="sm" onClick={() => navigate('/signup')}>
              Get Started
            </Button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-7xl px-6 pt-20 pb-32"
      >
        <section className="grid items-center gap-12 lg:grid-cols-2">
          {/* Hero Text */}
          <motion.div variants={itemVariants} className="space-y-8">
            <motion.p
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-widest text-cyan-200 backdrop-blur-sm"
            >
              <Sparkles className="h-4 w-4" /> AI-powered career intelligence
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
            >
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-blue-300 bg-clip-text text-transparent">
                Land your next role
              </span>
              <br />
              with resume intelligence
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="max-w-xl text-lg text-slate-300 leading-relaxed"
            >
              Upload, analyze, improve, and match. JobFit AI gives you ATS intelligence,
              skill gap insights, and AI-powered resume enhancements in one modern platform.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-4"
            >
              <Button
                size="lg"
                onClick={() => navigate('/signup')}
                className="gap-2 group"
              >
                Start Analyzing
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/login')}
              >
                View Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Hero Image / Demo Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl"
          >
            <div className="rounded-2xl border border-white/10 bg-ink-900 p-6 space-y-4">
              {/* Dashboard Preview */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold text-slate-100">Resume Analysis Preview</p>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-medium text-emerald-300">
                    ATS: 84
                  </span>
                </div>

                {/* Progress bars */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-slate-400">Format Score</span>
                      <span className="text-xs font-medium text-slate-300">94%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '94%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-slate-400">Keyword Match</span>
                      <span className="text-xs font-medium text-slate-300">78%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '78%' }}
                        transition={{ duration: 1, delay: 0.7 }}
                        className="h-full bg-gradient-to-r from-blue-400 to-cyan-400"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat cards */}
              <div className="grid gap-2 mt-4">
                <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">
                  <span className="text-slate-400">Skills Detected:</span>{' '}
                  <span className="font-semibold text-slate-100">12</span>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">
                  <span className="text-slate-400">Top Match:</span>{' '}
                  <span className="font-semibold text-slate-100">Backend Engineer • 87%</span>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="rounded-lg border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm text-emerald-100 text-center"
              >
                ✨ AI-enhanced improvements ready
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-32 space-y-8"
        >
          <motion.div
            variants={itemVariants}
            className="text-center space-y-4 max-w-2xl mx-auto"
          >
            <h2 className="text-4xl sm:text-5xl font-bold">
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                stand out
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              Comprehensive tools designed for modern job seekers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-xl hover:border-cyan-400/50 transition-colors"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="mb-4 inline-block rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 p-3"
                  >
                    <Icon className="h-6 w-6 text-cyan-300" />
                  </motion.div>
                  <h3 className="mb-2 text-xl font-bold text-slate-100">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* How it Works */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-32 space-y-12"
        >
          <motion.h2
            variants={itemVariants}
            className="text-center text-4xl sm:text-5xl font-bold"
          >
            How it works
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent" />
                )}

                <div className="space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative z-10 h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 border border-cyan-400/30 flex items-center justify-center"
                  >
                    <span className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                      {step.number}
                    </span>
                  </motion.div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-100 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-400">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-8 text-center backdrop-blur-xl"
            >
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent mb-2"
              >
                {stat.value}
              </motion.p>
              <p className="text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.section>

        {/* CTA Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-32 rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-blue-500/10 p-12 text-center backdrop-blur-xl"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Ready to transform your resume?
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-slate-300">
              Join thousands of job seekers who've improved their careers with JobFit AI.
              Start analyzing your resume in seconds.
            </p>
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                onClick={() => navigate('/signup')}
                className="gap-2 group"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          variants={itemVariants}
          className="mt-16 border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} JobFit AI. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-slate-200 transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-slate-200 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-slate-200 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </motion.footer>
      </motion.div>
    </div>
  );
}
