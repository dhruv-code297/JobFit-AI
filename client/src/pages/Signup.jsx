import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Card } from '../components/UI';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../hooks/useCustom';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.signup(form);
      login(response.data);
      showToast('Account created successfully', 'success');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-[10%] h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[10%] bottom-[5%] h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Card className="space-y-6">
          <div>
            <h1 className="font-heading text-3xl">Create your account</h1>
            <p className="text-sm text-slate-400">Start optimizing your career profile today.</p>
          </div>

          <form className="space-y-4" onSubmit={onSubmit}>
            <div>
              <label className="mb-1 block text-sm text-slate-300">Name</label>
              <input
                name="name"
                required
                value={form.name}
                onChange={onChange}
                className="w-full rounded-xl border border-white/15 bg-ink-900 px-3 py-2.5 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-300">Email</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={onChange}
                className="w-full rounded-xl border border-white/15 bg-ink-900 px-3 py-2.5 outline-none focus:border-cyan-400"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-300">Password</label>
              <input
                name="password"
                type="password"
                minLength={6}
                required
                value={form.password}
                onChange={onChange}
                className="w-full rounded-xl border border-white/15 bg-ink-900 px-3 py-2.5 outline-none focus:border-cyan-400"
              />
            </div>
            <Button className="w-full" loading={loading}>
              Create Account
            </Button>
          </form>

          <p className="text-sm text-slate-400">
            Already have an account?{' '}
            <Link className="text-cyan-300 hover:text-cyan-200" to="/login">
              Sign in
            </Link>
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
