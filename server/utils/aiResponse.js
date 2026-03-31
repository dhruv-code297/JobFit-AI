export const normalizeAnalysis = (analysis = {}) => ({
  skills: Array.isArray(analysis.skills) ? analysis.skills : [],
  technical_skills: Array.isArray(analysis.technical_skills) ? analysis.technical_skills : [],
  soft_skills: Array.isArray(analysis.soft_skills) ? analysis.soft_skills : [],
  strengths: Array.isArray(analysis.strengths) ? analysis.strengths : [],
  weaknesses: Array.isArray(analysis.weaknesses) ? analysis.weaknesses : [],
  missing_skills: Array.isArray(analysis.missing_skills) ? analysis.missing_skills : [],
  ats_score: Math.min(100, Math.max(0, Number(analysis.ats_score) || 0)),
  summary: typeof analysis.summary === 'string' ? analysis.summary.trim() : 'Resume analyzed successfully',
});

export const extractStrictJson = (responseText = '') => {
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON object found in AI response');
  }

  return JSON.parse(jsonMatch[0]);
};

export const withRetry = async (fn, retries = 1) => {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
};
