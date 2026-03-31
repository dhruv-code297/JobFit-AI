import Resume from '../models/Resume.js';
import {
  getTopJobMatches,
  calculateJobMatch,
  findJobById,
  extractSkillPool,
} from '../utils/jobMatcher.js';
import { analyzeWithFallback, improveWithFallback } from '../utils/aiOrchestrator.js';
import { evaluateAtsScore } from '../utils/atsScorer.js';

export const analyzeResume = async (req, res) => {
  try {
    const { resumeId } = req.body;

    if (!resumeId) {
      return res.status(400).json({ success: false, error: 'Resume ID is required' });
    }

    const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ success: false, error: 'Resume not found' });
    }

    resume.status = 'analyzing';
    await resume.save();

    const analysis = await analyzeWithFallback(resume.rawText);
    const skillPool = extractSkillPool(analysis, resume.rawText);
    const jobMatches = getTopJobMatches(skillPool, 6);
    const atsEvaluation = evaluateAtsScore({
      rawText: resume.rawText,
      skillPool,
      aiScore: analysis.ats_score,
    });

    analysis.ats_score = atsEvaluation.finalScore;
    analysis.ats_breakdown = atsEvaluation.breakdown;

    resume.analysis = analysis;
    resume.job_matches = jobMatches;
    resume.status = 'analyzed';
    resume.analyzedAt = new Date();
    await resume.save();

    return res.json({
      success: true,
      message: 'Resume analyzed successfully',
      data: {
        analysis: resume.analysis,
        jobMatches: resume.job_matches,
      },
    });
  } catch (error) {
    console.error('Analyze Error:', error);
    return res.status(500).json({ success: false, error: 'Failed to analyze resume' });
  }
};

export const improveResume = async (req, res) => {
  try {
    const { resumeId } = req.body;

    if (!resumeId) {
      return res.status(400).json({ success: false, error: 'Resume ID is required' });
    }

    const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ success: false, error: 'Resume not found' });
    }

    const improvedResume = await improveWithFallback(resume.rawText);
    resume.improved_resume = improvedResume;
    await resume.save();

    return res.json({
      success: true,
      message: 'Resume improved successfully',
      data: {
        original: resume.rawText,
        improved: improvedResume,
      },
    });
  } catch (error) {
    console.error('Improve Error:', error);
    return res.status(500).json({ success: false, error: 'Failed to improve resume' });
  }
};

export const skillGapAnalysis = async (req, res) => {
  try {
    const { resumeId, jobId } = req.body;

    if (!resumeId || !jobId) {
      return res.status(400).json({ success: false, error: 'resumeId and jobId are required' });
    }

    const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
    if (!resume || !resume.analysis) {
      return res.status(404).json({ success: false, error: 'Analyzed resume not found' });
    }

    const job = findJobById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, error: 'Job not found' });
    }

    const resumeSkillPool = extractSkillPool(resume.analysis, resume.rawText);
    const match = calculateJobMatch(resumeSkillPool, job.required_skills);
    const skillCount = job.required_skills.length;
    const matchedCount = match.matched_skills.length;

    const readinessLabel =
      match.matchPercentage >= 80
        ? 'Strong Fit'
        : match.matchPercentage >= 60
          ? 'Good Potential'
          : match.matchPercentage >= 40
            ? 'Emerging Fit'
            : 'Early Stage';

    const learningPath = match.missing_skills.map((skill, index) => ({
      skill,
      priority: index < 2 ? 'high' : index < 4 ? 'medium' : 'low',
      estimatedWeeks: index < 2 ? 3 : 2,
    }));

    return res.json({
      success: true,
      data: {
        job: {
          id: job.id,
          title: job.title,
          company: job.company,
        },
        matchPercentage: match.matchPercentage,
        readinessLabel,
        totalRequiredSkills: skillCount,
        matchedSkillsCount: matchedCount,
        missingSkillsCount: match.missing_skills.length,
        extractedSkillPool: resumeSkillPool,
        matchedSkills: match.matched_skills,
        missingSkills: match.missing_skills,
        suggestedSkillsToLearn: match.missing_skills.slice(0, 5),
        learningPath,
        nextStepRecommendations: [
          'Prioritize high-impact missing skills first',
          'Build one proof-of-work project for this role',
          'Update resume bullets with measurable outcomes',
        ],
      },
    });
  } catch (error) {
    console.error('Skill Gap Error:', error);
    return res.status(500).json({ success: false, error: 'Failed to analyze skill gap' });
  }
};
