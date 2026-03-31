import { analyzeResumeWithGemini, improveResumeWithGemini } from '../services/geminiService.js';
import { analyzeResumeWithGroq, improveResumeWithGroq } from '../services/groqService.js';

const NON_RETRYABLE_ERROR_PATTERNS = [
  'API_KEY_INVALID',
  'api key not valid',
  'invalid api key',
  'model_decommissioned',
  'unauthorized',
  '401',
  '403',
];

const isNonRetryableError = (error) => {
  const message = (error?.message || '').toLowerCase();
  return NON_RETRYABLE_ERROR_PATTERNS.some((pattern) =>
    message.includes(pattern.toLowerCase())
  );
};

const withRetry = async (fn, retries = 2) => {
  let lastError;

  for (let i = 0; i <= retries; i += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (isNonRetryableError(error)) {
        throw error;
      }
    }
  }

  throw lastError;
};

const providers = {
  gemini: {
    analyze: analyzeResumeWithGemini,
    improve: improveResumeWithGemini,
  },
  groq: {
    analyze: analyzeResumeWithGroq,
    improve: improveResumeWithGroq,
  },
};

// Always try Gemini first, then fallback to Groq.
const providerOrder = ['gemini', 'groq'];

const runWithFallback = async (operation, input) => {
  let lastError;

  for (const provider of providerOrder) {
    try {
      return await withRetry(() => providers[provider][operation](input), 1);
    } catch (error) {
      lastError = error;
      console.error(`${provider} ${operation} failed:`, error.message);
    }
  }

  throw new Error(lastError?.message || 'AI operation failed across providers');
};

export const analyzeWithFallback = async (resumeText) => runWithFallback('analyze', resumeText);
export const improveWithFallback = async (resumeText) => runWithFallback('improve', resumeText);
