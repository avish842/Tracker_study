/**
 * Calculate subject progress based on completed topics
 * @param {number} completedTopics - Number of completed topics
 * @param {number} totalTopics - Total number of topics
 * @returns {number} Progress percentage (0-100)
 */
export const calculateSubjectProgress = (completedTopics, totalTopics) => {
  if (totalTopics === 0) return 0;
  return Math.min(100, Math.round((completedTopics / totalTopics) * 100));
};

/**
 * Calculate topic completion percentage from subtopics
 * @param {number} completedSubtopics - Number of completed subtopics
 * @param {number} totalSubtopics - Total subtopics
 * @returns {number} Completion percentage (0-100)
 */
export const calculateTopicCompletion = (completedSubtopics, totalSubtopics) => {
  if (totalSubtopics === 0) return 0;
  return Math.min(100, Math.round((completedSubtopics / totalSubtopics) * 100));
};

/**
 * Calculate goal progress
 * @param {number} current - Current progress value
 * @param {number} target - Target value
 * @returns {number} Progress percentage (0-100)
 */
export const calculateGoalProgress = (current, target) => {
  if (target === 0) return 0;
  return Math.min(100, Math.round((current / target) * 100));
};

/**
 * Calculate skill proficiency level based on XP
 * @param {number} xp - Skill-specific XP
 * @returns {string} Proficiency level
 */
export const calculateProficiency = (xp) => {
  if (xp >= 5000) return 'expert';
  if (xp >= 2000) return 'advanced';
  if (xp >= 500) return 'intermediate';
  return 'beginner';
};

/**
 * Calculate overall study progress across all subjects
 * @param {Array} subjects - Array of subject documents
 * @returns {object} { totalProgress, completedSubjects, activeSubjects }
 */
export const calculateOverallProgress = (subjects) => {
  if (!subjects || subjects.length === 0) {
    return { totalProgress: 0, completedSubjects: 0, activeSubjects: 0 };
  }

  const totalProgress = subjects.reduce((sum, sub) => sum + (sub.progress || 0), 0);
  const completedSubjects = subjects.filter((s) => s.progress === 100).length;
  const activeSubjects = subjects.filter(
    (s) => s.status === 'in-progress' || s.status === 'active'
  ).length;

  return {
    totalProgress: Math.round(totalProgress / subjects.length),
    completedSubjects,
    activeSubjects,
    totalSubjects: subjects.length,
  };
};

/**
 * Determine subject status based on progress and deadline
 * @param {number} progress - Current progress percentage
 * @param {Date} deadline - Subject deadline
 * @returns {string} Status (not-started/in-progress/completed/overdue)
 */
export const determineSubjectStatus = (progress, deadline) => {
  if (progress === 100) return 'completed';
  if (progress === 0) return 'not-started';
  if (deadline && new Date(deadline) < new Date()) return 'overdue';
  return 'in-progress';
};

export default {
  calculateSubjectProgress,
  calculateTopicCompletion,
  calculateGoalProgress,
  calculateProficiency,
  calculateOverallProgress,
  determineSubjectStatus,
};
