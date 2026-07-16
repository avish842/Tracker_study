import { addDays } from 'date-fns';

/**
 * SM-2 Spaced Repetition Algorithm implementation
 * Based on the SuperMemo SM-2 algorithm by P.A. Woźniak
 *
 * Quality scale:
 * 0 - Complete blackout
 * 1 - Incorrect response, but remembered upon seeing answer
 * 2 - Incorrect response, but seemed easy to recall
 * 3 - Correct response with serious difficulty
 * 4 - Correct response with some hesitation
 * 5 - Perfect response
 */

/**
 * Calculate next review parameters using SM-2 algorithm
 * @param {number} quality - Quality of recall (0-5)
 * @param {number} repetitions - Number of consecutive correct recalls
 * @param {number} easeFactor - Current ease factor (default 2.5)
 * @param {number} interval - Current interval in days
 * @returns {object} { nextInterval, nextEaseFactor, nextRepetitions, nextReviewDate }
 */
export const calculateNextReview = (
  quality,
  repetitions = 0,
  easeFactor = 2.5,
  interval = 0
) => {
  // Ensure quality is in valid range
  const q = Math.min(5, Math.max(0, Math.round(quality)));

  let nextInterval;
  let nextRepetitions;
  let nextEaseFactor;

  if (q < 3) {
    // Failed recall - reset repetitions
    nextRepetitions = 0;
    nextInterval = 1;
    nextEaseFactor = Math.max(1.3, easeFactor - 0.2);
  } else {
    // Successful recall
    nextRepetitions = repetitions + 1;

    if (nextRepetitions === 1) {
      nextInterval = 1;
    } else if (nextRepetitions === 2) {
      nextInterval = 6;
    } else {
      nextInterval = Math.round(interval * easeFactor);
    }

    // Calculate new ease factor
    // EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    nextEaseFactor =
      easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));

    // Minimum ease factor is 1.3
    nextEaseFactor = Math.max(1.3, nextEaseFactor);
  }

  const nextReviewDate = addDays(new Date(), nextInterval);

  return {
    nextInterval,
    nextEaseFactor: Math.round(nextEaseFactor * 100) / 100,
    nextRepetitions,
    nextReviewDate,
  };
};

/**
 * Get all topics due for review
 * @param {Array} revisions - Array of revision documents
 * @returns {Array} Revisions that are due (nextReviewDate <= today)
 */
export const getDueRevisions = (revisions) => {
  const now = new Date();
  return revisions.filter((rev) => {
    return new Date(rev.nextReviewDate) <= now;
  });
};

/**
 * Calculate overall retention rate
 * @param {Array} revisions - Array of revision documents with quality scores
 * @returns {number} Retention rate as percentage (0-100)
 */
export const calculateRetentionRate = (revisions) => {
  if (!revisions || revisions.length === 0) return 0;

  const successfulRevisions = revisions.filter((rev) => rev.quality >= 3);
  return Math.round((successfulRevisions.length / revisions.length) * 100);
};

/**
 * Determine revision priority
 * @param {object} revision - Revision document
 * @returns {string} Priority level (high/medium/low)
 */
export const getRevisionPriority = (revision) => {
  const now = new Date();
  const dueDate = new Date(revision.nextReviewDate);
  const daysOverdue = Math.floor((now - dueDate) / (1000 * 60 * 60 * 24));

  if (daysOverdue > 7) return 'high';
  if (daysOverdue > 0) return 'medium';
  return 'low';
};

export default {
  calculateNextReview,
  getDueRevisions,
  calculateRetentionRate,
  getRevisionPriority,
};
