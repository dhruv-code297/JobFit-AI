import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ProgressCircle, FeedbackCard, JobMatchCard, SkillBadge } from '../components/AnalysisComponents';
import { Card, Button, Badge, Skeleton } from '../components/UI';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useToast } from '../hooks/useCustom';
import api from '../services/api';
import {
  AlertCircle,
  Check,
  Code,
  Copy,
  Download,
  Lightbulb,
  Users,
  Zap,
  TrendingUp,
  Target,
  Brain,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const buildAtsTrend = (score = 0) => [
  Math.max(20, score - 24),
  Math.max(30, score - 15),
  Math.max(40, score - 8),
  score,
];

const computeLineDiff = (original = '', improved = '') => {
  const left = original.split('\n');
  const right = improved.split('\n');
  const maxLength = Math.max(left.length, right.length);

  const rows = [];
  for (let i = 0; i < maxLength; i += 1) {
    const before = left[i] || '';
    const after = right[i] || '';
    rows.push({
      before,
      after,
      changed: before.trim() !== after.trim(),
    });
  }
  return rows;
};

export default function DashboardPage() {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const { setAnalysis, setImproved, setJobMatches } = useApp();
  const { showToast } = useToast();

  const [resume, setResume] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [improving, setImproving] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const historyRes = await api.getUserResumes();
        if (historyRes.success) {
          setHistory(historyRes.data || []);

          const historyItems = historyRes.data || [];
          const selectedResumeId =
            resumeId
            || historyItems.find((item) => item?.analysis)?._id
            || historyItems[0]?._id;

          if (!selectedResumeId) {
            setResume(null);
            setAnalysis(null);
            setJobMatches([]);
            return;
          }

          const resumeRes = await api.getResume(selectedResumeId);
          if (resumeRes.success) {
            setResume(resumeRes.data);
            if (resumeRes.data.analysis) {
              setAnalysis(resumeRes.data.analysis);
              setJobMatches(resumeRes.data.job_matches || []);
            }
          }
        }
      } catch (error) {
        showToast(error.message || 'Failed to load dashboard', 'error');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [resumeId]);

  const handleImproveResume = async () => {
    try {
      setImproving(true);
      const response = await api.improveResume(resumeId);
      setImproved(response.data.improved);
      setResume((prev) => ({ ...prev, improved_resume: response.data.improved }));
      setActiveTab('compare');
      showToast('Resume improvement generated', 'success');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setImproving(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text || '');
    showToast('Copied to clipboard', 'success');
  };

  const downloadAsFile = (text, filename) => {
    const element = document.createElement('a');
    element.setAttribute('href', `data:text/plain;charset=utf-8,${encodeURIComponent(text || '')}`);
    element.setAttribute('download', filename);
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const analysis = resume?.analysis;
  const improvedResume = resume?.improved_resume;
  const jobMatches = resume?.job_matches || [];
  const diffRows = useMemo(() => computeLineDiff(resume?.rawText, improvedResume), [resume?.rawText, improvedResume]);
  const atsTrend = useMemo(() => buildAtsTrend(analysis?.ats_score || 0), [analysis?.ats_score]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton height="h-24" />
        <Skeleton height="h-64" />
      </div>
    );
  }

  if (!history.length) {
    return (
      <Card>
        <div className="space-y-3">
          <p className="text-slate-300">No resumes yet. Upload your first resume to get started.</p>
          <Button onClick={() => navigate('/upload')} className="w-fit">Upload Resume</Button>
        </div>
      </Card>
    );
  }

  if (!resume || !analysis) {
    return (
      <Card>
        <div className="space-y-3">
          <p className="text-slate-300">Resume found, but analysis is not available yet.</p>
          <Button onClick={() => navigate('/upload')} className="w-fit">Upload and Analyze</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-3xl">{resume.fileName}</h2>
          <p className="text-sm text-slate-400">Analysis summary and optimization toolkit</p>
        </div>
        <Button onClick={handleImproveResume} loading={improving} className="gap-2">
          <Zap className="h-4 w-4" />
          Improve Resume
        </Button>
      </div>

      <div className="flex gap-2 overflow-auto pb-1">
        {['overview', 'feedback', 'skills', 'jobs', 'compare'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              activeTab === tab ? 'bg-cyan-500 text-ink-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Primary Metrics */}
          <div className="grid gap-4 lg:grid-cols-3">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl flex items-center justify-center"
            >
              <ProgressCircle score={analysis.ats_score} size="lg" />
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl lg:col-span-2"
            >
              <h3 className="font-heading text-lg mb-4">Professional Summary</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{analysis.summary}</p>
            </motion.div>
          </div>

          {/* Career Intelligence Section */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* ATS Trend */}
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">ATS Score Trend</span>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="flex h-12 items-end gap-1">
                {atsTrend.map((score, index) => (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(20, score)}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-cyan-500 to-emerald-400"
                  />
                ))}
              </div>
              <p className="text-2xl font-bold text-slate-100 mt-3">{analysis.ats_score}</p>
            </motion.div>

            {/* Skills Extracted */}
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Skills Detected</span>
                <Code className="h-4 w-4 text-cyan-400" />
              </div>
              <p className="text-2xl font-bold text-slate-100">
                {(analysis.technical_skills?.length || 0) + (analysis.soft_skills?.length || 0)}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {analysis.technical_skills?.length || 0} technical, {analysis.soft_skills?.length || 0} soft
              </p>
            </motion.div>

            {/* Top Job Match */}
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Best Match</span>
                <Target className="h-4 w-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-slate-100">
                {jobMatches.length > 0 ? `${Math.round(jobMatches[0]?.match_percentage || 0)}%` : 'N/A'}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                {jobMatches.length > 0 ? jobMatches[0]?.role : 'Analyze to find matches'}
              </p>
            </motion.div>

            {/* Missing Skills */}
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-4 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Skill Gaps</span>
                <Brain className="h-4 w-4 text-blue-400" />
              </div>
              <p className="text-2xl font-bold text-slate-100">
                {analysis.missing_skills?.length || 0}
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Ready to improve
              </p>
            </motion.div>
          </div>

          {/* Chart Section */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 backdrop-blur-xl"
          >
            <h3 className="font-heading text-lg mb-4">ATS Score Breakdown</h3>
            <div className="space-y-4">
              {analysis.ats_breakdown && Object.entries(analysis.ats_breakdown).map(([key, value]) => {
                const maxScore = 100;
                const percentage = typeof value === 'number' ? (value / maxScore) * 100 : 0;
                const displayKey =
                  key === 'sections'
                    ? 'Structure'
                    : key === 'contact'
                    ? 'Contact Info'
                    : key === 'bullets'
                    ? 'Formatting'
                    : key === 'quantifiedImpact'
                    ? 'Impact'
                    : key === 'actionVerbs'
                    ? 'Action Verbs'
                    : key === 'keywordCoverage'
                    ? 'Keywords'
                    : 'Length';

                return (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300">{displayKey}</span>
                      <span className="font-medium text-cyan-300">{value}/100</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Recommended Next Steps */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 p-6 backdrop-blur-xl border border-emerald-500/20"
          >
            <h3 className="font-heading text-lg mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              Recommended Next Steps
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <div className="mt-1 h-2 w-2 rounded-full bg-emerald-400 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-100">Review & Update Your Profile</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Add missing soft skills and update your professional summary for {jobMatches[0]?.role || 'target roles'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="mt-1 h-2 w-2 rounded-full bg-cyan-400 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-100">Focus on Top 3 Skill Gaps</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Prioritize learning the most common skills across matching job roles
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="mt-1 h-2 w-2 rounded-full bg-blue-400 flex-shrink-0" />
                <div>
                  <p className="font-medium text-slate-100">Use Improved Resume</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Generate an ATS-optimized version with action-oriented bullet points
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {activeTab === 'feedback' && (
        <div className="space-y-4">
          <FeedbackCard icon={Check} title="Strengths" items={analysis.strengths} color="green" />
          <FeedbackCard icon={AlertCircle} title="Weaknesses" items={analysis.weaknesses} color="red" />
          <FeedbackCard icon={Lightbulb} title="Missing Skills" items={analysis.missing_skills} color="blue" />
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <h3 className="mb-4 flex items-center gap-2 font-heading text-xl"><Code className="h-5 w-5 text-cyan-300" />Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.technical_skills.map((skill) => <SkillBadge key={skill} skill={skill} />)}
            </div>
          </Card>
          <Card>
            <h3 className="mb-4 flex items-center gap-2 font-heading text-xl"><Users className="h-5 w-5 text-emerald-300" />Soft Skills</h3>
            <div className="flex flex-wrap gap-2">
              {analysis.soft_skills.map((skill) => <SkillBadge key={skill} skill={skill} />)}
            </div>
          </Card>

          <Card className="lg:col-span-2">
            <h3 className="mb-3 font-heading text-xl">Skill Distribution</h3>
            <div className="space-y-3">
              {[{ label: 'Technical', value: analysis.technical_skills.length }, { label: 'Soft', value: analysis.soft_skills.length }, { label: 'Missing', value: analysis.missing_skills.length }].map((item) => {
                const max = Math.max(analysis.technical_skills.length, analysis.soft_skills.length, analysis.missing_skills.length, 1);
                const pct = Math.round((item.value / max) * 100);
                return (
                  <div key={item.label}>
                    <div className="mb-1 flex justify-between text-sm text-slate-300"><span>{item.label}</span><span>{item.value}</span></div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div className="h-2 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'jobs' && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {jobMatches.map((job) => (
              <JobMatchCard key={`${job.job_id}-${job.job_title}`} job={job} match={job.match_percentage} animate />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'compare' && !improvedResume && (
        <Card className="flex items-center justify-between gap-4">
          <p className="text-slate-300">Generate an improved resume to unlock visual diff compare.</p>
          <Button loading={improving} onClick={handleImproveResume}>Generate</Button>
        </Card>
      )}

      {activeTab === 'compare' && improvedResume && (
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-2xl">Original vs Improved</h3>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={() => copyToClipboard(improvedResume)}>
                <Copy className="h-4 w-4" />
                Copy
              </Button>
              <Button size="sm" onClick={() => downloadAsFile(improvedResume, 'jobfit-improved-resume.txt')}>
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>

          <div className="max-h-[420px] overflow-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-ink-900">
                <tr>
                  <th className="px-4 py-3 text-slate-400">Original</th>
                  <th className="px-4 py-3 text-slate-400">Improved</th>
                </tr>
              </thead>
              <tbody>
                {diffRows.slice(0, 80).map((row, idx) => (
                  <tr key={idx} className={row.changed ? 'bg-emerald-500/5' : ''}>
                    <td className="whitespace-pre-wrap border-t border-white/5 px-4 py-2 align-top text-slate-300">{row.before || <Badge variant="red">removed</Badge>}</td>
                    <td className="whitespace-pre-wrap border-t border-white/5 px-4 py-2 align-top text-slate-100">{row.after || <Badge variant="yellow">empty</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="mb-2 font-heading text-xl">Recent Analyses</h3>
        <div className="flex flex-wrap gap-2">
          {history.slice(0, 6).map((item) => (
            <Badge key={item._id} variant="purple">{item.fileName}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}
