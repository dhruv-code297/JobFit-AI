import {
  JOBS_DATABASE,
  getTopJobMatches,
  findJobById,
  normalizeText,
} from '../utils/jobMatcher.js';

/**
 * Get all available jobs
 * GET /api/jobs
 */
export const getAllJobs = (req, res) => {
  try {
    const roleQuery = normalizeText(req.query.role || '');
    const skillQuery = normalizeText(req.query.skill || '');
    const searchQuery = normalizeText(req.query.search || '');

    const queryTerms = searchQuery ? searchQuery.split(' ') : [];

    const includesNormalized = (source, query) =>
      !query || normalizeText(source).includes(query);

    const filteredJobs = JOBS_DATABASE.filter((job) => {
      const roleMatch = includesNormalized(job.role, roleQuery);

      const skillMatch =
        !skillQuery || job.required_skills.some((skill) => includesNormalized(skill, skillQuery));

      const searchableText = normalizeText(
        `${job.title} ${job.company} ${job.role} ${job.description} ${job.required_skills.join(' ')} ${job.responsibilities.join(' ')}`
      );

      const searchMatch =
        queryTerms.length === 0 || queryTerms.every((term) => searchableText.includes(term));

      return roleMatch && skillMatch && searchMatch;
    });

    res.json({
      success: true,
      data: filteredJobs,
      count: filteredJobs.length,
    });
  } catch (error) {
    console.error('Get Jobs Error:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
};

/**
 * Get job matches for given skills
 * POST /api/match-jobs
 */
export const matchJobs = (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills || !Array.isArray(skills) || skills.length === 0) {
      return res.status(400).json({ error: 'Skills array is required' });
    }

    const matches = getTopJobMatches(skills, 5);

    res.json({
      success: true,
      data: matches,
    });
  } catch (error) {
    console.error('Match Jobs Error:', error);
    res.status(500).json({ error: 'Failed to match jobs' });
  }
};

/**
 * Get single job by ID
 * GET /api/jobs/:id
 */
export const getJobById = (req, res) => {
  try {
    const { id } = req.params;
    const job = findJobById(id);

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error('Get Job Error:', error);
    res.status(500).json({ error: 'Failed to fetch job' });
  }
};
