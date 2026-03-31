/**
 * Class name utility
 */
export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Format percentage with color
 */
export const getColorForScore = (score) => {
  if (score < 50) return 'text-red-400';
  if (score < 75) return 'text-yellow-400';
  return 'text-green-400';
};

/**
 * Get background gradient for score
 */
export const getGradientForScore = (score) => {
  if (score < 50) return 'from-red-600 to-red-400';
  if (score < 75) return 'from-yellow-600 to-yellow-400';
  return 'from-green-600 to-green-400';
};

/**
 * Format date
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Truncate text
 */
export const truncateText = (text, length = 100) => {
  if (!text) return '';
  return text.length > length ? text.slice(0, length) + '...' : text;
};

/**
 * Generate random ID
 */
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};
