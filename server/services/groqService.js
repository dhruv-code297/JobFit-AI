import Groq from 'groq-sdk';
import { extractStrictJson, normalizeAnalysis, withRetry } from '../utils/aiResponse.js';

let groqClient = null;
const defaultGroqModels = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];

const getGroqModels = () => {
  const configured = process.env.GROQ_MODELS;
  if (!configured) {
    return defaultGroqModels;
  }

  const parsed = configured
    .split(',')
    .map((model) => model.trim())
    .filter(Boolean);

  return parsed.length > 0 ? parsed : defaultGroqModels;
};

const runWithModelFallback = async (executor) => {
  const models = getGroqModels();
  let lastError;

  for (const model of models) {
    try {
      return await executor(model);
    } catch (error) {
      lastError = error;
      console.error(`Groq model ${model} failed:`, error.message);
    }
  }

  throw lastError || new Error('No Groq models available');
};

/**
 * Lazy initialize Groq client
 * Only creates the client when actually needed to avoid errors if API key is missing
 * @returns {Groq} Groq client instance
 * @throws {Error} If GROQ_API_KEY is not set
 */
const getGroqClient = () => {
  if (!groqClient) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error('GROQ_API_KEY environment variable is not set. Groq fallback unavailable.');
    }
    groqClient = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }
  return groqClient;
};

/**
 * Analyze resume using Groq API
 * @param {string} resumeText - Resume content
 * @returns {Promise<Object>} Analysis results
 */
export const analyzeResumeWithGroq = async (resumeText) => {
  try {
    const groq = getGroqClient();
    const responseText = await runWithModelFallback((model) =>
      withRetry(async () => {
        const message = await groq.chat.completions.create({
          messages: [
            {
              role: 'user',
              content: `Analyze the following resume and return a STRICT JSON object with this exact structure (no markdown, no extra text, just JSON):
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

Return ONLY the JSON object, nothing else.`,
            },
          ],
          model,
          max_tokens: 1024,
          temperature: 0.5,
        });
        return message.choices[0].message.content;
      }, 1)
    );

    const analysis = extractStrictJson(responseText);
    return normalizeAnalysis(analysis);
  } catch (error) {
    console.error('Groq Analysis Error:', error);
    throw new Error(`Resume analysis failed: ${error.message}`);
  }
};

/**
 * Improve resume using Groq API
 * @param {string} resumeText - Original resume content
 * @returns {Promise<string>} Improved resume
 */
export const improveResumeWithGroq = async (resumeText) => {
  try {
    const groq = getGroqClient();
    return runWithModelFallback((model) =>
      withRetry(async () => {
        const message = await groq.chat.completions.create({
          messages: [
            {
              role: 'user',
              content: `Rewrite the following resume to be highly ATS-optimized, impactful, and professional. Use strong action verbs, quantifiable achievements, and clear formatting. Maintain the same information but enhance the presentation.

Original Resume:
${resumeText}

Return only the improved resume text without any additional commentary or markdown.`,
            },
          ],
          model,
          max_tokens: 2048,
          temperature: 0.5,
        });
        return message.choices[0].message.content;
      }, 1)
    );
  } catch (error) {
    console.error('Groq Improvement Error:', error);
    throw new Error(`Resume improvement failed: ${error.message}`);
  }
};
