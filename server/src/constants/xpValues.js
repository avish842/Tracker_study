/**
 * XP values for various actions in the system
 */
export const XP_VALUES = {
  // Study Sessions
  STUDY_SESSION_COMPLETE: 25,
  STUDY_SESSION_PER_MINUTE: 1,
  STUDY_SESSION_BONUS_60MIN: 50,
  STUDY_SESSION_BONUS_120MIN: 100,

  // Topics
  TOPIC_COMPLETE: 50,
  SUBTOPIC_COMPLETE: 15,

  // Notes
  NOTE_CREATED: 10,

  // Goals
  GOAL_COMPLETE: 75,
  DAILY_GOAL_COMPLETE: 30,
  WEEKLY_GOAL_COMPLETE: 60,
  MONTHLY_GOAL_COMPLETE: 100,

  // Revisions
  REVISION_COMPLETE: 20,
  REVISION_PERFECT_SCORE: 40,

  // Streaks
  STREAK_DAY_3: 30,
  STREAK_DAY_7: 75,
  STREAK_DAY_14: 150,
  STREAK_DAY_30: 300,
  STREAK_DAY_60: 500,
  STREAK_DAY_100: 1000,
  STREAK_DAY_365: 5000,

  // Resources
  RESOURCE_ADDED: 5,

  // Daily login
  DAILY_LOGIN: 5,
};

/**
 * XP required per level (100 XP per level)
 */
export const XP_PER_LEVEL = 100;

/**
 * Calculate level from total XP
 * @param {number} totalXp
 * @returns {number} Current level
 */
export const calculateLevel = (totalXp) => {
  return Math.floor(totalXp / XP_PER_LEVEL) + 1;
};

export default XP_VALUES;
