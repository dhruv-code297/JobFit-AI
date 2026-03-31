import { useEffect, useState } from 'react';
import { Button, Card, Skeleton } from '../components/UI';
import api from '../services/api';
import { useToast } from '../hooks/useCustom';

export default function SkillGapPage() {
  const { showToast } = useToast();
  const [resumes, setResumes] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [resumeId, setResumeId] = useState('');
  const [jobId, setJobId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [resumeRes, jobRes] = await Promise.all([api.getUserResumes(), api.getAllJobs()]);
        setResumes(resumeRes.data || []);
        setJobs(jobRes.data || []);
        if (resumeRes.data?.[0]?._id) setResumeId(resumeRes.data[0]._id);
        if (jobRes.data?.[0]?.id) setJobId(String(jobRes.data[0].id));
      } catch (error) {
        showToast(error.message, 'error');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const analyze = async () => {
    if (!resumeId || !jobId) return;

    try {
      const response = await api.skillGap(resumeId, Number(jobId));
      setResult(response.data);
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  if (loading) return <Skeleton height="h-80" />;

  return (
    <Card className="space-y-6">
      <h2 className="font-heading text-2xl">Skill Gap Analyzer</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <select value={resumeId} onChange={(e) => setResumeId(e.target.value)} className="rounded-xl border border-white/10 bg-ink-900 px-3 py-2">
          {resumes.map((item) => (
            <option key={item._id} value={item._id}>
              {item.fileName}
            </option>
          ))}
        </select>

        <select value={jobId} onChange={(e) => setJobId(e.target.value)} className="rounded-xl border border-white/10 bg-ink-900 px-3 py-2">
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>
      </div>

      <Button onClick={analyze}>Analyze Skill Gap</Button>

      {result && (
        <div className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-4">
          <div>
            <p className="text-sm text-slate-400">Match percentage</p>
            <p className="text-3xl font-bold text-cyan-300">{result.matchPercentage}%</p>
            <p className="text-sm text-emerald-300 mt-1">{result.readinessLabel}</p>
            <div className="mt-2 h-2 w-full rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                style={{ width: `${Math.max(5, result.matchPercentage)}%` }}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-ink-900/60 p-3">
              <p className="text-xs text-slate-400">Required skills</p>
              <p className="text-xl font-semibold">{result.totalRequiredSkills}</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-ink-900/60 p-3">
              <p className="text-xs text-slate-400">Matched skills</p>
              <p className="text-xl font-semibold text-emerald-300">{result.matchedSkillsCount}</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-ink-900/60 p-3">
              <p className="text-xs text-slate-400">Missing skills</p>
              <p className="text-xl font-semibold text-rose-300">{result.missingSkillsCount}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400">Matched skills</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.matchedSkills.map((skill) => (
                <span key={skill} className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400">Missing skills</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.missingSkills.map((skill) => (
                <span key={skill} className="rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400">Matched skills</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.matchedSkills.map((skill) => (
                <span key={skill} className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400">Priority skills to learn</p>
            <ul className="mt-1 text-sm text-slate-200">
              {result.suggestedSkillsToLearn.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm text-slate-400">Learning path</p>
            <div className="mt-2 space-y-2">
              {result.learningPath.map((step) => (
                <div key={step.skill} className="flex items-center justify-between rounded-lg border border-white/10 bg-ink-900/50 px-3 py-2 text-sm">
                  <span>{step.skill}</span>
                  <span className="text-slate-400">{step.priority} priority • {step.estimatedWeeks}w</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400">Detected resume skill pool</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.extractedSkillPool.slice(0, 24).map((skill) => (
                <span key={skill} className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400">Next step recommendations</p>
            <ul className="mt-1 text-sm text-slate-200">
              {result.nextStepRecommendations.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Card>
  );
}
