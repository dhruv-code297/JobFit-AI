import { GoogleGenerativeAI } from '@google/generative-ai';
import { extractStrictJson, normalizeAnalysis, withRetry } from '../utils/aiResponse.js';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyze resume using Gemini API
 * @param {string} resumeText - Resume content
 * @returns {Promise<Object>} Analysis results
 */
export const analyzeResumeWithGemini = async (resumeText) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Analyze the following resume and return a STRICT JSON object with this exact structure (no markdown, no extra text, just JSON):
{
  "skills": ["skill1", "skill2"],
  "technical_skills": ["tech1", "tech2"],
  "soft_skills": ["soft1", "soft2"],
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "missing_skills": ["missing1", "missing2"],
  "ats_score": 85,
  "summary": "Brief professional summary"
}

Resume:
${resumeText}

Return ONLY the JSON object, nothing else.`;

    const text = await withRetry(async () => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    }, 1);

    const analysis = extractStrictJson(text);
    return normalizeAnalysis(analysis);
  } catch (error) {
    console.error('Gemini Analysis Error:', error);
    throw new Error(`Resume analysis failed: ${error.message}`);
  }
};

/**
 * Improve resume using Gemini API
 * @param {string} resumeText - Original resume content
 * @returns {Promise<string>} Improved resume
 */
export const improveResumeWithGemini = async (resumeText) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Rewrite the following resume to be highly ATS-optimized, impactful, and professional. Use strong action verbs, quantifiable achievements, and clear formatting. Maintain the same information but enhance the presentation.

Original Resume:
${resumeText}

Return only the improved resume text without any additional commentary or markdown.`;

    const improvedText = await withRetry(async () => {
      const result = await model.generateContent(prompt);
      return result.response.text();
    }, 1);

    return improvedText;
  } catch (error) {
    console.error('Gemini Improvement Error:', error);
    throw new Error(`Resume improvement failed: ${error.message}`);
  }
};
