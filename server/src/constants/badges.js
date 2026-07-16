/**
 * Badge definitions for the achievement system
 */
export const BADGES = {
  // Study badges
  FIRST_SESSION: {
    key: 'first_session',
    name: 'First Steps',
    description: 'Complete your first study session',
    icon: '🎓',
    category: 'study',
    xpReward: 25,
  },
  STUDY_10_HOURS: {
    key: 'study_10_hours',
    name: 'Dedicated Learner',
    description: 'Study for a total of 10 hours',
    icon: '📚',
    category: 'study',
    xpReward: 100,
  },
  STUDY_50_HOURS: {
    key: 'study_50_hours',
    name: 'Knowledge Seeker',
    description: 'Study for a total of 50 hours',
    icon: '🧠',
    category: 'study',
    xpReward: 250,
  },
  STUDY_100_HOURS: {
    key: 'study_100_hours',
    name: 'Scholar',
    description: 'Study for a total of 100 hours',
    icon: '🎓',
    category: 'study',
    xpReward: 500,
  },
  STUDY_500_HOURS: {
    key: 'study_500_hours',
    name: 'Master Scholar',
    description: 'Study for a total of 500 hours',
    icon: '👨‍🎓',
    category: 'study',
    xpReward: 1000,
  },
  MARATHON_SESSION: {
    key: 'marathon_session',
    name: 'Marathon Runner',
    description: 'Complete a study session of 3+ hours',
    icon: '🏃',
    category: 'study',
    xpReward: 75,
  },

  // Streak badges
  STREAK_3: {
    key: 'streak_3',
    name: 'On a Roll',
    description: 'Maintain a 3-day study streak',
    icon: '🔥',
    category: 'streak',
    xpReward: 30,
  },
  STREAK_7: {
    key: 'streak_7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day study streak',
    icon: '🔥',
    category: 'streak',
    xpReward: 75,
  },
  STREAK_14: {
    key: 'streak_14',
    name: 'Fortnight Focus',
    description: 'Maintain a 14-day study streak',
    icon: '💪',
    category: 'streak',
    xpReward: 150,
  },
  STREAK_30: {
    key: 'streak_30',
    name: 'Monthly Master',
    description: 'Maintain a 30-day study streak',
    icon: '⭐',
    category: 'streak',
    xpReward: 300,
  },
  STREAK_60: {
    key: 'streak_60',
    name: 'Unstoppable',
    description: 'Maintain a 60-day study streak',
    icon: '🏆',
    category: 'streak',
    xpReward: 500,
  },
  STREAK_100: {
    key: 'streak_100',
    name: 'Century Club',
    description: 'Maintain a 100-day study streak',
    icon: '💯',
    category: 'streak',
    xpReward: 1000,
  },
  STREAK_365: {
    key: 'streak_365',
    name: 'Year of Learning',
    description: 'Maintain a 365-day study streak',
    icon: '🎉',
    category: 'streak',
    xpReward: 5000,
  },

  // Completion badges
  FIRST_TOPIC: {
    key: 'first_topic',
    name: 'Topic Tackler',
    description: 'Complete your first topic',
    icon: '✅',
    category: 'completion',
    xpReward: 25,
  },
  COMPLETE_10_TOPICS: {
    key: 'complete_10_topics',
    name: 'Topic Conqueror',
    description: 'Complete 10 topics',
    icon: '🏅',
    category: 'completion',
    xpReward: 100,
  },
  COMPLETE_50_TOPICS: {
    key: 'complete_50_topics',
    name: 'Knowledge Master',
    description: 'Complete 50 topics',
    icon: '👑',
    category: 'completion',
    xpReward: 300,
  },
  FIRST_SUBJECT: {
    key: 'first_subject',
    name: 'Subject Started',
    description: 'Create your first subject',
    icon: '📖',
    category: 'completion',
    xpReward: 15,
  },
  COMPLETE_SUBJECT: {
    key: 'complete_subject',
    name: 'Subject Master',
    description: 'Complete all topics in a subject',
    icon: '🎯',
    category: 'completion',
    xpReward: 200,
  },

  // Goal badges
  FIRST_GOAL: {
    key: 'first_goal',
    name: 'Goal Setter',
    description: 'Set your first goal',
    icon: '🎯',
    category: 'completion',
    xpReward: 15,
  },
  COMPLETE_5_GOALS: {
    key: 'complete_5_goals',
    name: 'Achiever',
    description: 'Complete 5 goals',
    icon: '🏆',
    category: 'completion',
    xpReward: 100,
  },
  COMPLETE_25_GOALS: {
    key: 'complete_25_goals',
    name: 'Goal Crusher',
    description: 'Complete 25 goals',
    icon: '💎',
    category: 'completion',
    xpReward: 300,
  },

  // Notes badges
  NOTE_TAKER: {
    key: 'note_taker',
    name: 'Note Taker',
    description: 'Create 10 notes',
    icon: '📝',
    category: 'study',
    xpReward: 50,
  },
  PROLIFIC_WRITER: {
    key: 'prolific_writer',
    name: 'Prolific Writer',
    description: 'Create 50 notes',
    icon: '✍️',
    category: 'study',
    xpReward: 150,
  },

  // Revision badges
  REVISION_STARTER: {
    key: 'revision_starter',
    name: 'Revision Starter',
    description: 'Complete your first revision',
    icon: '🔄',
    category: 'study',
    xpReward: 20,
  },
  REVISION_MASTER: {
    key: 'revision_master',
    name: 'Revision Master',
    description: 'Complete 50 revisions',
    icon: '🧩',
    category: 'study',
    xpReward: 200,
  },

  // Level badges
  LEVEL_5: {
    key: 'level_5',
    name: 'Rising Star',
    description: 'Reach level 5',
    icon: '⭐',
    category: 'study',
    xpReward: 50,
  },
  LEVEL_10: {
    key: 'level_10',
    name: 'Experienced',
    description: 'Reach level 10',
    icon: '🌟',
    category: 'study',
    xpReward: 100,
  },
  LEVEL_25: {
    key: 'level_25',
    name: 'Veteran',
    description: 'Reach level 25',
    icon: '💫',
    category: 'study',
    xpReward: 250,
  },
  LEVEL_50: {
    key: 'level_50',
    name: 'Legend',
    description: 'Reach level 50',
    icon: '🏆',
    category: 'study',
    xpReward: 500,
  },
};

export const BADGE_KEYS = Object.values(BADGES).map((b) => b.key);

export default BADGES;
