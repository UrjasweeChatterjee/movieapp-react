/**
 * Format an IMDb rating to display with star icon.
 * @param {string|number} rating
 */
export const formatRating = (rating) => {
  if (!rating || rating === 'N/A') return null;
  const num = parseFloat(rating);
  return isNaN(num) ? null : num.toFixed(1);
};

/**
 * Truncate text to a given character limit with ellipsis.
 * @param {string} text
 * @param {number} limit
 */
export const truncateText = (text, limit = 120) => {
  if (!text || text === 'N/A') return '';
  return text.length > limit ? text.slice(0, limit) + '…' : text;
};

/**
 * Get a fallback poster URL when OMDb returns N/A.
 */
export const getPosterUrl = (url) => {
  if (!url || url === 'N/A') {
    return `https://via.placeholder.com/300x450/1a1a27/f43f5e?text=No+Poster`;
  }
  return url;
};

/**
 * Format a runtime string like "148 min" cleanly.
 */
export const formatRuntime = (runtime) => {
  if (!runtime || runtime === 'N/A') return null;
  return runtime;
};

/**
 * Extract year safely.
 */
export const getYear = (year) => {
  if (!year || year === 'N/A') return 'Unknown';
  return year.split('–')[0];
};
