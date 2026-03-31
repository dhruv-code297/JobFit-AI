import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { Card, Skeleton } from '../components/UI';
import api from '../services/api';
import { useToast } from '../hooks/useCustom';

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [skill, setSkill] = useState('');
  const navigate = useNavigate();
  const { showToast } = useToast();

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await api.getAllJobs({ search, role, skill });
      setJobs(response.data || []);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadJobs, 180);
    return () => clearTimeout(timer);
  }, [search, role, skill]);

  const roles = useMemo(
    () => {
      const seedRoles = [
        'AI/ML',
        'Backend',
        'Cloud',
        'Data',
        'Data Science',
        'Design',
        'DevOps',
        'Frontend',
        'Full Stack',
        'Mobile',
        'Product',
        'QA',
        'Security',
      ];
      const all = [...seedRoles, ...jobs.map((job) => job.role)];
      return Array.from(new Set(all)).sort((a, b) => a.localeCompare(b));
    },
    [jobs]
  );

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-900 px-3 py-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, company, role, description"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <select value={role} onChange={(e) => setRole(e.target.value)} className="rounded-xl border border-white/10 bg-ink-900 px-3 py-2 text-sm">
            <option value="">All roles</option>
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <input
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Filter by required skill (case-insensitive)"
            className="rounded-xl border border-white/10 bg-ink-900 px-3 py-2 text-sm outline-none"
          />
        </div>
      </Card>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <Skeleton height="h-44" />
          <Skeleton height="h-44" />
          <Skeleton height="h-44" />
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.length === 0 && (
            <Card>
              <p className="text-slate-300">
                No jobs found for this search. Try fewer words or remove one filter.
              </p>
            </Card>
          )}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job, index) => (
            <motion.button
              key={job.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => navigate(`/jobs/${job.id}`)}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <p className="text-xs uppercase tracking-wide text-cyan-300">{job.role}</p>
              <h3 className="mt-2 font-heading text-xl">{job.title}</h3>
              <p className="text-sm text-slate-400">{job.company}</p>
              <p className="mt-3 line-clamp-2 text-sm text-slate-300">{job.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.required_skills.slice(0, 4).map((item) => (
                  <span key={item} className="rounded-full border border-white/15 bg-ink-900 px-2.5 py-1 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
