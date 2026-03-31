import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card, Skeleton } from '../components/UI';
import api from '../services/api';
import { useToast } from '../hooks/useCustom';

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [job, setJob] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [jobRes, resumeRes] = await Promise.all([api.getJobById(id), api.getUserResumes()]);
        setJob(jobRes.data);
        setResumes(resumeRes.data || []);
        if (resumeRes.data?.[0]?._id) setSelectedResumeId(resumeRes.data[0]._id);
      } catch (error) {
        showToast(error.message, 'error');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const runMatch = async () => {
    if (!selectedResumeId) {
      showToast('Select a resume first', 'warning');
      return;
    }

    try {
      const response = await api.skillGap(selectedResumeId, Number(id));
      setMatchResult(response.data);
      showToast('Match analysis complete', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  if (loading) return <Skeleton height="h-72" />;
  if (!job) return <Card><p>Job not found.</p></Card>;

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <p className="text-xs uppercase tracking-wide text-cyan-300">{job.role}</p>
        <h2 className="font-heading text-3xl">{job.title}</h2>
        <p className="text-slate-300">{job.company} • {job.salary}</p>
        <p className="text-slate-300">{job.description}</p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 font-heading text-xl">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {job.required_skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/20 bg-ink-900 px-3 py-1.5 text-sm">
                {skill}
              </span>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 font-heading text-xl">Responsibilities</h3>
          <ul className="space-y-2 text-sm text-slate-300">
            {job.responsibilities.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="space-y-4">
        <h3 className="font-heading text-xl">Match with My Resume</h3>
        <select
          className="w-full rounded-xl border border-white/10 bg-ink-900 px-3 py-2"
          value={selectedResumeId}
          onChange={(e) => setSelectedResumeId(e.target.value)}
        >
          {resumes.map((resume) => (
            <option key={resume._id} value={resume._id}>
              {resume.fileName}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <Button onClick={runMatch}>Match with My Resume</Button>
          <Button variant="secondary" onClick={() => navigate('/jobs')}>Back to Jobs</Button>
        </div>

        {matchResult && (
          <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-lg font-semibold">Match: {matchResult.matchPercentage}%</p>
            <p className="text-sm text-emerald-300">{matchResult.readinessLabel}</p>
            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-ink-900/60 p-2 text-sm">
                <p className="text-xs text-slate-400">Required</p>
                <p>{matchResult.totalRequiredSkills}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-ink-900/60 p-2 text-sm">
                <p className="text-xs text-slate-400">Matched</p>
                <p className="text-emerald-300">{matchResult.matchedSkillsCount}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-ink-900/60 p-2 text-sm">
                <p className="text-xs text-slate-400">Missing</p>
                <p className="text-rose-300">{matchResult.missingSkillsCount}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-400">Matched skills</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {matchResult.matchedSkills.map((item) => (
                  <span key={item} className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-400">Missing skills</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {matchResult.missingSkills.map((item) => (
                  <span key={item} className="rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-400">Suggested skills to learn</p>
              <ul className="mt-1 text-sm text-slate-200">
                {matchResult.suggestedSkillsToLearn.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-slate-400">Recommended next steps</p>
              <ul className="mt-1 text-sm text-slate-200">
                {matchResult.nextStepRecommendations.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-slate-400">Detected resume skill pool</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {matchResult.extractedSkillPool.slice(0, 20).map((item) => (
                  <span key={item} className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
