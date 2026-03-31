import { getTopJobMatches, normalizeText } from './jobMatcher.js';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const ACTION_VERBS = [
  'led', 'built', 'designed', 'implemented', 'optimized', 'delivered', 'managed',
  'developed', 'launched', 'improved', 'reduced', 'increased', 'automated',
  'architected', 'analyzed', 'collaborated', 'created', 'scaled', 'migrated', 'owned',
];

const sectionChecks = [
  /\b(summary|profile|objective)\b/i,
  /\b(experience|employment|work history)\b/i,
  /\b(education|academic)\b/i,
  /\b(skills|technical skills|core skills)\b/i,
  /\b(projects|project experience)\b/i,
  /\b(certifications?|licenses?)\b/i,
];

const contactChecks = [
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  /(\+?\d[\d\s\-()]{8,}\d)/,
  /(linkedin\.com\/|github\.com\/)/i,
];

const countMatches = (text, regex) => {
  const matches = text.match(regex);
  return matches ? matches.length : 0;
};

const keywordCoverageScore = (skillPool) => {
  const topMatches = getTopJobMatches(skillPool, 3);
  const required = new Set(
    topMatches.flatMap((job) => job.required_skills.map((skill) => normalizeText(skill)))
  );

  if (required.size === 0) {
    return { score: 10, matched: 0, total: 0 };
  }

  const pool = new Set(skillPool.map((skill) => normalizeText(skill)));
  let matched = 0;
  required.forEach((skill) => {
    if (pool.has(skill)) {
      matched += 1;
    }
  });

  const ratio = matched / required.size;
  return {
    score: Math.round(ratio * 22),
    matched,
    total: required.size,
  };
};

export const evaluateAtsScore = ({ rawText = '', skillPool = [], aiScore = 0 }) => {
  const text = rawText || '';
  const normalized = normalizeText(text);
  const words = normalized ? normalized.split(' ').filter(Boolean).length : 0;
  const lines = text.split('\n');

  const sectionHits = sectionChecks.filter((regex) => regex.test(text)).length;
  const sectionScore = Math.round((sectionHits / sectionChecks.length) * 24);

  const contactHits = contactChecks.filter((regex) => regex.test(text)).length;
  const contactScore = Math.round((contactHits / contactChecks.length) * 12);

  const bulletLines = lines.filter((line) => /^\s*[-*•]/.test(line)).length;
  const bulletScore = clamp(Math.round((bulletLines / 8) * 10), 0, 10);

  const quantifiedCount = countMatches(text, /\b\d+(%|\+|k|m|x)?\b/gi);
  const quantifiedScore = clamp(Math.round((quantifiedCount / 8) * 12), 0, 12);

  const actionVerbHits = ACTION_VERBS.reduce((sum, verb) => {
    return sum + countMatches(normalized, new RegExp(`\\b${verb}\\b`, 'g'));
  }, 0);
  const actionVerbScore = clamp(Math.round((actionVerbHits / 10) * 10), 0, 10);

  const coverage = keywordCoverageScore(skillPool);

  // Penalize very short or very long resumes.
  let lengthScore = 10;
  if (words < 250) lengthScore = 4;
  else if (words < 400) lengthScore = 7;
  else if (words > 1400) lengthScore = 6;

  const deterministic = clamp(
    sectionScore + contactScore + bulletScore + quantifiedScore + actionVerbScore + coverage.score + lengthScore,
    0,
    100
  );

  // Blend AI score and deterministic scoring for better stability.
  const blendedScore = Math.round((deterministic * 0.65) + (Number(aiScore || 0) * 0.35));

  return {
    finalScore: clamp(blendedScore, 0, 100),
    deterministicScore: deterministic,
    aiScore: clamp(Number(aiScore || 0), 0, 100),
    breakdown: {
      sections: sectionScore,
      contact: contactScore,
      bullets: bulletScore,
      quantifiedImpact: quantifiedScore,
      actionVerbs: actionVerbScore,
      keywordCoverage: coverage.score,
      length: lengthScore,
      matchedKeywords: coverage.matched,
      totalKeywords: coverage.total,
      wordCount: words,
    },
  };
};
