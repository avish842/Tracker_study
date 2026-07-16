import { XP_VALUES, XP_PER_LEVEL, calculateLevel } from '../constants/xpValues.js';

/**
 * Calculate XP earned from a study session
 * @param {number} durationMinutes - Session duration in minutes
 * @param {string} type - Session type (study/revision/practice)
 * @returns {number} XP earned
 */
export const calculateSessionXP = (durationMinutes, type = 'study') => {
  let xp = XP_VALUES.STUDY_SESSION_COMPLETE;

  // Per-minute XP
  xp += durationMinutes * XP_VALUES.STUDY_SESSION_PER_MINUTE;

  // Duration bonuses
  if (durationMinutes >= 120) {
    xp += XP_VALUES.STUDY_SESSION_BONUS_120MIN;
  } else if (durationMinutes >= 60) {
    xp += XP_VALUES.STUDY_SESSION_BONUS_60MIN;
  }

  // Type multiplier for revision
  if (type === 'revision') {
    xp = Math.floor(xp * 1.2);
  }

  return Math.floor(xp);
};

/**
 * Calculate XP earned from topic completion
 * @returns {number} XP earned
 */
export const calculateTopicXP = () => {
  return XP_VALUES.TOPIC_COMPLETE;
};

/**
 * Calculate XP from subtopic completion
 * @returns {number} XP earned
 */
export const calculateSubtopicXP = () => {
  return XP_VALUES.SUBTOPIC_COMPLETE;
};

/**
 * Calculate XP from goal completion
 * @param {string} goalType - Goal type (daily/weekly/monthly/custom)
 * @returns {number} XP earned
 */
export const calculateGoalXP = (goalType) => {
  const goalXPMap = {
    daily: XP_VALUES.DAILY_GOAL_COMPLETE,
    weekly: XP_VALUES.WEEKLY_GOAL_COMPLETE,
    monthly: XP_VALUES.MONTHLY_GOAL_COMPLETE,
    custom: XP_VALUES.GOAL_COMPLETE,
  };
  return goalXPMap[goalType] || XP_VALUES.GOAL_COMPLETE;
};

/**
 * Calculate XP from a revision session
 * @param {number} quality - Quality score 0-5
 * @returns {number} XP earned
 */
export const calculateRevisionXP = (quality) => {
  let xp = XP_VALUES.REVISION_COMPLETE;
  if (quality === 5) {
    xp += XP_VALUES.REVISION_PERFECT_SCORE;
  }
  return xp;
};

/**
 * Check if user leveled up
 * @param {number} oldXP - XP before action
 * @param {number} newXP - XP after action
 * @returns {object|null} { newLevel, previousLevel } or null
 */
export const checkLevelUp = (oldXP, newXP) => {
  const oldLevel = calculateLevel(oldXP);
  const newLevel = calculateLevel(newXP);

  if (newLevel > oldLevel) {
    return {
      previousLevel: oldLevel,
      newLevel,
      xpForNextLevel: newLevel * XP_PER_LEVEL,
      currentXP: newXP,
    };
  }

  return null;
};

/**
 * Get XP progress for current level
 * @param {number} totalXP - Total XP
 * @returns {object} { level, currentLevelXP, xpForNextLevel, progress }
 */
export const getLevelProgress = (totalXP) => {
  const level = calculateLevel(totalXP);
  const xpForCurrentLevel = (level - 1) * XP_PER_LEVEL;
  const xpForNextLevel = level * XP_PER_LEVEL;
  const currentLevelXP = totalXP - xpForCurrentLevel;
  const progress = Math.min(100, Math.floor((currentLevelXP / XP_PER_LEVEL) * 100));

  return {
    level,
    currentLevelXP,
    xpForNextLevel: XP_PER_LEVEL,
    xpToNextLevel: xpForNextLevel - totalXP,
    progress,
    totalXP,
  };
};

export default {
  calculateSessionXP,
  calculateTopicXP,
  calculateSubtopicXP,
  calculateGoalXP,
  calculateRevisionXP,
  checkLevelUp,
  getLevelProgress,
};
